package com.scjc.korutla.auth;

import com.scjc.korutla.common.ApiResponse;
import com.scjc.korutla.user.User;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/auth")
public class AuthController {
  private final AuthService auth; public AuthController(AuthService auth){this.auth=auth;}
  @PostMapping("/login") ApiResponse<AuthService.Tokens> login(@Valid @RequestBody Login request){return ApiResponse.ok(auth.login(request.email(),request.password()));}
  @PostMapping("/refresh") ApiResponse<AuthService.Tokens> refresh(@Valid @RequestBody Refresh request){return ApiResponse.ok(auth.refresh(request.refreshToken()));}
  @PostMapping("/logout") ApiResponse<Void> logout(@Valid @RequestBody Refresh request){auth.logout(request.refreshToken());return ApiResponse.ok(null);}
  @GetMapping("/me") ApiResponse<AuthService.UserView> me(@AuthenticationPrincipal User user){return ApiResponse.ok(new AuthService.UserView(user.getId(),user.getEmail(),user.getLoginId(),user.getRole().name()));}
  @PostMapping("/forgot-password") ApiResponse<String> forgot(@RequestBody @Valid Forgot request){return ApiResponse.ok("If the account exists, reset instructions will be issued by the configured delivery provider.");}
  public record Login(@NotBlank @Size(max=190) String email,@NotBlank @Size(min=8,max=128) String password){}
  public record Refresh(@NotBlank String refreshToken){}
  public record Forgot(@Email @NotBlank String email){}
}
