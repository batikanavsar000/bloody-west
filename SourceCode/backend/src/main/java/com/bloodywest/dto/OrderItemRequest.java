package com.bloodywest.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

/**
 * DTO: one cart line (product id + quantity) inside a CreateOrderRequest. There is no price
 * field here - the price is never taken from the client, see OrderService.
 */
public record OrderItemRequest(
        @NotNull(message = "Product id is required") Long productId,
        @Positive(message = "Quantity must be at least 1") int quantity
) {
}
