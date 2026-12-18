package com.bloodywest.repository;

import com.bloodywest.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

/**
 * Repository (Spring Data JPA): database access for categories; findBySlug backs the
 * category landing pages.
 */
public interface CategoryRepository extends JpaRepository<Category, Long> {

    Optional<Category> findBySlug(String slug);
}
