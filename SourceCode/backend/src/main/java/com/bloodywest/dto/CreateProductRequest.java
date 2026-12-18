package com.bloodywest.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

/**
 * DTO: request body for an admin adding a new product. The @NotBlank/@Min annotations are
 * the server's own validation - it never trusts the frontend form's validation alone.
 */
public record CreateProductRequest(
        @NotBlank(message = "Name is required") String name,
        @NotBlank(message = "Category is required") String categorySlug,
        @NotNull(message = "Price is required") @DecimalMin(value = "0.0", inclusive = false, message = "Price must be positive") BigDecimal price,
        BigDecimal oldPrice,
        @NotNull(message = "Stock is required") @Min(value = 0, message = "Stock cannot be negative") Integer stock,
        @NotBlank(message = "Condition is required") String condition,
        String imageUrl,
        String cutoutUrl,
        String description,
        Boolean featured,
        String subtype
) {
}
