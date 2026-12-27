import Link from "next/link";

export const HOME_FAQS = [
  {
    question: "What is LLM Axis?",
    answer:
      "LLM Axis is an AI training company that teaches Generative AI, Agentic AI, and Forward Deployed Engineer skills. Learners practice with guided labs and projects. The programs are offered from India and online for people who want practical, job-ready AI engineering skills.",
  },
  {
    question: "What is AI training at LLM Axis?",
    answer:
      "AI training at LLM Axis is a practical program for building applications with large language models. Learners study prompting, retrieval, testing, and deployment. The goal is a portfolio project that shows working skills, not a certificate based only on watching lessons.",
  },
  {
    question: "What is Generative AI?",
    answer:
      "Generative AI is a type of artificial intelligence that creates text, code, images, or other content from a prompt. In this training, learners use these models to build assistants and workflow apps, then check whether the output is accurate and useful.",
  },
  {
    question: "What is Agentic AI?",
    answer:
      "Agentic AI refers to systems that plan steps, use tools, and complete a task with limited hand-holding. LLM Axis training covers agents, tool use, and multi-agent workflows so learners can connect a model to real actions and check the result.",
  },
  {
    question: "What is Forward Deployed Engineer training?",
    answer:
      "Forward Deployed Engineer training prepares people to work close to a business problem, then design, build, and deploy the AI solution. It combines AI engineering with delivery skills such as integration, testing, and explaining the finished system clearly to stakeholders.",
  },
  {
    question: "How is AI training different from FDE training?",
    answer:
      "AI training focuses on building Generative AI and Agentic AI applications. FDE training adds customer-facing delivery: scoping the problem, integrating the system, and supporting it after launch. Many learners start with AI training, then add Forward Deployed Engineer delivery skills.",
  },
  {
    question: "Who can join LLM Axis programs?",
    answer:
      "Students, graduates, working professionals, and career switchers can join the LLM Axis programs. Teams can also ask about corporate training. These programs are delivered online for learners in India and for international learners who want practical, project-based AI engineering skills.",
  },
] as const;

const definitions = [
  {
    term: "AI training",
    text: "AI training is guided practice in building software that uses artificial intelligence. At LLM Axis, that practice covers Generative AI, Agentic AI, and project work learners can show.",
  },
  {
    term: "Generative AI",
    text: "Generative AI is artificial intelligence that creates new content, such as text or code, from a prompt. Learners use it to build assistants and applications, then test the results.",
  },
  {
    term: "Agentic AI",
    text: "Agentic AI is a system that can plan steps and use tools to finish a task. Training covers agents, tool use, and multi-agent workflows with checks on the final result.",
  },
  {
    term: "Forward Deployed Engineer",
    text: "A Forward Deployed Engineer works close to a business problem, then builds and deploys the technical solution. FDE training adds delivery skills to AI engineering.",
  },
];

export default function AnswerSection() {
  return (
    <section className="answers section-pad" id="answers">
      <div className="section-container">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">Clear answers</p>
            <h2 id="answers-title">What LLM Axis teaches, and who it is for.</h2>
          </div>
          <p id="answers-lead">
            LLM Axis provides practical AI training for people and teams. The
            programs teach Generative AI, Agentic AI, and Forward Deployed
            Engineer skills through labs, projects, and mentor guidance.
          </p>
        </div>

        <p className="answers-updated">
          Page updated{" "}
          <time dateTime="2026-12-27">27 December 2026</time>.
        </p>

        <nav className="answer-toc" aria-label="On this page">
          <a href="#programs">Programs</a>
          <a href="#why">Why LLM Axis</a>
          <a href="#answers">Answers</a>
          <a href="#stories">Learner stories</a>
          <a href="#contact">Contact</a>
          <Link href="/about">About LLM Axis</Link>
        </nav>

        <dl className="answer-definitions">
          {definitions.map((item) => (
            <div key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>

        <h3 id="compare-programs">How do AI training and FDE training compare?</h3>
        <p className="answer-compare-lead">
          AI training is the path for building Generative AI and Agentic AI
          applications. FDE training is the path for delivering those systems
          with a customer or business team. Use the table to choose the closer
          fit, then open the matching program page.
        </p>
        <div className="answer-table-wrap">
          <table className="answer-table">
            <caption>AI training and Forward Deployed Engineer training at LLM Axis</caption>
            <thead>
              <tr>
                <th scope="col">Question</th>
                <th scope="col">AI training</th>
                <th scope="col">FDE training</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Main goal</th>
                <td>Build working AI applications</td>
                <td>Deliver an AI solution in a real workflow</td>
              </tr>
              <tr>
                <th scope="row">Core skills</th>
                <td>LLMs, retrieval, agents, and projects</td>
                <td>AI engineering, integration, and deployment</td>
              </tr>
              <tr>
                <th scope="row">Best for</th>
                <td>Learners building a portfolio</td>
                <td>People who will ship AI with stakeholders</td>
              </tr>
              <tr>
                <th scope="row">Program page</th>
                <td>
                  <Link href="/ai-training">AI training</Link>
                </td>
                <td>
                  <Link href="/fde-training">FDE training</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 id="how-to-start">How to start with LLM Axis</h3>
        <ol className="answer-steps">
          <li>Read the AI training page or the FDE training page and pick the closer goal.</li>
          <li>Review the 12-week program curriculum, projects, and trainer profile.</li>
          <li>Send an inquiry if you want help choosing a path for yourself or a team.</li>
        </ol>

        <div className="home-faq">
          <h3 id="home-faq-title">Questions people ask about LLM Axis</h3>
          {HOME_FAQS.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
