package com.bloodywest.dto;

import java.math.BigDecimal;

/**
 * DTO: one line item inside an OrderResponse, with the price actually charged at order time.
 */
public record OrderItemResponse(
        Long productId,
        String productName,
        BigDecimal unitPrice,
        int quantity,
        BigDecimal lineTotal
) {
}
