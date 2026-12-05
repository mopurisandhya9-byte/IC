
package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Model.ApartmentEntity;
import com.example.demo.Repository.ApartmentRepository;

@Component
public class ApartmentDAO {

    private final ApartmentRepository repository;

    public ApartmentDAO(ApartmentRepository repository) {
        this.repository = repository;
    }

    // Insert a new apartment
    public ApartmentEntity saveApartment(ApartmentEntity apartment) {
        return repository.save(apartment);
    }

    // Get all apartments
    public List<ApartmentEntity> getAllApartments() {
        return repository.findAll();
    }

    // Get apartment by ID
    public ApartmentEntity getApartmentById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    // Delete apartment by ID
    public void deleteApartment(Long id) {
        repository.deleteById(id);
    }

    // Update apartment by ID
    public ApartmentEntity updateApartment(Long id, ApartmentEntity apartment) {

        ApartmentEntity oldData = repository.findById(id).orElseThrow();

        oldData.setApartmentNumber(apartment.getApartmentNumber());
        oldData.setOwnerName(apartment.getOwnerName());
        oldData.setFloorNumber(apartment.getFloorNumber());
        oldData.setNumberOfRooms(apartment.getNumberOfRooms());
        oldData.setMonthlyRent(apartment.getMonthlyRent());
        oldData.setOccupancyStatus(apartment.getOccupancyStatus());

        return repository.save(oldData);
    }
}
