package com.bloodywest.controller;

import com.bloodywest.dto.ProductResponse;
import com.bloodywest.dto.QuestionRequest;
import com.bloodywest.dto.QuestionResponse;
import com.bloodywest.entity.User;
import com.bloodywest.service.ProductService;
import com.bloodywest.service.QuestionService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Controller (REST) layer: public product browsing/search/detail endpoints, plus the
 * "Ask the Sheriff" question endpoint for signed-in users.
 */
@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    private final QuestionService questionService;

    public ProductController(ProductService productService, QuestionService questionService) {
        this.productService = productService;
        this.questionService = questionService;
    }

    @GetMapping
    public List<ProductResponse> search(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String condition,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String subtype
    ) {
        return productService.search(category, condition, q, sort, subtype);
    }

    @GetMapping("/featured")
    public ProductResponse getFeatured() {
        return productService.findFeatured();
    }

    @GetMapping("/{id}")
    public ProductResponse getById(@PathVariable Long id) {
        return productService.findById(id);
    }

    @GetMapping("/{id}/questions")
    public List<QuestionResponse> getQuestions(@PathVariable Long id) {
        return questionService.findByProduct(id);
    }

    @PostMapping("/{id}/questions")
    public QuestionResponse ask(
            @PathVariable Long id,
            @Valid @RequestBody QuestionRequest request,
            @AuthenticationPrincipal User asker
    ) {
        return questionService.ask(id, asker, request.questionText());
    }
}
