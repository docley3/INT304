import React from 'react';
//- {employee.email} - {employee.phone} add these if you want to display them
function EmployeeList(props) {
  return (
    <div className="employee-list">
      <h2>Employee List</h2>

      <ul>
        {props.employees.map((employee) => (
          <li key={employee.id}>
            {employee.name} 
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EmployeeList;