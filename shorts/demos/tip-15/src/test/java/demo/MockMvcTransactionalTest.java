package demo;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronizationManager;

// MockMvc: the controller runs in the thread of the test and joins the test transaction
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class MockMvcTransactionalTest {

  private static final Logger LOG = LoggerFactory.getLogger(MockMvcTransactionalTest.class);

  @Autowired
  private MockMvc mockMvc;

  @Autowired
  private CustomerRepository customerRepository;

  @Test
  void sameThreadSameTransaction() throws Exception {
    LOG.info("TEST   save transaction={}", TransactionSynchronizationManager.getCurrentTransactionName());
    Long id = customerRepository.save(new Customer("duke@pragmatech.digital")).getId();

    mockMvc.perform(get("/customers/" + id)).andExpect(status().isOk());

    assertThat(TransactionSynchronizationManager.isActualTransactionActive()).isTrue();
  }
}
