import home from "../../assets/images/dermalog/home.jpg";
import compare from "../../assets/images/dermalog/compare.jpg";
import journal from "../../assets/images/dermalog/journal.jpg";

const SCREENS = [
  { src: journal, alt: "Dermalog journal: entries tagged with symptoms, triggers and treatments, and recurring patterns" },
  { src: home, alt: "Dermalog home: an AI progress summary of comparisons and journal entries" },
  { src: compare, alt: "Dermalog comparison: before and after photos with an observational AI summary" },
];

/** Three app screens as phones, the middle one forward. */
const DermalogPhones = () => (
  <div className="phones">
    {SCREENS.map((screen, index) => (
      <div key={screen.src} className={`phones__phone ${index === 1 ? "phones__phone--front" : ""}`}>
        <img src={screen.src} alt={screen.alt} loading="lazy" />
      </div>
    ))}
  </div>
);

export default DermalogPhones;
