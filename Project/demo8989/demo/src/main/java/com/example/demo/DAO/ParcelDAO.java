
package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Model.ParcelEntity;
import com.example.demo.Repository.ParcelRepository;

@Component
public class ParcelDAO {

    private final ParcelRepository repository;

    public ParcelDAO(ParcelRepository repository) {
        this.repository = repository;
    }

    public ParcelEntity saveParcel(ParcelEntity parcel) {
        return repository.save(parcel);
    }

    public List<ParcelEntity> getAllParcels() {
        return repository.findAll();
    }

    public ParcelEntity getParcelById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    public void deleteParcel(Long id) {
        repository.deleteById(id);
    }

    public ParcelEntity updateParcel(Long id, ParcelEntity parcel) {

        ParcelEntity oldData = repository.findById(id).orElseThrow();

        oldData.setParcelNumber(parcel.getParcelNumber());
        oldData.setSenderName(parcel.getSenderName());
        oldData.setReceiverName(parcel.getReceiverName());
        oldData.setParcelWeight(parcel.getParcelWeight());
        oldData.setParcelType(parcel.getParcelType());
        oldData.setDeliveryAddress(parcel.getDeliveryAddress());
        oldData.setDeliveryStatus(parcel.getDeliveryStatus());
        oldData.setBookingDate(parcel.getBookingDate());

        return repository.save(oldData);
    }
}
