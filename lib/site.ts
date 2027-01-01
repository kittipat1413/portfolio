import type { PostArtName } from "@/components/visuals/post-art"

export const site = {
  url: "https://kittipat-poonyakariyakorn.pages.dev",
  name: "Kittipat Poonyakariyakorn",
  title: "Kittipat Poonyakariyakorn, lead engineer",
  description:
    "Lead engineer in Bangkok. I build backend systems and help the people around me grow. Creator of go-common, an open source toolkit for Go services.",
  bio: "Kittipat Poonyakariyakorn is a lead engineer in Bangkok who designs backend systems in Go for investments, payments and healthcare, and leads a squad.",
  email: "k.poonyakariyakorn@gmail.com",
}

export const links = {
  github: "https://github.com/kittipat1413",
  linkedin: "https://www.linkedin.com/in/kittipat-poonyakariyakorn-795389187/",
  medium: "https://medium.com/@kittipat_1413",
  devto: "https://dev.to/kittipat1413",
  credly: "https://www.credly.com/users/username.60307ca9",
  goCommon: "https://github.com/kittipat1413/go-common",
  goCommonDocs: "https://kittipat1413.gitbook.io/go-common",
  goCommonReference: "https://pkg.go.dev/github.com/kittipat1413/go-common",
  ticket: "https://github.com/kittipat1413/ticket-reservation",
  ticketDesign: "https://github.com/kittipat1413/ticket-reservation/blob/main/docs/system-design.md",
  ticketReserve:
    "https://github.com/kittipat1413/ticket-reservation/blob/main/internal/usecase/seat/reserve_seat.go",
}

type Job = {
  id: string
  role: string
  company: string
  /** The name that fits on the timeline. */
  short: string
  period: string
  /** Decimal years, used to size the job on the timeline. No end means today. */
  start: number
  end?: number
  summary: string
  results?: { value: string; text: string }[]
  points: string[]
  tech: string[]
}

