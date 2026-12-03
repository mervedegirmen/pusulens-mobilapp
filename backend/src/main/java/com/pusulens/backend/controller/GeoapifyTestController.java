
package com.pusulens.backend.controller;

import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.service.GeoapifyService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class GeoapifyTestController {

    private final GeoapifyService geoapifyService;

    public GeoapifyTestController(GeoapifyService geoapifyService) {
        this.geoapifyService = geoapifyService;
    }

    // Geoapify'dan gelen ham JSON
    @GetMapping(
            value = "/api/geoapify/test",
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public String testGeoapify() {
        return geoapifyService.getSultanahmetPlaces();
    }

    // Pusulens icin sadelestirilmis veriler
    @GetMapping("/api/geoapify/test/places")
    public List<PlaceResponse> getPlaces() {
        return geoapifyService.getSultanahmetPlaceResponses();
    }
}
