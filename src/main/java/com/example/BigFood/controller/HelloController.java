package com.example.BigFood.controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
public class HelloController {
    @GetMapping("/status")
    public String hello() {
        return "API funcionando 🚀";
    }
}
