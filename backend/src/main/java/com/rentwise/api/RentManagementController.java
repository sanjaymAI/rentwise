package com.rentwise.api;

import com.rentwise.model.*;
import com.rentwise.service.RentManagementService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@RestController
@RequestMapping("/api/rent")
@CrossOrigin(origins = "http://localhost:4200")
public class RentManagementController {

    private final RentManagementService service;

    public RentManagementController(RentManagementService service) {
        this.service = service;
    }

    // Get all invoices
    @GetMapping("/invoices")
    public List<Map<String, Object>> getInvoices() {
        return service.getAllInvoices()
                .stream()
                .map(this::invoiceMap)
                .toList();
    }

    // Get invoice by ID
    @GetMapping("/invoices/{id}")
    public Map<String, Object> getInvoice(@PathVariable Long id) {
        return invoiceMap(service.getInvoice(id));
    }

    // Get invoices for a lease
    @GetMapping("/leases/{leaseId}/invoices")
    public List<Map<String, Object>> getLeaseInvoices(
            @PathVariable Long leaseId) {
        return service.getInvoicesByLease(leaseId)
                .stream()
                .map(this::invoiceMap)
                .toList();
    }

    // Generate invoice
    @PostMapping("/invoices")
    public Map<String, Object> generateInvoice(
            @RequestBody InvoiceRequest request) {
        return invoiceMap(
                service.generateInvoice(
                        request.leaseId(),
                        request.billingMonth()
                )
        );
    }

    // Get all payments
    @GetMapping("/payments")
    public List<Map<String, Object>> getPayments() {
        return service.getPayments()
                .stream()
                .map(this::paymentMap)
                .toList();
    }

    // Get payments for an invoice
    @GetMapping("/invoices/{invoiceId}/payments")
    public List<Map<String, Object>> getInvoicePayments(
            @PathVariable Long invoiceId) {
        return service.getPaymentsByInvoice(invoiceId)
                .stream()
                .map(this::paymentMap)
                .toList();
    }

    // Record payment
    @PostMapping("/payments")
    public Map<String, Object> recordPayment(
            @RequestBody PaymentRequest request) {
        return paymentMap(
                service.recordPayment(
                        request.invoiceId(),
                        request.amount(),
                        request.paymentDate(),
                        request.paymentMethod(),
                        request.notes()
                )
        );
    }

    // Rent summary
    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        return Map.of(
                "totalCollected", service.getTotalCollected(),
                "totalOutstanding", service.getTotalOutstanding(),
                "totalInvoices", service.getAllInvoices().size(),
                "totalPayments", service.getPayments().size()
        );
    }

    // Invoice response
    private Map<String, Object> invoiceMap(RentInvoice invoice) {
        Lease lease = invoice.getLease();

        Map<String, Object> map = new LinkedHashMap<>();

        map.put("id", invoice.getId());
        map.put("invoiceNumber", invoice.getInvoiceNumber());
        map.put("leaseId", lease.getId());
        map.put("leaseNumber", lease.getLeaseNumber());
        map.put("tenantId", lease.getTenant().getId());
        map.put("tenantName", lease.getTenant().getName());
        map.put("unitId", lease.getUnit().getId());
        map.put("unitNumber", lease.getUnit().getUnitNumber());

        map.put("billingMonth", invoice.getBillingMonth());
        map.put("issueDate", invoice.getIssueDate());
        map.put("dueDate", invoice.getDueDate());

        map.put("amountDue", invoice.getAmountDue());
        map.put("amountPaid", invoice.getAmountPaid());
        map.put("balanceDue", invoice.getBalanceDue());
        map.put("status", invoice.getStatus());

        return map;
    }

    // Payment response
    private Map<String, Object> paymentMap(RentPayment payment) {
        RentInvoice invoice = payment.getInvoice();
        Lease lease = invoice.getLease();

        Map<String, Object> map = new LinkedHashMap<>();

        map.put("id", payment.getId());
        map.put("transactionReference", payment.getTransactionReference());

        map.put("invoiceId", invoice.getId());
        map.put("invoiceNumber", invoice.getInvoiceNumber());

        map.put("tenantName", lease.getTenant().getName());
        map.put("unitNumber", lease.getUnit().getUnitNumber());

        map.put("amount", payment.getAmount());
        map.put("paymentDate", payment.getPaymentDate());
        map.put("paymentMethod", payment.getPaymentMethod());
        map.put("notes", payment.getNotes());

        return map;
    }

    // Request DTOs
    public record InvoiceRequest(
            Long leaseId,
            LocalDate billingMonth
    ) {}

    public record PaymentRequest(
            Long invoiceId,
            BigDecimal amount,
            LocalDate paymentDate,
            String paymentMethod,
            String notes
    ) {}
}