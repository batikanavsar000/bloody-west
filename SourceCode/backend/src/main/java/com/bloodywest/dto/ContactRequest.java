package com.bloodywest.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/**
 * DTO: request body for the public contact form.
 */
public record ContactRequest(
        @NotBlank(message = "Name is required") String name,
        @NotBlank(message = "Email is required") @Email(message = "Email must be valid") String email,
        @NotBlank(message = "Subject is required") String subject,
        @NotBlank(message = "Message is required") String message
) {
}
