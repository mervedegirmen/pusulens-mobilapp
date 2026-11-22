
package com.pusulens.backend.controller;

import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.entity.Place;
import com.pusulens.backend.service.PlaceService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/places")
public class PlaceController {

    private final PlaceService placeService;

    public PlaceController(PlaceService placeService) {
        this.placeService = placeService;
    }

    // MySQL'deki yerleri getirir
    @GetMapping
    public List<Place> getAllPlaces() {
        return placeService.getAllPlaces();
    }

    // Kullanıcının konumuna göre yerleri getirir
    @GetMapping("/nearby")
    public List<PlaceResponse> getNearbyPlaces(
            @RequestParam("lat") double latitude,
            @RequestParam("lon") double longitude,
            @RequestParam(value = "radius", defaultValue = "1500")
            int radiusMeters) {

        if (!Double.isFinite(latitude)
                || !Double.isFinite(longitude)
                || latitude < -90 || latitude > 90
                || longitude < -180 || longitude > 180
                || radiusMeters < 100 || radiusMeters > 5000) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Gecersiz konum veya yaricap");
        }

        return placeService.getNearbyPlaces(
                latitude, longitude, radiusMeters);
    }
}
