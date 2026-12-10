package com.pusulens.backend.controller;

import com.pusulens.backend.dto.SaveRouteRequest;
import com.pusulens.backend.dto.SavedRouteResponse;
import com.pusulens.backend.service.SavedRouteService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/saved-routes")
public class SavedRouteController {

    private final SavedRouteService savedRouteService;

    public SavedRouteController(SavedRouteService savedRouteService) {
        this.savedRouteService = savedRouteService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SavedRouteResponse save(
            @AuthenticationPrincipal Jwt jwt,
            @RequestBody SaveRouteRequest request) {

        return savedRouteService.save(
                Long.valueOf(jwt.getSubject()), request);
    }

    @GetMapping
    public List<SavedRouteResponse> list(
            @AuthenticationPrincipal Jwt jwt) {

        return savedRouteService.list(
                Long.valueOf(jwt.getSubject()));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @AuthenticationPrincipal Jwt jwt,
            @PathVariable Long id) {

        savedRouteService.delete(
                Long.valueOf(jwt.getSubject()), id);
    }
}