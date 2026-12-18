package demo;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

// Typical agent-written test: every line runs, the assertion checks almost nothing
class DiscountServiceTest {

  private final DiscountService discountService = new DiscountService();

  @Test
  void shouldCalculateShippingCostForSmallOrder() {
    BigDecimal shippingCost = discountService.shippingCost(new BigDecimal("20"));

    assertThat(shippingCost).isNotNull();
  }

  @Test
  void shouldCalculateShippingCostForLargeOrder() {
    BigDecimal shippingCost = discountService.shippingCost(new BigDecimal("120"));

    assertThat(shippingCost).isNotNull();
  }
}
