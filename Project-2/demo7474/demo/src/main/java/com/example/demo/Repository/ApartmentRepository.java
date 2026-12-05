
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.ApartmentEntity;

public interface ApartmentRepository extends JpaRepository<ApartmentEntity, Long> {

}
