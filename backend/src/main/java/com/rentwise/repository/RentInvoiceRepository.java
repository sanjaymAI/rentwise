package com.rentwise.repository;

import com.rentwise.model.RentInvoice;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface RentInvoiceRepository extends JpaRepository<RentInvoice, Long> {

    List<RentInvoice> findByLeaseId(Long leaseId);

    Optional<RentInvoice> findByInvoiceNumber(String invoiceNumber);

    boolean existsByLeaseIdAndBillingMonth(
            Long leaseId,
            LocalDate billingMonth
    );

    List<RentInvoice> findByStatus(String status);

    List<RentInvoice> findByDueDateBeforeAndStatusNot(
            LocalDate date,
            String status
    );
}