package com.bloodywest.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * DTO: request body for an admin answering a product question.
 */
public record AnswerRequest(
        @NotBlank(message = "Answer cannot be empty") String answerText
) {
}
