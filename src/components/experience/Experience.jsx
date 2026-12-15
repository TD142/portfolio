import FadeInSection from "../fade-in/FadeIn";
import "./Experience.scss";

// From the CV; the full detail is in the PDF.
const ROLES = [
  {
    title: "Contract Software Engineer",
    company: "Naq",
    dates: "Aug 2026 – Present",
    summary:
      "Led the frontend for a public, multi-tenant Trust Centre; built a Jira integration that turns engineering work into audit evidence; built AI features on AWS Bedrock, including MCP tools for external agents.",
  },
  {
    title: "Software Engineer",
    company: "Naq",
    dates: "June 2023 – July 2026",
    summary:
      "Designed and built a Notion-style document editor on TipTap used by 300+ people, with a bespoke .NET Word/PDF pipeline that replaced a paid tool. Owned the shared component library and backend features end to end.",
  },
  {
    title: "Technical Services Engineer",
    company: "Ciphr",
    dates: "Sept 2022 – June 2023",
    summary: "Customised HR and recruitment platforms for clients.",
  },
  {
    title: "Front End Developer Placement",
    company: "Dark Blue",
    dates: "June 2022 – Sept 2022",
    summary: "Shipped frontend features and fixes for client projects in Next.js.",
  },
];

const Experience = () => (
  <FadeInSection>
    <section className="experience" id="experience" aria-labelledby="experience-heading">
      <div className="experience__top">
        <h4 id="experience-heading">Experience</h4>
        <a className="experience__cv" href="/Thomas_Daley_CV.pdf" target="_blank" rel="noreferrer">
          Download CV
        </a>
      </div>
      <ol className="experience__roles">
        {ROLES.map((role) => (
          <li key={`${role.company}-${role.title}`} className="role">
            <p className="role__dates">{role.dates}</p>
            <div>
              <h3 className="role__title">
                {role.title} <span className="role__company">· {role.company}</span>
              </h3>
              <p className="role__summary">{role.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="experience__before">
        Before engineering: operations and implementation roles at Gorillas and Allplants, and a
        BA in Music from the University of Leeds.
      </p>
    </section>
  </FadeInSection>
);

export default Experience;
