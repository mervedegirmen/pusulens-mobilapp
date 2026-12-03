package com.pusulens.backend.service;

import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.dto.RouteRequest;
import com.pusulens.backend.dto.RouteResponse;
import com.pusulens.backend.dto.RouteStopResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class RouteService {

    private static final int SEARCH_RADIUS_METERS = 5000;
    private static final int VISIT_MINUTES = 40;

    private final PlaceService placeService;
    private final GeoapifyRoutingService routingService;

    public RouteService(
            PlaceService placeService,
            GeoapifyRoutingService routingService) {

        this.placeService = placeService;
        this.routingService = routingService;
    }

    public RouteResponse generateRoute(RouteRequest request) {

        List<PlaceResponse> candidates =
                placeService.getNearbyPlaces(
                        request.latitude(),
                        request.longitude(),
                        SEARCH_RADIUS_METERS,
                        request.interests()
                );

        List<RouteStopResponse> stops = new ArrayList<>();
        Set<String> visited = new HashSet<>();

        double currentLat = request.latitude();
        double currentLon = request.longitude();

        int totalVisit = 0;
        int totalTravel = 0;

        while (true) {

            final double lat = currentLat;
            final double lon = currentLon;

            List<PlaceResponse> sorted = candidates.stream()
                    .filter(place -> !visited.contains(place.placeId()))
                    .sorted(Comparator.comparingDouble(place ->
                            distanceMeters(
                                    lat, lon,
                                    place.latitude(),
                                    place.longitude()
                            )))
                    .toList();

            PlaceResponse selected = null;
            int selectedTravel = 0;

            for (PlaceResponse place : sorted) {

                int travelMinutes;

                try {
                    travelMinutes = routingService.getWalkingMinutes(
                            currentLat,
                            currentLon,
                            place.latitude(),
                            place.longitude()
                    );
                } catch (Exception e) {
                    // Rota bulunamayan duragi atla.
                    continue;
                }

                int projectedTotal =
                        totalVisit + totalTravel
                                + travelMinutes + VISIT_MINUTES;

                if (projectedTotal <= request.durationMinutes()) {
                    selected = place;
                    selectedTravel = travelMinutes;
                    break;
                }
            }

            if (selected == null) {
                break;
            }

            stops.add(new RouteStopResponse(
                    selected.placeId(),
                    selected.name(),
                    selected.address(),
                    selected.latitude(),
                    selected.longitude(),
                    VISIT_MINUTES,
                    selectedTravel
            ));

            visited.add(selected.placeId());

            totalVisit += VISIT_MINUTES;
            totalTravel += selectedTravel;

            currentLat = selected.latitude();
            currentLon = selected.longitude();
        }

        return new RouteResponse(
                stops,
                totalVisit,
                totalTravel,
                totalVisit + totalTravel,
                request.durationMinutes()
        );
    }

    private double distanceMeters(
            double lat1, double lon1,
            double lat2, double lon2) {

        double earthRadius = 6371000;

        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);

        double a = Math.pow(Math.sin(dLat / 2), 2)
                + Math.cos(Math.toRadians(lat1))
                * Math.cos(Math.toRadians(lat2))
                * Math.pow(Math.sin(dLon / 2), 2);

        return 2 * earthRadius
                * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
}