export const jobs: Job[] = [
  {
    id: "kkps",
    role: "Software Engineer, Squad Lead",
    company: "Kiatnakin Phatra Securities",
    short: "Kiatnakin Phatra",
    period: "Sep 2024 – Present",
    start: 2024 + 8 / 12,
    summary: "I lead the squad behind customer onboarding and customer data for investment platforms.",
    results: [
      { value: "~90%", text: "less time to find the cause of a production issue, from hours to minutes" },
      { value: "2x+", text: "faster development in projects set up for AI to work in" },
    ],
    points: [
      "Designed a Go onboarding service that coordinates documents, account opening and product activation across bank and partner systems.",
      "Built it to handle slow and failing dependencies, with automatic retries, clear failure states and alerts.",
      "Made production easier to run with business-level metrics, less noisy alerts and an automated daily summary.",
      "Set technical direction through RFCs, API specs and code reviews, and mentor engineers on the team.",
      "Built a Claude skill that investigates production logs. Anyone on the team, juniors included, can give it a request ID and ask what went wrong.",
      "Set up projects with context and design docs that AI reads first, so it makes fewer mistakes and the team ships faster.",
    ],
    tech: ["Go", "MySQL", "RabbitMQ", "Claude"],
  },
  {
    id: "senestia",
    role: "Software Engineer",
    company: "Senestia",
    short: "Senestia",
    period: "Apr 2023 – Aug 2024",
    start: 2023 + 3 / 12,
    end: 2024 + 8 / 12,
    summary: "I built backend services for healthcare products and moved them onto one shared Kubernetes platform.",
    results: [
      { value: "~70%", text: "fewer infrastructure story points with infrastructure as code" },
      { value: "~50%", text: "less debugging effort between teams with tracing, metrics and logs" },
    ],
    points: [
      "Planned the move of healthcare apps from Cloud Run to a shared GKE cluster: services, Pub/Sub, databases, file storage and scheduled jobs.",
      "Ordered each migration so DNS switched last, after testing, with written rollback criteria and steps.",
      "Added tracing, metrics, logs and real user monitoring with OpenTelemetry and Datadog.",
      "Introduced an infrastructure as code framework for the team.",
      "Set up uptime monitoring so the team found outages before clients reported them.",
      "Designed a FHIR-compliant health information system and the backend for a patient survey on LINE.",
    ],
    tech: ["Go", "Next.js", "MongoDB", "GCP", "Pub/Sub", "Kubernetes", "ArgoCD", "Rancher", "Terraform", "Ansible", "Datadog"],
  },
  {
    id: "prodigy9",
    role: "Software Engineer",
    company: "Prodigy9",
    short: "Prodigy9",
    period: "Jul 2021 – Apr 2023",
    start: 2021 + 6 / 12,
    end: 2023 + 3 / 12,
    summary: "I built trading and payment backends for clients, and the infrastructure they ran on.",
    points: [
      "Built a crypto trading platform from the ground up, with manual trading and automated bots that clients subscribe to.",
      "Worked on an e-wallet merchant service: onboarding, QR payments, transaction records, voids and refunds.",
      "Set up CI/CD with GitHub Actions, GitLab CI and ArgoCD, and deployed to AWS, GCP, Linode and DigitalOcean.",
    ],
    tech: ["Go", "Python", "PostgreSQL", "Kubernetes", "Helm", "Terraform", "ArgoCD", "AWS"],
  },
  {
    id: "ais",
    role: "Cloud Engineer",
    company: "Advanced Info Service (AIS)",
    short: "AIS",
    period: "Jul 2020 – Jul 2021",
    start: 2020 + 6 / 12,
    end: 2021 + 6 / 12,
    summary: "I ran and monitored the cloud infrastructure behind the AIS IoT platform.",
    points: [
      "Wrote tools that automated how servers were installed and configured.",
      "Tracked performance, found bottlenecks and carried out system upgrades.",
    ],
    tech: ["Python", "Shell", "Red Hat", "ELK", "Grafana", "Prometheus", "Nagios", "Huawei Cloud"],
  },
  {
    id: "inet",
    role: "IoT Software Engineer",
    company: "Internet Thailand (INET)",
    short: "INET",
    period: "Jul 2018 – Jul 2020",
    start: 2018 + 6 / 12,
    end: 2020 + 6 / 12,
    summary: "I connected devices to the cloud, from embedded software up to the backend APIs.",
    points: [
      "Wrote embedded software and device drivers for I2C, SPI and serial devices, including Modbus RTU over RS485.",
      "Built IoT services over MQTT, CoAP and HTTP for enterprise clients.",
    ],
    tech: ["C", "C++", "MQTT", "CoAP", "Node-RED"],
  },
]

export const education = [
  {
    school: "Chulalongkorn University",
    degree: "Master of Science in Statistics, Data Science",
    period: "2021 – 2023",
    start: 2021,
    end: 2024,
  },
  {
    school: "Kasetsart University",
    degree: "Bachelor of Electrical Engineering, second class honours",
    period: "2014 – 2017",
  },
]

export const certificates = [
  {
    title: "Professional Cloud Architect",
    issuer: "Google Cloud",
    date: "Jan 2026",
    link: "https://www.credly.com/badges/393cd9ee-e4e0-4269-a084-5440e0aa62ad",
    image: "/certification/google-cloud-professional-cloud-architect.png",
  },
  {
    title: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    date: "Jun 2025",
    link: "https://www.credly.com/badges/ec2043e2-1b55-429d-87cd-3fb08bda34ea",
    image: "/certification/google-cloud-associate-cloud-engineer.png",
  },
  {
    title: "Google Cloud Cybersecurity",
    issuer: "Google",
    date: "Apr 2025",
    link: "https://www.credly.com/badges/05d15dfa-6d4f-41a7-bd63-5cc66dc09e55",
    image: "/certification/google-cloud-cybersecurity-certificate.png",
  },
  {
    title: "GitHub Actions",
    issuer: "GitHub",
    date: "Mar 2025",
    link: "https://www.credly.com/badges/0586d2f1-4a84-4931-93cc-28fe7274b3ec",
    image: "/certification/github-actions.png",
  },
  {
    title: "Terraform Associate (003)",
    issuer: "HashiCorp",
    date: "Feb 2025",
    link: "https://www.credly.com/badges/639f0772-d0c4-42e2-86d1-61ca0ac8754f",
    image: "/certification/terraform-associate-(003).png",
  },
]

