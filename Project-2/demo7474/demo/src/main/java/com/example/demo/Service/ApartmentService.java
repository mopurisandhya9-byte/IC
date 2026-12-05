
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.ApartmentDAO;
import com.example.demo.Model.ApartmentEntity;

@Service
public class ApartmentService {

    private final ApartmentDAO dao;

    public ApartmentService(ApartmentDAO dao) {
        this.dao = dao;
    }

    // Add apartment
    public ApartmentEntity addApartment(ApartmentEntity apartment) {
        return dao.saveApartment(apartment);
    }

    // Get all apartments
    public List<ApartmentEntity> getAllApartments() {
        return dao.getAllApartments();
    }

    // Get apartment by ID
    public ApartmentEntity getApartmentById(Long id) {
        return dao.getApartmentById(id);
    }

    // Delete apartment
    public void deleteApartment(Long id) {
        dao.deleteApartment(id);
    }

    // Update apartment
    public ApartmentEntity updateApartment(Long id, ApartmentEntity apartment) {
        return dao.updateApartment(id, apartment);
    }
}
