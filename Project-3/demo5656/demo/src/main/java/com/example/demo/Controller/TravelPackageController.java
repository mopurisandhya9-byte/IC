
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

import com.example.demo.Model.TravelPackageEntity;
import com.example.demo.Service.TravelPackageService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/packages")
public class TravelPackageController {

    public final TravelPackageService service;

    public TravelPackageController(TravelPackageService service) {
        this.service = service;
    }

    @GetMapping
    public List<TravelPackageEntity> getAllPackages() {
        return service.getAllPackages();
    }

    @PostMapping
    public TravelPackageEntity addPackage(@RequestBody TravelPackageEntity travelPackage) {
        return service.addPackage(travelPackage);
    }

    @GetMapping("/{id}")
    public TravelPackageEntity getById(@PathVariable Long id) {
        return service.getPackageById(id);
    }

    @DeleteMapping("/{id}")
    public String deletePackage(@PathVariable Long id) {

        try {
            service.deletePackage(id);
            return "Package deleted successfully!!!";
        } catch (Exception e) {
            return "Error!!!";
        }
    }

    @PutMapping("/{id}")
    public TravelPackageEntity updatePackage(
            @PathVariable Long id,
            @RequestBody TravelPackageEntity travelPackage) {

        return service.updatePackage(id, travelPackage);
    }
}
