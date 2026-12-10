package com.pusulens.backend.controller;

import com.pusulens.backend.dto.LoginRequest;
import com.pusulens.backend.dto.RegisterRequest;
import com.pusulens.backend.entity.User;
import com.pusulens.backend.security.JwtService;
import com.pusulens.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(
            @Valid @RequestBody RegisterRequest request) {

        Long userId = authService.register(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of(
                        "message", "Kayit basarili",
                        "userId", userId
                ));
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(
            @Valid @RequestBody LoginRequest request) {

        User user = authService.login(request);
        String token = jwtService.generateToken(user);

        return ResponseEntity.ok(Map.of(
                "message", "Giris basarili",
                "userId", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "accessToken", token,
                "tokenType", "Bearer",
                "expiresIn", 86400
        ));
    }

    @GetMapping("/me")
    public Map<String, Object> me(
            @org.springframework.security.core.annotation.AuthenticationPrincipal
            org.springframework.security.oauth2.jwt.Jwt jwt) {

        Long userId = Long.valueOf(jwt.getSubject());

        User user = authService.findUserById(userId);

        return Map.of(
                "userId", user.getId(),
                "name", user.getName(),
                "email", user.getEmail()
        );
    }
}
