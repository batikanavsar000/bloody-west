package com.bloodywest.repository;

import com.bloodywest.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.Optional;

/**
 * Repository (Spring Data JPA): database access for products. Extends
 * JpaSpecificationExecutor so ProductService can build the shop's search/filter query dynamically.
 */
public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {

    Optional<Product> findFirstByFeaturedTrue();
}
