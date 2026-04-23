package com.example.BigFood.controller;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@CrossOrigin(origins = "*")

public class LoginController {
    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> dados) {
        String usuario = dados.get("usuario");
        String email = dados.get("email");
        String senha = dados.get("senha");

        // Aqui você vai validar no banco de dados depois
        if ("admin".equals(usuario) && "admin@email.com".equals(email) && "123456".equals(senha)) {
            return Map.of("status", "sucesso", "mensagem", "Login realizado!");
        }

        return Map.of("status", "erro", "mensagem", "Usuário ou senha inválidos");
    }
}
