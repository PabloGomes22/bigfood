package com.example.BigFood;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // CADASTRO
    @PostMapping("/cadastro")
    public ResponseEntity<?> cadastro(@RequestBody User novoUser) {
        if (userRepository.existsByEmail(novoUser.getEmail())) {
            return ResponseEntity.badRequest()
                    .body(Map.of("success", false, "message", "E-mail já cadastrado!"));
        }
        userRepository.save(novoUser);
        return ResponseEntity.ok(Map.of("success", true, "message", "Conta criada com sucesso!"));
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginUser) {
        Optional<User> user = userRepository
                .findByEmailAndPassword(loginUser.getEmail(), loginUser.getPassword());

        if (user.isPresent()) {
            return ResponseEntity.ok(Map.of("success", true, "message", "Login realizado!"));
        } else {
            return ResponseEntity.status(401)
                    .body(Map.of("success", false, "message", "E-mail ou senha incorretos."));
        }
    }
}