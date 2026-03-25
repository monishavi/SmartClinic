package com.example.backend.appointment;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByPatientUsernameIgnoreCaseOrderByAppointmentTimeDesc(String patientUsername);

    List<Appointment> findByDoctorUsernameIgnoreCaseOrderByAppointmentTimeDesc(String doctorUsername);

    List<Appointment> findAllByOrderByAppointmentTimeDesc();

    boolean existsByDoctorIdAndAppointmentTime(Long doctorId, LocalDateTime appointmentTime);
}
