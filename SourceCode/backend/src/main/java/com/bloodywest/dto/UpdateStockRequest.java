package com.bloodywest.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

/**
 * DTO: request body for an admin updating a product's stock count.
 */
public record UpdateStockRequest(
        @NotNull(message = "Stock is required") @Min(value = 0, message = "Stock cannot be negative") Integer stock
) {
}
