package com.bloodywest.repository;

import com.bloodywest.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Repository (Spring Data JPA): database access for order line items. No custom queries -
 * items are always loaded through their parent Order.
 */
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}
