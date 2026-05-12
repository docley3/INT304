import './App.css';
import React, { useState, useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';

function App() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const savedData = localStorage.getItem('employees');
    if (savedData) {
      setEmployees(JSON.parse(savedData));
    }
  }, []);

  const saveData = (data) => {
    localStorage.setItem('employees', JSON.stringify(data));
  };

  const addEmployee = (employee) => {
    const newEmployee = {
      ...employee,
      id: Date.now()
    };

    const updatedEmployees = [...employees, newEmployee];
    setEmployees(updatedEmployees);
    saveData(updatedEmployees);
  };

  const handleCSVUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target.result;
      const rows = text
        .split('\n')
        .map(row => row.trim())
        .filter(row => row);

      const headers = rows[0].split(',').map(header => header.trim());

      const importedEmployees = rows.slice(1).map((row) => {
        const values = row.split(',').map(value => value.trim());

        return {
          id: Date.now() + Math.random(),
          name: values[headers.indexOf('name')],
          email: values[headers.indexOf('email')],
          phone: values[headers.indexOf('phone')]
        };
      });

      const updatedEmployees = [...employees, ...importedEmployees];
      setEmployees(updatedEmployees);
      saveData(updatedEmployees);
    };

    reader.readAsText(file);
  };

  return (
    <div className="App">
      <EmployeeForm addEmployee={addEmployee} />

      <div className="file-upload">
        <h2>Upload Employees CSV</h2>
        <input type="file" accept=".csv" onChange={handleCSVUpload} />
      </div>

      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;