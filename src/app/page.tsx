type WorkflowStage = {
  step: string;
  title: string;
  owner: string;
  output: string;
  detail: string;
};

type RoleSupport = {
  role: string;
  question: string;
  response: string;
};

type ScrumArtifact = {
  name: string;
  commitment: string;
  use: string;
};

type HandoffItem = {
  label: string;
  detail: string;
};

const workflowStages: WorkflowStage[] = [
  {
    step: "01",
    title: "Client need intake",
    owner: "Client + PM",
    output: "Need brief",
    detail:
      "Captures the request, desired outcome, constraints, urgency, and open assumptions before the team turns it into work.",
  },
  {
    step: "02",
    title: "Requirements shaping",
    owner: "PM + Product Owner",
    output: "Requirement set",
    detail:
      "Transforms the need into clear outcomes, acceptance examples, scope boundaries, and risks the Scrum Team can inspect.",
  },
  {
    step: "03",
    title: "Idea generation",
    owner: "Super Agent",
    output: "Idea slate",
    detail:
      "Generates alternative solution paths, weighs value against carrying cost, and keeps deferred options visible.",
  },
  {
    step: "04",
    title: "Idea selection",
    owner: "PM + stakeholders",
    output: "Selected bet",
    detail:
      "Ranks ideas against the Product Goal, customer value, delivery confidence, and sprint readiness.",
  },
  {
    step: "05",
    title: "Interactive brainstorm",
    owner: "PM + Super Agent",
    output: "Product brief",
    detail:
      "Runs a guided session that pressure-tests evidence, users, counterfactuals, scope, and success criteria.",
  },
  {
    step: "06",
    title: "Execution planning",
    owner: "PM + developers",
    output: "Sprint-ready plan",
    detail:
      "Prepares implementation units, test scenarios, Definition of Done notes, and backlog-ready delivery slices.",
  },
];

const roleSupport: RoleSupport[] = [
  {
    role: "Client",
    question: "What problem are we solving?",
    response: "Turns raw needs into a structured intake brief with constraints, impact, and acceptance signals.",
  },
  {
    role: "PM",
    question: "What should move next?",
    response: "Maintains the decision trail from request to plan so prioritization stays explainable.",
  },
  {
    role: "Product Owner",
    question: "What belongs in the Product Backlog?",
    response: "Drafts clear backlog items, value framing, ordering rationale, and readiness gaps.",
  },
  {
    role: "Scrum Master",
    question: "What blocks empiricism?",
    response: "Surfaces missing transparency, unclear ownership, weak Definition of Done, and ceremony inputs.",
  },
  {
    role: "Developers",
    question: "How do we build this safely?",
    response: "Converts selected scope into implementation units, test scenarios, and technical risks.",
  },
  {
    role: "QA",
    question: "How will we know it works?",
    response: "Derives acceptance examples, edge cases, regression areas, and quality gates.",
  },
  {
    role: "Stakeholders",
    question: "What changed and why?",
    response: "Summarizes decisions, trade-offs, Sprint Review inputs, and next adaptation options.",
  },
];

const scrumArtifacts: ScrumArtifact[] = [
  {
    name: "Product Backlog",
    commitment: "Product Goal",
    use: "Need, requirements, and selected idea become ordered backlog candidates.",
  },
  {
    name: "Sprint Backlog",
    commitment: "Sprint Goal",
    use: "The selected slice becomes a visible plan for the Developers during the Sprint.",
  },
  {
    name: "Increment",
    commitment: "Definition of Done",
    use: "The plan describes what must be true before the work is considered usable.",
  },
];

const handoffItems: HandoffItem[] = [
  {
    label: "Requirements brief",
    detail: "Problem frame, users, scope boundaries, success criteria, and unresolved assumptions.",
  },
  {
    label: "Selected idea",
    detail: "Chosen approach with rationale, trade-offs, and alternatives kept visible for later refinement.",
  },
  {
    label: "Execution plan",
    detail: "Implementation units, dependencies, risks, and test scenarios for the delivery team.",
  },
  {
    label: "Backlog package",
    detail: "Product Backlog items, Sprint Planning inputs, Sprint Goal draft, and Definition of Done notes.",
  },
];

