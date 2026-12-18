package com.bloodywest.exception;

/**
 * Exception: a 404-level error for "no row with this id" lookups (see GlobalExceptionHandler).
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