export const skills = [
  { title: "Languages", items: "Go, Python, TypeScript, JavaScript, C, C++" },
  { title: "Databases", items: "PostgreSQL, MySQL, MongoDB, Firestore, Redis" },
  { title: "Messaging", items: "RabbitMQ, Pub/Sub, MQTT" },
  { title: "Delivery", items: "Docker, Kubernetes, Terraform, Ansible, ArgoCD, Rancher, GitHub Actions, GitLab CI" },
  { title: "Observability", items: "OpenTelemetry, Datadog, Prometheus, Grafana, ELK" },
  { title: "Cloud", items: "GCP, AWS, DigitalOcean, Linode, Huawei Cloud" },
]

export type ProjectSlug =
  | "ticket-reservation"
  | "go-common"
  | "esp8266-modbus"
  | "omron-d6t"
  | "social-media-analytics"

export const projects: { slug: ProjectSlug; title: string; text: string; action: string; tech: string }[] = [
  {
    slug: "go-common",
    title: "go-common",
    text: "The Go toolkit behind my backend services.",
    action: "See it at work",
    tech: "Tracing, logging, errors, retries, locks, caching and more",
  },
  {
    slug: "ticket-reservation",
    title: "Ticket Reservation",
    text: "An example service: clean architecture, built with go-common.",
    action: "See how it fits together",
    tech: "Example project in Go, with PostgreSQL and Redis",
  },
  {
    slug: "esp8266-modbus",
    title: "ESP8266 Modbus",
    text: "Puts an industrial power meter on Wi-Fi.",
    action: "See the wiring",
    tech: "C++, RS485, MQTT",
  },
  {
    slug: "omron-d6t",
    title: "Omron D6T",
    text: "Temperature checks at the door, without touch.",
    action: "Try the sensor",
    tech: "C, Python, Raspberry Pi",
  },
  {
    slug: "social-media-analytics",
    title: "Social Media Analytics",
    text: "Finds the hours when people really engage.",
    action: "Explore the data",
    tech: "Python, Dash, Plotly",
  },
]

export const repo = (name: string) => `https://github.com/kittipat1413/${name}`

export type Post = { title: string; url: string; date?: string }
/** `art` is the small drawing on the card. */
type FeaturedPost = Post & { art: PostArtName }

const dev = (slug: string) => `https://dev.to/kittipat1413/${slug}`

export const featuredPosts: { topic: string; posts: FeaturedPost[] }[] = [
  {
    topic: "Cloud and delivery",
    posts: [
      {
        title: "Advanced deployment strategies with ApplicationSets and app of apps in ArgoCD",
        art: "app-of-apps",
        url: "https://medium.com/@kittipat_1413/advanced-deployment-strategies-using-applicationsets-and-application-of-applications-in-argocd-e01774e10561",
      },
      {
        title: "Google Professional Cloud Architect exam: complete review and study tips",
        art: "certificate",
        url: "https://medium.com/@kittipat_1413/google-professional-cloud-architect-certification-exam-complete-review-and-study-tips-bc56ea8e3ebf",
      },
    ],
  },
  {
    topic: "Go",
    posts: [
      {
        title: "Structuring a Go project with clean architecture",
        art: "layers",
        url: dev("structuring-a-go-project-with-clean-architecture-a-practical-example-3b3f"),
      },
      {
        title: "Graceful shutdown in Go with Gin: a complete guide",
        art: "shutdown",
        url: "https://medium.com/@kittipat_1413/graceful-shutdown-in-golang-gin-a-complete-guide-130e3f075415",
      },
      {
        title: "Understanding the options pattern in Go",
        art: "options",
        url: dev("understanding-the-options-pattern-in-go-390c"),
      },
    ],
  },
]

