package com.example.demo.Controller;

import org.springframework.web.bind.annotation.*;

import com.example.demo.Entity.Student;
import com.example.demo.Service.StudentService;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    // Add student
    @PostMapping
    public com.example.demo.Entity.Student addStudent(@RequestBody Student student) {
        return service.addStudent(student);
    }

    // Get all students
    @GetMapping
    public List<com.example.demo.Entity.Student> getAllStudents() {
        return service.getAllStudents();
    }

    // Get student by ID
    @GetMapping("/{id}")
    public com.example.demo.Entity.Student getStudentById(@PathVariable int id) {
        return service.getStudentById(id);
    }

    // Update student
    @PutMapping("/{id}")
    public com.example.demo.Entity.Student updateStudent(
            @PathVariable int id,
            @RequestBody Student student) {
        return service.updateStudent(id, student);
    }

    // Delete student
    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable int id) {
        return service.deleteStudent(id);
    }

    // Search by department
    @GetMapping("/department/{department}")
    public List<com.example.demo.Entity.Student> getByDepartment(
            @PathVariable String department) {
        return service.getByDepartment(department);
    }

    // Search by fee status
    @GetMapping("/fee-status/{status}")
    public List<com.example.demo.Entity.Student> getByFeeStatus(
            @PathVariable String status) {
        return service.getByFeeStatus(status);
    }
}
