
package com.pusulens.backend.dto;

import java.util.List;

public record PlaceResponse(
        String placeId,
        String name,
        String address,
        double latitude,
        double longitude,
        List<String> categories
) {
}
