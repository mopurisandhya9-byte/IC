package com.example.demo.DAO;

import com.example.demo.Entity.Student;
import com.example.demo.Repository.StudentRepository;

import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public class StudentDAOimpl implements StudentDAO {

    private final StudentRepository repository;

    public StudentDAOimpl(StudentRepository repository) {
        this.repository = repository;
    }

    public Student save(Student student) {
        return repository.save(student);
    }

    public List<Student> findAll() {
        return repository.findAll();
    }

    public Optional<Student> findById(int id) {
        return repository.findById(id);
    }

    public void deleteById(int id) {
        repository.deleteById(id);
    }

    public List<Student> findByDepartment(String department) {
        return repository.findByDepartment(department);
    }

    public List<Student> findByFeeStatus(String status) {
        return repository.findByFeeStatus(status);
    }

    public boolean existsByEmail(String email) {
        return repository.existsByEmail(email);
    }
}