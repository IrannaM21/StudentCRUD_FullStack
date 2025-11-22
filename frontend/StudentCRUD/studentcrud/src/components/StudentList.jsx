import { useEffect, useState } from "react";
import studentService from "../services/StudentService";
import AddStudent from "./AddStudent";

function StudentList() {
  const [students, setStudents] = useState([]);

  const loadStudents = () => {
    studentService
      .getAll()
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Students</h2>

      <AddStudent onAdded={loadStudents} />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

       <tbody>
  {students.map((s) => (
    <tr key={s.id}>
      <td>{s.id}</td>
      <td>{s.name}</td>
      <td>{s.age}</td>
      <td>{s.email}</td>
      <td>
  <button
    onClick={() => {
      if (confirm("Delete this student?")) {
        studentService.remove(s.id).then(() => loadStudents());
      }
    }}
  >
    Delete
  </button>

  <button
    onClick={() => (window.location = `/update/${s.id}`)}
    style={{ marginLeft: "10px" }}
  >
    Update
  </button>
</td>

    </tr>
  ))}
</tbody>

      </table>
    </div>
  );
}

export default StudentList;
