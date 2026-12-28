package com.cisco.service;

import com.cisco.dto.ProductRequest;
import com.cisco.dto.ProductResponse;

import java.util.List;

public interface ProductService {
    ProductResponse save(ProductRequest request);

    ProductResponse updateById(Long id, ProductRequest request);

    List<ProductResponse> findAll();

    ProductResponse findById(Long id);

    void deleteById(Long id);
}
