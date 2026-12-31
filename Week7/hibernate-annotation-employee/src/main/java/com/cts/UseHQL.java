package com.cts;

import java.util.List;

import org.hibernate.Session;
import org.hibernate.query.Query;

import com.cts.persistence.HibernateUtil;

public class UseHQL {

	public static void main(String[] args) {
		try (Session session = HibernateUtil.getSessionFactory().openSession()) {
			System.out.println();
			
			// Display All Employees: Retrieve all employee records from the database.
			String hql = "FROM Employee";
			Query<Employee> query = session.createQuery(hql, Employee.class);
			List<Employee> employees = query.list();

			for (Employee emp : employees) {
				System.out.println(emp);
			}
			System.out.println();
			
			
			// Find Employees by Salary: Retrieve employees whose salary is greater than 40,000.
			double eSalary = 40000.00;
			String hql2 = "FROM Employee WHERE salary > :eSalary";
			Query<Employee> query2 = session.createQuery(hql2, Employee.class);
			query2.setParameter("eSalary", eSalary);
			List<Employee> employees2 = query2.list();

			for (Employee emp : employees2) {
				System.out.println(emp);
			}
			System.out.println();
			
			// Find Employee by First Name: Retrieve employee details whose first name is Percy.
			String eName = "Percy";
			String hql3 = "FROM Employee WHERE first_name = :eName";
			Query<Employee> query3 = session.createQuery(hql3, Employee.class);
			query3.setParameter("eName", eName);
			Employee employee3 = query3.uniqueResult();
			System.out.println(employee3);
			System.out.println();
			
			
			// Sort Employees: Retrieve all employees ordered by salary in descending order.
			String hql4 = "FROM Employee ORDER BY salary DESC";
			Query<Employee> query4 = session.createQuery(hql4, Employee.class);
			List<Employee> employees4 = query4.list();

			for (Employee emp : employees4) {
				System.out.println(emp);
			}
			System.out.println();
			
			
			// Salary Aggregation: Calculate the maximum, minimum, and average salary of all employees.
			String hql5 = "SELECT MAX(e.salary), MIN(e.salary), AVG(e.salary) FROM Employee e";
			Query<Object[]> query5 = session.createQuery(hql5, Object[].class);
			Object[] salaryStats = query5.uniqueResult();

			System.out.println("Maximum salary: " + salaryStats[0]);
			System.out.println("Minimum salary: " + salaryStats[1]);
			System.out.println("Average salary: " + salaryStats[2]);
		}

	}
}
