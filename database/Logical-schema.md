ROLES ( RoleID PK, RoleName )

USERS ( UserID PK, FirstName, LastName, Email, Password, RoleID FK )

CUSTOMERS ( CustomerID PK, FirstName, LastName, PhoneNumber )

CATEGORIES ( CategoryID PK, CategoryName )

MEDICINES ( MedicineID PK, MedicineName, CategoryID FK, Barcode, CostPrice, SellingPrice )

BATCHES ( BatchID PK, MedicineID FK, BatchNumber, Quantity, ExpiryDate )