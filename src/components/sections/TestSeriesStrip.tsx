import { useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./TestSeriesStrip.module.css";

export const testSeriesHeight = "clamp(44px, 6vw, 48px)";
export const testSeriesEnabled = true;

const testSeries = {
  secondsPerPass: 16,
  label: "CLASS X CBSE",
  title: "Test Series",
  year: "2026–27",
  subjects: ["Science", "Mathematics", "Social Science (SST)"],
  action: "Enquire Now →",
  whatsapp:
    "https://wa.me/917030554317?text=Hello%2C%20I%20would%20like%20details%20about%20the%20Class%20X%20CBSE%20Test%20Series.",
};

export function TestSeriesStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <aside
      aria-label="Test series announcement"
      className={styles.strip}
      style={{ height: testSeriesHeight }}
    >
      <div className={styles.row}>
        <span className={styles.label}>{testSeries.label}</span>
        <div className={styles.viewport}>
          <div
            className={styles.track}
            style={{ animationDuration: testSeries.secondsPerPass + "s" }}
            data-paused={paused}
          >
            {[0, 1, 2, 3].map((copy) => (
              <span key={copy} aria-hidden={copy !== 0} className={styles.sequence}>
                <strong>
                  {testSeries.title} {testSeries.year}
                </strong>
                {testSeries.subjects.map((subject) => (
                  <span key={subject}>{subject}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
        <a href={testSeries.whatsapp} target="_blank" rel="noopener noreferrer">
          {testSeries.action}
        </a>
        <button
          type="button"
          aria-label={paused ? "Resume announcement" : "Pause announcement"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
        </button>
      </div>
    </aside>
  );
}
