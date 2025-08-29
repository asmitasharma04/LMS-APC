import React, { useState, useEffect } from "react";
import { createQuestion, getQuestionsForAssessmentAdmin } from "../../services/api";
import { useParams } from "react-router-dom";
import "./ManageQuestions.css"; // Import the CSS

export default function ManageQuestions() {
  const { assessmentId } = useParams();
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState("");
  const [marks, setMarks] = useState(1);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    load();
  }, [assessmentId]);

  const load = () => {
    getQuestionsForAssessmentAdmin(assessmentId)
      .then(res => setQuestions(res.data))
      .catch(err => console.error("Error loading questions:", err));
  };

  const onOptionChange = (i, val) => {
    const arr = [...options];
    arr[i] = val;
    setOptions(arr);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!questionText.trim() || options.some(opt => !opt.trim()) || !correct.trim()) {
      alert("Please fill all fields and provide correct answer.");
      return;
    }
    try {
      await createQuestion({
        assessmentId: Number(assessmentId),
        questionText,
        options,
        correctAnswer: correct,
        marks: Number(marks)
      });
      setQuestionText("");
      setOptions(["", "", "", ""]);
      setCorrect("");
      setMarks(1);
      load();
    } catch (err) {
      console.error("Error creating question:", err);
      alert("Failed to create question. Please try again.");
    }
  };

  return (
    <div className="manage-questions">
      <h2>Questions for Assessment {assessmentId}</h2>

      <form onSubmit={onSubmit}>
        <textarea
          value={questionText}
          onChange={e => setQuestionText(e.target.value)}
          placeholder="Question"
          required
        />
        <div>
          {options.map((opt, i) => (
            <input
              key={i}
              type="text"
              value={opt}
              onChange={e => onOptionChange(i, e.target.value)}
              placeholder={`Option ${i + 1}`}
              required
            />
          ))}
        </div>
        <input
          type="text"
          value={correct}
          onChange={e => setCorrect(e.target.value)}
          placeholder="Correct option text (exact match)"
          required
        />
        <input
          type="number"
          value={marks}
          onChange={e => setMarks(e.target.value)}
          min={1}
          required
        />
        <button type="submit">Add Question</button>
      </form>

      <h3>Existing Questions</h3>
      <ul>
        {questions.map(q => (
          <li key={q.id}>
            {q.questionText} (marks: {q.marks}) — Correct: {q.correctAnswer}
          </li>
        ))}
      </ul>
    </div>
  );
}
