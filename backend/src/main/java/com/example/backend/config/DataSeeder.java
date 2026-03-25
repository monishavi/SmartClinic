package com.example.backend.config;

import com.example.backend.auth.UserAccount;
import com.example.backend.auth.UserAccountRepository;
import com.example.backend.auth.UserRole;
import com.example.backend.doctor.Doctor;
import com.example.backend.doctor.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.List;

@Configuration
public class DataSeeder {

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Bean
    CommandLineRunner seedDoctorsAndUsers(DoctorRepository doctorRepository, UserAccountRepository userAccountRepository) {
        return args -> {
            if (doctorRepository.count() == 0) {
                doctorRepository.saveAll(List.of(
                    new Doctor("Dr. Amelia Carter", "Cardiologist", "City Wellness Center", "New York", "amelia.carter", "amelia.carter@smartclinic.com"),
                    new Doctor("Dr. Ethan Morris", "Neurologist", "Elite Health Clinic", "New York", "ethan.morris", "ethan.morris@smartclinic.com"),
                    new Doctor("Dr. Sophia Lee", "Dermatologist", "Riverside Medical", "New Jersey", "sophia.lee", "sophia.lee@smartclinic.com"),
                    new Doctor("Dr. Mason Reid", "Orthopedic Surgeon", "Riverside Medical", "New Jersey", "mason.reid", "mason.reid@smartclinic.com")
                ));
            }

            if (userAccountRepository.count() == 0) {
                userAccountRepository.saveAll(List.of(
                    new UserAccount("Smart Clinic Admin", "admin", passwordEncoder.encode("admin123"), UserRole.ADMIN),
                    new UserAccount("Monisha V", "monisha123", passwordEncoder.encode("patient123"), UserRole.PATIENT),
                    new UserAccount("Dr. Amelia Carter", "amelia.carter", passwordEncoder.encode("doctor123"), UserRole.DOCTOR)
                ));
            }
        };
    }
}
