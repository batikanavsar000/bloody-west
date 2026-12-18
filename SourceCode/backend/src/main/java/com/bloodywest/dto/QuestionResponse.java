package com.bloodywest.dto;

import java.time.Instant;

/**
 * DTO: a product Q&A entry, answered or not, shown on the product page and the Backstage tab.
 */
public record QuestionResponse(
        Long id,
        Long productId,
        String productName,
        String askerName,
        String questionText,
        String answerText,
        String answeredBy,
        Instant createdAt,
        Instant answeredAt
) {
}
