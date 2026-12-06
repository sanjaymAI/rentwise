
package com.rentwise.api;

import com.rentwise.model.*;
import com.rentwise.service.*;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {
        "http://localhost:4200",
        "http://localhost:4300"
})
public class ApiController {

 private final RentalService s;

 public ApiController(RentalService s) {
  this.s = s;
 }

 // ========================= DASHBOARD =========================

 @GetMapping("/dashboard")
 public Map<String, Object> dashboard() {
  return s.dashboard();
 }

 // ========================= PROPERTIES =========================

 @GetMapping("/properties")
 public List<Property> properties() {
  return s.properties();
 }

 @GetMapping("/properties/{id}")
 public Property property(@PathVariable Long id) {
  return s.property(id);
 }

 @PostMapping("/properties")
 public Property createProperty(@RequestBody Property p) {
  return s.save(p);
 }

 @PutMapping("/properties/{id}")
 public Property updateProperty(
         @PathVariable Long id,
         @RequestBody Property p) {

  p.setId(id);
  return s.save(p);
 }

 @DeleteMapping("/properties/{id}")
 public ResponseEntity<Void> deleteProperty(@PathVariable Long id) {
  s.deleteProperty(id);
  return ResponseEntity.noContent().build();
 }

 // ========================= RENTAL UNITS =========================

 @GetMapping("/units")
 public List<Map<String, Object>> units() {
  return s.units().stream()
          .map(this::unitMap)
          .toList();
 }

 @GetMapping("/units/{id}")
 public Map<String, Object> unit(@PathVariable Long id) {
  return unitMap(s.unit(id));
 }

 @PostMapping("/units")
 public Map<String, Object> createUnit(
         @RequestBody ApiDtos.UnitDto d) {

  RentalUnit u = unitFrom(d);
  return unitMap(s.saveUnit(u));
 }

 @PutMapping("/units/{id}")
 public Map<String, Object> updateUnit(
         @PathVariable Long id,
         @RequestBody ApiDtos.UnitDto d) {

  RentalUnit u = unitFrom(d);
  u.setId(id);

  return unitMap(s.saveUnit(u));
 }

 @DeleteMapping("/units/{id}")
 public ResponseEntity<Void> deleteUnit(@PathVariable Long id) {
  s.deleteUnit(id);
  return ResponseEntity.noContent().build();
 }

 private RentalUnit unitFrom(ApiDtos.UnitDto d) {

  RentalUnit u = new RentalUnit();

  u.setUnitNumber(d.unitNumber());
  u.setFloor(d.floor());
  u.setBedrooms(d.bedrooms());
  u.setMonthlyRent(d.monthlyRent());

  u.setUnitStatus(
          d.unitStatus() == null
                  ? "Vacant"
                  : d.unitStatus()
  );

  u.setProperty(s.property(d.propertyId()));

  return u;
 }

 private Map<String, Object> unitMap(RentalUnit u) {

  Map<String, Object> response = new LinkedHashMap<>();

  response.put("id", u.getId());
  response.put("unitNumber", u.getUnitNumber());
  response.put("floor", u.getFloor() == null ? 0 : u.getFloor());
  response.put("bedrooms", u.getBedrooms() == null ? 0 : u.getBedrooms());
  response.put("monthlyRent", u.getMonthlyRent());
  response.put("unitStatus", u.getUnitStatus());
  response.put("propertyId", u.getProperty().getId());
  response.put("propertyName", u.getProperty().getPropertyName());

  return response;
 }

 // ========================= TENANTS =========================

 @GetMapping("/tenants")
 public List<Tenant> tenants() {
  return s.tenants();
 }

 @GetMapping("/tenants/{id}")
 public Tenant tenant(@PathVariable Long id) {
  return s.tenant(id);
 }

 @PostMapping("/tenants")
 public Tenant createTenant(@RequestBody Tenant t) {
  return s.saveTenant(t);
 }

 @PutMapping("/tenants/{id}")
 public Tenant updateTenant(
         @PathVariable Long id,
         @RequestBody Tenant t) {

  t.setId(id);
  return s.saveTenant(t);
 }

 @DeleteMapping("/tenants/{id}")
 public ResponseEntity<Void> deleteTenant(@PathVariable Long id) {
  s.deleteTenant(id);
  return ResponseEntity.noContent().build();
 }

 // ========================= LEASES =========================

 @GetMapping("/leases")
 public List<Map<String, Object>> leases() {
  return s.leases().stream()
          .map(this::leaseMap)
          .toList();
 }

 @GetMapping("/leases/{id}")
 public Map<String, Object> lease(@PathVariable Long id) {
  return leaseMap(s.lease(id));
 }

