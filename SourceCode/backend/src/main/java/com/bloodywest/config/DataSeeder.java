package com.bloodywest.config;

import com.bloodywest.entity.Category;
import com.bloodywest.entity.Product;
import com.bloodywest.entity.enums.ProductCondition;
import com.bloodywest.repository.CategoryRepository;
import com.bloodywest.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

/**
 * Config layer: runs once on startup, and only if the products table is empty, loading
 * seed/seed-products.json so a fresh database isn't blank for grading or local development.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final JsonMapper objectMapper = new JsonMapper();

    public DataSeeder(CategoryRepository categoryRepository, ProductRepository productRepository) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (productRepository.count() > 0) {
            return;
        }

        JsonNode root = objectMapper.readTree(new ClassPathResource("seed/seed-products.json").getInputStream());

        Map<String, Category> categoriesBySlug = new HashMap<>();
        for (JsonNode node : root.get("categories")) {
            String slug = node.get("slug").asText();
            Category category = categoryRepository.findBySlug(slug).orElseGet(Category::new);
            category.setName(node.get("name").asText());
            category.setSlug(slug);
            category.setDescription(node.get("description").asText());
            category.setHeadline(node.hasNonNull("headline") ? node.get("headline").asText() : null);
            category.setTagline(node.hasNonNull("tagline") ? node.get("tagline").asText() : null);
            category.setPromoText(node.hasNonNull("promoText") ? node.get("promoText").asText() : null);
            category.setDisplayOrder(node.hasNonNull("displayOrder") ? node.get("displayOrder").asInt() : 0);
            categoriesBySlug.put(slug, categoryRepository.save(category));
        }

        for (JsonNode node : root.get("products")) {
            Product product = new Product();
            product.setName(node.get("name").asText());
            product.setCategory(categoriesBySlug.get(node.get("categorySlug").asText()));
            product.setPrice(new BigDecimal(node.get("price").asText()));
            product.setOldPrice(node.hasNonNull("oldPrice") ? new BigDecimal(node.get("oldPrice").asText()) : null);
            product.setCondition(ProductCondition.valueOf(node.get("condition").asText()));
            product.setStock(node.get("stock").asInt());
            product.setImageUrl(node.get("imageUrl").asText());
            product.setCutoutUrl(node.hasNonNull("cutoutUrl") ? node.get("cutoutUrl").asText() : null);
            product.setFeatured(node.get("featured").asBoolean());
            product.setDescription(node.get("description").asText());
            product.setSubtype(node.hasNonNull("subtype") ? node.get("subtype").asText() : null);
            productRepository.save(product);
        }
    }
}
