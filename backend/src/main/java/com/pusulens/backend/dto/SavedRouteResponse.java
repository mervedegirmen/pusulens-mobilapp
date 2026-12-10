package com.pusulens.backend.dto;

import java.time.LocalDateTime;

public record SavedRouteResponse(
        Long id,
        String name,
        RouteResponse route,
        LocalDateTime createdAt
) {
}