/** Everything else worth reading, for the list on the Writing page. */
export const postTopics: { topic: string; posts: Post[] }[] = [
  {
    topic: "Go",
    posts: [
      { title: "Input validation with Validator V10", url: dev("a-guide-to-input-validation-in-go-with-validator-v10-56bp") },
      { title: "Concurrency, with hands-on examples", url: dev("concurrency-in-go-a-practical-guide-with-hands-on-examples-37od") },
      { title: "Distributed locks against race conditions", url: dev("prevent-race-conditions-in-go-microservices-with-distributed-locks-5609") },
      { title: "In-memory caching", url: dev("in-memory-caching-in-go-boosting-performance-and-efficiency-4bhd") },
      { title: "Configuration with Viper", url: dev("a-guide-to-configuration-management-in-go-with-viper-5271") },
    ],
  },
  {
    topic: "Cloud and delivery",
    posts: [
      { title: "Updating images with ArgoCD Image Updater", url: "https://medium.com/@kittipat_1413/unlocking-advanced-image-management-with-argocd-and-argocd-image-updater-b3c99ab9723a" },
      { title: "Deploying with Kustomize and ArgoCD", url: "https://medium.com/@kittipat_1413/utilizing-kustomize-with-argocd-for-application-deployment-df9ed22b04e0" },
      { title: "How Kubernetes evicts pods", url: "https://medium.com/devops-dev/how-kubernetes-evicts-pods-understanding-resource-limits-requests-and-priority-b7a9dae1a1f2" },
      { title: "Terraform 101", url: dev("terraform-101-a-beginners-guide-to-infrastructure-as-code-528m") },
      { title: "Creating your first Terraform module", url: dev("creating-your-first-terraform-module-launching-google-compute-instances-1afa") },
    ],
  },
  {
    topic: "Security and APIs",
    posts: [
      { title: "HMAC authentication", url: dev("understanding-hmac-authentication-for-secure-apis-2g8") },
      { title: "Why request IDs matter", url: dev("understanding-request-id-why-its-essential-for-modern-apis-1916") },
      { title: "How digital signatures work", url: dev("understanding-digital-signatures-the-key-to-secure-communications-g29") },
      { title: "Two-factor login with TOTP", url: dev("implementing-two-factor-authentication-2fa-with-totp-in-golang-3o07") },
      { title: "JWT for secure APIs", url: dev("jwt-tokens-in-golang-a-developers-guide-to-secure-apis-46l6") },
    ],
  },
]

/** Shown until the live feeds answer, and kept if they do not. */
export const recentPosts: Required<Post>[] = [
  {
    title: "Building Powerful CLI Tools in Go with Cobra",
    url: dev("building-powerful-cli-tools-in-go-with-cobra-539o"),
    date: "2026-04-03",
  },
  {
    title: "เคล็ดไม่ลับ วิธีรับ Voucher สอบ Google Cloud Certification แบบฟรีๆ",
    url: "https://medium.com/@kittipat_1413/%E0%B9%80%E0%B8%84%E0%B8%A5%E0%B9%87%E0%B8%94%E0%B9%84%E0%B8%A1%E0%B9%88%E0%B8%A5%E0%B8%B1%E0%B8%9A-%E0%B8%A7%E0%B8%B4%E0%B8%98%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%9A-voucher-%E0%B8%AA%E0%B8%AD%E0%B8%9A-google-cloud-certification-%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B8%9F%E0%B8%A3%E0%B8%B5%E0%B9%86-87a9ab6508b2",
    date: "2026-02-12",
  },
  {
    title: "Google Professional Cloud Architect Certification Exam: Complete Review and Study Tips",
    url: "https://medium.com/@kittipat_1413/google-professional-cloud-architect-certification-exam-complete-review-and-study-tips-bc56ea8e3ebf",
    date: "2026-01-06",
  },
]
