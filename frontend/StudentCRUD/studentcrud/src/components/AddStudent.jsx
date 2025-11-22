import { useState } from "react";
import studentService from "../services/StudentService";

function AddStudent({ onAdded }) {
  const [student, setStudent] = useState({
    name: "",
    age: "",
    email: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    studentService
      .create(student)
      .then(() => {
        alert("Student added!");
        setStudent({ name: "", age: "", email: "" });
        if (onAdded) onAdded(); // reload list
      })
      .catch((err) => {
        console.error("Error adding student:", err);
      });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Add Student</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            name="name"
            placeholder="Name"
            value={student.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={student.age}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddStudent;
