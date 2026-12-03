
package com.pusulens.backend.controller;

import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.entity.Place;
import com.pusulens.backend.service.PlaceService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Locale;
import java.util.Set;

@RestController
@RequestMapping("/api/places")
public class PlaceController {

    private final PlaceService placeService;

    private static final Set<String> VALID_INTERESTS = Set.of(
            "history",
            "art",
            "architecture",
            "nature",
            "museum",
            "gastronomy"
    );

    public PlaceController(PlaceService placeService) {
        this.placeService = placeService;
    }

    // MySQL'deki kayitli yerleri getirir
    @GetMapping
    public List<Place> getAllPlaces() {
        return placeService.getAllPlaces();
    }

    // Konum ve ilgi alanlarina gore yerleri getirir
    @GetMapping("/nearby")
    public List<PlaceResponse> getNearbyPlaces(
            @RequestParam("lat") double latitude,
            @RequestParam("lon") double longitude,
            @RequestParam(value = "radius", defaultValue = "1500")
            int radiusMeters,
            @RequestParam(value = "interests", required = false)
            List<String> interests) {

        // Konum ve yaricap kontrolu
        if (!Double.isFinite(latitude)
                || !Double.isFinite(longitude)
                || latitude < -90 || latitude > 90
                || longitude < -180 || longitude > 180
                || radiusMeters < 100 || radiusMeters > 5000) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Gecersiz konum veya yaricap"
            );
        }

        // Gecerli ilgi alanlarini kontrol et
        if (interests != null) {
            for (String interest : interests) {

                String value = interest.trim()
                        .toLowerCase(Locale.ROOT);

                if (!VALID_INTERESTS.contains(value)) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Gecersiz ilgi alani: " + interest
                    );
                }
            }
        }

        return placeService.getNearbyPlaces(
                latitude,
                longitude,
                radiusMeters,
                interests == null ? List.of() : interests
        );
    }
}
