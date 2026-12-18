package com.bloodywest.dto;

/**
 * DTO: the signed-in user's own profile, including their server-decided role.
 */
public record UserResponse(
        Long id,
        String email,
        String displayName,
        String role
) {
}
