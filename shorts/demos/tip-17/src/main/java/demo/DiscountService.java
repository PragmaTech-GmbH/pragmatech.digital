package demo;

import java.math.BigDecimal;

import org.springframework.stereotype.Service;

@Service
public class DiscountService {

  private static final BigDecimal FREE_SHIPPING_LIMIT = new BigDecimal("50");

  // Orders of 50 or more ship for free
  public BigDecimal shippingCost(BigDecimal orderTotal) {
    if (orderTotal.compareTo(FREE_SHIPPING_LIMIT) >= 0) {
      return BigDecimal.ZERO;
    }
    return new BigDecimal("4.90");
  }
}
