package com.rentwise.api; import java.math.BigDecimal;import java.time.LocalDate;
public class ApiDtos {
 public record UnitDto(Long id,Long propertyId,String unitNumber,Integer floor,Integer bedrooms,BigDecimal monthlyRent,String unitStatus){}
 public record LeaseDto(Long id,String leaseNumber,Long unitId,Long tenantId,LocalDate startDate,LocalDate endDate,BigDecimal monthlyRent,BigDecimal depositAmount,String leaseStatus){}
 public record RequestDto(Long id,Long unitId,Long tenantId,LocalDate requestDate,String issueCategory,String description,String priority,String status,String resolutionNotes){}
}
