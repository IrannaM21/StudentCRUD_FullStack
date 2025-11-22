import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import studentService from "../services/StudentService";

function UpdateStudent() {
  const { id } = useParams(); // get /update/:id
  const [student, setStudent] = useState({
    id: id,
    name: "",
    age: "",
    email: ""
  });

  // Load student data for editing
  useEffect(() => {
    studentService.getById(id).then((res) => {
      setStudent(res.data);
    });
  }, [id]);

  // Handle form input updates
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  // Save updated student
  const update = (e) => {
    e.preventDefault();
    studentService.update(id, student).then(() => {
      alert("Student updated successfully!");
      window.location = "/";
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Update Student</h2>
      <form onSubmit={update}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={student.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={student.age}
            onChange={handleChange}
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default UpdateStudent;
