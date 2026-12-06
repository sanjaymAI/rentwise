package com.rentwise.model;
import jakarta.persistence.*;

@Entity @Table(name="properties")
public class Property {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false, unique=true)
    private String propertyCode;
    @Column(nullable=false)
    private String propertyName;
    @Column(nullable=false)
    private String propertyType;
    @Column(nullable=false)
    private String address;
    @Column(nullable=false)
    private String city;
    @Column(nullable=false)
    private String managerName;
    @Column(nullable=false)
    private Boolean active;

    public Long getId(){return id;} public void setId(Long id){this.id=id;}
    public String getPropertyCode(){return propertyCode;} public void setPropertyCode(String propertyCode){this.propertyCode=propertyCode;}
    public String getPropertyName(){return propertyName;} public void setPropertyName(String propertyName){this.propertyName=propertyName;}
    public String getPropertyType(){return propertyType;} public void setPropertyType(String propertyType){this.propertyType=propertyType;}
    public String getAddress(){return address;} public void setAddress(String address){this.address=address;}
    public String getCity(){return city;} public void setCity(String city){this.city=city;}
    public String getManagerName(){return managerName;} public void setManagerName(String managerName){this.managerName=managerName;}
    public Boolean getActive(){return active;} public void setActive(Boolean active){this.active=active;}

}
