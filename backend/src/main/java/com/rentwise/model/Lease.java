package com.rentwise.model;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity @Table(name="leases")
public class Lease {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, unique=true)
    private String leaseNumber;
    @Column(nullable=false)
    private LocalDate startDate;
    @Column(nullable=false)
    private LocalDate endDate;
    @Column(nullable=false, precision=12, scale=2)
    private BigDecimal monthlyRent;
    @Column(nullable=false, precision=12, scale=2)
    private BigDecimal depositAmount;
    @Column(nullable=false)
    private String leaseStatus;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="unit_id", nullable=false) private RentalUnit unit;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="tenant_id", nullable=false) private Tenant tenant;

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getLeaseNumber(){return leaseNumber;} public void setLeaseNumber(String leaseNumber){this.leaseNumber=leaseNumber;}
    public LocalDate getStartDate(){return startDate;} public void setStartDate(LocalDate startDate){this.startDate=startDate;}
    public LocalDate getEndDate(){return endDate;} public void setEndDate(LocalDate endDate){this.endDate=endDate;}
    public BigDecimal getMonthlyRent(){return monthlyRent;} public void setMonthlyRent(BigDecimal monthlyRent){this.monthlyRent=monthlyRent;}
    public BigDecimal getDepositAmount(){return depositAmount;} public void setDepositAmount(BigDecimal depositAmount){this.depositAmount=depositAmount;}
    public String getLeaseStatus(){return leaseStatus;} public void setLeaseStatus(String leaseStatus){this.leaseStatus=leaseStatus;}
    public RentalUnit getUnit(){return unit;} public void setUnit(RentalUnit unit){this.unit=unit;}
    public Tenant getTenant(){return tenant;} public void setTenant(Tenant tenant){this.tenant=tenant;}

}
