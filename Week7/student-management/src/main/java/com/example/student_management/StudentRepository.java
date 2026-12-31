package com.example.student_management;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Repository;

@Repository
public class StudentRepository {

    private final List<Student> students = new ArrayList<>();
    private final AtomicLong nextId = new AtomicLong(1);

    public Student save(Student student) {
        student.setId(nextId.getAndIncrement());
        students.add(student);
        return student;
    }

    public List<Student> findAll() {
        return List.copyOf(students);
    }

    public Optional<Student> findById(Long id) {
        return students.stream()
                .filter(student -> Objects.equals(student.getId(), id))
                .findFirst();
    }

    public boolean existsByEmailIgnoreCase(String email) {
        return students.stream()
                .anyMatch(student -> student.getEmail().equalsIgnoreCase(email));
    }

    public boolean deleteById(Long id) {
        return students.removeIf(student -> Objects.equals(student.getId(), id));
    }
}
