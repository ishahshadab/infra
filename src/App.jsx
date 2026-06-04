import { useState } from "react";

const phases = [
  {
    id: 1,
    label: "PHASE 01",
    title: "Code Foundation",
    duration: "Month 1 – 3",
    color: "#00FF94",
    darkColor: "#00cc76",
    bg: "#001a0d",
    icon: "⌨",
    tagline: "You write code. You stop being scared of terminals.",
    skills: [
      { name: "Python Basics", time: "4 weeks", priority: "MUST", desc: "Variables, loops, functions, OOP, file handling. freeCodeCamp + CS50P (free)." },
      { name: "Linux & Terminal", time: "2 weeks", priority: "MUST", desc: "cd, ls, chmod, bash scripts, SSH, cron. This IS your workplace." },
      { name: "Git & GitHub", time: "1 week", priority: "MUST", desc: "commit, branch, push, pull request. Your public portfolio starts NOW." },
      { name: "Networking Basics", time: "1 week", priority: "KNOW", desc: "IP, DNS, HTTP/HTTPS, ports. Enough to not get lost later." },
    ],
    project: "Build a Python CLI tool that renames/organises files. Push it to GitHub.",
    resources: ["CS50P — Harvard free course", "freeCodeCamp Python (YouTube)", "Linux Journey — linuxjourney.com"],
  },
  {
    id: 2,
    label: "PHASE 02",
    title: "Cloud & DevOps",
    duration: "Month 4 – 6",
    color: "#FFD600",
    darkColor: "#ccaa00",
    bg: "#1a1500",
    icon: "☁",
    tagline: "You stop using one laptop. You use the internet as your computer.",
    skills: [
      { name: "Docker", time: "3 weeks", priority: "MUST", desc: "Containers, Dockerfile, docker-compose, networking. THE most important DevOps skill." },
      { name: "AWS Core", time: "3 weeks", priority: "MUST", desc: "EC2, S3, IAM, VPC, RDS. Free tier is enough. AWS has max jobs in Delhi NCR." },
      { name: "Terraform", time: "2 weeks", priority: "MUST", desc: "Infrastructure as Code — create servers with code, not clicking in UI." },
      { name: "CI/CD (GitHub Actions)", time: "1 week", priority: "MUST", desc: "Auto-test and auto-deploy your code on every push." },
      { name: "Kubernetes Basics", time: "3 weeks", priority: "MUST", desc: "Pods, deployments, services, kubectl. Runs everything in production." },
    ],
    project: "Dockerize a Python app. Deploy it to AWS EC2. Automate with GitHub Actions.",
    resources: ["TechWorld with Nana (YouTube — free, best in world)", "AWS Skill Builder (free)", "Terraform docs + freeCodeCamp"],
  },
  {
    id: 3,
    label: "PHASE 03",
    title: "Data & ML Basics",
    duration: "Month 7 – 9",
    color: "#FF6B35",
    darkColor: "#cc5500",
    bg: "#1a0a00",
    icon: "🧠",
    tagline: "You understand what data scientists do. You support them.",
    skills: [
      { name: "SQL", time: "2 weeks", priority: "MUST", desc: "SELECT, JOIN, GROUP BY, indexing. Every company uses databases." },
      { name: "Python for Data", time: "3 weeks", priority: "MUST", desc: "Pandas, NumPy. Read, clean, transform data. Not deep maths." },
      { name: "ML Concepts (No code-heavy)", time: "2 weeks", priority: "KNOW", desc: "What is training, inference, model, weights, epoch. Know the vocabulary." },
      { name: "Jupyter Notebooks", time: "1 week", priority: "KNOW", desc: "How data scientists work. You'll deploy their notebooks." },
      { name: "Basic Statistics", time: "1 week", priority: "KNOW", desc: "Mean, std dev, distributions. Enough to read model metrics." },
    ],
    project: "Build an EDA (data analysis) on any public dataset. Visualise it. Push to GitHub.",
    resources: ["SQLZoo (free)", "Kaggle free courses (Pandas, SQL)", "Made With ML — madewithml.com"],
  },
  {
    id: 4,
    label: "PHASE 04",
    title: "MLOps & AI Infra",
    duration: "Month 10 – 14",
    color: "#A855F7",
    darkColor: "#8b3de8",
    bg: "#0d0014",
    icon: "⚙",
    tagline: "THIS is your actual job title. This is where money starts.",
    skills: [
      { name: "MLflow", time: "2 weeks", priority: "MUST", desc: "Track ML experiments, store models, manage versions. Every ML team uses this." },
      { name: "Model Serving (FastAPI + BentoML)", time: "3 weeks", priority: "MUST", desc: "Turn a model into an API. Deploy it so others can use it." },
      { name: "Kubeflow / KServe", time: "3 weeks", priority: "MUST", desc: "Run ML training and serving ON Kubernetes. The full MLOps stack." },
      { name: "Apache Airflow", time: "2 weeks", priority: "MUST", desc: "Schedule and orchestrate data/ML pipelines. DAGs = workflows." },
      { name: "Feature Stores (Feast)", time: "1 week", priority: "KNOW", desc: "Store and serve ML features consistently between training and serving." },
      { name: "Monitoring (Evidently + Grafana)", time: "2 weeks", priority: "MUST", desc: "Detect model drift, data drift. Alert when model degrades." },
      { name: "GPU Basics", time: "1 week", priority: "KNOW", desc: "CUDA concepts, A100/H100 instance types. Know when/why to use GPUs." },
    ],
    project: "Full MLOps pipeline: train a model → track in MLflow → serve via FastAPI → monitor with Evidently. All running on K8s.",
    resources: ["Made With ML (madewithml.com)", "Full Stack Deep Learning (free)", "Kubeflow docs"],
  },
  {
    id: 5,
    label: "PHASE 05",
    title: "LLM Infrastructure",
    duration: "Month 15 – 18",
    color: "#00D4FF",
    darkColor: "#00aacc",
    bg: "#00101a",
    icon: "🤖",
    tagline: "The hottest skill in India 2026. Very few can actually do this.",
    skills: [
      { name: "LLM Concepts", time: "1 week", priority: "MUST", desc: "Transformers, tokens, context window, temperature. Not maths — mental model." },
      { name: "vLLM + Ollama", time: "2 weeks", priority: "MUST", desc: "Self-host open source LLMs (LLaMA, Mistral) on your own servers/GPUs." },
      { name: "Vector Databases", time: "2 weeks", priority: "MUST", desc: "pgvector, Weaviate, Pinecone. Store embeddings for RAG systems." },
      { name: "RAG Systems", time: "3 weeks", priority: "MUST", desc: "Retrieval Augmented Generation — connect LLMs to your own data." },
      { name: "LLM APIs", time: "1 week", priority: "MUST", desc: "OpenAI, Anthropic, Gemini APIs. Build apps on top of them." },
      { name: "LLM Fine-tuning Infra", time: "3 weeks", priority: "MUST", desc: "LoRA, QLoRA, run fine-tune jobs, manage training datasets." },
      { name: "AI Agent Infrastructure", time: "2 weeks", priority: "MUST", desc: "LangGraph, tool calling, memory, orchestration. How agents work at scale." },
    ],
    project: "Deploy LLaMA on a GPU server via vLLM. Build a RAG chatbot on top. Fine-tune it on a custom dataset.",
    resources: ["Andrej Karpathy YouTube (Zero to Hero)", "LangChain / LangGraph docs", "HuggingFace free courses"],
  },
  {
    id: 6,
    label: "PHASE 06",
    title: "Production & Scale",
    duration: "Month 19 – 24",
    color: "#FF4D6D",
    darkColor: "#cc2244",
    bg: "#1a0008",
    icon: "🚀",
    tagline: "Senior engineer thinking. This is ₹25–40 LPA territory.",
    skills: [
      { name: "Observability Stack", time: "2 weeks", priority: "MUST", desc: "OpenTelemetry, distributed tracing, ELK stack. See what's happening inside." },
      { name: "Security for AI Systems", time: "2 weeks", priority: "MUST", desc: "Secrets management (Vault), model access control, prompt injection defence." },
      { name: "Cost Engineering", time: "2 weeks", priority: "MUST", desc: "Spot instances, reserved capacity, GPU cost optimisation. Companies LOVE this." },
      { name: "Multi-cloud Architecture", time: "2 weeks", priority: "KNOW", desc: "When companies use AWS + GCP together. How infra bridges both." },
      { name: "AI System Design", time: "ongoing", priority: "MUST", desc: "Design a full ML platform from scratch. This is senior interview gold." },
      { name: "Open Source Contribution", time: "ongoing", priority: "MUST", desc: "Contribute to MLflow, Kubeflow, or vLLM. Biggest career proof you can show." },
    ],
    project: "Design and document a complete AI infrastructure from scratch (ML platform, LLM serving, monitoring). Post it publicly.",
    resources: ["Designing Data-Intensive Applications (book)", "Google SRE book (free online)", "AWS Well-Architected Framework"],
  },
];

