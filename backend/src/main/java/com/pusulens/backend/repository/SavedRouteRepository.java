package com.pusulens.backend.repository;

import com.pusulens.backend.entity.SavedRoute;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SavedRouteRepository extends JpaRepository<SavedRoute, Long> {

    List<SavedRoute> findByUser_IdOrderByCreatedAtDesc(Long userId);

    Optional<SavedRoute> findByIdAndUser_Id(Long id, Long userId);
}