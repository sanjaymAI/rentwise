package com.rentwise.model;

import jakarta.persistence.*;

@Entity
@Table(name = "tenants")
public class Tenant {

   @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
   private Long id;

   @Column(nullable = false, unique = true)
   private String tenantCode;

   @Column(nullable = false)
   private String fullName;

   @Column(nullable = false)
   private String phone;

   @Column(nullable = false, unique = true)
   private String email;

   @Column(nullable = false)
   private String currentAddress;

   public Tenant() {
   }

   public Long getId() {
      return id;
   }

   public void setId(Long id) {
      this.id = id;
   }

   public String getTenantCode() {
      return tenantCode;
   }

   public void setTenantCode(String tenantCode) {
      this.tenantCode = tenantCode;
   }

   public String getFullName() {
      return fullName;
   }

   public void setFullName(String fullName) {
      this.fullName = fullName;
   }

   // Compatibility getter for code using tenant.getName()
   public String getName() {
      return fullName;
   }

   public String getPhone() {
      return phone;
   }

   public void setPhone(String phone) {
      this.phone = phone;
   }

   public String getEmail() {
      return email;
   }

   public void setEmail(String email) {
      this.email = email;
   }

   public String getCurrentAddress() {
      return currentAddress;
   }

   public void setCurrentAddress(String currentAddress) {
      this.currentAddress = currentAddress;
   }
}