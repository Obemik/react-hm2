import React from "react";
import styles from "../styles/mood_tracker.module.css";

function MoodTracker() {
  const [mood, setMood] = React.useState(null);
  const [comment, setComment] = React.useState("");
  const [history, setHistory] = React.useState([]);

  const MOODS = {
    happy: { emoji: "😊", label: "Гарний" },
    neutral: { emoji: "😐", label: "Нейтральний" },
    sad: { emoji: "😞", label: "Поганий" },
    null: { emoji: "—", label: "Настрій не вказано" }
  };

  const selectMood = (selectedMood) => {
    setMood(selectedMood);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!mood) {
      alert("Настрій не вибрано");
      return;
    }
    const entry = {
      mood: mood || null,
      comment: comment || "",
      timestamp: new Date().toISOString(),
    };
    setHistory((prev) => [entry, ...prev]);

    alert(
      `Збережено! \nВаш настрій: ${mood ? MOODS[mood].label : "Невказаний настрій"}\nКоментар: ${comment || "Коментар не вказано"}`
    );
    setComment("");
  };

  const clearHistory = () => {
    const ok = window.confirm("Ви впевнені, що хочете очистити історію настроїв?");
    if (!ok) return;
    setHistory([]);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Трекер настрою</h2>
      <p className={styles.subtitle}>Відстежуйте свій настрій щодня.</p>

      <div className={styles.formCard}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.buttons}>
            <button
              type="button"
              onClick={() => selectMood("happy")}
              aria-label="Гарний"
              aria-pressed={mood === "happy"}
              className={`${styles.button} ${mood === "happy" ? styles.active : ""}`}
            >
              😊
            </button>

            <button
              type="button"
              onClick={() => selectMood("neutral")}
              aria-label="Нейтральний"
              aria-pressed={mood === "neutral"}
              className={`${styles.button} ${mood === "neutral" ? styles.active : ""}`}
            >
              😐
            </button>

            <button
              type="button"
              onClick={() => selectMood("sad")}
              aria-label="Поганий"
              aria-pressed={mood === "sad"}
              className={`${styles.button} ${mood === "sad" ? styles.active : ""}`}
            >
              😞
            </button>
          </div>

          <div className={styles.field}>
            <label htmlFor="mood-comment" className={styles.label}>
              Що вплинуло на твій настрій?
            </label>
            <input
              id="mood-comment"
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Наприклад: Погуляв на сонці"
              className={styles.input}
              maxLength={300}
            />
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.saveButton}>
              Зберегти
            </button>
          </div>
        </form>
      </div>

      <div className={`${styles.card} ${mood ? styles[mood] : ""}`} role="status" aria-live="polite">
        <div>
          <strong>Ваш настрій сьогодні: {MOODS[mood].emoji}</strong>
          <div className={styles.comment}>
            Коментар: {comment ? `"${comment}"` : <em>Коментар не вказано</em>}
          </div>
        </div>
      </div>

      <div className={styles.historySection}>
        <div className={styles.historyHeader}>
          <h3 className={styles.historyTitle}>Історія настроїв</h3>
          <button type="button" className={styles.clearButton} onClick={clearHistory}>
            Очистити історію
          </button>
        </div>
        {history.length === 0 ? (
          <div className={styles.historyEmpty}>Ще немає записів</div>
        ) : (
          <ul className={styles.history}>
            {history.map((h, idx) => (
              <li key={idx} className={styles.historyItem}>
                <div className={styles.historyMood}>{MOODS[h.mood].emoji}</div>
                <div className={styles.historyContent}>
                  <div className={styles.historyLabel}>{MOODS[h.mood].label}</div>
                  <div className={styles.historyComment}>
                    {h.comment ? `"${h.comment}"` : <em>Коментар не вказано</em>}
                  </div>
                  <div className={styles.timestamp}>
                    {new Date(h.timestamp).toLocaleString()}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default MoodTracker;