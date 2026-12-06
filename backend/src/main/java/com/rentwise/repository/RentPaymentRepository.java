package com.rentwise.repository;

import com.rentwise.model.RentPayment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RentPaymentRepository extends JpaRepository<RentPayment, Long> {

    List<RentPayment> findByInvoiceId(Long invoiceId);

    List<RentPayment> findByPaymentDateBetween(
            java.time.LocalDate startDate,
            java.time.LocalDate endDate
    );

    boolean existsByTransactionReference(String transactionReference);
}