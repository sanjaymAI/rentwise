export interface Property {id?:number;propertyCode:string;propertyName:string;propertyType:string;address:string;city:string;managerName:string;active:boolean}
export interface Unit {id?:number;propertyId:number;propertyName?:string;unitNumber:string;floor:number;bedrooms:number;monthlyRent:number;unitStatus:string}
export interface Tenant {id?:number;tenantCode:string;fullName:string;phone:string;email:string;currentAddress:string}
export interface Lease {id?:number;leaseNumber:string;unitId:number;unitNumber?:string;tenantId:number;tenantName?:string;startDate:string;endDate:string;monthlyRent:number;depositAmount:number;leaseStatus:string}
export interface MaintenanceRequest {id?:number;unitId:number;unitNumber?:string;tenantId?:number|null;tenantName?:string;requestDate:string;issueCategory:string;description:string;priority:string;status:string;resolutionNotes?:string}
export interface Dashboard {properties:number;units:number;vacantUnits:number;occupiedUnits:number;tenants:number;activeLeases:number;leasesExpiringSoon:number;openMaintenance:number}
