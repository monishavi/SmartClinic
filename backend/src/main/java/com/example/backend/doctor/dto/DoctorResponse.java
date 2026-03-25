package com.example.backend.doctor.dto;

import com.example.backend.doctor.Doctor;

public record DoctorResponse(
    Long id,
    String name,
    String specialty,
    String clinicName,
    String location,
    String username,
    String email
) {
    public static DoctorResponse from(Doctor doctor) {
        return new DoctorResponse(
            doctor.getId(),
            doctor.getName(),
            doctor.getSpecialty(),
            doctor.getClinicName(),
            doctor.getLocation(),
            doctor.getUsername(),
            doctor.getEmail()
        );
    }
}
