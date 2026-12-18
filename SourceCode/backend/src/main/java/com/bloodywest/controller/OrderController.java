package com.bloodywest.controller;

import com.bloodywest.dto.CreateOrderRequest;
import com.bloodywest.dto.OrderResponse;
import com.bloodywest.entity.User;
import com.bloodywest.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Controller (REST) layer: checkout and order-history endpoints for the signed-in user.
 * Every endpoint here requires authentication (see SecurityConfig).
 */
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public OrderResponse create(@Valid @RequestBody CreateOrderRequest request, @AuthenticationPrincipal User user) {
        return orderService.createOrder(user, request);
    }

    @GetMapping("/me")
    public List<OrderResponse> getMyOrders(@AuthenticationPrincipal User user) {
        return orderService.findOrdersForUser(user);
    }
}
