package com.scjc.korutla.common;

import java.util.LinkedHashMap;
import org.springframework.http.*;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

@RestControllerAdvice
public class GlobalExceptionHandler {
  @ExceptionHandler(MethodArgumentNotValidException.class)
  ResponseEntity<ApiError> validation(MethodArgumentNotValidException ex) {
    var fields = new LinkedHashMap<String,String>();
    ex.getBindingResult().getFieldErrors().forEach(e -> fields.putIfAbsent(e.getField(), e.getDefaultMessage()));
    return ResponseEntity.badRequest().body(new ApiError(false, "VALIDATION_FAILED", "Request validation failed", fields, java.time.Instant.now()));
  }
  @ExceptionHandler(IllegalArgumentException.class)
  ResponseEntity<ApiError> badRequest(IllegalArgumentException ex) { return ResponseEntity.badRequest().body(ApiError.of("BAD_REQUEST", ex.getMessage())); }
  @ExceptionHandler(AccessDeniedException.class)
  ResponseEntity<ApiError> forbidden(AccessDeniedException ex) { return ResponseEntity.status(403).body(ApiError.of("FORBIDDEN", "Access denied")); }
  @ExceptionHandler(BadCredentialsException.class)
  ResponseEntity<ApiError> unauthorized(BadCredentialsException ex) { return ResponseEntity.status(401).body(ApiError.of("INVALID_CREDENTIALS", "Invalid credentials")); }
}
