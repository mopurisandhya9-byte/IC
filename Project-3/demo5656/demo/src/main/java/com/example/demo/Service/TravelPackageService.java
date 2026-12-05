
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.TravelPackageDAO;
import com.example.demo.Model.TravelPackageEntity;

@Service
public class TravelPackageService {

    private final TravelPackageDAO dao;

    public TravelPackageService(TravelPackageDAO dao) {
        this.dao = dao;
    }

    public TravelPackageEntity addPackage(TravelPackageEntity travelPackage) {
        return dao.savePackage(travelPackage);
    }

    public List<TravelPackageEntity> getAllPackages() {
        return dao.getAllPackages();
    }

    public TravelPackageEntity getPackageById(Long id) {
        return dao.getPackageById(id);
    }

    public void deletePackage(Long id) {
        dao.deletePackage(id);
    }

    public TravelPackageEntity updatePackage(Long id, TravelPackageEntity travelPackage) {
        return dao.updatePackage(id, travelPackage);
    }
}
