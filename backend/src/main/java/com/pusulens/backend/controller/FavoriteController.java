package com.pusulens.backend.controller;

import com.pusulens.backend.dto.FavoriteResponse;
import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.service.FavoriteService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {

    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    @GetMapping
    public List<FavoriteResponse> list(
            @AuthenticationPrincipal Jwt jwt) {

        return favoriteService.list(Long.valueOf(jwt.getSubject()))
                .stream()
                .map(FavoriteResponse::from)
                .toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FavoriteResponse add(
            @AuthenticationPrincipal Jwt jwt,
            @RequestBody PlaceResponse place) {

        return FavoriteResponse.from(
                favoriteService.add(
                        Long.valueOf(jwt.getSubject()), place));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Long id) {

        favoriteService.delete(
                Long.valueOf(jwt.getSubject()), id);
    }
}
