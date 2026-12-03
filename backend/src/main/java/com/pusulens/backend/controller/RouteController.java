package com.pusulens.backend.controller;

import com.pusulens.backend.dto.RouteRequest;
import com.pusulens.backend.dto.RouteResponse;
import com.pusulens.backend.service.RouteService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Locale;
import java.util.Set;

@RestController
@RequestMapping("/api/routes")
public class RouteController {

    private static final Set<String> VALID_INTERESTS = Set.of(
            "history", "art", "architecture",
            "nature", "museum", "gastronomy"
    );

    private final RouteService routeService;

    public RouteController(RouteService routeService) {
        this.routeService = routeService;
    }

    @PostMapping("/generate")
    public RouteResponse generate(@RequestBody RouteRequest request) {

        if (request == null
                || !Double.isFinite(request.latitude())
                || !Double.isFinite(request.longitude())
                || request.latitude() < -90
                || request.latitude() > 90
                || request.longitude() < -180
                || request.longitude() > 180
                || request.durationMinutes() < 60
                || request.durationMinutes() > 720
                || request.interests() == null
                || request.interests().isEmpty()
                || request.interests().stream().anyMatch(
                    interest -> interest == null
                        || !VALID_INTERESTS.contains(
                            interest.trim().toLowerCase(Locale.ROOT)
                        )
                )) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Gecersiz rota parametreleri"
            );
        }

        return routeService.generateRoute(request);
    }
}