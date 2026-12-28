package com.cisco.dto;

import com.cisco.model.Product;

public record ProductResponse(Long id, String title, Double price, Integer quantity) {

    public static ProductResponse from(Product product) {
        return new ProductResponse(product.getId(), product.getTitle(), product.getPrice(), product.getQuantity());
    }
}
