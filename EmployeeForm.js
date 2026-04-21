import React from 'react';
import './EmployeeForm.css';

class EmployeeForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      phone: '',
      employees: []
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({
      [name]: value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const newEmployee = {
      name: this.state.name,
      email: this.state.email,
      phone: this.state.phone
    };

    this.setState((prevState) => ({
      employees: [...prevState.employees, newEmployee],
      name: '',
      email: '',
      phone: ''
    }));
  };

  render() {
    return (
      <div className="employee-form-container">
        <h1>Add Employee</h1>

        <form className="employee-form" onSubmit={this.handleSubmit}>
          
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={this.state.name}
              onChange={this.handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={this.state.email}
              onChange={this.handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone:</label>
            <input
              type="text"
              name="phone"
              value={this.state.phone}
              onChange={this.handleChange}
            />
          </div>

          <button type="submit">Add</button>
        </form>

        {/* Employee List BELOW the form */}
        <div className="employee-list">
          <h2>Employee List</h2>

          <ul>
            {this.state.employees.map((emp, index) => (
              <li key={index}>
                {emp.name} - {emp.email} - {emp.phone}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

export default EmployeeForm;