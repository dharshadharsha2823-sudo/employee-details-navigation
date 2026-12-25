
import { Link } from "react-router-dom";

const employees = [
  {
    id: 1,
    name: "Arun Kumar",
    role: "Frontend Developer",
    department: "IT",
    email: "arun@gmail.com",
    salary: "₹30,000",
  },
  {
    id: 2,
    name: "Priya",
    role: "Backend Developer",
    department: "IT",
    email: "priya@gmail.com",
    salary: "₹35,000",
  },
  {
    id: 3,
    name: "Karthik",
    role: "HR Manager",
    department: "HR",
    email: "karthik@gmail.com",
    salary: "₹40,000",
  },
  {
    id: 4,
    name: "Divya",
    role: "UI Designer",
    department: "Design",
    email: "divya@gmail.com",
    salary: "₹32,000",
  },
  {
    id: 5,
    name: "Rahul",
    role: "Data Analyst",
    department: "Analytics",
    email: "rahul@gmail.com",
    salary: "₹38,000",
  },
];

function EmployeeList() {
  return (
    <div className="container">
      <h1>Employee Management Dashboard</h1>
      <h2>Employee List</h2>

      <div className="employee-list">
        {employees.map((employee) => (
          <div className="employee-card" key={employee.id}>
            <h3>{employee.name}</h3>
            <p>Role: {employee.role}</p>
            <p>Department: {employee.department}</p>

            <Link to={`/employee/${employee.id}`}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeList;
