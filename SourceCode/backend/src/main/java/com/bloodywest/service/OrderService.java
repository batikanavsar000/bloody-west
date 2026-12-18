package com.bloodywest.service;

import com.bloodywest.dto.CreateOrderRequest;
import com.bloodywest.dto.OrderItemRequest;
import com.bloodywest.dto.OrderItemResponse;
import com.bloodywest.dto.OrderResponse;
import com.bloodywest.entity.Order;
import com.bloodywest.entity.OrderItem;
import com.bloodywest.entity.Product;
import com.bloodywest.entity.User;
import com.bloodywest.exception.InsufficientStockException;
import com.bloodywest.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

/**
 * Service layer: checkout business logic. Prices and stock always come from the Product
 * entity in the database, never from the client's request, and the stock check + decrement
 * happen inside the same @Transactional method as order creation so two near-simultaneous
 * orders can't both oversell the last item.
 */
@Service
public class OrderService {

    private static final BigDecimal FREE_SHIPPING_THRESHOLD = new BigDecimal("500");
    private static final BigDecimal SHIPPING_FEE = new BigDecimal("79");

    private final OrderRepository orderRepository;
    private final ProductService productService;

    public OrderService(OrderRepository orderRepository, ProductService productService) {
        this.orderRepository = orderRepository;
        this.productService = productService;
    }

    @Transactional
    public OrderResponse createOrder(User user, CreateOrderRequest request) {
        Order order = new Order();
        order.setUser(user);
        order.setShippingName(request.shippingName());
        order.setShippingAddress(request.shippingAddress());
        order.setShippingCity(request.shippingCity());
        order.setPhone(request.phone());

        BigDecimal subtotal = BigDecimal.ZERO;

        // The request only carries a product id and quantity - price and stock are always
        // read fresh from the Product row here, never from anything the client sent.
        for (OrderItemRequest itemRequest : request.items()) {
            Product product = productService.findEntityById(itemRequest.productId());

            if (product.getStock() < itemRequest.quantity()) {
                throw new InsufficientStockException(
                        "Not enough stock for \"" + product.getName() + "\": only " + product.getStock() + " left.");
            }

            product.setStock(product.getStock() - itemRequest.quantity());

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(itemRequest.quantity()));
            subtotal = subtotal.add(lineTotal);

            OrderItem orderItem = new OrderItem();
            orderItem.setProduct(product);
            orderItem.setProductName(product.getName());
            orderItem.setUnitPrice(product.getPrice());
            orderItem.setQuantity(itemRequest.quantity());
            orderItem.setLineTotal(lineTotal);
            order.addItem(orderItem);
        }

        BigDecimal shippingFee = subtotal.compareTo(FREE_SHIPPING_THRESHOLD) >= 0 ? BigDecimal.ZERO : SHIPPING_FEE;

        order.setSubtotal(subtotal);
        order.setShippingFee(shippingFee);
        order.setTotal(subtotal.add(shippingFee));

        return toResponse(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> findOrdersForUser(User user) {
        return orderRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(this::toResponse)
                .toList();
    }

    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream()
                .map(item -> new OrderItemResponse(
                        item.getProduct().getId(),
                        item.getProductName(),
                        item.getUnitPrice(),
                        item.getQuantity(),
                        item.getLineTotal()))
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getCreatedAt(),
                order.getStatus().name(),
                order.getShippingName(),
                order.getShippingAddress(),
                order.getShippingCity(),
                order.getPhone(),
                order.getSubtotal(),
                order.getShippingFee(),
                order.getTotal(),
                items
        );
    }
}
