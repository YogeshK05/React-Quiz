import QuizCompleteImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions";

export default function Summary({ userAnswers }) {
  const skippedAns = userAnswers.filter((ans) => ans === null);
  const correctAns = userAnswers.filter(
    (ans, ind) => ans === QUESTIONS[ind].answers[0]
  );
  const skippedShare = Math.round(
    (skippedAns.length / userAnswers.length) * 100
  );
  const correctShare = Math.round(
    (correctAns.length / userAnswers.length) * 100
  );
  const wrongShare = 100 - skippedShare - correctShare;

  return (
    <div id="summary">
      <img src={QuizCompleteImg} alt="Trophy icon" />
      <h2>Quiz Completed!</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{skippedShare}%</span>
          <span className="text">skipped</span>
        </p>
        <p>
          <span className="number">{correctShare}%</span>
          <span className="text">answered correctly</span>
        </p>
        <p>
          <span className="number">{wrongShare}%</span>
          <span className="text">answered incorrectly</span>
        </p>
      </div>
      <ol>
        {userAnswers.map((answer, ind) => {
          let cssClass = "user-answer";
          if (answer == null) {
            cssClass += " skipped";
          } else if (answer === QUESTIONS[ind].answers[0]) {
            cssClass += " correct";
          } else cssClass += " wrong";
          return (
            <li key={ind}>
              <h3>{ind + 1}</h3>
              <p className="question">{QUESTIONS[ind].text}</p>
              <p className={cssClass}>{answer ?? "Skipped"}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
