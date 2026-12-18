package demo;

import jakarta.validation.constraints.NotNull;

public record BookResponse(@NotNull Long id, @NotNull String title, @NotNull String isbn) {
}
