
import { useParams, Link } from "react-router-dom";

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

function EmployeeDetails() {
  const { id } = useParams();

  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {
    return <h2>Employee Not Found</h2>;
  }

  return (
    <div className="details-container">
      <h1>Employee Details</h1>

      <div className="details-card">
        <h2>{employee.name}</h2>
        <p><strong>Employee ID:</strong> {employee.id}</p>
        <p><strong>Role:</strong> {employee.role}</p>
        <p><strong>Department:</strong> {employee.department}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Salary:</strong> {employee.salary}</p>

        <Link to="/">Back to Employee List</Link>
      </div>
    </div>
  );
}

export default EmployeeDetails;
