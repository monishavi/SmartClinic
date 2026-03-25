package com.example.backend.appointment;

import com.example.backend.auth.UserAccount;
import com.example.backend.auth.UserAccountRepository;
import com.example.backend.auth.UserRole;
import com.example.backend.appointment.dto.AppointmentRequest;
import com.example.backend.appointment.dto.AppointmentResponse;
import com.example.backend.doctor.Doctor;
import com.example.backend.doctor.DoctorRepository;
import com.example.backend.doctor.dto.DoctorResponse;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final UserAccountRepository userAccountRepository;

    public AppointmentService(
        AppointmentRepository appointmentRepository,
        DoctorRepository doctorRepository,
        UserAccountRepository userAccountRepository
    ) {
        this.appointmentRepository = appointmentRepository;
        this.doctorRepository = doctorRepository;
        this.userAccountRepository = userAccountRepository;
    }

    @Transactional(readOnly = true)
    public List<DoctorResponse> getDoctors() {
        return doctorRepository.findAll()
            .stream()
            .map(DoctorResponse::from)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAppointmentsForViewer(String viewerUsername, UserRole viewerRole) {
        return (switch (viewerRole) {
            case ADMIN -> appointmentRepository.findAllByOrderByAppointmentTimeDesc();
            case DOCTOR -> appointmentRepository.findByDoctorUsernameIgnoreCaseOrderByAppointmentTimeDesc(viewerUsername);
            case PATIENT -> appointmentRepository.findByPatientUsernameIgnoreCaseOrderByAppointmentTimeDesc(viewerUsername);
        })
            .stream()
            .map(AppointmentResponse::from)
            .toList();
    }

    @Transactional
    public AppointmentResponse createAppointment(AppointmentRequest request) {
        UserAccount userAccount = userAccountRepository.findByUsernameIgnoreCase(request.patientUsername().trim())
            .orElseThrow(() -> new EntityNotFoundException("User account not found."));

        if (userAccount.getRole() != request.viewerRole()) {
            throw new IllegalStateException("User role does not match the active session.");
        }

        if (request.viewerRole() == UserRole.DOCTOR) {
            throw new IllegalStateException("Doctor accounts cannot book patient appointments.");
        }

        Doctor doctor = doctorRepository.findById(request.doctorId())
            .orElseThrow(() -> new EntityNotFoundException("Doctor not found"));

        LocalDateTime normalizedTime = request.appointmentTime().withSecond(0).withNano(0);

        if (appointmentRepository.existsByDoctorIdAndAppointmentTime(doctor.getId(), normalizedTime)) {
            throw new IllegalStateException("This time slot is already booked for the selected doctor.");
        }

        Appointment appointment = new Appointment(
            request.patientName().trim(),
            request.patientUsername().trim().toLowerCase(),
            userAccount.getRole(),
            doctor,
            normalizedTime,
            request.reason().trim(),
            AppointmentStatus.UPCOMING
        );

        return AppointmentResponse.from(appointmentRepository.save(appointment));
    }
}
