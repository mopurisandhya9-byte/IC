
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.ParcelEntity;

public interface ParcelRepository extends JpaRepository<ParcelEntity, Long> {

}
