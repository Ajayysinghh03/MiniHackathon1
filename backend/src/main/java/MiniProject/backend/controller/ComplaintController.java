package MiniProject.backend.controller;

import MiniProject.backend.service.ComplaintService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@CrossOrigin(origins = "${allowed.origin.url}")
@RestController
@RequestMapping("/api/complaint")
public class ComplaintController {
    @Autowired
    private ComplaintService service;

    @GetMapping
    public ResponseEntity<List<Product>> fetchAllProductsProduct() {
        return ResponseEntity.ok(service.fetchAllProducts());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable("id") int id) {
        Product product = service.fetchProductsById(id);

        if (product == null) {
            return ResponseEntity.notFound().build();
        } else {
            return ResponseEntity.ok(product);
        }
    }

    @GetMapping("/{id}/image")
    public ResponseEntity<byte[]> getImageById(@PathVariable int id) {
        Product product = service.fetchProductsById(id);
        byte[] imageFile = product.getImageData();

        return ResponseEntity.ok().body(imageFile);
    }

    @PostMapping(value = "/add", consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<String> addProduct(@RequestPart Product product, @RequestPart MultipartFile imageFile) {
        try {
            Product savedProduct = service.addProduct(product, imageFile);

            return ResponseEntity.status(HttpStatus.CREATED).body(MessageFormat.format(
                    "Product ''{0}'' was successfully created with ID: {1}.",
                    savedProduct.getName(), savedProduct.getId()
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(MessageFormat.format("Failed to add product ''{0}''. Reason: {1}",
                    product.getName(), e.getMessage()));
        }
    }

    @GetMapping("/category/{category}")
    public List<Product> fetchByCategory(@PathVariable String category) {
        return service.fetchProductsByCategory(category);
    }

    @GetMapping("/status/{available}")
    public List<Product> fetchByAvailability(@PathVariable boolean available) {
        return service.fetchProductsByAvailability(available);
    }
}