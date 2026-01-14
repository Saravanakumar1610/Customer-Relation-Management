
USE CRM_DB;
GO


CREATE TABLE Customers (
    Id INT IDENTITY PRIMARY KEY,
    Name NVARCHAR(100),
	Company NVARCHAR(100),
    Email NVARCHAR(100),
    Phone NVARCHAR(20),
    Status NVARCHAR(20)
);

select * from dbo.customers;

