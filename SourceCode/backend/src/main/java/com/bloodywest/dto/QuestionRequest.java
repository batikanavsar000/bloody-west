package com.bloodywest.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * DTO: request body for a customer asking a product question ("Ask the Sheriff").
 */
public record QuestionRequest(
        @NotBlank(message = "Question cannot be empty") String questionText
) {
}
