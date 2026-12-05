
package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.ParcelDAO;
import com.example.demo.Model.ParcelEntity;

@Service
public class ParcelService {

    private final ParcelDAO dao;

    public ParcelService(ParcelDAO dao) {
        this.dao = dao;
    }

    public ParcelEntity addParcel(ParcelEntity parcel) {
        return dao.saveParcel(parcel);
    }

    public List<ParcelEntity> getAllParcels() {
        return dao.getAllParcels();
    }

    public ParcelEntity getParcelById(Long id) {
        return dao.getParcelById(id);
    }

    public void deleteParcel(Long id) {
        dao.deleteParcel(id);
    }

    public ParcelEntity updateParcel(Long id, ParcelEntity parcel) {
        return dao.updateParcel(id, parcel);
    }
}
