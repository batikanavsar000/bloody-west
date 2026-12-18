package com.bloodywest.service;

import com.bloodywest.dto.CategoryResponse;
import com.bloodywest.entity.Category;
import com.bloodywest.exception.ResourceNotFoundException;
import com.bloodywest.repository.CategoryRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service layer: business logic for categories (currently a thin pass-through to the
 * repository, plus 404 handling).
 */
@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    public List<CategoryResponse> findAll() {
        return categoryRepository.findAll(Sort.by(Sort.Direction.ASC, "displayOrder")).stream()
                .map(this::toResponse)
                .toList();
    }

    public Category findEntityBySlug(String slug) {
        return categoryRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + slug));
    }

    public CategoryResponse findBySlug(String slug) {
        return toResponse(findEntityBySlug(slug));
    }

    public CategoryResponse toResponse(Category category) {
        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getSlug(),
                category.getDescription(),
                category.getBannerImageUrl(),
                category.getHeadline(),
                category.getTagline(),
                category.getPromoText()
        );
    }
}
