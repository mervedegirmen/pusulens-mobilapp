package com.pusulens.backend.dto;

public record SaveRouteRequest(
        String name,
        RouteResponse route
) {
}