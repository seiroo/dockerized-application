package com.example.dockerizedapplication.product;

import java.math.BigDecimal;

public record ProductUpdateRequest(String name, BigDecimal price) {
}
