package demo;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CustomerController {

  private static final Logger LOG = LoggerFactory.getLogger(CustomerController.class);

  private final CustomerRepository customerRepository;

  public CustomerController(CustomerRepository customerRepository) {
    this.customerRepository = customerRepository;
  }

  @GetMapping("/customers/{id}")
  @Transactional(readOnly = true)
  public ResponseEntity<String> findCustomer(@PathVariable Long id) {
    LOG.info("SERVER find id={} transaction={}", id, TransactionSynchronizationManager.getCurrentTransactionName());
    return customerRepository.findById(id)
      .map(customer -> ResponseEntity.ok(customer.getEmail()))
      .orElse(ResponseEntity.notFound().build());
  }

  @PostMapping("/customers")
  @Transactional
  public ResponseEntity<Long> createCustomer(@RequestBody String email) {
    LOG.info("SERVER create transaction={}", TransactionSynchronizationManager.getCurrentTransactionName());
    return ResponseEntity.ok(customerRepository.save(new Customer(email)).getId());
  }
}
