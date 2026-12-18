package com.bloodywest.dto;

import java.time.Instant;
import java.util.Map;

/**
 * DTO: the single JSON error shape every failure path returns (see GlobalExceptionHandler,
 * JsonAuthEntryPoint, JsonAccessDeniedHandler), so the frontend only handles one error format.
 */
public record ErrorResponse(
        Instant timestamp,
        int status,
        String error,
        String message,
        String path,
        Map<String, String> fieldErrors
) {
    public ErrorResponse(int status, String error, String message, String path) {
        this(Instant.now(), status, error, message, path, null);
    }

    public ErrorResponse(int status, String error, String message, String path, Map<String, String> fieldErrors) {
        this(Instant.now(), status, error, message, path, fieldErrors);
    }
}
