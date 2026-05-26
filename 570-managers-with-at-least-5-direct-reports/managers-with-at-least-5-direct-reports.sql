SELECT manager.name
FROM Employee AS manager
INNER JOIN Employee AS employee
    ON manager.id = employee.managerId
GROUP BY manager.id
HAVING COUNT(manager.id) >= 5