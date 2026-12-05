
package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Model.BookEntity;
import com.example.demo.Repository.BookRepository;

@Component
public class BookDAO {

    final BookRepository br;

    BookDAO(BookRepository br) {
        this.br = br;
    }

    public BookEntity addBook(BookEntity b) {

        if (b.getPrice() <= 0) {
            throw new RuntimeException("Price must be greater than zero");
        }

        if (b.getTotalCopies() < 0 || b.getAvailableCopies() < 0) {
            throw new RuntimeException("Copies cannot be negative");
        }

        if (b.getAvailableCopies() > b.getTotalCopies()) {
            throw new RuntimeException("Available copies cannot exceed total copies");
        }

        return br.save(b);
    }

    public List<BookEntity> getAllBooks() {

        return br.findAll();
    }

    public BookEntity getBookById(int id) {

        return br.findById(id).get();
    }

    public String deleteBook(int id) {

        br.deleteById(id);

        return "Book deleted successfully";
    }

    public BookEntity updateBook(int id, BookEntity b) {

        BookEntity old = br.findById(id).get();

        if (b.getPrice() <= 0) {
            throw new RuntimeException("Price must be greater than zero");
        }

        if (b.getTotalCopies() < 0 || b.getAvailableCopies() < 0) {
            throw new RuntimeException("Copies cannot be negative");
        }

        if (b.getAvailableCopies() > b.getTotalCopies()) {
            throw new RuntimeException("Available copies cannot exceed total copies");
        }

        old.setBookTitle(b.getBookTitle());
        old.setAuthorName(b.getAuthorName());
        old.setCategory(b.getCategory());
        old.setPublisher(b.getPublisher());
        old.setPrice(b.getPrice());
        old.setTotalCopies(b.getTotalCopies());
        old.setAvailableCopies(b.getAvailableCopies());

        return br.save(old);
    }

    public List<BookEntity> getBooksByAuthor(String authorName) {

        return br.findByAuthorName(authorName);
    }

    public List<BookEntity> getBooksByCategory(String category) {

        return br.findByCategory(category);
    }

    public List<BookEntity> getAvailableBooks() {

        return br.findByAvailableCopiesGreaterThan(0);
    }

    public List<BookEntity> getUnavailableBooks() {

        return br.findByAvailableCopiesEquals(0);
    }
}