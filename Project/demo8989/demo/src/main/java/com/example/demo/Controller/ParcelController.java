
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

import com.example.demo.Model.ParcelEntity;
import com.example.demo.Service.ParcelService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/parcels")
public class ParcelController {

    public final ParcelService service;

    public ParcelController(ParcelService service) {
        this.service = service;
    }

    @GetMapping
    public List<ParcelEntity> getAllParcels() {
        return service.getAllParcels();
    }

    @PostMapping
    public ParcelEntity addParcel(@RequestBody ParcelEntity parcel) {
        return service.addParcel(parcel);
    }

    @GetMapping("/{id}")
    public ParcelEntity getById(@PathVariable Long id) {
        return service.getParcelById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteParcel(@PathVariable Long id) {
        try {
            service.deleteParcel(id);
            return "Parcel deleted successfully!!!";
        } catch (Exception e) {
            return "Error!!!";
        }
    }

    @PutMapping("/{id}")
    public ParcelEntity updateParcel(
            @PathVariable Long id,
            @RequestBody ParcelEntity parcel) {

        return service.updateParcel(id, parcel);
    }
}
