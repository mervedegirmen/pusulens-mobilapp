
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

    // Sultanahmet icin ham JSON getirir
    public String getSultanahmetPlaces() {
        return getPlacesAround(41.0054, 28.9760, 1500);
    }

    // Varsayilan kategorilerle konuma gore arama
    public String getPlacesAround(
            double latitude,
            double longitude,
            int radiusMeters) {

        return getPlacesAround(
                latitude,
                longitude,
                radiusMeters,
                "tourism.sights,entertainment.museum"
        );
    }

    // Konuma ve kategorilere gore Geoapify sorgusu
    public String getPlacesAround(
            double latitude,
            double longitude,
            int radiusMeters,
            String categories) {

        return restClient.get()
                .uri(uriBuilder -> uriBuilder
                        .queryParam("categories", categories)
                        .queryParam(
                                "filter",
                                "circle:" + longitude + ","
                                        + latitude + "," + radiusMeters
                        )
                        .queryParam(
                                "bias",
                                "proximity:" + longitude + "," + latitude
                        )
                        .queryParam("lang", "tr")
                        .queryParam("limit", 30)
                        .queryParam("apiKey", apiKey)
                        .build())
                .retrieve()
                .body(String.class);
    }

    // Sultanahmet icin sadelestirilmis yer listesi
    public List<PlaceResponse> getSultanahmetPlaceResponses() {
        return getPlaceResponsesAround(41.0054, 28.9760, 1500);
    }

    // Varsayilan kategorilerle yer listesi
    public List<PlaceResponse> getPlaceResponsesAround(
            double latitude,
            double longitude,
            int radiusMeters) {

        return getPlaceResponsesAround(
                latitude,
                longitude,
                radiusMeters,
                "tourism.sights,entertainment.museum"
        );
    }

    // Dinamik konum ve kategorilerle yer listesi
    public List<PlaceResponse> getPlaceResponsesAround(
            double latitude,
            double longitude,
            int radiusMeters,
            String categories) {

        String json = getPlacesAround(
                latitude,
                longitude,
                radiusMeters,
                categories
        );

        JsonNode root = jsonMapper.readTree(json);

        List<PlaceResponse> places = new ArrayList<>();

        for (JsonNode feature : root.path("features")) {

            JsonNode properties = feature.path("properties");

            JsonNode coordinates = feature
                    .path("geometry")
                    .path("coordinates");

            // Varsa Turkce isim tercih edilir
            String name = properties
                    .path("name_international")
                    .path("tr")
                    .asString("");

            if (name.isBlank()) {
                name = properties.path("name").asString("");
            }

            // Eksik veriye sahip kayitlari atla
            if (name.isBlank() || coordinates.size() < 2) {
                continue;
            }

            // Yerin Geoapify kategorilerini oku
            List<String> placeCategories = new ArrayList<>();

            for (JsonNode category : properties.path("categories")) {
                placeCategories.add(category.asString());
            }

            // Geoapify verisini Pusulens DTO'suna donustur
            PlaceResponse place = new PlaceResponse(
                    properties.path("place_id").asString(""),
                    name,
                    properties.path("formatted").asString(""),
                    coordinates.get(1).asDouble(),
                    coordinates.get(0).asDouble(),
                    placeCategories
            );

            places.add(place);
        }

        return places;
    }
}
