
package com.pusulens.backend.service;

import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.entity.Place;
import com.pusulens.backend.repository.PlaceRepository;
import org.springframework.stereotype.Service;
import java.util.ArrayList;

import java.util.List;

@Service
public class PlaceService {

    private final PlaceRepository placeRepository;
    private final GeoapifyService geoapifyService;

    public PlaceService(
            PlaceRepository placeRepository,
            GeoapifyService geoapifyService) {

        this.placeRepository = placeRepository;
        this.geoapifyService = geoapifyService;
    }

    // MySQL'de bulunan yerler
    public List<Place> getAllPlaces() {
        return placeRepository.findAll();
    }

    // Kullanıcının konumuna yakın yerler

    public List<PlaceResponse> getNearbyPlaces(
            double latitude,
            double longitude,
            int radiusMeters) {

        List<PlaceResponse> results =
                geoapifyService.getPlaceResponsesAround(
                        latitude, longitude, radiusMeters);

        List<PlaceResponse> uniquePlaces = new ArrayList<>();

        for (PlaceResponse place : results) {

            boolean duplicate = uniquePlaces.stream()
                    .anyMatch(existing ->
                            existing.name().trim()
                                    .equalsIgnoreCase(place.name().trim())

                                    && Math.abs(
                                    existing.latitude() - place.latitude()
                            ) < 0.0005

                                    && Math.abs(
                                    existing.longitude() - place.longitude()
                            ) < 0.0005
                    );

            if (!duplicate) {
                uniquePlaces.add(place);
            }
        }

        return uniquePlaces;
    }

}
