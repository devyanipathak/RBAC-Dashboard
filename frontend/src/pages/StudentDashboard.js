import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setProfile } from "../redux/slices/studentSlice";
import DashboardLayout from "../components/DashboardLayout";
import "../components/Dashboard.css";

const StudentDashboard = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const profile = useSelector((state) => state.student.profile);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await axios.get(
        "http://localhost:5000/api/students/me",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      dispatch(setProfile(res.data));
      setFormData({
        name: res.data.name,
        email: res.data.email,
        course: res.data.course,
      });
    };

    fetchProfile();
  }, [dispatch, token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    const res = await axios.put(
      "http://localhost:5000/api/students/me",
      formData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    dispatch(setProfile(res.data));
    alert("Profile updated successfully");
  };

  if (!profile) return null;

  return (
    <DashboardLayout title="Student Dashboard">
      <div className="profile-wrapper">
        <div className="card profile-card">
          <h3 className="profile-title">My Profile</h3>

          <div className="profile-field">
            <label>Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input"
            />
          </div>

          <div className="profile-field">
            <label>Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input"
            />
          </div>

          <div className="profile-field">
            <label>Course</label>
            <input
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="input"
            />
          </div>

          <button className="primary-btn" onClick={handleUpdate}>
            Update Profile
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
