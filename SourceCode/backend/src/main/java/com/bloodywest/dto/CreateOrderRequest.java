package com.bloodywest.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

/**
 * DTO: checkout request body - the cart items and shipping details the customer submits.
 */
public record CreateOrderRequest(
        @NotEmpty(message = "Cart cannot be empty") @Valid List<OrderItemRequest> items,
        @NotBlank(message = "Shipping name is required") String shippingName,
        @NotBlank(message = "Shipping address is required") String shippingAddress,
        @NotBlank(message = "Shipping city is required") String shippingCity,
        @NotBlank(message = "Phone is required") String phone
) {
}
