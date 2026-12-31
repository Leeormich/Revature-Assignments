package com.example.student_management;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.stream.Stream;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
class StudentManagementApplicationTests {

	@Autowired
	private MockMvc mockMvc;

	@Autowired
	private ObjectMapper objectMapper;

	@BeforeEach
	void clearStudents() throws Exception {
		JsonNode students = storedStudents();
		for (JsonNode student : students) {
			mockMvc.perform(delete("/students/{id}", student.get("id").asLong()))
					.andExpect(status().isNoContent());
		}
	}

	@ParameterizedTest(name = "RULE-001: valid name length {0}")
	@MethodSource("validNames")
	void acceptsNameLengthBoundaries(String name, String email) throws Exception {
		mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content(studentJson(name, 25, email)))
				.andExpect(status().isCreated());
	}

	static Stream<Arguments> validNames() {
		return Stream.of(
				Arguments.of("Amy", "name-min@example.com"),
				Arguments.of("A".repeat(30), "name-max@example.com"));
	}

	@ParameterizedTest(name = "RULE-001 and RULE-007: invalid name {0} does not change records")
	@MethodSource("invalidNames")
	void rejectsInvalidNamesWithoutChangingRecords(String name) throws Exception {
		createStudent("Existing Student", 25, "existing@example.com");
		JsonNode before = storedStudents();

		mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content(studentJson(name, 25, "new-name@example.com")))
				.andExpect(status().isBadRequest());

		assertRecordsUnchanged(before);
	}

	static Stream<Arguments> invalidNames() {
		return Stream.of(
				Arguments.of((String) null),
				Arguments.of(""),
				Arguments.of("ab"),
				Arguments.of("A".repeat(31)));
	}

	@ParameterizedTest(name = "RULE-002: accepted age {0}")
	@ValueSource(ints = {18, 60})
	void acceptsAgeBoundaries(int age) throws Exception {
		mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content(studentJson("Age Boundary", age, "age-" + age + "@example.com")))
				.andExpect(status().isCreated());
	}

	@ParameterizedTest(name = "RULE-002 and RULE-007: rejected age {0} does not change records")
	@ValueSource(ints = {17, 61})
	void rejectsAgeOutsideBoundariesWithoutChangingRecords(int age) throws Exception {
		createStudent("Existing Student", 25, "existing@example.com");
		JsonNode before = storedStudents();

		mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content(studentJson("Invalid Age", age, "invalid-age@example.com")))
				.andExpect(status().isBadRequest());

		assertRecordsUnchanged(before);
	}

	@ParameterizedTest(name = "RULE-003 and RULE-007: invalid email {0} does not change records")
	@MethodSource("invalidEmails")
	void rejectsInvalidEmailsWithoutChangingRecords(String email) throws Exception {
		createStudent("Existing Student", 25, "existing@example.com");
		JsonNode before = storedStudents();

		mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content(studentJson("Invalid Email", 25, email)))
				.andExpect(status().isBadRequest());

		assertRecordsUnchanged(before);
	}

	static Stream<Arguments> invalidEmails() {
		return Stream.of(
				Arguments.of((String) null),
				Arguments.of(""),
				Arguments.of("not-an-email"));
	}

	@Test
	@DisplayName("RULE-003 and RULE-005: valid email is accepted and IDs are generated uniquely")
	void assignsUniqueIdsAndRetrievesStudents() throws Exception {
		long firstId = createStudent("First Student", 25, "first@example.com");
		long secondId = createStudent("Second Student", 26, "second@example.com");

		assertNotEquals(firstId, secondId);
		mockMvc.perform(get("/students/{id}", firstId))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.id").value(firstId));
		mockMvc.perform(get("/students"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$", org.hamcrest.Matchers.hasSize(2)));
	}

	@Test
	@DisplayName("RULE-004 and RULE-007: duplicate email is rejected regardless of case without changes")
	void rejectsCaseInsensitiveDuplicateEmailWithoutChangingRecords() throws Exception {
		createStudent("Existing Student", 25, "owner@example.com");
		JsonNode before = storedStudents();

		mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content(studentJson("Duplicate Student", 26, "OWNER@example.com")))
				.andExpect(status().isConflict());

		assertRecordsUnchanged(before);
	}

	@Test
	@DisplayName("RULE-006 and RULE-007: GET and DELETE of an unknown ID return 404 without changes")
	void returnsNotFoundForUnknownIdsWithoutChangingRecords() throws Exception {
		long existingId = createStudent("Existing Student", 25, "existing@example.com");
		JsonNode before = storedStudents();
		long id = existingId == 0 ? 1 : 0;

		mockMvc.perform(get("/students/{id}", id))
				.andExpect(status().isNotFound());
		assertRecordsUnchanged(before);

		mockMvc.perform(delete("/students/{id}", id))
				.andExpect(status().isNotFound());
		assertRecordsUnchanged(before);
	}

	@Test
	@DisplayName("RULE-007: a rejected malformed request leaves existing records unchanged")
	void malformedRequestDoesNotChangeRecords() throws Exception {
		createStudent("Existing Student", 25, "existing@example.com");
		JsonNode before = storedStudents();

		mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content("{"))
				.andExpect(status().isBadRequest());

		assertRecordsUnchanged(before);
	}

	@Test
	@DisplayName("RULE-006: deleting an existing student returns 204")
	void deletesExistingStudent() throws Exception {
		long id = createStudent("Student To Delete", 25, "delete-me@example.com");

		mockMvc.perform(delete("/students/{id}", id))
				.andExpect(status().isNoContent());
		mockMvc.perform(get("/students/{id}", id))
				.andExpect(status().isNotFound());
	}

	private long createStudent(String name, int age, String email) throws Exception {
		MvcResult result = mockMvc.perform(post("/students")
						.contentType(MediaType.APPLICATION_JSON)
						.content(studentJson(name, age, email)))
				.andExpect(status().isCreated())
				.andExpect(jsonPath("$.id").isNumber())
				.andReturn();
		return objectMapper.readTree(result.getResponse().getContentAsString()).get("id").asLong();
	}

	private String studentJson(String name, Integer age, String email) throws Exception {
		return objectMapper.createObjectNode()
				.put("name", name)
				.put("age", age)
				.put("email", email)
				.toString();
	}

	private JsonNode storedStudents() throws Exception {
		MvcResult result = mockMvc.perform(get("/students"))
				.andExpect(status().isOk())
				.andReturn();
		return objectMapper.readTree(result.getResponse().getContentAsString());
	}

	private void assertRecordsUnchanged(JsonNode expected) throws Exception {
		assertEquals(expected, storedStudents());
	}

}
