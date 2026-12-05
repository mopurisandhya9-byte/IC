
package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Model.ApartmentEntity;
import com.example.demo.Service.ApartmentService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/apartments")
public class ApartmentController {

    public final ApartmentService service;

    public ApartmentController(ApartmentService service) {
        this.service = service;
    }

    // Add apartment
    @PostMapping
    public ApartmentEntity addApartment(@RequestBody ApartmentEntity apartment) {
        return service.addApartment(apartment);
    }

    // Get all apartments
    @GetMapping
    public List<ApartmentEntity> getAllApartments() {
        return service.getAllApartments();
    }

    // Get apartment by ID
    @GetMapping("/{id}")
    public ApartmentEntity getById(@PathVariable Long id) {
        return service.getApartmentById(id);
    }

    // Delete apartment
    @DeleteMapping("/{id}")
    public String deleteApartment(@PathVariable Long id) {
        try {
            service.deleteApartment(id);
            return "Apartment deleted successfully!!!";
        } catch (Exception e) {
            return "Error!!!";
        }
    }

    // Update apartment
    @PutMapping("/{id}")
    public ApartmentEntity updateApartment(
            @PathVariable Long id,
            @RequestBody ApartmentEntity apartment) {

        return service.updateApartment(id, apartment);
    }
}
