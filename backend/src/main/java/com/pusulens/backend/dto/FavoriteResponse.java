package com.pusulens.backend.dto;

import com.pusulens.backend.entity.Favorite;
import java.time.LocalDateTime;

public record FavoriteResponse(
        Long id,
        String placeId,
        String name,
        String address,
        double latitude,
        double longitude,
        LocalDateTime createdAt
) {
    public static FavoriteResponse from(Favorite favorite) {
        return new FavoriteResponse(
                favorite.getId(),
                favorite.getPlaceId(),
                favorite.getName(),
                favorite.getAddress(),
                favorite.getLatitude(),
                favorite.getLongitude(),
                favorite.getCreatedAt()
        );
    }
}
