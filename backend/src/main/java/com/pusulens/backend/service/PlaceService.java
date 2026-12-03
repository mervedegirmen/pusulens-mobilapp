
package com.pusulens.backend.service;

import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.entity.Place;
import com.pusulens.backend.repository.PlaceRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;

@Service
public class PlaceService {

    private final PlaceRepository placeRepository;
    private final GeoapifyService geoapifyService;

    // Pusulens ilgi alanlari ve Geoapify kategorileri
    private static final Map<String, String> INTEREST_CATEGORIES =
            Map.of(
                    "history",
                    "building.historic,tourism.sights.archaeological_site,"
                            + "tourism.sights.memorial,tourism.sights.ruines",

                    "art",
                    "entertainment.culture.gallery,"
                            + "entertainment.culture.arts_centre,"
                            + "tourism.attraction.artwork",

                    "architecture",
                    "tourism.sights.building,tourism.sights.tower,"
                            + "tourism.sights.bridge,building.historic",

                    "nature",
                    "leisure.park,natural.forest,"
                            + "natural.protected_area,national_park",

                    "museum",
                    "entertainment.museum",

                    "gastronomy",
                    "catering.restaurant,catering.cafe"
            );

    public PlaceService(
            PlaceRepository placeRepository,
            GeoapifyService geoapifyService) {

        this.placeRepository = placeRepository;
        this.geoapifyService = geoapifyService;
    }

    // MySQL'deki kayitli yerler
    public List<Place> getAllPlaces() {
        return placeRepository.findAll();
    }

    // Eski endpoint ile uyumlulugu korur
    public List<PlaceResponse> getNearbyPlaces(
            double latitude,
            double longitude,
            int radiusMeters) {

        return getNearbyPlaces(
                latitude, longitude, radiusMeters, List.of());
    }

    // Konum ve ilgi alanlarina gore yer arama
    public List<PlaceResponse> getNearbyPlaces(
            double latitude,
            double longitude,
            int radiusMeters,
            List<String> interests) {

        String categories = resolveCategories(interests);

        List<PlaceResponse> results =
                geoapifyService.getPlaceResponsesAround(
                        latitude, longitude, radiusMeters, categories);

        List<PlaceResponse> uniquePlaces = new ArrayList<>();

        // Tekrarli kayitlari temizle
        for (PlaceResponse place : results) {

            boolean duplicate = uniquePlaces.stream()
                    .anyMatch(existing ->
                            existing.name().trim()
                                    .equalsIgnoreCase(place.name().trim())
                                    && Math.abs(existing.latitude()
                                    - place.latitude()) < 0.0005
                                    && Math.abs(existing.longitude()
                                    - place.longitude()) < 0.0005
                    );

            if (!duplicate) {
                uniquePlaces.add(place);
            }
        }

        return uniquePlaces;
    }

    // Pusulens ilgi alanlarini Geoapify kategorilerine cevir
    private String resolveCategories(List<String> interests) {

        if (interests == null || interests.isEmpty()) {
            return "tourism.sights,entertainment.museum";
        }

        Set<String> categories = new LinkedHashSet<>();

        for (String interest : interests) {

            String key = interest.trim().toLowerCase(Locale.ROOT);
            String mappedCategories = INTEREST_CATEGORIES.get(key);

            if (mappedCategories == null) {
                throw new IllegalArgumentException(
                        "Gecersiz ilgi alani: " + interest);
            }

            for (String category : mappedCategories.split(",")) {
                categories.add(category);
            }
        }

        return String.join(",", categories);
    }
}
