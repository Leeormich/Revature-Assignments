package com.cts;

import java.util.List;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;

import org.hibernate.Session;
import org.hibernate.query.Query;

import com.cts.persistence.HibernateUtil;

public class UseCriteriaApi {
	public static void main(String[] args) {
		try (Session session = HibernateUtil.getSessionFactory().openSession();) {
			System.out.println();
			
			// Display All Employees: Retrieve all employee records from the database.
			CriteriaBuilder cb = session.getCriteriaBuilder();
			CriteriaQuery<Employee> cq = cb.createQuery(Employee.class);

			Root<Employee> root = cq.from(Employee.class);
			cq.select(root);

			List<Employee> emps = session.createQuery(cq).getResultList();

			for (Employee emp : emps) {
				System.out.println(emp);
			}
			System.out.println();
			
			
			// Find Employees by Salary: Retrieve employees whose salary is greater than 40,000.
			double eSalary = 40000.00;

			CriteriaQuery<Employee> cq2 = cb.createQuery(Employee.class);
			Root<Employee> root2 = cq2.from(Employee.class);
			cq2.select(root2)
			   .where(cb.gt(root2.<Double>get("salary"), eSalary));

			List<Employee> emps2 = session.createQuery(cq2).getResultList();

			for (Employee emp : emps2) {
			    System.out.println(emp);
			}
			System.out.println();


			// Find Employee by First Name: Retrieve employee details whose first name is Percy.
			String eName = "Percy";

			CriteriaQuery<Employee> cq3 = cb.createQuery(Employee.class);
			Root<Employee> root3 = cq3.from(Employee.class);
			cq3.select(root3)
			   .where(cb.equal(root3.get("firstName"), eName));

			Employee emp3 = session.createQuery(cq3).uniqueResult();
			System.out.println(emp3);
			System.out.println();


			// Sort Employees: Retrieve all employees ordered by salary in descending order.
			CriteriaQuery<Employee> cq4 = cb.createQuery(Employee.class);
			Root<Employee> root4 = cq4.from(Employee.class);
			cq4.select(root4)
			   .orderBy(cb.desc(root4.get("salary")));

			List<Employee> emps4 = session.createQuery(cq4).getResultList();

			for (Employee emp : emps4) {
			    System.out.println(emp);
			}
			System.out.println();


			// Salary Aggregation: Calculate the maximum, minimum, and average salary of all employees.
			CriteriaQuery<Object[]> cq5 = cb.createQuery(Object[].class);
			Root<Employee> root5 = cq5.from(Employee.class);
			cq5.multiselect(
			    cb.max(root5.<Double>get("salary")),
			    cb.min(root5.<Double>get("salary")),
			    cb.avg(root5.<Double>get("salary"))
			);

			Object[] salaryStats = session.createQuery(cq5).getSingleResult();

			System.out.println("Maximum salary: " + salaryStats[0]);
			System.out.println("Minimum salary: " + salaryStats[1]);
			System.out.println("Average salary: " + salaryStats[2]);
			

		} 

	}
}
