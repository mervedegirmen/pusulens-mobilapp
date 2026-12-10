package com.pusulens.backend.service;

import tools.jackson.core.JacksonException;
import tools.jackson.databind.ObjectMapper;
import com.pusulens.backend.dto.*;
import com.pusulens.backend.entity.SavedRoute;
import com.pusulens.backend.entity.User;
import com.pusulens.backend.repository.SavedRouteRepository;
import com.pusulens.backend.repository.UserRepository;
import jakarta.persistence.EntityManager;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class SavedRouteService {

    private final SavedRouteRepository repository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper;
    private final EntityManager entityManager;

    public SavedRouteService(
            SavedRouteRepository repository,
            UserRepository userRepository,
            ObjectMapper objectMapper, EntityManager entityManager) {
        this.repository = repository;
        this.userRepository = userRepository;
        this.objectMapper = objectMapper;
        this.entityManager = entityManager;
    }

    @Transactional
    public SavedRouteResponse save(Long userId, SaveRouteRequest request) {
        if (request == null || request.name() == null
                || request.name().isBlank()
                || request.name().length() > 150
                || request.route() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Gecersiz rota bilgisi");
        }

        RouteResponse route = request.route();

        if (route.stops() == null || route.stops().isEmpty()
                || route.stops().size() > 100
                || route.requestedDurationMinutes() < 60
                || route.requestedDurationMinutes() > 720
                || route.totalVisitMinutes() < 0
                || route.totalTravelMinutes() < 0
                || route.totalDurationMinutes() < 0
                || route.totalDurationMinutes()
                    != route.totalVisitMinutes() + route.totalTravelMinutes()
                || route.totalDurationMinutes()
                    > route.requestedDurationMinutes()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Gecersiz rota suresi");
        }

        for (RouteStopResponse stop : route.stops()) {
            if (stop == null
                    || stop.placeId() == null || stop.placeId().isBlank()
                    || stop.name() == null || stop.name().isBlank()
                    || !Double.isFinite(stop.latitude())
                    || !Double.isFinite(stop.longitude())
                    || Math.abs(stop.latitude()) > 90
                    || Math.abs(stop.longitude()) > 180
                    || stop.visitMinutes() < 0
                    || stop.travelMinutesFromPrevious() < 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Gecersiz rota duragi");
            }
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Kullanici bulunamadi"));

        try {
            String json = objectMapper.writeValueAsString(route);
            SavedRoute saved = repository.saveAndFlush(
                    new SavedRoute(user, request.name().trim(), json));

            entityManager.refresh(saved);
return toResponse(saved);
        } catch (JacksonException e) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Rota JSON hatasi", e);
        }
    }

    @Transactional(readOnly = true)
    public List<SavedRouteResponse> list(Long userId) {
        return repository.findByUser_IdOrderByCreatedAtDesc(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public void delete(Long userId, Long routeId) {
        SavedRoute saved = repository.findByIdAndUser_Id(routeId, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Kayitli rota bulunamadi"));

        repository.delete(saved);
    }

    private SavedRouteResponse toResponse(SavedRoute saved) {
        try {
            RouteResponse route = objectMapper.readValue(
                    saved.getRouteData(), RouteResponse.class);

            return new SavedRouteResponse(
                    saved.getId(),
                    saved.getName(),
                    route,
                    saved.getCreatedAt());
        } catch (JacksonException e) {
            throw new IllegalStateException(
                    "Kayitli rota okunamadi", e);
        }
    }
}