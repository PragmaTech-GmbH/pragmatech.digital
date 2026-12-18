package demo;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronizationManager;

// Real HTTP: the server answers in its own thread with its own transaction
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Transactional
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class RandomPortTransactionalTest {

  private static final Logger LOG = LoggerFactory.getLogger(RandomPortTransactionalTest.class);

  @Autowired
  private TestRestTemplate testRestTemplate;

  @Autowired
  private CustomerRepository customerRepository;

  @Test
  @Order(1)
  void serverCannotSeeUncommittedTestData() {
    LOG.info("TEST   save transaction={}", TransactionSynchronizationManager.getCurrentTransactionName());
    Long id = customerRepository.save(new Customer("duke@pragmatech.digital")).getId();

    var response = testRestTemplate.getForEntity("/customers/" + id, String.class);

    LOG.info("TEST   GET /customers/{} -> {}", id, response.getStatusCode());
    assertThat(response.getStatusCode()).isEqualTo(HttpStatus.NOT_FOUND);
  }

  @Test
  @Order(2)
  void serverCommitIsNotRolledBack() {
    testRestTemplate.postForEntity("/customers", "committed-by-server@pragmatech.digital", Long.class);
  }

  @Test
  @Order(3)
  void phantomRowSurvivesTheRollback() {
    LOG.info("TEST   rows left after the rollback: {}", customerRepository.count());
    assertThat(customerRepository.count()).isEqualTo(1);
  }
}
