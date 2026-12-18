package com.bloodywest.dto;

/**
 * DTO: category shape returned to the frontend (nav bar, category landing pages).
 */
public record CategoryResponse(
        Long id,
        String name,
        String slug,
        String description,
        String bannerImageUrl,
        String headline,
        String tagline,
        String promoText
) {
}
