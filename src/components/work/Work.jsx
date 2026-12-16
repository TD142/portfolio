import FadeInSection from "../fade-in/FadeIn";
import policyCopilotPoster from "../../assets/images/policy-copilot-poster.jpg";
import policyCopilotVideo from "../../assets/videos/policy-copilot.mp4";
import omegaPoster from "../../assets/images/omega-poster.jpg";
import omegaVideo from "../../assets/videos/omega.mp4";
import LoopVideo from "./LoopVideo";
import DermalogPhones from "./DermalogPhones";
import "./Work.scss";

const PROJECTS = [
  {
    name: "Policy Copilot",
    label: "Featured",
    summary:
      "Maps Word security policies to ISO 27001 Annex A, shows the gaps, and drafts the wording to close them. Every AI claim is traceable to a paragraph.",
    points: [
      "Grounded AI: every citation is checked against the document and the framework; anything invented is dropped before it reaches the user.",
      "An eval suite in CI measures accuracy, including whether accepted suggestions actually close the gap.",
      "Word in, Word out: a from-scratch .docx importer and exporter around a TipTap editor, plus an MCP server so Claude can work with your policies.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Fastify", "PostgreSQL", "TipTap", "Claude on Bedrock", "MCP"],
    visual: (
      <LoopVideo
        src={policyCopilotVideo}
        poster={policyCopilotPoster}
        label="Policy Copilot: the dashboard, a policy with its cited paragraphs highlighted, and Annex A coverage"
      />
    ),
    links: [{ label: "Code", href: "https://github.com/TD142/policy-copilot" }],
  },
  {
    name: "Dermalog",
    summary:
      "A mobile app for tracking skin conditions: photos of an area over time, a journal in plain English, and AI that says what's actually changing.",
    points: [
      "Claude vision compares two photos into a structured, observational diff; journal entries become structured tags through tool use.",
      "Deployed on AWS: ASP.NET Core on ECS Fargate, RDS, S3 with pre-signed uploads, and Bedrock through a scoped role.",
      "About 35 resources in Terraform, deployed from GitHub Actions over OIDC with no stored keys.",
    ],
    stack: ["Expo / React Native", "ASP.NET Core 9", "PostgreSQL", "AWS", "Terraform", "Claude"],
    visual: <DermalogPhones />,
    links: [{ label: "Code", href: "https://github.com/TD142/dermalog" }],
  },
  {
    name: "OMEGA",
    summary:
      "An audio visualiser built in React with Three.js and the Web Audio API. The visuals react to triggered clips, which can be combined in endless ways. My BrainStation capstone (2022), built before AI coding tools.",
    points: [],
    stack: ["React", "Three.js", "Web Audio API", "Node.js"],
    visual: (
      <LoopVideo
        src={omegaVideo}
        poster={omegaPoster}
        label="OMEGA: clips triggered from the pad grid, with visuals reacting to the audio in three modes"
      />
    ),
    links: [
      { label: "Code", href: "https://github.com/TD142/thomas-daley-capstone-client" },
      { label: "Site", href: "https://prayer-omega.vercel.app/" },
    ],
  },
];

const Project = ({ project }) => (
  <article className="project">
    <div className="project__image">
      {project.visual ?? <img src={project.image} alt={project.imageAlt} loading="lazy" />}
    </div>
    <div className="project__body">
      {project.label && <p className="project__label">{project.label}</p>}
      <h3 className="project__name">{project.name}</h3>
      <p className="project__summary">{project.summary}</p>
      {project.points.length > 0 && (
        <ul className="project__points">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      <ul className="project__stack" aria-label="Built with">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="project__links">
        {project.links.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        ))}
      </div>
    </div>
  </article>
);

/** Each project is its own screen, so the page snaps project by project on desktop. */
const Work = () => (
  <section id="projects" aria-labelledby="projects-heading">
    <h4 id="projects-heading" className="sr-only">
      Projects
    </h4>
    {PROJECTS.map((project, index) => (
      <div key={project.name} className="work">
        <FadeInSection>
          <p className={`work__header ${index > 0 ? "work__header--continued" : ""}`} aria-hidden="true">
            <span className="work__title">Projects</span>
            <span className="work__count">
              {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </p>
          <Project project={project} />
        </FadeInSection>
      </div>
    ))}
  </section>
);

export default Work;
