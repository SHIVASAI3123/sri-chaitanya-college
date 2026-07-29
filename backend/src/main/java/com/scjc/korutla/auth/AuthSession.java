package com.scjc.korutla.auth;

import com.scjc.korutla.user.User;
import jakarta.persistence.*;
import java.time.Instant;

@Entity @Table(name="auth_sessions",indexes={@Index(name="idx_auth_access",columnList="access_token",unique=true),@Index(name="idx_auth_refresh",columnList="refresh_token",unique=true)})
public class AuthSession {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
  @Column(name="user_id",nullable=false) private Long userId;
  @Column(name="access_token",nullable=false,unique=true,length=100) private String accessToken;
  @Column(name="refresh_token",nullable=false,unique=true,length=100) private String refreshToken;
  @Column(name="access_expires_at",nullable=false) private Instant accessExpiresAt;
  @Column(name="refresh_expires_at",nullable=false) private Instant refreshExpiresAt;
  @Column(nullable=false) private boolean revoked;
  @Transient private User user;
  protected AuthSession(){}
  AuthSession(Long userId,String access,String refresh){this.userId=userId;this.accessToken=access;this.refreshToken=refresh;this.accessExpiresAt=Instant.now().plusSeconds(900);this.refreshExpiresAt=Instant.now().plusSeconds(604800);}
  public Long getUserId(){return userId;} public String getAccessToken(){return accessToken;} public String getRefreshToken(){return refreshToken;}
  public boolean accessValid(){return !revoked&&accessExpiresAt.isAfter(Instant.now());} public boolean refreshValid(){return !revoked&&refreshExpiresAt.isAfter(Instant.now());}
  public void revoke(){revoked=true;} public void rotateAccess(String token){accessToken=token;accessExpiresAt=Instant.now().plusSeconds(900);}
}
