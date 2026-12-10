package com.pusulens.backend.service;

import com.pusulens.backend.dto.PlaceResponse;
import com.pusulens.backend.entity.Favorite;
import com.pusulens.backend.entity.User;
import com.pusulens.backend.repository.FavoriteRepository;
import com.pusulens.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;

    public FavoriteService(FavoriteRepository favoriteRepository,
                           UserRepository userRepository) {
        this.favoriteRepository = favoriteRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<Favorite> list(Long userId) {
        return favoriteRepository.findByUser_IdOrderByCreatedAtDesc(userId);
    }

    @Transactional
    public Favorite add(Long userId, PlaceResponse place) {
        if (place == null
                || place.placeId() == null || place.placeId().isBlank()
                || place.placeId().length() > 255
                || place.name() == null || place.name().isBlank()
                || place.name().length() > 255
                || (place.address() != null && place.address().length() > 500)
                || !Double.isFinite(place.latitude())
                || !Double.isFinite(place.longitude())
                || Math.abs(place.latitude()) > 90
                || Math.abs(place.longitude()) > 180) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Gecersiz yer bilgisi");
        }

        if (favoriteRepository.existsByUser_IdAndPlaceId(
                userId, place.placeId())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Yer zaten favorilerde");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Kullanici bulunamadi"));

        Favorite favorite = new Favorite(
                user, place.placeId(), place.name(),
                place.address(), place.latitude(), place.longitude());

        return favoriteRepository.saveAndFlush(favorite);
    }

    @Transactional
    public void delete(Long userId, Long favoriteId) {
        Favorite favorite = favoriteRepository
                .findByIdAndUser_Id(favoriteId, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Favori bulunamadi"));

        favoriteRepository.delete(favorite);
    }
}
