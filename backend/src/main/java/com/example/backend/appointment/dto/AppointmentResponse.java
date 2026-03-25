package com.example.backend.appointment.dto;

import com.example.backend.appointment.Appointment;

import java.time.LocalDateTime;

public record AppointmentResponse(
    Long id,
    String patientName,
    String patientUsername,
    String bookedByRole,
    Long doctorId,
    String doctorName,
    String specialty,
    String clinicName,
    String location,
    LocalDateTime appointmentTime,
    String reason,
    String status
) {
    public static AppointmentResponse from(Appointment appointment) {
        return new AppointmentResponse(
            appointment.getId(),
            appointment.getPatientName(),
            appointment.getPatientUsername(),
            appointment.getBookedByRole().name(),
            appointment.getDoctor().getId(),
            appointment.getDoctor().getName(),
            appointment.getDoctor().getSpecialty(),
            appointment.getDoctor().getClinicName(),
            appointment.getDoctor().getLocation(),
            appointment.getAppointmentTime(),
            appointment.getReason(),
            appointment.getStatus().name()
        );
    }
}
