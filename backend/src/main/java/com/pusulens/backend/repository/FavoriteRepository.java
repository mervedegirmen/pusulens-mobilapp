package com.pusulens.backend.repository;

import com.pusulens.backend.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    List<Favorite> findByUser_IdOrderByCreatedAtDesc(Long userId);

    boolean existsByUser_IdAndPlaceId(Long userId, String placeId);

    Optional<Favorite> findByIdAndUser_Id(Long id, Long userId);
}
