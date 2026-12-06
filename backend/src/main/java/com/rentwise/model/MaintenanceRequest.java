package com.rentwise.model;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity @Table(name="maintenance_requests")
public class MaintenanceRequest {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false)
    private LocalDate requestDate;
    @Column(nullable=false)
    private String issueCategory;
    @Column(nullable=false)
    private String description;
    @Column(nullable=false)
    private String priority;
    @Column(nullable=false)
    private String status;
    @Column(nullable=false)
    private String resolutionNotes;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="unit_id", nullable=false) private RentalUnit unit;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="tenant_id") private Tenant tenant;

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public LocalDate getRequestDate(){return requestDate;} public void setRequestDate(LocalDate requestDate){this.requestDate=requestDate;}
    public String getIssueCategory(){return issueCategory;} public void setIssueCategory(String issueCategory){this.issueCategory=issueCategory;}
    public String getDescription(){return description;} public void setDescription(String description){this.description=description;}
    public String getPriority(){return priority;} public void setPriority(String priority){this.priority=priority;}
    public String getStatus(){return status;} public void setStatus(String status){this.status=status;}
    public String getResolutionNotes(){return resolutionNotes;} public void setResolutionNotes(String resolutionNotes){this.resolutionNotes=resolutionNotes;}
    public RentalUnit getUnit(){return unit;} public void setUnit(RentalUnit unit){this.unit=unit;}
    public Tenant getTenant(){return tenant;} public void setTenant(Tenant tenant){this.tenant=tenant;}

}
