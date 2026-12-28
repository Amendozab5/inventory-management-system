package com.cisco.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record ProductRequest(
        @NotBlank(message = "Title is required.")
        @Size(max = 120, message = "Title must have at most 120 characters.")
        String title,

        @NotNull(message = "Price is required.")
        @PositiveOrZero(message = "Price must be zero or greater.")
        Double price,

        @NotNull(message = "Quantity is required.")
        @PositiveOrZero(message = "Quantity must be zero or greater.")
        Integer quantity) {
}
