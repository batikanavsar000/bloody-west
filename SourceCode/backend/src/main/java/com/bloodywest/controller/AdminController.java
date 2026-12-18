package com.bloodywest.controller;

import com.bloodywest.dto.AnswerRequest;
import com.bloodywest.dto.ContactMessageResponse;
import com.bloodywest.dto.CreateProductRequest;
import com.bloodywest.dto.ProductResponse;
import com.bloodywest.dto.QuestionResponse;
import com.bloodywest.dto.ReplyRequest;
import com.bloodywest.dto.UpdateStockRequest;
import com.bloodywest.entity.User;
import com.bloodywest.service.ContactService;
import com.bloodywest.service.ProductService;
import com.bloodywest.service.QuestionService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * Controller (REST) layer: admin-only endpoints for managing products, Q&A and contact
 * messages. Spring Security enforces ROLE_ADMIN for the whole /api/admin/** path (see
 * SecurityConfig) - this class does not re-check the role itself.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final ProductService productService;
    private final QuestionService questionService;
    private final ContactService contactService;

    public AdminController(ProductService productService, QuestionService questionService, ContactService contactService) {
        this.productService = productService;
        this.questionService = questionService;
        this.contactService = contactService;
    }

    @GetMapping("/products")
    public List<ProductResponse> getAllProducts() {
        return productService.findAllForAdmin();
    }

    @PostMapping("/products")
    public ProductResponse createProduct(@Valid @RequestBody CreateProductRequest request) {
        return productService.create(request);
    }

    @PatchMapping("/products/{id}/stock")
    public ProductResponse updateStock(@PathVariable Long id, @Valid @RequestBody UpdateStockRequest request) {
        return productService.updateStock(id, request.stock());
    }

    @GetMapping("/questions")
    public List<QuestionResponse> getQuestions(@RequestParam(required = false) String status) {
        return questionService.findForAdmin(status);
    }

    @PutMapping("/questions/{id}/answer")
    public QuestionResponse answerQuestion(
            @PathVariable Long id,
            @Valid @RequestBody AnswerRequest request,
            @AuthenticationPrincipal User admin
    ) {
        return questionService.answer(id, request.answerText(), admin.getEmail());
    }

    @GetMapping("/messages")
    public List<ContactMessageResponse> getMessages(@RequestParam(required = false) String status) {
        return contactService.findForAdmin(status);
    }

    @PutMapping("/messages/{id}/reply")
    public ContactMessageResponse replyMessage(@PathVariable Long id, @Valid @RequestBody ReplyRequest request) {
        return contactService.reply(id, request.replyText());
    }
}
