import shadcnIcon from "../assets/shadcn-ui-seeklogo.svg";
import kestraIcon from "../assets/kestra-plain.svg";
import gcsIcon from "../assets/Cloud_Storage-512-color.svg";
import bigqueryIcon from "../assets/BigQuery-512-color.svg";
import dbtIcon from "../assets/dbt-bit-standalone.png";
import cloudinaryIcon from "../assets/cloudinary_cloud_glyph_regular.svg";
import geminiIcon from "../assets/Google-gemini-icon.webp";
import xenditIcon from "../assets/07-xendit_monogram_light.svg";

const projects = [
  {
    title: "End-to-End Secondhand Marketplace",
    description: [
      "Built an end-to-end in-person secondhand marketplace with a React Router PWA, admin console, and Go API covering listing, chat, reservation, meetup, payment, and QR handover",
      "Designed a modular monolith of DDD hexagonal Go modules, keeping money-moving flows atomic in shared PostgreSQL transactions with row locks and idempotency keys",
      "Implemented hybrid search across a 900-category tree, fusing PostgreSQL full-text and pgvector results with reciprocal rank fusion and Gemini embeddings",
      "Shipped Gemini-assisted listing drafts, real-time WebSocket chat, Xendit checkout and payouts, an append-only wallet ledger, and web push",
      "Generated TypeScript and Go from a shared OpenAPI contract and deployed the apps and API as separate Railway services with Docker-based local preview",
    ],
    images: [
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114243/hqelax6ongadhaq8jgx0.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114236/vq9kdhcukwkes3kje2ps.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114237/bw9rzwo6q4sswb1ixz3y.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114245/yjnushwrzijhcsrn6ios.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114236/bxocjzuktgwfvnjynfzp.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114234/wjs1uyg1ebepunjcp2qc.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114235/blrptemhbsvbzkigt4dk.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114231/dwzqoadlg4tlwoo1me4s.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1796114231/gfnhq5hlirzy9kaetsmm.png",
    ],
    tools: [
      { name: "Go", icon: "devicon-go-plain" },
      { name: "TypeScript", icon: "devicon-typescript-plain" },
      { name: "React", icon: "devicon-react-original" },
      { name: "React Router", icon: "devicon-reactrouter-plain" },
      { name: "Vite", icon: "devicon-vitejs-plain" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "Docker", icon: "devicon-docker-plain" },
      { name: "OpenAPI", icon: "devicon-openapi-plain" },
      { name: "Google Gemini", svg: geminiIcon },
      { name: "Xendit", svg: xenditIcon },
      { name: "Cloudinary", svg: cloudinaryIcon },
      { name: "Railway", icon: "devicon-railway-original" },
      { name: "GitHub Actions", icon: "devicon-githubactions-plain" },
    ],
    liveLink: "https://seken.web.id",
  },
  {
    title: "AI Economic Index",
    description: [
      "Built an end-to-end ELT pipeline ingesting Anthropic's Economic Index from Hugging Face into BigQuery via GCS, orchestrated with Kestra on Docker",
      "Transformed raw data with dbt across staging, intermediate, and marts layers, enriched with GDP, population, and O*NET occupation datasets",
      "Delivered insights via a static Evidence dashboard and a Bruin AI analyst bot in Discord for natural-language queries against live warehouse data",
      "Analyzed five dataset releases to surface automation vs. augmentation trends, occupational AI adoption shifts, and task-level effectiveness metrics",
    ],
    images: [
      "https://res.cloudinary.com/dwyzndpyq/image/upload/q_auto/f_auto/v1775199659/Screenshot_2026-04-03_134257_vzh0it.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/q_auto/f_auto/v1775199659/Screenshot_2026-04-03_135157_grjb3u.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/q_auto/f_auto/v1775199659/Screenshot_2026-04-03_134417_eat17t.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/q_auto/f_auto/v1775199659/Screenshot_2026-04-03_134744_jukjpc.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/q_auto/f_auto/v1775199660/Screenshot_2026-04-03_135742_nqpgfq.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/q_auto/f_auto/v1775203272/portfolio_tftezc.jpg",
    ],
    tools: [
      { name: "Python", icon: "devicon-python-plain" },
      { name: "Kestra", svg: kestraIcon },
      { name: "Docker", icon: "devicon-docker-plain" },
      { name: "Terraform", icon: "devicon-terraform-plain" },
      { name: "Google Cloud Storage", svg: gcsIcon },
      { name: "BigQuery", svg: bigqueryIcon },
      { name: "dbt", svg: dbtIcon },
    ],
    liveLink: "https://gofhilman.github.io/ai-economic-index/",
    sourceLink: "https://github.com/gofhilman/ai-economic-index",
  },
  {
    title: "Where's Scorpion?",
    description: [
      "Engineered a React 19/Node.js web game with backend-authoritative hit validation to prevent client-side tampering.",
      "Utilized relative percentage coordinates (0-100) for cross-device hit-box accuracy and responsive progress marking.",
      "Developed stateless session persistence via JWT, allowing players to resume active runs without account creation.",
      "Architected a PostgreSQL/Prisma backend for real-time tracking and global leaderboards, supporting 1,500+ unique plays and 750+ completions.",
    ],
    images: [
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1772286862/Screenshot_2026-02-28_205358_f4vftg.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/v1772286886/Screenshot_2026-02-28_205240_zxc6qk.png",
      "https://res.cloudinary.com/dwyzndpyq/image/upload/q_auto/f_auto/v1775215078/where_s_scorpion_w7q0sf.jpg",
    ],
    tools: [
      { name: "Node.js", icon: "devicon-nodejs-plain" },
      { name: "Express", icon: "devicon-express-original" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "Prisma ORM", icon: "devicon-prisma-original" },
      { name: "Passport.js", icon: "devicon-passport-plain" },
      { name: "React Router", icon: "devicon-reactrouter-plain" },
      { name: "React", icon: "devicon-react-original" },
      { name: "Tailwind CSS", icon: "devicon-tailwindcss-original" },
      { name: "Vite", icon: "devicon-vitejs-plain" },
      { name: "shadcn/ui", svg: shadcnIcon },
    ],
    liveLink: "https://where-s-scorpion.pages.dev/",
    sourceLink: "https://github.com/gofhilman/where-s-scorpion",
  },
];

export default projects;
