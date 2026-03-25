package com.example.backend.appointment;

import com.example.backend.auth.UserRole;
import com.example.backend.appointment.dto.AppointmentRequest;
import com.example.backend.appointment.dto.AppointmentResponse;
import com.example.backend.doctor.dto.DoctorResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Validated
@RestController
@RequestMapping("/api")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @GetMapping("/doctors")
    public List<DoctorResponse> getDoctors() {
        return appointmentService.getDoctors();
    }

    @GetMapping("/appointments")
    public List<AppointmentResponse> getAppointments(
        @RequestParam String viewerUsername,
        @RequestParam UserRole viewerRole
    ) {
        return appointmentService.getAppointmentsForViewer(viewerUsername, viewerRole);
    }

    @PostMapping("/appointments")
    @ResponseStatus(HttpStatus.CREATED)
    public AppointmentResponse createAppointment(@Valid @RequestBody AppointmentRequest request) {
        return appointmentService.createAppointment(request);
    }
}
