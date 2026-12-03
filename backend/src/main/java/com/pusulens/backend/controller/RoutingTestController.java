package com.pusulens.backend.controller;

import com.pusulens.backend.service.GeoapifyRoutingService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class RoutingTestController {

    private final GeoapifyRoutingService routingService;

    public RoutingTestController(
            GeoapifyRoutingService routingService) {
        this.routingService = routingService;
    }

    @GetMapping("/walking-time")
    public Map<String, Object> testWalkingTime() {

        int minutes = routingService.getWalkingMinutes(
                41.0256, 28.9744,
                41.0279, 28.9740
        );

        return Map.of(
                "start", "Galata",
                "destination", "Galata Mevlevihanesi",
                "walkingMinutes", minutes
        );
    }
}
