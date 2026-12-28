package com.cisco.service.impl;

import com.cisco.dto.ProductRequest;
import com.cisco.dto.ProductResponse;
import com.cisco.exception.ProductNotFoundException;
import com.cisco.model.Product;
import com.cisco.repository.ProductRepository;
import com.cisco.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    @Override
    @Transactional
    public ProductResponse save(ProductRequest request) {
        Product product = new Product();
        copy(request, product);
        return ProductResponse.from(productRepository.save(product));
    }

    @Override
    @Transactional
    public ProductResponse updateById(Long id, ProductRequest request) {
        Product product = findEntity(id);
        copy(request, product);
        return ProductResponse.from(productRepository.save(product));
    }

    @Override
    public List<ProductResponse> findAll() {
        return productRepository.findAll().stream().map(ProductResponse::from).toList();
    }

    @Override
    public ProductResponse findById(Long id) {
        return ProductResponse.from(findEntity(id));
    }

    @Override
    @Transactional
    public void deleteById(Long id) {
        productRepository.delete(findEntity(id));
    }

    private Product findEntity(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ProductNotFoundException(id));
    }

    private void copy(ProductRequest request, Product product) {
        product.setTitle(request.title().trim());
        product.setPrice(request.price());
        product.setQuantity(request.quantity());
    }

}
