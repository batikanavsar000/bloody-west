package com.bloodywest.dto;

import java.time.Instant;

/**
 * DTO: a contact-form message as shown in the Backstage admin Messages tab.
 */
public record ContactMessageResponse(
        Long id,
        String name,
        String email,
        String subject,
        String message,
        String replyText,
        Instant createdAt,
        Instant repliedAt
) {
}
