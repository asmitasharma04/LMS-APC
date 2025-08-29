import React, { useEffect, useState } from "react";
import { getQuestionsForAssessment, submitResult } from "../../services/api";
import { useParams } from "react-router-dom";
import "./TakeAssessment.css"; // Import CSS

export default function TakeAssessment() {
  const { assessmentId } = useParams();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); // questionId -> option string
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    getQuestionsForAssessment(assessmentId)
      .then(res => setQuestions(res.data))
      .catch(err => console.error("Error loading questions:", err));
  }, [assessmentId]);

  const onSelect = (qid, val) => {
    setAnswers(prev => ({ ...prev, [qid]: val }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    // retrieve userId from localStorage
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!user) {
      alert("Please login first");
      return;
    }

    // Call backend to compute and store score
    const payload = {
      assessmentId: Number(assessmentId),
      userId: Number(user.id),
      answers: answers
    };

    try {
      const res = await submitResult(payload);
      setSubmitted(res.data);
    } catch (err) {
      console.error("Error submitting result:", err);
      alert("Failed to submit assessment. Please try again.");
    }
  };

  if (!questions.length) return <p>Loading questions...</p>;

  if (submitted) {
    return (
      <div className="take-assessment">
        <div className="result">
          <h2>Result</h2>
          <p>Score: {submitted.score} / {submitted.totalMarks}</p>
          <p>Result id: {submitted.resultId}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="take-assessment">
      <h2>Take Assessment</h2>
      <form onSubmit={onSubmit}>
        {questions.map((q, idx) => (
          <div key={q.id} className="question">
            <p>{idx + 1}. <b>{q.questionText}</b></p>
            {q.options.map((opt, i) => (
              <label key={i}>
                <input
                  type="radio"
                  name={`q_${q.id}`}
                  value={opt}
                  checked={answers[q.id] === opt}
                  onChange={() => onSelect(q.id, opt)}
                  required={!answers[q.id]}
                />
                {opt}
              </label>
            ))}
          </div>
        ))}

        <button type="submit">Submit Answers</button>
      </form>
    </div>
  );
}
