package com.cts;

import java.util.List;

import javax.persistence.Query;

import org.hibernate.Session;

import com.cts.persistence.HibernateUtil;

public class UseJPQL {

	public static void main(String[] args) {
		try (Session session = HibernateUtil.getSessionFactory().openSession()) {
			System.out.println();

			// Display All Employees: Retrieve all employee records from the database.
			String jpql1 = "SELECT e FROM Employee e";
			Query query1 = session.createQuery(jpql1);
			List<Employee> emps = query1.getResultList();

			for (Employee emp : emps) {
				System.out.println(emp);
			}
			System.out.println();

			// Find Employees by Salary: Retrieve employees whose salary is greater than
			// 40,000.
			double eSalary = 40000.00;
			String jpql2 = "SELECT e FROM Employee e WHERE e.salary > :salary";

			Query query2 = session.createQuery(jpql2);
			query2.setParameter("salary", eSalary);

			List<Employee> emps2 = query2.getResultList();

			for (Employee emp : emps2) {
				System.out.println(emp);
			}
			System.out.println();

			// Find Employee by First Name: Retrieve employee details whose first name is Percy.
			String eName = "Percy";
			String jpql3 = "SELECT e FROM Employee e WHERE e.firstName = :eName";
			Query query3 = session.createQuery(jpql3);
			query3.setParameter("eName", eName);
			Employee emp3 = (Employee) query3.getSingleResult();
			System.out.println(emp3);
			System.out.println();

			// Sort Employees: Retrieve all employees ordered by salary in descending order.
			String jpql4 = "SELECT e FROM Employee e ORDER BY e.salary DESC";
			Query query4 = session.createQuery(jpql4);
			List<Employee> emps4 = query4.getResultList();

			for (Employee emp : emps4) {
				System.out.println(emp);
			}
			System.out.println();

			// Salary Aggregation: Calculate the maximum, minimum, and average salary of all
			// employees.
			String jpql5 = "SELECT MAX(e.salary), MIN(e.salary), AVG(e.salary) FROM Employee e";
			Query query5 = session.createQuery(jpql5);
			Object[] salaryStats = (Object[]) query5.getSingleResult();

			System.out.println("Maximum salary: " + salaryStats[0]);
			System.out.println("Minimum salary: " + salaryStats[1]);
			System.out.println("Average salary: " + salaryStats[2]);

		}

	}

}