 @PostMapping("/leases")
 public Map<String, Object> createLease(
         @RequestBody ApiDtos.LeaseDto d) {

  return leaseMap(s.saveLease(leaseFrom(d)));
 }

 @PutMapping("/leases/{id}")
 public Map<String, Object> updateLease(
         @PathVariable Long id,
         @RequestBody ApiDtos.LeaseDto d) {

  Lease l = leaseFrom(d);
  l.setId(id);

  return leaseMap(s.saveLease(l));
 }

 @DeleteMapping("/leases/{id}")
 public ResponseEntity<Void> deleteLease(@PathVariable Long id) {
  s.deleteLease(id);
  return ResponseEntity.noContent().build();
 }

 private Lease leaseFrom(ApiDtos.LeaseDto d) {

  Lease l = new Lease();

  l.setLeaseNumber(d.leaseNumber());
  l.setStartDate(d.startDate());
  l.setEndDate(d.endDate());
  l.setMonthlyRent(d.monthlyRent());
  l.setDepositAmount(d.depositAmount());

  l.setLeaseStatus(
          d.leaseStatus() == null
                  ? "Active"
                  : d.leaseStatus()
  );

  l.setUnit(s.unit(d.unitId()));
  l.setTenant(s.tenant(d.tenantId()));

  return l;
 }

 private Map<String, Object> leaseMap(Lease l) {

  Map<String, Object> response = new LinkedHashMap<>();

  response.put("id", l.getId());
  response.put("leaseNumber", l.getLeaseNumber());
  response.put("unitId", l.getUnit().getId());
  response.put("unitNumber", l.getUnit().getUnitNumber());
  response.put("tenantId", l.getTenant().getId());
  response.put("tenantName", l.getTenant().getFullName());
  response.put("startDate", l.getStartDate());
  response.put("endDate", l.getEndDate());
  response.put("monthlyRent", l.getMonthlyRent());
  response.put("depositAmount", l.getDepositAmount());
  response.put("leaseStatus", l.getLeaseStatus());

  return response;
 }

 // ========================= MAINTENANCE =========================

 @GetMapping("/maintenance-requests")
 public List<Map<String, Object>> requests() {
  return s.requests().stream()
          .map(this::requestMap)
          .toList();
 }

 @GetMapping("/maintenance-requests/{id}")
 public Map<String, Object> request(@PathVariable Long id) {
  return requestMap(s.request(id));
 }

 @PostMapping("/maintenance-requests")
 public Map<String, Object> createRequest(
         @RequestBody ApiDtos.RequestDto d) {

  return requestMap(s.saveRequest(requestFrom(d)));
 }

 @PutMapping("/maintenance-requests/{id}")
 public Map<String, Object> updateRequest(
         @PathVariable Long id,
         @RequestBody ApiDtos.RequestDto d) {

  MaintenanceRequest r = requestFrom(d);
  r.setId(id);

  return requestMap(s.saveRequest(r));
 }

 @DeleteMapping("/maintenance-requests/{id}")
 public ResponseEntity<Void> deleteRequest(@PathVariable Long id) {
  s.deleteRequest(id);
  return ResponseEntity.noContent().build();
 }

 private MaintenanceRequest requestFrom(ApiDtos.RequestDto d) {

  MaintenanceRequest r = new MaintenanceRequest();

  r.setRequestDate(d.requestDate());
  r.setIssueCategory(d.issueCategory());
  r.setDescription(d.description());

  r.setPriority(
          d.priority() == null
                  ? "Medium"
                  : d.priority()
  );

  r.setStatus(
          d.status() == null
                  ? "Open"
                  : d.status()
  );

  r.setResolutionNotes(d.resolutionNotes());
  r.setUnit(s.unit(d.unitId()));

  if (d.tenantId() != null) {
   r.setTenant(s.tenant(d.tenantId()));
  }

  return r;
 }

 private Map<String, Object> requestMap(MaintenanceRequest r) {

  Map<String, Object> response = new LinkedHashMap<>();

  response.put("id", r.getId());
  response.put("unitId", r.getUnit().getId());
  response.put("unitNumber", r.getUnit().getUnitNumber());

  response.put(
          "tenantId",
          r.getTenant() == null
                  ? null
                  : r.getTenant().getId()
  );

  response.put(
          "tenantName",
          r.getTenant() == null
                  ? "—"
                  : r.getTenant().getFullName()
  );

  response.put("requestDate", r.getRequestDate());
  response.put("issueCategory", r.getIssueCategory());
  response.put("description", r.getDescription());
  response.put("priority", r.getPriority());
  response.put("status", r.getStatus());
  response.put("resolutionNotes", r.getResolutionNotes());

  return response;
 }
}
