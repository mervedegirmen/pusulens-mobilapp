package com.pusulens.backend.dto;

public record RouteStopResponse(
        String placeId,
        String name,
        String address,
        double latitude,
        double longitude,
        int visitMinutes,
        int travelMinutesFromPrevious
) {
}