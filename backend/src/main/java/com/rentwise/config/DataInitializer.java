
package com.rentwise.config;

import com.rentwise.model.AppUser;
import com.rentwise.repository.AppUserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder) {

        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        // Create ADMIN account
        if (!appUserRepository.existsByUsername("admin")) {

            AppUser admin = new AppUser(
                    "admin",
                    "admin@rentwise.com",
                    passwordEncoder.encode("Admin@123"),
                    "ADMIN"
            );

            appUserRepository.save(admin);
        }

        // Create TENANT demo account
        if (!appUserRepository.existsByUsername("tenant")) {

            AppUser tenant = new AppUser(
                    "tenant",
                    "tenant@rentwise.com",
                    passwordEncoder.encode("Tenant@123"),
                    "TENANT"
            );

            appUserRepository.save(tenant);
        }

        System.out.println("==================================");
        System.out.println(" RENTWISE LOGIN ACCOUNTS CREATED ");
        System.out.println(" Admin username: admin");
        System.out.println(" Tenant username: tenant");
        System.out.println("==================================");
    }
}
