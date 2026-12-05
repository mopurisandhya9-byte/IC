
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.TravelPackageEntity;

public interface TravelPackageRepository extends JpaRepository<TravelPackageEntity, Long> {

}
