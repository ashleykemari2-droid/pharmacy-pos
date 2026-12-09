Pharmacy POS ERD
Entities
Roles
Users
Customers
Suppliers
Categories
Medicines
Batches
Purchases
PurchaseItems
Sales
SaleItems
Payments
Prescriptions
PrescriptionItems
AuditLogs

Roles
RoleID (PK)
RoleName
Users
UserID (PK)
FirstName
LastName
Email
Password
RoleID (FK)
Customers
CustomerID (PK)
FirstName
LastName
PhoneNumber
Suppliers
SupplierID (PK)
SupplierName
PhoneNumber
Email
Categories
CategoryID (PK)
CategoryName

Medicines
MedicineID (PK)
MedicineName
CategoryID (FK)
Barcode
CostPrice
SellingPrice
Batches
BatchID (PK)
MedicineID (FK)
BatchNumber
Quantity
ExpiryDate

Sales
SaleID (PK)
CustomerID (FK)
UserID (FK)
SaleDate
TotalAmount
SaleItems
SaleItemID (PK)
SaleID (FK)
BatchID (FK)
Quantity
UnitPrice

Relationships
Role 1 ---- M Users

Customer 1 ---- M Sales

User 1 ---- M Sales

Category 1 ---- M Medicines

Medicine 1 ---- M Batches

Supplier 1 ---- M Purchases

Purchase 1 ---- M PurchaseItems

Medicine 1 ---- M PurchaseItems

Sale 1 ---- M SaleItems

Batch 1 ---- M SaleItems