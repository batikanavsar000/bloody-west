package com.bloodywest.dto;

import jakarta.validation.constraints.NotBlank;

/**
 * DTO: request body for an admin replying to a contact message.
 */
public record ReplyRequest(
        @NotBlank(message = "Reply cannot be empty") String replyText
) {
}
