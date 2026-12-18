package demo;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

// Writes the spec that springdoc generates from the code. Output path: -Dspec.output=openapi.json
@SpringBootTest
@AutoConfigureMockMvc
class GenerateOpenApiSpecTest {

  @Autowired
  private MockMvc mockMvc;

  @Test
  void writeSpec() throws Exception {
    String spec = mockMvc.perform(get("/v3/api-docs.yaml")).andReturn().getResponse().getContentAsString();
    Files.writeString(Path.of(System.getProperty("spec.output", "target/openapi.yaml")), spec);
  }
}
