
-- =====================================
-- STUDENT MANAGEMENT DATABASE
-- =====================================

-- 1. Delete existing objects (to execute again)
DROP VIEW IF EXISTS Student_view;
DROP TABLE IF EXISTS Student22;
DROP TABLE IF EXISTS Departments3;
GO

-- 2. Create Student Table
CREATE TABLE Student22
(
    Student_ID INT PRIMARY KEY,
    Student_Name VARCHAR(30),
    Dept_ID INT,
    Marks INT,
    City VARCHAR(30)
);
GO

-- 3. Insert Student Records
INSERT INTO Student22 VALUES
(101, 'Arun', 10, 85, 'Chennai'),
(102, 'Bala', 20, 65, 'Madurai'),
(103, 'Charan', 10, 90, 'Coimbatore'),
(104, 'Divya', 30, 75, 'Chennai'),
(105, 'Ezhil', NULL, 55, 'Rajapalayam'),
(106, 'Kumar', 20, 95, 'Madurai');
GO

-- 4. Display Student Records
SELECT * FROM Student22;
GO

-- 5. Create Department Table
CREATE TABLE Departments3
(
    Dept_ID INT PRIMARY KEY,
    Dept_Name VARCHAR(30),
    HOD_Name VARCHAR(30)
);
GO

-- 6. Insert Department Records
INSERT INTO Departments3 VALUES
(10, 'CSE', 'KESAVAN'),
(20, 'CSBS', 'GOMATHY'),
(30, 'IT', 'DINESH');
GO

-- 7. Display Department Records
SELECT * FROM Departments3;
GO

-- 8. Students scoring above average marks
SELECT *
FROM Student22
WHERE Marks > (SELECT AVG(Marks) FROM Student22);
GO

-- 9. Student scoring maximum marks
SELECT *
FROM Student22
WHERE Marks = (SELECT MAX(Marks) FROM Student22);
GO

-- 10. Students belonging to CSE
SELECT Student_Name
FROM Student22
WHERE Dept_ID IN
(
    SELECT Dept_ID
    FROM Departments3
    WHERE Dept_Name = 'CSE'
);
GO

-- 11. Students scoring more than Bala
SELECT Student_Name
FROM Student22
WHERE Marks >
(
    SELECT Marks
    FROM Student22
    WHERE Student_Name = 'Bala'
);
GO

-- 12. Create View
CREATE VIEW Student_view AS
SELECT Student_ID, Student_Name, City
FROM Student22;
GO

-- 13. Display View
SELECT * FROM Student_view;
GO
