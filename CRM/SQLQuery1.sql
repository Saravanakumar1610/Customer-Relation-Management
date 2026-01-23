ALTER TABLE Customers
ADD
-- BASIC INFO
CustomerType NVARCHAR(20),
FirstName NVARCHAR(100),
LastName NVARCHAR(100),
CompanyName NVARCHAR(150),
DisplayName NVARCHAR(150),
Gender NVARCHAR(20),
DateOfBirth DATE,
ProfileImage NVARCHAR(255),

-- CONTACT INFO
AlternateEmail NVARCHAR(100),
Mobile NVARCHAR(20),
AlternateMobile NVARCHAR(20),
WhatsappNumber NVARCHAR(20),
PhoneCountryCode NVARCHAR(10),

-- ADDRESS
AddressLine1 NVARCHAR(200),
AddressLine2 NVARCHAR(200),
City NVARCHAR(100),
State NVARCHAR(100),
Country NVARCHAR(100),
Pincode NVARCHAR(20),
Latitude DECIMAL(9,6),
Longitude DECIMAL(9,6),

-- BUSINESS
GstNumber NVARCHAR(20),
PanNumber NVARCHAR(20),
Industry NVARCHAR(100),
CompanySize NVARCHAR(50),
Website NVARCHAR(150);



ALTER TABLE Customers
ALTER COLUMN Latitude DECIMAL(18,6);

ALTER TABLE Customers
ALTER COLUMN Longitude DECIMAL(18,6);

select * from dbo.Customers;
