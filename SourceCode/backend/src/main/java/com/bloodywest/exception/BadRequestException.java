package com.bloodywest.exception;

/**
 * Exception: a 400-level error for invalid input not already covered by bean validation
 * (see GlobalExceptionHandler).
 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}
