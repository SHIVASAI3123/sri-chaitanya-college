package com.scjc.korutla.user;

import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name="users", indexes={@Index(name="idx_users_email",columnList="email",unique=true)})
public class User {
  public enum Role { SUPER_ADMIN, ADMIN, FACULTY, STUDENT, PARENT }
  public enum Status { ACTIVE, INACTIVE, LOCKED, PENDING }
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(nullable=false,unique=true,length=190) private String email;
  @Column(name="login_id",nullable=false,unique=true,length=80) private String loginId;
  @Column(name="password_hash",nullable=false,length=100) private String passwordHash;
  @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private Role role;
  @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private Status status=Status.ACTIVE;
  @Column(name="last_login_at") private Instant lastLoginAt;
  @Column(name="created_at",nullable=false) private Instant createdAt=Instant.now();
  @Column(name="updated_at",nullable=false) private Instant updatedAt=Instant.now();
  protected User() {}
  public User(String email,String loginId,String passwordHash,Role role){this.email=email;this.loginId=loginId;this.passwordHash=passwordHash;this.role=role;}
  public Long getId(){return id;} public String getEmail(){return email;} public String getLoginId(){return loginId;}
  public String getPasswordHash(){return passwordHash;} public Role getRole(){return role;} public Status getStatus(){return status;}
  public void updatePassword(String passwordHash){this.passwordHash=passwordHash;updatedAt=Instant.now();}
  public void loggedIn(){lastLoginAt=Instant.now();updatedAt=lastLoginAt;}
}
