package MiniProject.backend.controller;

import MiniProject.backend.entity.Complaint;
import MiniProject.backend.service.ComplaintService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.text.MessageFormat;
import java.util.List;

@CrossOrigin(origins = "${allowed.origin.url}")
@RestController
@RequestMapping("/api/complaint")
public class ComplaintController {
    @Autowired
    private ComplaintService service;

    @GetMapping
    public ResponseEntity<List<Complaint>> fetchAllComplaintsComplaint() {
        return ResponseEntity.ok(service.fetchAllComplaints());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Complaint> getComplaintById(@PathVariable("id") int id) {
        Complaint complaint = service.fetchComplaintsById(id);

        if (complaint == null) {
            return ResponseEntity.notFound().build();
        } else {
            return ResponseEntity.ok(complaint);
        }
    }

    @GetMapping("/{id}/image")
    public ResponseEntity<byte[]> getImageById(@PathVariable int id) {
        Complaint complaint = service.fetchComplaintsById(id);
        byte[] imageFile = complaint.getImageData();

        return ResponseEntity.ok().body(imageFile);
    }

    @PostMapping(value = "/add", consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<String> addComplaint(@RequestPart Complaint complaint, @RequestPart MultipartFile imageFile) {
        try {
            Complaint savedComplaint = service.addComplaint(complaint, imageFile);

            return ResponseEntity.status(HttpStatus.CREATED).body(MessageFormat.format(
                    "Complaint ''{0}'' was successfully created with ID: {1}.",
                    savedComplaint.getName(), savedComplaint.getId()
            ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(MessageFormat.format("Failed to add complaint ''{0}''. Reason: {1}",
                    complaint.getName(), e.getMessage()));
        }
    }

    @GetMapping("/category/{category}")
    public List<Complaint> fetchByCategory(@PathVariable String category) {
        return service.fetchComplaintsByCategory(category);
    }

    @GetMapping("/status/{available}")
    public List<Complaint> fetchByAvailability(@PathVariable boolean available) {
        return service.fetchComplaintsByAvailability(available);
    }
}