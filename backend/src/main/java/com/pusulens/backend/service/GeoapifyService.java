
package com.pusulens.backend.service;

import com.pusulens.backend.dto.PlaceResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.util.ArrayList;
import java.util.List;

@Service
public class GeoapifyService {

    private final RestClient restClient;
    private final String apiKey;
    private final JsonMapper jsonMapper;

    public GeoapifyService(
            @Value("${geoapify.api.key}") String apiKey,
            @Value("${geoapify.api.base-url}") String baseUrl,
            JsonMapper jsonMapper) {

        this.restClient = RestClient.builder()
                .baseUrl(baseUrl)
                .build();

        this.apiKey = apiKey;
        this.jsonMapper = jsonMapper;
    }

    // Geoapify'dan gelen ham JSON


    public String getSultanahmetPlaces() {
        return getPlacesAround(41.0054, 28.9760, 1500);
    }

    public String getPlacesAround(
            double latitude,
            double longitude,
            int radiusMeters) {

        return restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .queryParam("categories",
                                "tourism.sights,entertainment.museum")
                        .queryParam("filter",
                                "circle:" + longitude + ","
                                        + latitude + "," + radiusMeters)
                        .queryParam("bias",
                                "proximity:" + longitude + "," + latitude)
                        .queryParam("lang", "tr")
                        .queryParam("limit", 30)
                        .queryParam("apiKey", apiKey)
                        .build())
                .retrieve()
                .body(String.class);
    }



    // JSON'u Pusulens formatına dönüştürür

    public List<PlaceResponse> getSultanahmetPlaceResponses() {
        return getPlaceResponsesAround(41.0054, 28.9760, 1500);
    }

    public List<PlaceResponse> getPlaceResponsesAround(
            double latitude,
            double longitude,
            int radiusMeters) {

        String json = getPlacesAround(
                latitude, longitude, radiusMeters);

        JsonNode root = jsonMapper.readTree(json);

        List<PlaceResponse> places = new ArrayList<>();

        for (JsonNode feature : root.path("features")) {

            JsonNode properties = feature.path("properties");
            JsonNode coordinates =
                    feature.path("geometry").path("coordinates");

            String name = properties
                    .path("name_international")
                    .path("tr")
                    .asText("");

            if (name.isBlank()) {
                name = properties.path("name").asText("");
            }

            if (name.isBlank() || coordinates.size() < 2) {
                continue;
            }

            List<String> categories = new ArrayList<>();

            for (JsonNode category : properties.path("categories")) {
                categories.add(category.asText());
            }

            PlaceResponse place = new PlaceResponse(
                    properties.path("place_id").asText(""),
                    name,
                    properties.path("formatted").asText(""),
                    coordinates.get(1).asDouble(),
                    coordinates.get(0).asDouble(),
                    categories
            );

            places.add(place);
        }

        return places;
    }
}
