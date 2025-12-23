import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import {
  setStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../redux/slices/studentSlice";
import LogoutButton from "../components/LogoutButton";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const { students, totalPages, currentPage } = useSelector(
    (state) => state.student
  );

  const [page, setPage] = useState(1);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    password: "",
  });

  const fetchStudents = async (pageNo) => {
    const res = await axios.get(
      `http://localhost:5000/api/students?page=${pageNo}&limit=5`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    dispatch(setStudents(res.data));
  };

  useEffect(() => {
    fetchStudents(page);
  }, [page]);

  const handleSubmit = async () => {
    if (editId) {
      const res = await axios.put(
        `http://localhost:5000/api/students/${editId}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      dispatch(updateStudent(res.data));
      setEditId(null);
    } else {
      const res = await axios.post(
        "http://localhost:5000/api/students",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      dispatch(addStudent(res.data));
    }

    setForm({ name: "", email: "", course: "", password: "" });
  };

  const handleEdit = (s) => {
    setEditId(s._id);
    setForm({
      name: s.name,
      email: s.email,
      course: s.course,
      password: "",
    });
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    dispatch(deleteStudent(id));
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <LogoutButton />
      </div>

      {/* Add / Edit Card */}
      <div className="card">
        <h3>{editId ? "Edit Student" : "Add Student"}</h3>

        <div className="form-grid">
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            placeholder="Course"
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
          />
          {!editId && (
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          )}
        </div>

        <br />
        <button className="btn-primary" onClick={handleSubmit}>
          {editId ? "Update Student" : "Add Student"}
        </button>
      </div>

      {/* Table Card */}
      <div className="card">
        <h3>Students</h3>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4">No students found</td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s._id}>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.course}</td>
                  <td>
                    <button
                      className="btn-edit"
                      onClick={() => handleEdit(s)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(s._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
