package com.scjc.korutla.auth;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthSessionRepository extends JpaRepository<AuthSession,Long> {
  Optional<AuthSession> findByAccessToken(String token);
  Optional<AuthSession> findByRefreshToken(String token);
}
