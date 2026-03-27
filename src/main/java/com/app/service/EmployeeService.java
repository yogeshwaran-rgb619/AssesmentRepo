package com.app.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.app.entity.Employee;
import com.app.repository.EmployeeRepository;

@Service
public class EmployeeService {
	
	@Autowired
	private EmployeeRepository employeeRepository;
	
	public String addEmployee (Employee e) {
		Employee emp=employeeRepository.save(e);
		return "Employee Saved for "+emp.getEmployeeName();
	}
	
	
	public List<Employee> getAllEmployees(){
		return employeeRepository.findAll();
	}
}
