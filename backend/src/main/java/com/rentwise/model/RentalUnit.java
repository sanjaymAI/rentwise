package com.rentwise.model;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity @Table(name="rental_units")
public class RentalUnit {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false)
    private String unitNumber;
    @Column(nullable=false)
    private Integer floor;
    @Column(nullable=false)
    private Integer bedrooms;
    @Column(nullable=false, precision=12, scale=2)
    private BigDecimal monthlyRent;
    @Column(nullable=false)
    private String unitStatus;
    @ManyToOne(fetch=FetchType.LAZY) @JoinColumn(name="property_id", nullable=false) private Property property;

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getUnitNumber(){return unitNumber;} public void setUnitNumber(String unitNumber){this.unitNumber=unitNumber;}
    public Integer getFloor(){return floor;} public void setFloor(Integer floor){this.floor=floor;}
    public Integer getBedrooms(){return bedrooms;} public void setBedrooms(Integer bedrooms){this.bedrooms=bedrooms;}
    public BigDecimal getMonthlyRent(){return monthlyRent;} public void setMonthlyRent(BigDecimal monthlyRent){this.monthlyRent=monthlyRent;}
    public String getUnitStatus(){return unitStatus;} public void setUnitStatus(String unitStatus){this.unitStatus=unitStatus;}
    public Property getProperty(){return property;} public void setProperty(Property property){this.property=property;}

}
