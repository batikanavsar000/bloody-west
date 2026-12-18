package com.bloodywest.dto;

import java.math.BigDecimal;

/**
 * DTO: product shape returned to the frontend everywhere products are listed or shown.
 */
public record ProductResponse(
        Long id,
        String name,
        String description,
        BigDecimal price,
        BigDecimal oldPrice,
        int stock,
        String condition,
        boolean secondHand,
        String imageUrl,
        String cutoutUrl,
        boolean featured,
        String subtype,
        CategoryResponse category
) {
}