const operatingSignals = [
  "Knowledge base aware",
  "Role-specific answers",
  "Scrum artifact traceability",
  "PM and developer handoff",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f3ee] text-[#18201f]">
      <section className="border-b border-[#d8d0c3] bg-[#f6f3ee]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-6 sm:px-8 lg:px-10">
          <nav className="flex flex-wrap items-center justify-between gap-4" aria-label="Primary">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#6c5f4d]">Every-New-App</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-normal text-[#18201f] sm:text-5xl">
                Super Agent Scrum Cockpit
              </h1>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#cfc5b6] bg-white/70 px-3 py-2 text-sm font-medium text-[#3c4744] shadow-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2f8f6b]" aria-hidden="true" />
              Sprint-ready discovery
            </div>
          </nav>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
            <div className="flex min-h-[520px] flex-col justify-between rounded-[8px] border border-[#cbc1b2] bg-[#fdfbf6] p-5 shadow-[0_20px_70px_rgba(42,35,25,0.08)] sm:p-7">
              <div className="flex flex-wrap gap-2">
                {operatingSignals.map((signal) => (
                  <span
                    key={signal}
                    className="rounded-full border border-[#d8d0c3] bg-[#efe8dc] px-3 py-1 text-xs font-medium text-[#4b4033]"
                  >
                    {signal}
                  </span>
                ))}
              </div>

              <div className="max-w-3xl py-12 sm:py-16">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#bd4f2d]">
                  From raw need to execution plan
                </p>
                <h2 className="text-4xl font-semibold leading-[1.03] tracking-normal text-[#18201f] sm:text-6xl">
                  A project knowledge agent for PMs, Scrum Teams, and stakeholders.
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-[#52605d]">
                  The Super Agent keeps the request, decisions, requirements, ideas, brainstorm outcomes, and sprint-ready plan in one inspectable workflow.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-[8px] bg-[#18201f] p-4 text-[#fdfbf6]">
                  <p className="text-3xl font-semibold">6</p>
                  <p className="mt-1 text-sm text-[#d7ded9]">managed workflow stages</p>
                </div>
                <div className="rounded-[8px] border border-[#d8d0c3] bg-white p-4">
                  <p className="text-3xl font-semibold text-[#bd4f2d]">3</p>
                  <p className="mt-1 text-sm text-[#52605d]">Scrum artifacts anchored</p>
                </div>
                <div className="rounded-[8px] border border-[#d8d0c3] bg-white p-4">
                  <p className="text-3xl font-semibold text-[#2f6f8f]">7</p>
                  <p className="mt-1 text-sm text-[#52605d]">roles served by context</p>
                </div>
              </div>
            </div>

            <aside className="rounded-[8px] border border-[#1f2c29] bg-[#18201f] p-5 text-[#f5f1e8] shadow-[0_20px_70px_rgba(24,32,31,0.18)] sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#a6b9b2]">Live workspace model</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-normal">PM handoff queue</h2>
                </div>
                <span className="rounded-full bg-[#d7f7c2] px-3 py-1 text-xs font-semibold text-[#19341f]">Ready</span>
              </div>

              <div className="mt-6 space-y-4">
                {handoffItems.map((item, index) => (
                  <article key={item.label} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1c36d] font-mono text-sm font-bold text-[#33270f]">
                        {index + 1}
                      </span>
                      <h3 className="text-base font-semibold">{item.label}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#c8d3cf]">{item.detail}</p>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10" aria-labelledby="workflow-heading">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#bd4f2d]">Process manager</p>
            <h2 id="workflow-heading" className="mt-2 text-3xl font-semibold tracking-normal sm:text-4xl">
              Client need to sprint-ready plan
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[#52605d]">
            Each stage creates an inspectable artifact so the PM can keep context, trade-offs, and Scrum readiness visible.
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-6">
          {workflowStages.map((stage) => (
            <article
              key={stage.step}
              className="group flex min-h-[260px] flex-col justify-between rounded-[8px] border border-[#d8d0c3] bg-white p-4 transition duration-200 hover:-translate-y-1 hover:border-[#bd4f2d] hover:shadow-[0_16px_50px_rgba(61,48,35,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-[#bd4f2d]">{stage.step}</span>
                  <span className="rounded-full bg-[#edf5f1] px-2 py-1 text-[11px] font-medium text-[#2c6656]">
                    {stage.owner}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-6">{stage.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#52605d]">{stage.detail}</p>
              </div>
              <div className="mt-5 border-t border-[#ece4d8] pt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a7f70]">Output</p>
                <p className="mt-1 text-sm font-semibold text-[#18201f]">{stage.output}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#d8d0c3] bg-[#ebe3d7]" aria-labelledby="scrum-heading">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#2f6f8f]">Scrum operating model</p>
            <h2 id="scrum-heading" className="mt-2 text-3xl font-semibold tracking-normal sm:text-4xl">
              Artifacts stay connected to commitments.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#52605d]">
              The Super Agent supports Scrum without replacing the Scrum Team. It clarifies what is known, what is ready, and what needs inspection before the next Sprint.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {scrumArtifacts.map((artifact) => (
              <article key={artifact.name} className="rounded-[8px] border border-[#c9bdac] bg-[#fdfbf6] p-5">
                <h3 className="text-lg font-semibold">{artifact.name}</h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#bd4f2d]">
                  {artifact.commitment}
                </p>
                <p className="mt-4 text-sm leading-6 text-[#52605d]">{artifact.use}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-10" aria-labelledby="roles-heading">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#bd4f2d]">Role-aware answers</p>
          <h2 id="roles-heading" className="mt-2 text-3xl font-semibold tracking-normal sm:text-4xl">
            One project memory, different role lenses.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#52605d]">
            The same project knowledge can answer a client, PM, Product Owner, Scrum Master, developer, or QA question without losing the decision trail.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {roleSupport.map((role) => (
            <article key={role.role} className="rounded-[8px] border border-[#d8d0c3] bg-white p-4">
              <p className="text-sm font-semibold text-[#2f6f8f]">{role.role}</p>
              <h3 className="mt-2 text-base font-semibold leading-6">{role.question}</h3>
              <p className="mt-3 text-sm leading-6 text-[#52605d]">{role.response}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8 lg:px-10" aria-labelledby="handoff-heading">
        <div className="rounded-[8px] border border-[#cbc1b2] bg-[#fdfbf6] p-5 sm:p-7">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#2f6f8f]">Developer handoff</p>
              <h2 id="handoff-heading" className="mt-2 text-3xl font-semibold tracking-normal sm:text-4xl">
                The plan is built for execution, not just approval.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[8px] bg-[#18201f] p-4 text-[#fdfbf6]">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#a6b9b2]">Definition of Done</p>
                <p className="mt-3 text-sm leading-6 text-[#d7ded9]">
                  Quality measures, acceptance examples, and verification notes are captured before work is treated as an Increment.
                </p>
              </div>
              <div className="rounded-[8px] border border-[#d8d0c3] bg-white p-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8a7f70]">Sprint Planning input</p>
                <p className="mt-3 text-sm leading-6 text-[#52605d]">
                  The PM can bring ordered backlog candidates, a Sprint Goal draft, and implementation units into planning.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
