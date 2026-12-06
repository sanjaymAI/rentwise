package com.rentwise.service;

import com.rentwise.model.*;
import com.rentwise.repository.*;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class RentManagementService {

    private final RentInvoiceRepository invoiceRepository;
    private final RentPaymentRepository paymentRepository;
    private final LeaseRepository leaseRepository;

    public RentManagementService(
            RentInvoiceRepository invoiceRepository,
            RentPaymentRepository paymentRepository,
            LeaseRepository leaseRepository) {

        this.invoiceRepository = invoiceRepository;
        this.paymentRepository = paymentRepository;
        this.leaseRepository = leaseRepository;
    }

    // ========================= INVOICES =========================

    public List<RentInvoice> getAllInvoices() {
        updateOverdueStatuses();
        return invoiceRepository.findAll();
    }

    public RentInvoice getInvoice(Long id) {
        RentInvoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() ->
                        new ApiException(404, "Rent invoice not found"));

        updateStatus(invoice);
        return invoice;
    }

    public List<RentInvoice> getInvoicesByLease(Long leaseId) {
        updateOverdueStatuses();
        return invoiceRepository.findByLeaseId(leaseId);
    }

    public RentInvoice generateInvoice(
            Long leaseId,
            LocalDate billingMonth) {

        if (billingMonth == null) {
            throw new ApiException(400, "Billing month is required");
        }

        Lease lease = leaseRepository.findById(leaseId)
                .orElseThrow(() ->
                        new ApiException(404, "Lease not found"));

        if (!"Active".equalsIgnoreCase(lease.getLeaseStatus())) {
            throw new ApiException(400,
                    "Invoices can only be generated for active leases");
        }

        LocalDate month = billingMonth.withDayOfMonth(1);
        LocalDate monthEnd = month.withDayOfMonth(month.lengthOfMonth());

        if (lease.getStartDate().isAfter(monthEnd)
                || lease.getEndDate().isBefore(month)) {
            throw new ApiException(400,
                    "Lease is not active during the selected billing month");
        }

        if (invoiceRepository.existsByLeaseIdAndBillingMonth(
                leaseId, month)) {

            throw new ApiException(409,
                    "Invoice already exists for this lease and month");
        }

        RentInvoice invoice = new RentInvoice();

        invoice.setInvoiceNumber(
                "INV-" + UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase()
        );

        invoice.setLease(lease);
        invoice.setBillingMonth(month);
        invoice.setIssueDate(LocalDate.now());
        invoice.setDueDate(month.withDayOfMonth(5));
        invoice.setAmountDue(lease.getMonthlyRent());
        invoice.setAmountPaid(BigDecimal.ZERO);
        invoice.setStatus("UNPAID");

        return invoiceRepository.save(invoice);
    }

    // ========================= PAYMENTS =========================

    public List<RentPayment> getPayments() {
        return paymentRepository.findAll();
    }

    public List<RentPayment> getPaymentsByInvoice(Long invoiceId) {

        getInvoice(invoiceId);

        return paymentRepository.findByInvoiceId(invoiceId);
    }

    public RentPayment recordPayment(
            Long invoiceId,
            BigDecimal amount,
            LocalDate paymentDate,
            String paymentMethod,
            String notes) {

        RentInvoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() ->
                        new ApiException(404, "Rent invoice not found"));

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new ApiException(400,
                    "Payment amount must be greater than zero");
        }

        if (paymentDate == null) {
            paymentDate = LocalDate.now();
        }

        if (paymentDate.isAfter(LocalDate.now())) {
            throw new ApiException(400,
                    "Payment date cannot be in the future");
        }

        if (paymentMethod == null || paymentMethod.isBlank()) {
            throw new ApiException(400,
                    "Payment method is required");
        }

        String method = paymentMethod.trim();

        if (!List.of("Cash", "UPI", "Bank Transfer", "Card")
                .contains(method)) {

            throw new ApiException(400,
                    "Payment method must be Cash, UPI, Bank Transfer or Card");
        }

        updateStatus(invoice);

        BigDecimal balance = invoice.getBalanceDue();

        if (balance.compareTo(BigDecimal.ZERO) <= 0) {
            throw new ApiException(409,
                    "This invoice is already fully paid");
        }

        if (amount.compareTo(balance) > 0) {
            throw new ApiException(400,
                    "Payment cannot exceed the remaining balance of " + balance);
        }

        RentPayment payment = new RentPayment();

        payment.setTransactionReference(
                "TXN-" + UUID.randomUUID()
                        .toString()
                        .substring(0, 12)
                        .toUpperCase()
        );

        payment.setInvoice(invoice);
        payment.setAmount(amount);
        payment.setPaymentDate(paymentDate);
        payment.setPaymentMethod(method);
        payment.setNotes(notes);

        paymentRepository.save(payment);

        invoice.setAmountPaid(
                invoice.getAmountPaid().add(amount)
        );

        updateStatus(invoice);

        invoiceRepository.save(invoice);

        return payment;
    }

    // ========================= STATUS MANAGEMENT =========================

    private void updateStatus(RentInvoice invoice) {

        BigDecimal paid = invoice.getAmountPaid();
        BigDecimal due = invoice.getAmountDue();

        if (paid.compareTo(due) >= 0) {
            invoice.setStatus("PAID");
        } else if (paid.compareTo(BigDecimal.ZERO) > 0) {
            invoice.setStatus("PARTIAL");
        } else if (invoice.getDueDate().isBefore(LocalDate.now())) {
            invoice.setStatus("OVERDUE");
        } else {
            invoice.setStatus("UNPAID");
        }

        invoiceRepository.save(invoice);
    }

    public void updateOverdueStatuses() {

        List<RentInvoice> invoices = invoiceRepository.findAll();

        for (RentInvoice invoice : invoices) {
            updateStatus(invoice);
        }
    }

    // ========================= SUMMARY =========================

    public BigDecimal getTotalCollected() {

        return paymentRepository.findAll()
                .stream()
                .map(RentPayment::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    public BigDecimal getTotalOutstanding() {

        updateOverdueStatuses();

        return invoiceRepository.findAll()
                .stream()
                .map(RentInvoice::getBalanceDue)
                .filter(balance -> balance.compareTo(BigDecimal.ZERO) > 0)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}