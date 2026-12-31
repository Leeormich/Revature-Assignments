package com.cts;

import java.util.List;


import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;
import org.hibernate.query.Query;

import com.cts.persistence.HibernateUtil;

public class UseNativeQuery {

	public static void main(String[] args) {
		try (Session session = HibernateUtil.getSessionFactory().openSession()) {
			System.out.println();
			
			// Display All Employees: Retrieve all employee records from the database.
			String sql = "SELECT * FROM EMPLOYEE2";
            NativeQuery<Employee> nq = session.createNativeQuery(sql, Employee.class);

            List<Employee> emps = nq.getResultList();

            System.out.println();
            emps.stream().forEach(System.out::println);
			System.out.println();
			
			
			// Find Employees by Salary: Retrieve employees whose salary is greater than 40,000.
			double eSalary = 40000.00;
			String sql2 = "SELECT * FROM EMPLOYEE2 WHERE salary > :eSalary";
			NativeQuery<Employee> nq2 = session.createNativeQuery(sql2, Employee.class);
			nq2.setParameter("eSalary", eSalary);
			List<Employee> emps2 = nq2.getResultList();
			
			
			for (Employee emp : emps2) {
				System.out.println(emp);
			}
			System.out.println();
			
			// Find Employee by First Name: Retrieve employee details whose first name is Percy.
			String eName = "Percy";
			String sql3 = "SELECT * FROM EMPLOYEE2 WHERE first_name = :eName";
			NativeQuery<Employee> nq3 = session.createNativeQuery(sql3, Employee.class);
			nq3.setParameter("eName", eName);
			
			Employee emp3 = nq3.uniqueResult();
			
			System.out.println(emp3);
			System.out.println();
			
			
			// Sort Employees: Retrieve all employees ordered by salary in descending order.
			String sql4 = "SELECT * FROM EMPLOYEE2 ORDER BY salary DESC";
			NativeQuery<Employee> nq4 = session.createNativeQuery(sql4, Employee.class);
			
			List<Employee> emps4 = nq4.getResultList();

			for (Employee emp : emps4) {
				System.out.println(emp);
			}
			System.out.println();
			
			
			// Salary Aggregation: Calculate the maximum, minimum, and average salary of all employees.
			String sql5 = "SELECT MAX(salary), MIN(salary), AVG(salary) FROM EMPLOYEE2";
			
			Object[] salaryStats = (Object[]) session.createNativeQuery(sql5).uniqueResult();

			System.out.println("Maximum salary: " + salaryStats[0]);
			System.out.println("Minimum salary: " + salaryStats[1]);
			System.out.println("Average salary: " + salaryStats[2]);
		}

	}
	
	
	

}
