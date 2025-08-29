import React, { useEffect, useState } from "react";
import { getCourses, deleteCourse } from "../../services/api";
import "./courses.css";

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const load = () => getCourses().then(res => setCourses(res.data));
  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    await deleteCourse(id);
    load();
  };

  return (
    <div className="page">
      <div className="row">
        <h2>Manage Courses</h2>
        <a className="btn" href="/admin/courses/new">+ New Course</a>
      </div>
      <table className="table">
        <thead>
          <tr><th>ID</th><th>Title</th><th>Instructor</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {courses.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.title}</td>
              <td>{c.instructor}</td>
              <td className="actions">
                <a className="btn-secondary" href={`/admin/courses/${c.id}/edit`}>Edit</a>
                <button className="btn-danger" onClick={() => onDelete(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}