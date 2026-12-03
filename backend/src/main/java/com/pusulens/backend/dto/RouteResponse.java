package com.pusulens.backend.dto;

import java.util.List;

public record RouteResponse(
        List<RouteStopResponse> stops,
        int totalVisitMinutes,
        int totalTravelMinutes,
        int totalDurationMinutes,
        int requestedDurationMinutes
) {
}