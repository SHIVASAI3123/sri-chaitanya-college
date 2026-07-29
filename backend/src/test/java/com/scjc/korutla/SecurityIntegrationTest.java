package com.scjc.korutla;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.security.test.context.support.WithMockUser;

@SpringBootTest @AutoConfigureMockMvc
class SecurityIntegrationTest {
  @Autowired MockMvc mvc;
  @Test void publicProgramsAreAvailable() throws Exception {mvc.perform(get("/api/public/programs")).andExpect(status().isOk()).andExpect(jsonPath("$.success").value(true));}
  @Test void protectedStudentApiRejectsAnonymousUser() throws Exception {mvc.perform(get("/api/student/dashboard")).andExpect(status().isUnauthorized());}
  @Test void healthIsPublic() throws Exception {mvc.perform(get("/actuator/health")).andExpect(status().isOk());}
  @Test @WithMockUser(roles="STUDENT") void studentCannotAccessAdminApi() throws Exception {mvc.perform(get("/api/admin/users")).andExpect(status().isForbidden());}
}
