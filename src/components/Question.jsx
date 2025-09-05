import { useDispatch, useSelector } from "react-redux";
import { answerQuestion } from "../features/questionnaire/questionnaireSlice";
import styles from "./Question.module.css";

function Question({ question }) {
  const dispatch = useDispatch();
  const selectedAnswer = useSelector(
    (state) => state.questionnaire.answers[question.id]
  );

  const handleChange = (answerIndex) => {
    dispatch(answerQuestion({ questionId: question.id, answerIndex }));
  };

  return (
    <div className={styles.question}>
      <h3>{question.text}</h3>
      {question.options.map((option, idx) => (
        <label key={idx} className={styles.option}>
          <input
            type="radio"
            name={`question-${question.id}`}
            checked={selectedAnswer === idx}
            onChange={() => handleChange(idx)}
          />
          {option}
        </label>
      ))}
    </div>
  );
}

export default Question;