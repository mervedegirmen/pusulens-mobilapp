package com.pusulens.backend.service;

import com.pusulens.backend.dto.RegisterRequest;
import com.pusulens.backend.dto.LoginRequest;
import com.pusulens.backend.entity.User;
import com.pusulens.backend.repository.UserRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Locale;

import static org.springframework.http.HttpStatus.CONFLICT;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public Long register(RegisterRequest request) {
        String name = request.name().trim();
        String email = request.email().trim()
                .toLowerCase(Locale.ROOT);

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    CONFLICT, "Bu e-posta zaten kayitli");
        }

        String hash = passwordEncoder.encode(request.password());
        User user = new User(name, email, hash);

        try {
            return userRepository.saveAndFlush(user).getId();
        } catch (DataIntegrityViolationException ex) {
            throw new ResponseStatusException(
                    CONFLICT, "Bu e-posta zaten kayitli");
        }
    }
    public User login(LoginRequest request) {
        String email = request.email().trim()
                .toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        org.springframework.http.HttpStatus.UNAUTHORIZED,
                        "E-posta veya sifre hatali"));

        if (!passwordEncoder.matches(
                request.password(), user.getPasswordHash())) {
            throw new ResponseStatusException(
                    org.springframework.http.HttpStatus.UNAUTHORIZED,
                    "E-posta veya sifre hatali");
        }

        return user;
    }

    public User findUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        org.springframework.http.HttpStatus.NOT_FOUND,
                        "Kullanici bulunamadi"));
    }
}
