package com.pusulens.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

@Service
public class GeoapifyRoutingService {

    private final RestClient restClient;
    private final String apiKey;
    private final JsonMapper jsonMapper;

    public GeoapifyRoutingService(
            @Value("${geoapify.api.key}") String apiKey,
            JsonMapper jsonMapper) {

        this.restClient = RestClient.builder()
                .baseUrl("https://api.geoapify.com")
                .build();

        this.apiKey = apiKey;
        this.jsonMapper = jsonMapper;
    }

    public int getWalkingMinutes(
            double startLat,
            double startLon,
            double endLat,
            double endLon) {

        String waypoints = startLat + "," + startLon
                + "|" + endLat + "," + endLon;

        String json = restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .path("/v1/routing")
                        .queryParam("waypoints", waypoints)
                        .queryParam("mode", "walk")
                        .queryParam("apiKey", apiKey)
                        .build())
                .retrieve()
                .body(String.class);

        JsonNode root = jsonMapper.readTree(json);

        JsonNode features = root.path("features");

        if (features.isEmpty()) {
            throw new IllegalStateException(
                    "Geoapify yuruyus rotasi bulamadi."
            );
        }

        double seconds = features.get(0)
                .path("properties")
                .path("time")
                .asDouble(-1);

        if (!Double.isFinite(seconds) || seconds < 0) {
            throw new IllegalStateException(
                    "Geoapify gecerli yuruyus suresi dondurmedi."
            );
        }

        return (int) Math.ceil(seconds / 60.0);
    }
}
