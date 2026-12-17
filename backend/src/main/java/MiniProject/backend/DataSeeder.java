package MiniProject.backend;

import MiniProject.backend.entity.Category;
import MiniProject.backend.entity.User;
import MiniProject.backend.enums.Role;
import MiniProject.backend.repository.CategoryRepository;
import MiniProject.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        if (categoryRepository.count() == 0) {
            category("Electrical", "Power cuts, faulty switches, lights and fans");
            category("Wi-Fi / Network", "Wi-Fi connectivity and internet issues");
            category("Water Supply", "Water shortage, leakage and taps");
            category("Cleanliness", "Unclean washrooms, classrooms and corridors");
            category("Classroom Equipment", "Damaged benches, projectors and boards");
        }

        user("Admin", "admin@campus.com", "admin123", Role.ADMIN);
        user("Ravi Kumar", "ravi@campus.com", "staff123", Role.STAFF);
        user("Meena Sharma", "meena@campus.com", "staff123", Role.STAFF);
        user("Demo Student", "student@campus.com", "student123", Role.STUDENT);
    }

    private void category(String name, String description) {
        Category c = new Category();
        c.setName(name);
        c.setDescription(description);
        categoryRepository.save(c);
    }

    private void user(String name, String email, String password, Role role) {
        if (userRepository.existsByEmail(email)) return;
        User u = new User();
        u.setName(name);
        u.setEmail(email);
        u.setPassword(passwordEncoder.encode(password));
        u.setRole(role);
        userRepository.save(u);
    }
}