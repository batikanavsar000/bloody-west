package com.bloodywest.exception;

/**
 * Exception: thrown when an order would take a product's stock below zero (see OrderService).
 */
public class InsufficientStockException extends RuntimeException {

    public InsufficientStockException(String message) {
        super(message);
    }
}
