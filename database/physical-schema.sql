CREATE TABLE Roles (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Users (
    user_id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role_id INTEGER NOT NULL,
    
    CONSTRAINT fk_role
        FOREIGN KEY(role_id)
        REFERENCES Roles(role_id)
);
CREATE TABLE Users (
    user_id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role_id INTEGER NOT NULL,
    
    CONSTRAINT fk_role
        FOREIGN KEY(role_id)
        REFERENCES Roles(role_id)
);
CREATE TABLE Categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(100) UNIQUE NOT NULL
);
CREATE TABLE Medicines (
    medicine_id SERIAL PRIMARY KEY,
    medicine_name VARCHAR(200) NOT NULL,
    barcode VARCHAR(100) UNIQUE,
    category_id INTEGER NOT NULL,
    cost_price DECIMAL(10,2),
    selling_price DECIMAL(10,2),

    CONSTRAINT fk_category
        FOREIGN KEY(category_id)
        REFERENCES Categories(category_id)
);
CREATE TABLE Batches (
    batch_id SERIAL PRIMARY KEY,
    medicine_id INTEGER NOT NULL,
    batch_number VARCHAR(100) UNIQUE NOT NULL,
    quantity INTEGER NOT NULL,
    expiry_date DATE NOT NULL,

    CONSTRAINT fk_medicine
        FOREIGN KEY(medicine_id)
        REFERENCES Medicines(medicine_id)
);
CREATE TABLE Sales (
    sale_id SERIAL PRIMARY KEY,
    customer_id INTEGER,
    user_id INTEGER NOT NULL,
    sale_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_customer
        FOREIGN KEY(customer_id)
        REFERENCES Customers(customer_id),

    CONSTRAINT fk_user
        FOREIGN KEY(user_id)
        REFERENCES Users(user_id)
);
CREATE TABLE SaleItems (
    sale_item_id SERIAL PRIMARY KEY,
    sale_id INTEGER NOT NULL,
    batch_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,

    CONSTRAINT fk_sale
        FOREIGN KEY(sale_id)
        REFERENCES Sales(sale_id),

    CONSTRAINT fk_batch
        FOREIGN KEY(batch_id)
        REFERENCES Batches(batch_id)
);
CREATE TABLE Suppliers (
    supplier_id SERIAL PRIMARY KEY,
    supplier_name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    email VARCHAR(255)
);
CREATE TABLE Purchases (
    purchase_id SERIAL PRIMARY KEY,
    supplier_id INTEGER NOT NULL,
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_supplier
        FOREIGN KEY(supplier_id)
        REFERENCES Suppliers(supplier_id)
);
CREATE TABLE PurchaseItems (
    purchase_item_id SERIAL PRIMARY KEY,
    purchase_id INTEGER NOT NULL,
    medicine_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    cost_price DECIMAL(10,2),

    CONSTRAINT fk_purchase
        FOREIGN KEY(purchase_id)
        REFERENCES Purchases(purchase_id),

    CONSTRAINT fk_purchase_medicine
        FOREIGN KEY(medicine_id)
        REFERENCES Medicines(medicine_id)
);