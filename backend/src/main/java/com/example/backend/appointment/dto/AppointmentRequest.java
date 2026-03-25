package com.example.backend.appointment.dto;

import com.example.backend.auth.UserRole;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

public record AppointmentRequest(
    @NotBlank(message = "Patient name is required")
    String patientName,

    @NotBlank(message = "Patient username is required")
    String patientUsername,

    @NotNull(message = "Viewer role is required")
    UserRole viewerRole,

    @NotNull(message = "Doctor is required")
    Long doctorId,

    @NotNull(message = "Appointment time is required")
    @Future(message = "Appointment time must be in the future")
    LocalDateTime appointmentTime,

    @NotBlank(message = "Reason is required")
    @Size(max = 800, message = "Reason must be under 800 characters")
    String reason
) {
}
