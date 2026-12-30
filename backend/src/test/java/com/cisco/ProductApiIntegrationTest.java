package com.cisco;

import com.cisco.config.ProductDataInitializer;
import com.cisco.model.Product;
import com.cisco.repository.ProductRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.containsInAnyOrder;
import static org.hamcrest.Matchers.hasSize;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProductApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private ObjectMapper objectMapper;
    @Autowired
    private ProductRepository repository;
    @Autowired
    private ProductDataInitializer initializer;

    @BeforeEach
    void cleanDatabase() {
        repository.deleteAll();
    }

    @Test
    void createsProductAndReturnsGeneratedId() throws Exception {
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("title", "Teclado Mecánico", "price", 89.50, "quantity", 12))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.title").value("Teclado Mecánico"))
                .andExpect(jsonPath("$.price").value(89.5))
                .andExpect(jsonPath("$.quantity").value(12));

        Product saved = repository.findAll().get(0);
        assertEquals("Teclado Mecánico", saved.getTitle());
        assertEquals(12, saved.getQuantity());
    }

    @Test
    void listsAndRetrievesProducts() throws Exception {
        Product kindle = repository.save(new Product(null, "Amazon Kindle", 450.0, 50));
        repository.save(new Product(null, "Apple iPad", 950.0, 100));

        mockMvc.perform(get("/api/products"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[*].title", containsInAnyOrder("Amazon Kindle", "Apple iPad")));

        mockMvc.perform(get("/api/products/{id}", kindle.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(kindle.getId()))
                .andExpect(jsonPath("$.title").value("Amazon Kindle"))
                .andExpect(jsonPath("$.quantity").value(50));
    }

    @Test
    void updatesProductWithoutChangingItsId() throws Exception {
        Product original = repository.save(new Product(null, "Teclado", 89.50, 12));

        mockMvc.perform(put("/api/products/{id}", original.getId())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("title", "  Teclado RGB  ", "price", 79.90, "quantity", 10))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(original.getId()))
                .andExpect(jsonPath("$.title").value("Teclado RGB"))
                .andExpect(jsonPath("$.price").value(79.9))
                .andExpect(jsonPath("$.quantity").value(10));

        Product updated = repository.findById(original.getId()).orElseThrow();
        assertEquals("Teclado RGB", updated.getTitle());
        assertEquals(79.90, updated.getPrice());
    }

    @Test
    void deletesProductById() throws Exception {
        Product product = repository.save(new Product(null, "Monitor", 250.0, 5));

        mockMvc.perform(delete("/api/products/{id}", product.getId()))
                .andExpect(status().isNoContent());

        assertFalse(repository.existsById(product.getId()));
    }

    @Test
    void missingProductReturnsNotFoundForEveryOperation() throws Exception {
        mockMvc.perform(get("/api/products/999999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Product 999999 was not found."));

        mockMvc.perform(put("/api/products/999999")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("title", "No existe", "price", 1.0, "quantity", 1))))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Product 999999 was not found."));

        mockMvc.perform(delete("/api/products/999999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404));
    }

    @Test
    void rejectsInvalidValuesWithFieldMessages() throws Exception {
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("title", "  ", "price", -5.0, "quantity", -2))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").value("Validation failed."))
                .andExpect(jsonPath("$.fieldErrors.title").value("Title is required."))
                .andExpect(jsonPath("$.fieldErrors.price").value("Price must be zero or greater."))
                .andExpect(jsonPath("$.fieldErrors.quantity").value("Quantity must be zero or greater."));

        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"title\":\"Producto incompleto\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fieldErrors.price").value("Price is required."))
                .andExpect(jsonPath("$.fieldErrors.quantity").value("Quantity is required."));

        assertEquals(0, repository.count());
    }

    @Test
    void rejectsMalformedRequestBody() throws Exception {
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"price\": \"no es un número\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Request body is missing or malformed."));
    }

    @Test
    void seedRunsOnlyWhenTheTableIsEmpty() {
        repository.deleteAll();

        initializer.run();
        initializer.run();

        List<Product> products = repository.findAll();
        assertEquals(2, products.size());
        assertEquals(List.of("Amazon Kindle", "Apple iPad"),
                products.stream().map(Product::getTitle).toList());
    }

    @Test
    void prueba_decimales() throws Exception {
        mockMvc.perform(post("/api/products")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("title", "Mouse", "price", 10.0, "quantity", 2.7))))
                .andExpect(status().isBadRequest());

        assertEquals(0, repository.count());
    }

    private String json(Object value) throws Exception {
        return objectMapper.writeValueAsString(value);
    }
}
