package com.scjc.korutla.config;

import com.scjc.korutla.user.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration @Profile("dev")
class DevelopmentDataInitializer {
  @Bean CommandLineRunner developmentUsers(UserRepository users,PasswordEncoder encoder,@Value("${SCJC_DEMO_PASSWORD:}") String password){
    return args -> {
      if(password.isBlank()) return;
      create(users,encoder,"student@scjc.local","SCJC-STUDENT",password,User.Role.STUDENT);
      create(users,encoder,"parent@scjc.local","SCJC-PARENT",password,User.Role.PARENT);
      create(users,encoder,"faculty@scjc.local","SCJC-FACULTY",password,User.Role.FACULTY);
      create(users,encoder,"admin@scjc.local","SCJC-ADMIN",password,User.Role.ADMIN);
    };
  }
  private void create(UserRepository users,PasswordEncoder encoder,String email,String login,String password,User.Role role){
    var existing=users.findByEmailIgnoreCase(email);
    if(existing.isEmpty()) {
      users.save(new User(email,login,encoder.encode(password),role));
      return;
    }
    var user=existing.get();
    if(!encoder.matches(password,user.getPasswordHash())) {
      user.updatePassword(encoder.encode(password));
      users.save(user);
    }
  }
}
