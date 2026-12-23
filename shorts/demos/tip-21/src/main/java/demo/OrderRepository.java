package demo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface OrderRepository extends JpaRepository<CustomerOrder, Long> {

  @Query(value = "select * from customer_order where ifnull(discount, 0) = 0", nativeQuery = true)
  List<CustomerOrder> findOrdersWithoutDiscount();
}
