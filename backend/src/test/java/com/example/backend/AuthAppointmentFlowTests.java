package com.example.backend;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class AuthAppointmentFlowTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void registerLoginAndCreateAppointmentFlowWorks() throws Exception {
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "fullName": "Test Patient",
                      "username": "test.patient",
                      "password": "patient123",
                      "role": "PATIENT"
                    }
                    """))
            .andExpect(status().isCreated());

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "username": "test.patient",
                      "password": "patient123"
                    }
                    """))
            .andExpect(status().isOk());

        String doctorResponse = mockMvc.perform(get("/api/doctors"))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse()
            .getContentAsString();

        JsonNode doctors = objectMapper.readTree(doctorResponse);
        long doctorId = doctors.get(0).get("id").asLong();

        mockMvc.perform(post("/api/appointments")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "patientName": "Test Patient",
                      "patientUsername": "test.patient",
                      "viewerRole": "PATIENT",
                      "doctorId": %d,
                      "appointmentTime": "2030-01-15T10:30:00",
                      "reason": "Routine wellness consultation"
                    }
                    """.formatted(doctorId)))
            .andExpect(status().isCreated());

        mockMvc.perform(get("/api/appointments")
                .param("viewerUsername", "test.patient")
                .param("viewerRole", "PATIENT"))
            .andExpect(status().isOk());
    }
}
