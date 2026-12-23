package demo;

import java.time.LocalDate;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class OrderRepositoryH2Test {

  @Autowired
  private OrderRepository orderRepository;

  @Test
  void shouldFindOrdersWithoutDiscount() {
    orderRepository.save(new CustomerOrder("OPEN", true, null, LocalDate.now()));

    assertThat(orderRepository.findOrdersWithoutDiscount()).hasSize(1);
  }
}
