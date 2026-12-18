package com.bloodywest.repository;

import com.bloodywest.entity.Product;
import com.bloodywest.entity.ProductQuestion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * Repository (Spring Data JPA): database access for product Q&A, with helpers for one
 * product's questions and the Backstage admin "unanswered" filter.
 */
public interface ProductQuestionRepository extends JpaRepository<ProductQuestion, Long> {

    List<ProductQuestion> findByProductOrderByCreatedAtDesc(Product product);

    List<ProductQuestion> findByAnswerTextIsNullOrderByCreatedAtDesc();

    List<ProductQuestion> findAllByOrderByCreatedAtDesc();
}
