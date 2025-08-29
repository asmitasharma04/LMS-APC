import React, { useEffect, useState } from "react";
import { getCourse } from "../../services/api";
import { useParams } from "react-router-dom";
import "./courses.css";

export default function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    getCourse(id).then(res => setCourse(res.data));
  }, [id]);

  if (!course) return <div className="page"><p>Loading...</p></div>;

  return (
    <div className="page">
      <h2>{course.title}</h2>
      <p className="muted">Instructor: {course.instructor}</p>
      <p>{course.description}</p>
      <a className="btn" href="/courses">Back to list</a>
    </div>
  );
}