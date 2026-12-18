package demo;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class BookController {

  @GetMapping("/api/books")
  public List<BookResponse> findAll() {
    return List.of(new BookResponse(1L, "Testing Spring Boot Applications Demystified", "9781234567890"));
  }

  @GetMapping("/api/books/{id}")
  public BookResponse findById(@PathVariable Long id) {
    return new BookResponse(id, "Testing Spring Boot Applications Demystified", "9781234567890");
  }

  @PostMapping("/api/books")
  public BookResponse create(@Valid @RequestBody CreateBookRequest request) {
    return new BookResponse(2L, request.title(), request.isbn());
  }
}
