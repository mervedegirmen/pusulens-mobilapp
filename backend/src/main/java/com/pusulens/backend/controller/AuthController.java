package com.pusulens.backend.controller;

import com.pusulens.backend.dto.RegisterRequest;
import com.pusulens.backend.dto.LoginRequest;
import com.pusulens.backend.entity.User;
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

    public AuthController(AuthService authService) {
        this.authService = authService;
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

        return ResponseEntity.ok(Map.of(
                "message", "Giris basarili",
                "userId", user.getId(),
                "name", user.getName(),
                "email", user.getEmail()
        ));
    }
}
