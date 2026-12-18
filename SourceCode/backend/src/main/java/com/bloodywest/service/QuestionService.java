package com.bloodywest.service;

import com.bloodywest.dto.QuestionResponse;
import com.bloodywest.entity.Product;
import com.bloodywest.entity.ProductQuestion;
import com.bloodywest.entity.User;
import com.bloodywest.exception.ResourceNotFoundException;
import com.bloodywest.repository.ProductQuestionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

/**
 * Service layer: business logic for product Q&A ("Ask the Sheriff"), including the
 * Backstage admin answer flow.
 */
@Service
@Transactional(readOnly = true)
public class QuestionService {

    private final ProductQuestionRepository questionRepository;
    private final ProductService productService;

    public QuestionService(ProductQuestionRepository questionRepository, ProductService productService) {
        this.questionRepository = questionRepository;
        this.productService = productService;
    }

    public List<QuestionResponse> findByProduct(Long productId) {
        Product product = productService.findEntityById(productId);
        return questionRepository.findByProductOrderByCreatedAtDesc(product).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public QuestionResponse ask(Long productId, User asker, String questionText) {
        Product product = productService.findEntityById(productId);

        ProductQuestion question = new ProductQuestion();
        question.setProduct(product);
        question.setUser(asker);
        question.setQuestionText(questionText);

        return toResponse(questionRepository.save(question));
    }

    public List<QuestionResponse> findForAdmin(String status) {
        List<ProductQuestion> questions = "unanswered".equalsIgnoreCase(status)
                ? questionRepository.findByAnswerTextIsNullOrderByCreatedAtDesc()
                : questionRepository.findAllByOrderByCreatedAtDesc();

        return questions.stream().map(this::toResponse).toList();
    }

    @Transactional
    public QuestionResponse answer(Long questionId, String answerText, String answeredBy) {
        ProductQuestion question = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Question not found: " + questionId));

        question.setAnswerText(answerText);
        question.setAnsweredBy(answeredBy);
        question.setAnsweredAt(Instant.now());

        return toResponse(questionRepository.save(question));
    }

    private QuestionResponse toResponse(ProductQuestion question) {
        return new QuestionResponse(
                question.getId(),
                question.getProduct().getId(),
                question.getProduct().getName(),
                question.getUser().getDisplayName(),
                question.getQuestionText(),
                question.getAnswerText(),
                question.getAnsweredBy(),
                question.getCreatedAt(),
                question.getAnsweredAt()
        );
    }
}
