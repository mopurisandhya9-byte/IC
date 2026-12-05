
package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Model.TravelPackageEntity;
import com.example.demo.Repository.TravelPackageRepository;

@Component
public class TravelPackageDAO {

    private final TravelPackageRepository repository;

    public TravelPackageDAO(TravelPackageRepository repository) {
        this.repository = repository;
    }

    // Insert a new travel package
    public TravelPackageEntity savePackage(TravelPackageEntity travelPackage) {
        return repository.save(travelPackage);
    }

    // Reading all travel packages
    public List<TravelPackageEntity> getAllPackages() {
        return repository.findAll();
    }

    // Reading package by ID
    public TravelPackageEntity getPackageById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    // Delete package by ID
    public void deletePackage(Long id) {
        repository.deleteById(id);
    }

    // Update package by ID
    public TravelPackageEntity updatePackage(Long id, TravelPackageEntity travelPackage) {

        TravelPackageEntity oldData = repository.findById(id).orElseThrow();

        oldData.setPackageName(travelPackage.getPackageName());
        oldData.setDestination(travelPackage.getDestination());
        oldData.setDurationDays(travelPackage.getDurationDays());
        oldData.setPackagePrice(travelPackage.getPackagePrice());
        oldData.setAccommodationType(travelPackage.getAccommodationType());
        oldData.setStartDate(travelPackage.getStartDate());

        return repository.save(oldData);
    }
}
