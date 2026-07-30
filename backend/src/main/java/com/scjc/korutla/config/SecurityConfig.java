package com.scjc.korutla.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.scjc.korutla.auth.AuthService;
import com.scjc.korutla.common.ApiError;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.*;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.*;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.stereotype.Component;
import org.springframework.web.cors.*;
import org.springframework.web.filter.OncePerRequestFilter;

@Configuration @EnableMethodSecurity
public class SecurityConfig {
  @Bean PasswordEncoder passwordEncoder(){return new BCryptPasswordEncoder(12);}
  @Bean BearerFilter bearerFilter(AuthService auth){return new BearerFilter(auth);}
  @Bean FilterRegistrationBean<BearerFilter> bearerFilterRegistration(BearerFilter filter){
    var registration=new FilterRegistrationBean<>(filter);registration.setEnabled(false);return registration;
  }
  @Bean SecurityFilterChain security(HttpSecurity http,BearerFilter bearer,ObjectMapper mapper) throws Exception {
    return http.csrf(c->c.disable()).cors(c->{})
      .sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .authorizeHttpRequests(a->a.requestMatchers("/api/public/**","/api/auth/login","/api/auth/refresh","/api/auth/forgot-password","/actuator/health","/swagger-ui/**","/v3/api-docs/**").permitAll()
        .requestMatchers("/api/system-admin/**").hasRole("SUPER_ADMIN")
        .requestMatchers("/api/student/**").hasRole("STUDENT").requestMatchers("/api/parent/**").hasRole("PARENT")
        .requestMatchers("/api/faculty/**").hasRole("FACULTY")
        .requestMatchers("/api/admin/**").hasAnyRole("ADMIN","SUPER_ADMIN").anyRequest().authenticated())
      .exceptionHandling(e->e
        .authenticationEntryPoint((req,res,ex)->{res.setStatus(401);res.setContentType(MediaType.APPLICATION_JSON_VALUE);mapper.writeValue(res.getOutputStream(),ApiError.of("UNAUTHENTICATED","Authentication required"));})
        .accessDeniedHandler((req,res,ex)->{res.setStatus(403);res.setContentType(MediaType.APPLICATION_JSON_VALUE);mapper.writeValue(res.getOutputStream(),ApiError.of("FORBIDDEN","Access denied"));}))
      .addFilterBefore(bearer,UsernamePasswordAuthenticationFilter.class).build();
  }
  @Bean CorsConfigurationSource cors(@Value("${scjc.cors.allowed-origins}") List<String> origins){
    var c=new CorsConfiguration();c.setAllowedOrigins(origins);c.setAllowedMethods(List.of("GET","POST","PUT","PATCH","DELETE","OPTIONS"));c.setAllowedHeaders(List.of("Authorization","Content-Type"));c.setAllowCredentials(true);
    var source=new UrlBasedCorsConfigurationSource();source.registerCorsConfiguration("/api/**",c);return source;
  }
}

class BearerFilter extends OncePerRequestFilter {
  private final AuthService auth; BearerFilter(AuthService auth){this.auth=auth;}
  @Override protected void doFilterInternal(HttpServletRequest req,HttpServletResponse res,FilterChain chain)throws ServletException,IOException{
    var header=req.getHeader("Authorization");
    if(header!=null&&header.startsWith("Bearer "))try{var user=auth.authenticate(header.substring(7));var principal=new UsernamePasswordAuthenticationToken(user,null,List.of(new SimpleGrantedAuthority("ROLE_"+user.getRole().name())));org.springframework.security.core.context.SecurityContextHolder.getContext().setAuthentication(principal);}catch(RuntimeException ignored){org.springframework.security.core.context.SecurityContextHolder.clearContext();}
    chain.doFilter(req,res);
  }
}
