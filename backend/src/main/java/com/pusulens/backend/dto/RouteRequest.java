package com.pusulens.backend.dto;

import java.util.List;

public record RouteRequest(
        double latitude,
        double longitude,
        int durationMinutes,
        List<String> interests
) {
}