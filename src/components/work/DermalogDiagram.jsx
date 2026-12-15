// Dermalog's deployed architecture, from its README, drawn in the hero's wireframe colour.
const STROKE = "rgb(173 216 230 / 0.75)";
const TEXT = "rgb(255 255 255 / 0.9)";
const MUTED = "rgb(255 255 255 / 0.55)";

const Box = ({ x, y, w, h, title, note }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="8" fill="rgb(255 255 255 / 0.03)" stroke={STROKE} />
    <text x={x + w / 2} y={y + (note ? h / 2 - 4 : h / 2 + 5)} textAnchor="middle" fill={TEXT} fontSize="15">
      {title}
    </text>
    {note && (
      <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fill={MUTED} fontSize="11.5">
        {note}
      </text>
    )}
  </g>
);

const Arrow = ({ x1, y1, x2, y2, label }) => (
  <g>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={STROKE} markerEnd="url(#dermalog-arrow)" />
    {label && (
      <text x={(x1 + x2) / 2 + 8} y={(y1 + y2) / 2 + 4} fill={MUTED} fontSize="11">
        {label}
      </text>
    )}
  </g>
);

const DermalogDiagram = () => (
  <svg
    viewBox="0 0 640 400"
    role="img"
    aria-label="Dermalog architecture: the Expo app signs in with Auth0 and calls an ASP.NET Core API on ECS Fargate behind a load balancer; the API uses RDS Postgres, S3 for photos and Bedrock for Claude. Terraform defines the infrastructure and GitHub Actions deploys over OIDC."
    style={{ width: "100%", height: "100%", display: "block" }}
  >
    <defs>
      <marker id="dermalog-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill={STROKE} />
      </marker>
    </defs>

    <Box x={210} y={22} w={220} h={52} title="Expo app" note="iOS / Android" />
    <Arrow x1={320} y1={74} x2={320} y2={110} label="Auth0 JWT" />
    <Box x={230} y={112} w={180} h={40} title="Load balancer" />
    <Arrow x1={320} y1={152} x2={320} y2={182} />
    <Box x={185} y={184} w={270} h={56} title="ASP.NET Core 9" note="ECS Fargate · scoped IAM role" />

    <Arrow x1={240} y1={240} x2={120} y2={280} />
    <Arrow x1={320} y1={240} x2={320} y2={280} />
    <Arrow x1={400} y1={240} x2={520} y2={280} />
    <Box x={40} y={282} w={160} h={52} title="RDS Postgres" note="private subnets" />
    <Box x={240} y={282} w={160} h={52} title="S3" note="pre-signed photo uploads" />
    <Box x={440} y={282} w={160} h={52} title="Bedrock" note="Claude vision + tool use" />

    <text x={320} y={376} textAnchor="middle" fill={MUTED} fontSize="12">
      Terraform (~35 resources) · GitHub Actions deploys over OIDC, no stored keys
    </text>
  </svg>
);

export default DermalogDiagram;
