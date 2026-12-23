package demo;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer_order")
public class CustomerOrder {

  @Id
  @GeneratedValue
  private Long id;

  private String status;
  private boolean paid;
  private BigDecimal discount;
  private LocalDate createdAt;

  protected CustomerOrder() {
  }

  public CustomerOrder(String status, boolean paid, BigDecimal discount, LocalDate createdAt) {
    this.status = status;
    this.paid = paid;
    this.discount = discount;
    this.createdAt = createdAt;
  }

  public Long getId() { return id; }
  public String getStatus() { return status; }
}
