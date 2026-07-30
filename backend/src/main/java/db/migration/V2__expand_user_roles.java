package db.migration;

import java.sql.Connection;
import java.util.ArrayList;
import org.flywaydb.core.api.migration.BaseJavaMigration;
import org.flywaydb.core.api.migration.Context;

public class V2__expand_user_roles extends BaseJavaMigration {
  @Override public void migrate(Context context) throws Exception {
    Connection connection = context.getConnection();
    String product = connection.getMetaData().getDatabaseProductName().toLowerCase();
    var constraints = new ArrayList<String>();
    String query = product.contains("h2")
      ? """
        select tc.constraint_name
        from information_schema.table_constraints tc
        join information_schema.check_constraints cc on cc.constraint_name=tc.constraint_name
        where lower(tc.table_name)='users' and lower(cc.check_clause) like '%role%'
        """
      : """
        select tc.constraint_name
        from information_schema.table_constraints tc
        join information_schema.check_constraints cc
          on cc.constraint_schema=tc.constraint_schema and cc.constraint_name=tc.constraint_name
        where tc.table_schema=database() and lower(tc.table_name)='users'
          and lower(cc.check_clause) like '%role%'
        """;
    try (var statement=connection.createStatement(); var rows=statement.executeQuery(query)) {
      while(rows.next()) constraints.add(rows.getString(1));
    }
    try (var statement=connection.createStatement()) {
      for(String constraint:constraints) {
        String identifier=product.contains("mysql")
          ? "`"+constraint.replace("`","``")+"`"
          : "\""+constraint.replace("\"","\"\"")+"\"";
        statement.execute("alter table users "+(product.contains("mysql")?"drop check ":"drop constraint ")+identifier);
      }
      statement.execute("""
        alter table users add constraint users_role_check
        check (role in ('SUPER_ADMIN','ADMIN','FACULTY','STUDENT','PARENT'))
        """);
    }
  }
}
