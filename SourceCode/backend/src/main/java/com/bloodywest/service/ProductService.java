package com.bloodywest.service;

import com.bloodywest.dto.CreateProductRequest;
import com.bloodywest.dto.ProductResponse;
import com.bloodywest.entity.Category;
import com.bloodywest.entity.Product;
import com.bloodywest.entity.enums.ProductCondition;
import com.bloodywest.exception.BadRequestException;
import com.bloodywest.exception.ResourceNotFoundException;
import com.bloodywest.repository.ProductRepository;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service layer: product search/filter/CRUD business logic. Prices shown to customers
 * always come straight from this entity - an admin can set them via CreateProductRequest,
 * but a shopper's checkout request can never change them (see OrderService).
 */
@Service
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryService categoryService;

    public ProductService(ProductRepository productRepository, CategoryService categoryService) {
        this.productRepository = productRepository;
        this.categoryService = categoryService;
    }

    public List<ProductResponse> search(String categorySlug, String condition, String q, String sort, String subtype) {
        Specification<Product> spec = (root, query, cb) -> cb.conjunction();

        if (categorySlug != null && !categorySlug.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("category").get("slug"), categorySlug));
        }
        if (subtype != null && !subtype.isBlank()) {
            spec = spec.and((root, query, cb) -> cb.equal(root.get("subtype"), subtype));
        }
        if (condition != null && !condition.isBlank()) {
            if (condition.equalsIgnoreCase("new")) {
                spec = spec.and((root, query, cb) -> cb.equal(root.get("condition"), ProductCondition.NEW));
            } else if (condition.equalsIgnoreCase("used")) {
                spec = spec.and((root, query, cb) -> cb.notEqual(root.get("condition"), ProductCondition.NEW));
            }
        }
        if (q != null && !q.isBlank()) {
            String pattern = "%" + q.toLowerCase() + "%";
            spec = spec.and((root, query, cb) -> cb.like(cb.lower(root.get("name")), pattern));
        }

        Sort jpaSort = switch (sort == null ? "" : sort) {
            case "price_asc" -> Sort.by(Sort.Direction.ASC, "price");
            case "price_desc" -> Sort.by(Sort.Direction.DESC, "price");
            default -> Sort.by(Sort.Direction.DESC, "createdAt");
        };

        return productRepository.findAll(spec, jpaSort).stream()
                .map(this::toResponse)
                .toList();
    }

    public ProductResponse findById(Long id) {
        return toResponse(findEntityById(id));
    }

    public Product findEntityById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    public ProductResponse findFeatured() {
        Product product = productRepository.findFirstByFeaturedTrue()
                .orElseThrow(() -> new ResourceNotFoundException("No featured product set"));
        return toResponse(product);
    }

    @Transactional
    public ProductResponse create(CreateProductRequest request) {
        Category category = categoryService.findEntityBySlug(request.categorySlug());

        ProductCondition condition;
        try {
            condition = ProductCondition.valueOf(request.condition().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new BadRequestException("Invalid condition: " + request.condition());
        }

        Product product = new Product();
        product.setName(request.name());
        product.setCategory(category);
        product.setPrice(request.price());
        product.setOldPrice(request.oldPrice());
        product.setStock(request.stock());
        product.setCondition(condition);
        product.setImageUrl(request.imageUrl());
        product.setCutoutUrl(request.cutoutUrl());
        product.setDescription(request.description());
        product.setFeatured(Boolean.TRUE.equals(request.featured()));
        product.setSubtype(request.subtype());

        return toResponse(productRepository.save(product));
    }

    public List<ProductResponse> findAllForAdmin() {
        return productRepository.findAll(Sort.by(Sort.Direction.ASC, "name")).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public ProductResponse updateStock(Long id, int stock) {
        Product product = findEntityById(id);
        product.setStock(stock);
        return toResponse(productRepository.save(product));
    }

    private ProductResponse toResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getOldPrice(),
                product.getStock(),
                product.getCondition().name(),
                product.getCondition() != ProductCondition.NEW,
                product.getImageUrl(),
                product.getCutoutUrl(),
                product.isFeatured(),
                product.getSubtype(),
                categoryService.toResponse(product.getCategory())
        );
    }
}