const jobLadder = [
  { range: "Month 1–9", role: "Learning mode. Build GitHub. No job yet.", salary: "₹0 → investing in yourself", color: "#666" },
  { range: "Month 10–14", role: "Apply: Junior DevOps / Cloud Engineer", salary: "₹4–8 LPA", color: "#00FF94" },
  { range: "Month 15–18", role: "Transition: MLOps / AI Infra Engineer", salary: "₹10–18 LPA", color: "#FFD600" },
  { range: "Month 19–24", role: "Senior AI Infra / ML Platform Engineer", salary: "₹25–40 LPA+", color: "#A855F7" },
];

export default function Roadmap() {
  const [activePhase, setActivePhase] = useState(null);
  const [showLadder, setShowLadder] = useState(false);

  const active = phases.find(p => p.id === activePhase);

  return (
    <div style={{
      background: "#080808",
      minHeight: "100vh",
      fontFamily: "'Courier New', monospace",
      color: "#e0e0e0",
      padding: "0",
      overflowX: "hidden",
    }}>
      {/* Header */}
      <div style={{
        borderBottom: "1px solid #222",
        padding: "32px 24px 24px",
        background: "#0a0a0a",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "repeating-linear-gradient(0deg, transparent, transparent 39px, #111 39px, #111 40px)",
          opacity: 0.4,
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#555", marginBottom: "8px" }}>DELHI → SELF-MADE → NO DEGREE</div>
          <h1 style={{
            fontSize: "clamp(24px, 5vw, 42px)",
            fontWeight: "900",
            margin: "0 0 8px",
            fontFamily: "'Georgia', serif",
            lineHeight: 1.1,
            letterSpacing: "-1px",
          }}>
            AI Infrastructure<br />
            <span style={{ color: "#00FF94" }}>Engineer Roadmap</span>
          </h1>
          <div style={{ fontSize: "13px", color: "#666", marginTop: "12px" }}>
            0 → Master · 18–24 months · Coding zero to ₹25–40 LPA
          </div>
          <div style={{
            display: "flex", gap: "8px", marginTop: "16px", flexWrap: "wrap"
          }}>
            {["No Degree OK", "Free Resources", "Delhi NCR Jobs", "2026 Market"].map(tag => (
              <span key={tag} style={{
                fontSize: "10px", letterSpacing: "2px", padding: "4px 10px",
                border: "1px solid #333", color: "#888", borderRadius: "2px"
              }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Phase cards */}
      <div style={{ padding: "24px 16px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "3px", color: "#444", marginBottom: "20px" }}>
          TAP ANY PHASE TO EXPAND →
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {phases.map((phase) => {
            const isOpen = activePhase === phase.id;
            return (
              <div key={phase.id}>
                {/* Phase header row */}
                <div
                  onClick={() => setActivePhase(isOpen ? null : phase.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "16px 20px",
                    background: isOpen ? phase.bg : "#0f0f0f",
                    borderLeft: `3px solid ${isOpen ? phase.color : "#222"}`,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    gap: "16px",
                  }}
                >
                  <span style={{
                    fontSize: "22px", width: "32px", textAlign: "center", flexShrink: 0
                  }}>{phase.icon}</span>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                      <span style={{
                        fontSize: "10px", letterSpacing: "3px", color: phase.color, fontWeight: "700"
                      }}>{phase.label}</span>
                      <span style={{ fontSize: "10px", color: "#444" }}>·</span>
                      <span style={{ fontSize: "11px", color: "#555" }}>{phase.duration}</span>
                    </div>
                    <div style={{
                      fontSize: "16px", fontWeight: "700", color: isOpen ? "#fff" : "#ccc",
                      fontFamily: "'Georgia', serif", marginTop: "2px"
                    }}>{phase.title}</div>
                    {isOpen && (
                      <div style={{ fontSize: "12px", color: "#888", marginTop: "4px", fontStyle: "italic" }}>
                        {phase.tagline}
                      </div>
                    )}
                  </div>

                  <div style={{
                    fontSize: "18px", color: isOpen ? phase.color : "#333",
                    transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease", flexShrink: 0
                  }}>▶</div>
                </div>

                {/* Expanded content */}
                {isOpen && (
                  <div style={{
                    background: phase.bg,
                    borderLeft: `3px solid ${phase.color}`,
                    padding: "0 20px 24px",
                  }}>
                    {/* Skills list */}
                    <div style={{ marginBottom: "20px" }}>
                      {phase.skills.map((skill, i) => (
                        <div key={i} style={{
                          padding: "14px 0",
                          borderBottom: "1px solid rgba(255,255,255,0.04)",
                        }}>
                          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                            <span style={{
                              fontSize: "9px", letterSpacing: "1px", padding: "3px 7px",
                              background: skill.priority === "MUST" ? phase.color + "22" : "#222",
                              border: `1px solid ${skill.priority === "MUST" ? phase.color : "#333"}`,
                              color: skill.priority === "MUST" ? phase.color : "#666",
                              borderRadius: "2px", flexShrink: 0, marginTop: "2px"
                            }}>{skill.priority}</span>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "4px" }}>
                                <span style={{ fontSize: "14px", fontWeight: "700", color: "#fff" }}>{skill.name}</span>
                                <span style={{ fontSize: "11px", color: "#555" }}>{skill.time}</span>
                              </div>
                              <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#888", lineHeight: "1.5" }}>
                                {skill.desc}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Project */}
                    <div style={{
                      background: "#111",
                      border: `1px solid ${phase.color}44`,
                      borderRadius: "4px",
                      padding: "14px 16px",
                      marginBottom: "16px",
                    }}>
                      <div style={{ fontSize: "10px", letterSpacing: "3px", color: phase.color, marginBottom: "8px" }}>
                        ◆ PHASE PROJECT
                      </div>
                      <p style={{ margin: 0, fontSize: "13px", color: "#ccc", lineHeight: "1.6" }}>
                        {phase.project}
                      </p>
                    </div>

                    {/* Resources */}
                    <div>
                      <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#555", marginBottom: "10px" }}>
                        FREE RESOURCES
                      </div>
                      {phase.resources.map((r, i) => (
                        <div key={i} style={{
                          fontSize: "12px", color: "#888", padding: "4px 0",
                          display: "flex", gap: "8px", alignItems: "flex-start"
                        }}>
                          <span style={{ color: phase.color, flexShrink: 0 }}>→</span>
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Job Ladder toggle */}
      <div style={{ padding: "0 16px 16px" }}>
        <div
          onClick={() => setShowLadder(!showLadder)}
          style={{
            padding: "16px 20px",
            background: showLadder ? "#0a001a" : "#0f0f0f",
            borderLeft: `3px solid ${showLadder ? "#A855F7" : "#222"}`,
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#A855F7" }}>MONEY MAP</div>
            <div style={{ fontSize: "16px", fontWeight: "700", fontFamily: "'Georgia', serif", color: "#ccc" }}>
              Job & Salary Ladder
            </div>
          </div>
          <div style={{
            fontSize: "18px", color: showLadder ? "#A855F7" : "#333",
            transform: showLadder ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 0.2s"
          }}>▶</div>
        </div>

        {showLadder && (
          <div style={{
            background: "#0a001a", borderLeft: "3px solid #A855F7",
            padding: "20px",
          }}>
            {jobLadder.map((step, i) => (
              <div key={i} style={{
                display: "flex", gap: "16px", alignItems: "flex-start",
                padding: "14px 0",
                borderBottom: i < jobLadder.length - 1 ? "1px solid #1a1a1a" : "none"
              }}>
                <div style={{
                  width: "8px", height: "8px", borderRadius: "50%",
                  background: step.color, flexShrink: 0, marginTop: "6px"
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "11px", color: "#555", marginBottom: "3px" }}>{step.range}</div>
                  <div style={{ fontSize: "14px", color: "#ddd", fontWeight: "700" }}>{step.role}</div>
                  <div style={{ fontSize: "13px", color: step.color, marginTop: "4px" }}>{step.salary}</div>
                </div>
              </div>
            ))}

            <div style={{
              marginTop: "20px", padding: "14px", background: "#111",
              border: "1px solid #A855F7aa", borderRadius: "4px"
            }}>
              <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#A855F7", marginBottom: "8px" }}>DELHI NCR REALITY</div>
              <p style={{ margin: 0, fontSize: "12px", color: "#888", lineHeight: "1.7" }}>
                Noida & Gurgaon have massive GCC (Global Capability Centres) hiring.
                Companies like Adobe, SAP, Google, Microsoft, and 100s of startups are actively
                hiring AI infra roles. No degree, but strong GitHub = you get interviews.
                Skill-based hiring is the norm in 2026.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Rules */}
      <div style={{ padding: "0 16px 16px" }}>
        <div style={{
          background: "#0a0a0a", border: "1px solid #1a1a1a",
          padding: "20px", borderRadius: "2px"
        }}>
          <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#555", marginBottom: "16px" }}>
            THE 4 RULES — READ EVERY WEEK
          </div>
          {[
            ["01", "Build in public.", "Every project goes on GitHub. Your GitHub IS your degree."],
            ["02", "Learn by doing.", "30% reading, 70% building. Theory alone = zero jobs."],
            ["03", "Consistency beats intensity.", "1 hour daily > 8 hours once a week. No days off."],
            ["04", "Get paid while learning.", "Month 10+, apply for DevOps jobs. Learn AI infra on the side while earning."],
          ].map(([num, bold, rest]) => (
            <div key={num} style={{
              display: "flex", gap: "14px", padding: "10px 0",
              borderBottom: num !== "04" ? "1px solid #111" : "none"
            }}>
              <span style={{ fontSize: "11px", color: "#333", flexShrink: 0, marginTop: "2px" }}>{num}</span>
              <p style={{ margin: 0, fontSize: "13px", color: "#bbb", lineHeight: "1.6" }}>
                <strong style={{ color: "#fff" }}>{bold}</strong> {rest}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: "20px 24px", borderTop: "1px solid #111",
        fontSize: "11px", color: "#333", letterSpacing: "1px",
        textAlign: "center"
      }}>
        DELHI → AI INFRA ENGINEER · 0 TO MASTER · 2024–2026
      </div>
    </div>
  );
}
