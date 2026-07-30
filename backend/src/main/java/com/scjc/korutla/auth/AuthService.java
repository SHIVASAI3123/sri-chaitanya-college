package com.scjc.korutla.auth;

import com.scjc.korutla.user.*;
import java.util.UUID;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
  private final UserRepository users; private final AuthSessionRepository sessions; private final PasswordEncoder encoder;
  public AuthService(UserRepository users,AuthSessionRepository sessions,PasswordEncoder encoder){this.users=users;this.sessions=sessions;this.encoder=encoder;}
  @Transactional public Tokens login(String identity,String password){
    var user=users.findByEmailIgnoreCase(identity).or(()->users.findByLoginIdIgnoreCase(identity)).filter(u->u.getStatus()==User.Status.ACTIVE).orElseThrow(()->new BadCredentialsException("Invalid credentials"));
    if(!encoder.matches(password,user.getPasswordHash()))throw new BadCredentialsException("Invalid credentials");
    user.loggedIn(); var session=sessions.save(new AuthSession(user.getId(),token(),token()));
    return new Tokens(session.getAccessToken(),session.getRefreshToken(),900,UserView.from(user));
  }
  @Transactional public Tokens refresh(String refresh){
    var session=sessions.findByRefreshToken(refresh).filter(AuthSession::refreshValid).orElseThrow(()->new BadCredentialsException("Invalid refresh token"));
    var user=users.findById(session.getUserId()).orElseThrow(); session.rotateAccess(token());
    return new Tokens(session.getAccessToken(),session.getRefreshToken(),900,UserView.from(user));
  }
  @Transactional public void logout(String refresh){sessions.findByRefreshToken(refresh).ifPresent(AuthSession::revoke);}
  public User authenticate(String access){var s=sessions.findByAccessToken(access).filter(AuthSession::accessValid).orElseThrow(()->new BadCredentialsException("Invalid access token"));return users.findById(s.getUserId()).orElseThrow();}
  private String token(){return UUID.randomUUID()+"."+UUID.randomUUID();}
  public record Tokens(String accessToken,String refreshToken,long expiresIn,UserView user){}
  public record UserView(Long id,String email,String loginId,String role){static UserView from(User u){return new UserView(u.getId(),u.getEmail(),u.getLoginId(),u.getRole().name());}}
}
