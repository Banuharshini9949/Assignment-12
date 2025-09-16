import React from "react";
import { useSelector } from "react-redux";
import EmployeeCard from "./components/EmployeeCard";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const employees = useSelector((state) => state.employees.list);

  return (
    <div className="container">
      <h2 className="text-center mt-4 mb-4">👨‍💼 Team Profiles</h2>
      <div className="d-flex flex-wrap justify-content-center">
        {employees.map((emp) => (
          <EmployeeCard key={emp.id} employee={emp} />
        ))}
      </div>
    </div>
  );
}

export default App;
