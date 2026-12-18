package com.bloodywest.repository;

import com.bloodywest.entity.Order;
import com.bloodywest.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Repository (Spring Data JPA): database access for orders, including a signed-in user's
 * own order history.
 */
public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUserOrderByCreatedAtDesc(User user);
}
