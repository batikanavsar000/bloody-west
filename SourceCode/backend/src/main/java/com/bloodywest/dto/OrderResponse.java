package com.bloodywest.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

/**
 * DTO: a full order as shown on the order-success page and the Orders page.
 */
public record OrderResponse(
        Long id,
        Instant createdAt,
        String status,
        String shippingName,
        String shippingAddress,
        String shippingCity,
        String phone,
        BigDecimal subtotal,
        BigDecimal shippingFee,
        BigDecimal total,
        List<OrderItemResponse> items
) {
}
