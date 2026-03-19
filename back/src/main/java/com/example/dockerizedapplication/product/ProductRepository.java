package com.example.dockerizedapplication.product;

import com.example.dockerizedapplication.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
