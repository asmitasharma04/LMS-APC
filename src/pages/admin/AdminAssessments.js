//import React, { useState, useEffect } from "react";
//import { getAssessmentsByCourse, createAssessment } from "../../services/api";
//import { useParams, Link } from "react-router-dom";
//import "./AdminAssessments.css";  // Import the CSS
//
//export default function AdminAssessments() {
//  const { courseId } = useParams(); // expects route like /admin/courses/1/assessments
//  const [assessments, setAssessments] = useState([]);
//  const [title, setTitle] = useState("");
//
//  useEffect(() => {
//    if (courseId) load();
//  }, [courseId]);
//
//  const load = () => {
//    getAssessmentsByCourse(courseId)
//      .then(res => setAssessments(res.data))
//      .catch(err => console.error("Error loading assessments:", err));
//  };
//
//  const onCreate = async (e) => {
//    e.preventDefault();
//    if (!title.trim()) return;
//    try {
//      await createAssessment({ courseId: Number(courseId), title });
//      setTitle("");
//      load();
//    } catch (err) {
//      console.error("Error creating assessment:", err);
//    }
//  };
//
//  return (
//    <div className="admin-assessments">
//      <h2>Manage Assessments for Course: {courseId}</h2>
//      <form onSubmit={onCreate}>
//        <input
//          type="text"
//          value={title}
//          onChange={e => setTitle(e.target.value)}
//          placeholder="Assessment title"
//          required
//        />
//        <button type="submit">Create</button>
//      </form>
//      <ul>
//        {assessments.map(a => (
//          <li key={a.id}>
//            <span>{a.title}</span>
//            <Link to={`/admin/assessments/${a.id}/questions`}>
//              Manage Questions
//            </Link>
//          </li>
//        ))}
//      </ul>
//    </div>
//  );
//}
import React, { useState, useEffect } from "react";
import { getAssessmentsByCourse, createAssessment } from "../../services/api";
import { useParams, Link } from "react-router-dom";
import "./AdminAssessments.css"; // Import the CSS

export default function AdminAssessments() {
  const { courseId } = useParams(); // expects route like /admin/courses/1/assessments
  const [assessments, setAssessments] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null); // State to hold error messages

  useEffect(() => {
    if (courseId) load();
  }, [courseId]);

  const load = () => {
    getAssessmentsByCourse(courseId)
      .then((res) => setAssessments(res.data))
      .catch((err) => {
        console.error("Error loading assessments:", err);
        setError("Failed to load assessments. Please try again later.");
      });
  };

  const onCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await createAssessment({ courseId: Number(courseId), title });
      setTitle("");
      load();
    } catch (err) {
      console.error("Error creating assessment:", err);
      setError("Failed to create assessment. Please try again.");
    }
  };

  return (
    <div className="admin-assessments">
      <h2>Manage Assessments for Course: {courseId}</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={onCreate}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Assessment title"
          required
        />
        <button type="submit">Create</button>
      </form>
      <ul>
        {assessments.map((a) => (
          <li key={a.id}>
            <span>{a.title}</span>
            <Link to={`/admin/assessments/${a.id}/questions`}>Manage Questions</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
