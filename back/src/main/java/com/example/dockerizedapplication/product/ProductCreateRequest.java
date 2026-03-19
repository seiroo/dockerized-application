package com.example.dockerizedapplication.product;

import java.math.BigDecimal;

public record ProductCreateRequest(String name, BigDecimal price) {
}
