/* Outcome-led case study deck, 17 slides (branch: casestudy_outcomedriven).
   Same layouts and styles as presentation.js, which renders window.PROJECTS_OVERRIDE.
   A yellow "confirm" tag marks a claim from the restructuring plan that is not in the
   original deck. Check it, then delete the tag. */
(function () {
  const IMG = "images/";
  const FIG = IMG + "physicsx-deck/";
  const PX = IMG + "pxagent/";
  const AI = IMG + "ai-engineering/";
  const V = '<em class="verify">confirm</em>';

  const C1 = "Chapter 1 &middot; Auditable data";
  const C2 = "Chapter 2 &middot; Steering AI agents";
  const C3 = "Chapter 3 &middot; Self-serve R&amp;D";

  const OUTCOME_PROJECTS = [
    {
      key: "outcome",
      org: "PhysicsX",
      name: "Designing high-trust scientific AI",
      when: "April 2025 &ndash; October 2026",
      what: "Turning complex models into self-serve R&amp;D products: auditable 3D data, human-in-the-loop agents, unified discovery workflows.",
      slides: [
        /* ---------- Opening: the thesis ---------- */
        { layout: "thesis", round: true, crumb: ["AI Engineering Platform"],
          title: 'AI Engineering Platform',
          image: FIG + "pipeline-hero.png", alt: "AI Workbench pipeline screen: a pipeline graph of Importer, Preprocessor, Modeling and Evaluation, training settings, and a table of runs",
          subtitle: "PhysicsX is a London-based engineering AI company that builds large physics models, AI trained on physical simulation data, along with software to simulate and optimise physical systems, helping industries like aerospace, automotive, semiconductors design products far faster than traditional simulation allows." },
        { layout: "detail", crumb: ["AI Workbench"], kicker: "Chapter 1", title: "AI Workbench 0-1",
          lead: "Machine learning platform to build, train, and evaluate large physics models.",
          sections: [],
          meta: [
            { k: "Role", v: "Founding Designer" },
            { k: "Scope", v: "End-to-end product design, user research and coded prototyping, cross-functional alignment, customer onboarding and launch" },
            { k: "Interfaces", v: "Web UI and IDEs (VS Code, JupyterHub)" }
          ],
          flow: { nodes: [
            { name: "Simulation Workbench", sub: "CAD, CFD, Solvers, Meshers", out: "Simulation data" },
            { name: "AI Workbench", sub: "Preprocessing, Modelling, Evaluation", out: "Large Physics Model, Transformed data", design: { label: "Design", text: "Pipeline Builder Experience<br>Exploratory Data Analysis &ndash; Visualisations" }, active: true },
            { name: "Design Workbench", sub: "Optimisation, Experimental Data", out: "Large Physics Model, Transformed data" }
          ] } },

        { layout: "figma", src: FIG + "04-aiw-research-quiet.jpg", alt: "AI Workbench research board in Figma: runs, delivery template, 1:1 interviews, customer challenges and feedback, workshop and feature list", crumb: ["AI Workbench", "Research"] },
        { layout: "figma", src: FIG + "05-aiw-journey-map.jpg", alt: "AI Workbench user journey map", pan: true, crumb: ["AI Workbench", "User Journey Map"] },
        { layout: "figma", src: FIG + "07-aiw-personas-focus.jpg", alt: "Persona detail", tall: true, crumb: ["AI Workbench", "Personas"] },

        /* ---------- Chapter 1: dense data and 3D structures ---------- */
        { layout: "kubeflow", crumb: ["AI Workbench", "Kedro to Kubeflow"], title: "Kedro to Kubeflow",
          points: ["Kedro: an open-source Python framework for building reproducible, modular data science pipelines.", "Kubeflow: an open-source platform for running machine learning workflows on Kubernetes."],
          lanes: [
            { kind: "old", h: "Old solution", items: [
              { n: "Kedro", d: "Pipeline development framework" }, { n: "Argo", d: "Orchestration and run kedro pipelines" }, { n: "ML Flow", d: "Experiment tracking and model registry" },
              { op: "+" }, { n: "Cosmos", d: "Custom components" }, { op: "&rarr;" },
              { n: "CLI/SDK", d: "Notebook" }, { n: "Flux", d: "Optimisation UI" } ] },
            { kind: "new", h: "New platform", items: [
              { n: "Kubeflow", d: "Pipeline execution and orchestration" }, { n: "ML Flow", d: "Experiment tracking and model registry" }, { n: "KServe", d: "Model serving and inferencing" },
              { op: "+" }, { n: "PX", d: "Custom components", hl: true }, { op: "&rarr;" },
              { n: "AI Workbench", d: "User interface with visibility across ML lifecycle", hl: true }, { n: "CLI, Notebook", d: "Seamless integration with CLI/SDKs" } ] }
          ]
        },
        { layout: "walkscroll", crumb: ["AI Workbench", "Design highlights"],
          steps: [
            { label: "Pipeline setup", src: FIG + "pipeline-setup-screen.png", w: 1744, h: 1096, alt: "Pipeline builder in dark mode with a layer list, a node graph and a form for configuring the Decimate surface step, beside the YAML", cap: "A visual pipeline graph, a form in place of hand-written YAML, and the full config one tab away." },
            { label: "Bad data", src: FIG + "eda-pre.png", w: 971, h: 1037, alt: "Preprocessing view: a hexbin plot of dissolved against undissolved concentration with one outlier, and a table row expanded to show physical field heatmaps", cap: "Rare and corrupted samples are flagged on a hexbin plot, inspected in place and tagged." },
            { label: "Sample inspector", src: FIG + "preprocessing-inspector.png", w: 2000, h: 4607, alt: "Preprocessing run results: a sample table with selected rows, a distribution plot with run metrics, and a grid of scatter plots with an area selected", cap: "Select samples, then compare plots and select an area to isolate them." },
            { label: "Before and after", src: FIG + "preprocessing-before-after.png", w: 2000, h: 2806, alt: "Preprocessing run results with before and after scalar values switched on: a field-by-field table of values before and after, each marked Transformed, Removed, Unchanged or New", cap: "What preprocessing changed, field by field: transformed, removed or new." },
            { label: "Model training", src: FIG + "model-run-results.png", w: 2000, h: 2892, alt: "Model run results: a loss curves plot of train and validation loss by epoch, and a prediction against ground truth plot with training and validation samples", cap: "Train and validation loss by epoch, and predictions against ground truth." }
          ] },
        { layout: "pr3", tallCards: true, crumb: ["AI Workbench", "Outcome"], title: "Outcome",
          lead: "From scattered ML tools to one platform people can reason about.",
          principles: [
            { tag: "Velocity", h: "Hours to minutes", p: '<span class="p3-sub">A self-serve product: setup &amp; validation without YAML bottlenecks.</span></p><p>Schema-validated forms replaced error-prone hand-written YAML, cutting pipeline setup from hours of debugging to minutes and letting scientists launch runs independently.' },
            { tag: "Trust", h: "Auditable model trust", p: '<span class="p3-sub">Catching corrupted data before GPU runs.</span></p><p>Linking statistical parity plots directly to physical field heatmaps and 3D inspection let researchers isolate and flag outliers before wasting compute.' },
            { tag: "Craft", h: "Foundational design system", p: '<span class="p3-sub">Shared primitives across the platform.</span></p><p>Established our first reusable scientific UI components (dynamic forms, distribution plots and 3D viewers), giving engineering and design a shared language to scale.' }
          ] },

        /* ---------- Configuration agent: high-trust AI agents ---------- */
        { layout: "thesis", small: true, round: true, crumb: ["Configuration Agent"], kicker: "Chapter 2",
          title: "Designing high-trust<br>AI agent",
          subtitle: "Moving from black-box chatbots to auditable, multi-step systems that keep humans in control.",
          meta: [
            { k: "Role", v: "Design Lead" },
            { k: "Scope", v: "Agent behaviour architecture, human-in-the-loop governance" },
            { k: "Built with", v: "Coded prototyping (React, TypeScript, MCP)" }
          ],
          image: PX + "pxagent-hero.png", alt: "The Preprocessor screen in the platform with the Config AI Assistant panel on the right, showing a sample preview of the applied configuration on one run",
          anatomy: {
            pipeline: [{ h: "Importer", v: "v2.0.1" }, { h: "Preprocessor", v: "v1.8.0", on: true }, { h: "Modeling", v: "v3.1.0" }, { h: "Evaluation", v: "v1.5.1" }],
            parts: [{ h: "Code", p: "Logic for the step" }, { h: "Schema", p: "Inputs and outputs" }, { h: "Config", p: "Layers and settings", on: true, items: ["Decimate surface", "Scale geometry", "Compute normals"] }],
            agent: "Agent edits, user approves"
          } },

        { layout: "challenge", crumb: ["Configuration Agent", "Design challenge"],
          title: "Design challenge",
          lead: "How might we move from exposing configuration to helping engineers make decisions?",
          before: { h: "Users had to understand the system before they could use it.", p: "", q: [] },
          after: { h: "Users could collaborate with an agent to build and configure pipelines.", p: "", q: [] } },

        { layout: "tiers", crumb: ["Configuration Agent", "Agent autonomy"],
          title: "Designing agent autonomy",
          lead: "A tiered framework, set by how risky and how reversible an action is, and by how confident the agent is, based on evidence such as a similar configuration that worked before or passed validation.",
          tiers: [
            { h: "Act and show", p: "Low risk, easy to undo and the agent is confident. It acts, shows what it did, and offers an undo.", agent: 90 },
            { h: "Propose and wait", p: "The middle cases. It proposes and waits, or only acts if the change can be reversed.", agent: 50 },
            { h: "Ask first, or stop", p: "High risk: it asks first, however confident it sounds, because an agent can be fluent and wrong. If it cannot proceed safely, it stops.", agent: 10 }
          ],
          considered: ["The risk and consequences of the agent getting it wrong", "Confidence grounded in evidence, not tone", "Explaining what it will change, why, and where it is unsure", "Undo for anything it does alone", "Levels that shift as the agent proves reliable"] },

        { layout: "annotcar", crumb: ["Configuration Agent", "Trust architecture"],
          pages: [
            { title: "Designing for uncertainty: explicit decision cards and inspectable plans",
              lead: "The agent inspects existing work first and states explicitly what it will never change or run without approval.",
              src: PX + "trust-plan.png", alt: "The agent panel in the prototype: a plan of three steps with states and timings, one marked Uncertain",
              w: 2914, h: 1664, crop: { x0: 0.715, y0: 0.1, x1: 0.97, y1: 0.95 }, start: 0,
              pins: [
                { x: 0.85, y: 0.18, h: "Live execution state tracking", p: "Every step displays an explicit state (Done, Uncertain, Failed, Pending) and timing, so users never guess what the agent is doing." }
              ] },
            { title: "Designing for uncertainty: explicit decision cards and inspectable plans",
              lead: "When the data cannot settle it, the agent asks.",
              src: PX + "trust-decision.png", alt: "A decision card for run-099: the evidence, Keep or Drop options, the agent's recommendation, Confirm and Postpone",
              w: 2920, h: 1658, crop: { x0: 0.715, y0: 0.2, x1: 0.97, y1: 0.95 }, start: 1,
              pins: [
                { x: 0.727, y: 0.6, h: "Ambiguity decision cards", p: "With clamped data (run-099 at the 0.2 &deg;C floor), the agent explains the evidence, shows downstream impact (119 of 120 runs), recommends an option, and waits for Confirm or Postpone." }
              ] },
            { title: "Designing for uncertainty: explicit decision cards and inspectable plans",
              lead: "Nothing is written until the engineer decides, and every change leaves a receipt.",
              src: PX + "trust-plan.png", alt: "A proposed change card listing which steps stay unchanged, with Reject and Approve buttons",
              w: 2914, h: 1664, crop: { x0: 0.715, y0: 0.1, x1: 0.97, y1: 0.95 }, start: 2,
              pins: [
                { x: 0.944, y: 0.55, h: "Explicit change boundaries and position-exact diffs", p: "Proposals highlight untouched user steps (&ldquo;From you. Unchanged.&rdquo;) and show exact layer insertions with rationale. A live sample preview lets users compare before and after on one run before touching the full dataset." },
                { x: 0.852, y: 0.77, h: "Approval, receipt and undo", p: "Reject, Edit or Approve. Every applied change logs an auditable receipt (&ldquo;Added 3 layers. Nothing has run.&rdquo;) with one-click Undo." }
              ] }
          ] },

        { layout: "proto", crumb: ["Configuration Agent", "Design engineering"],
          title: "Making the experience real",
          steps: [
            { h: "Tested against a live agent", p: "A working React and TypeScript prototype on a live MCP agent, with a 120-run scenario. Engineers skipped long chat text, which drove the structured diffs and recovery cards." },
            { h: "Governed AI-assisted development", p: "Autonomy boundaries for our own coding agent: scoped PRs, no direct pushes to main, and a PR template checking states, copy, accessibility and <code>config/autonomy.json</code>." },
            { h: "Automated accessibility tests", p: "Keyboard focus order and zero axe violations verified on the Decision and Approval cards." }
          ],
          shots: [
            { src: PX + "trust-plan.png", alt: "VS Code with the ChangeActions component on the left and the prototype on the right, showing the plan and a proposed change with Reject and Approve", cap: "The live prototype beside the component code behind Reject and Approve." },
            { src: PX + "trust-decision.png", alt: "VS Code with the Playwright and axe accessibility test on the left and the prototype's decision card on the right", cap: "The accessibility and keyboard-focus test beside the decision card it checks." },
            { src: PX + "github-template.png", alt: "The GitHub pull request template: a design checklist covering states, copy, accessibility and agent behaviour", cap: "The PR template: a design and agent-behaviour checklist on every change." }
          ] },

        { layout: "environments", captionTop: true, crumb: ["Configuration Agent", "Beyond the chat interface"],
          envs: [
            { ratio: 1.425, src: PX + "ide-yaml-clean.png", alt: "The AI Workbench assistant in VS Code recommending a point based preprocessing path, with the pipeline YAML open on the right", h: "IDE experience", p: "Supporting engineers within their existing development environment." },
            { ratio: 1.277, src: PX + "pxagent-hero.png", alt: "The Preprocessor component in the platform with the Config AI Assistant panel showing a sample preview", h: "Platform experience", p: "Bringing agent capabilities to users working directly in the platform." }
          ],
          considered: ["Consistent agent behaviour across interfaces", "Context shared between the IDE and the platform", "How engineers inspect and validate agent actions", "Where the agent appears in the workflow", "How much technical complexity to expose"] },

        { layout: "walkthrough", crumb: ["Configuration Agent", "Platform walkthrough"],
          steps: [
            { label: "The pipeline", src: FIG + "pipeline-hero.png", alt: "The pipeline screen: Importer, Preprocessor, Modeling and Evaluation components with versions, training settings and a table of runs", cap: "Each pipeline is a chain of versioned components, with training settings and results alongside." },
            { label: "Preview layers", src: PX + "walkthrough-1.png", alt: "The Preprocessor with layer 1, Compute normals, showing the mesh before and after the step on a sample run", cap: "Every layer can be previewed on a sample run, before and after the step." },
            { label: "Agent reviews", src: PX + "walkthrough-2.png", alt: "The Config AI Assistant reading the two layers and validating them on four sample runs", cap: "Asked to review the layers, the agent reads the config and checks it on sample runs." },
            { label: "Approve and undo", src: PX + "walkthrough-3.png", alt: "The agent's suggested layers applied after approval, with Undo and the note that nothing has run", cap: "The agent's layers are applied only after approval, with Undo, and nothing has run." },
            { label: "Model choice", src: PX + "walkthrough-4.png", alt: "The Modeling component with the agent recommending a model family and listing what it will never do without approval", cap: "In modelling, the agent recommends a model family and never changes the config without approval." },
            { label: "Propose edits", src: PX + "walkthrough-5.png", alt: "The agent asking how to change the model and offering scoped edits", cap: "The engineer picks the change, and the agent turns it into a few scoped edits, not a rebuild." },
            { label: "Cost and run", src: PX + "walkthrough-6.png", alt: "The agent showing the diff and asking to confirm the training cost before anything runs", cap: "Before anything runs, the agent shows the diff and the cost and asks for confirmation." }
          ] },

        { layout: "pr3", crumb: ["Configuration Agent", "Outcomes"],
          title: "Outcomes: a reusable operating model for enterprise agentic products",
          principles: [
            { tag: "1 &middot; IDE", h: "Power-user adoption", p: "Established the foundational MCP behaviour model now used by data scientists inside VS Code and Cursor." },
            { tag: "2 &middot; Platform UI", h: "Guided enterprise workflows", p: "Defined the interaction architecture and trust components anchoring the unification of our AI and Simulation workbenches." },
            { tag: "3 &middot; Across both", h: "Org-wide governance standard", p: "The five-level autonomy matrix became the shared contract between Design, Product and AI Engineering for scoping agent permissions, cost gates and human override feedback loops." }
          ] },

        { layout: "thesis", small: true, crumb: ["Unified Pipeline"], kicker: "Chapter 3",
          title: "Unified pipeline",
          subtitle: "Simulation + model training + design optimisation = an active learning loop, in one pipeline.",
          meta: [
            { k: "Role", v: "Design Lead" },
            { k: "Scope", v: "Platform vision, research, design direction, user journey map, personas" },
            { k: "Built with", v: "Coded prototypes and PRs on Temporal and GitHub" }
          ],
          ba: {
            before: [{ icon: "db", h: "Simulation engineer", p: "Generates data" }, { icon: "model", h: "Data scientist", p: "Trains models" }, { icon: "opt", h: "Design engineer", p: "Optimises" }],
            after: { h: "Unified engineering platform", steps: "Simulation &rarr; Model training &rarr; Design optimisation &rarr; Active learning", tag: "End-to-end workflow" }
          } },

        { layout: "figma", src: FIG + "15-up-vision.jpg", alt: "Unified Platform vision: end-to-end user journey", pan: true, panWidth: 2200, crumb: ["Unified Pipeline", "Platform vision"] },

        { layout: "shots", crumb: ["Unified Pipeline", "Platform vision"], media: [
          { src: IMG + "ai-engineering/aiuserjourneymovie-redacted.mp4", video: true, alt: "Screen recording of the detailed platform user journey in Notion" }
        ] },

        /* ---------- Unified pipeline: creating an E2E pipeline (click-through) ---------- */
        { layout: "clickthru", crumb: ["Unified Pipeline", "E2E pipeline"], screens: [
            { src: IMG + "ai-engineering/proto/w0.png", hot: { x: 87.9, y: 4.3, w: 6.5, h: 3.6, to: 1, label: "New pipeline" }, alt: "Pipelines list" },
            { src: IMG + "ai-engineering/proto/n3.png", hot: { x: 30.9, y: 68.1, w: 38.2, h: 4.6, to: 2, label: "Template" }, alt: "New pipeline dialog" },
            { src: IMG + "ai-engineering/proto/w66.png", hot: { x: 30.4, y: 73.0, w: 37.4, h: 3.0, to: 3, label: "E2E pipeline (simulation + model training)" }, alt: "Template options open" },
            { src: IMG + "ai-engineering/proto/w8.png", hot: { x: 61.1, y: 76.1, w: 8.0, h: 3.7, to: 4, label: "Create pipeline" }, alt: "New pipeline dialog with the E2E template chosen" },
            { src: IMG + "ai-engineering/proto/w104.png", hot: { x: 76.6, y: 9.4, w: 3.2, h: 5.6, to: 5, label: "Vertical layout" }, alt: "E2E pipeline editor: importer, preprocessor, modeling and evaluation, with a study driver of three simulation components and the pipeline details panel" },
            { src: IMG + "ai-engineering/proto/wvb1.png", hot: { x: 74.0, y: 9.4, w: 3.2, h: 5.6, to: 6, label: "Hide component details" }, scroll: { src: IMG + "ai-engineering/proto/wvi1.png", x: 27.43, y: 14.07, w: 48.52, h: 85.93, alt: "Study driver and its components, then Importer to Evaluation" }, alt: "E2E pipeline in a vertical layout: the Study driver first, then Importer to Evaluation" },
            { src: IMG + "ai-engineering/proto/wvb2.png", hot: { x: 74.0, y: 9.4, w: 3.2, h: 5.6, to: 7, label: "Show component details" }, scroll: { src: IMG + "ai-engineering/proto/wvi2.png", x: 27.43, y: 14.07, w: 48.52, h: 85.93, alt: "Compact component cards" }, alt: "Vertical layout with compact component cards" },
            { src: IMG + "ai-engineering/proto/wvb1.png", hot: { x: 76.6, y: 9.4, w: 3.2, h: 5.6, to: 8, label: "Horizontal layout" }, scroll: { src: IMG + "ai-engineering/proto/wvi1.png", x: 27.43, y: 14.07, w: 48.52, h: 85.93, alt: "Study driver and its components, then Importer to Evaluation" }, alt: "Component details shown again" },
            { src: IMG + "ai-engineering/proto/w104.png", hot: { x: 27.1, y: 22.9, w: 14.6, h: 11.1, to: 9, label: "Open NX" }, alt: "E2E pipeline back in the horizontal layout" },
            { src: IMG + "ai-engineering/proto/wx1.png", hot: { x: 81.9, y: 46.7, w: 16.7, h: 4.0, to: 10, label: "Add folders" }, alt: "NX component settings" },
            { src: IMG + "ai-engineering/proto/wx2.png", hot: { x: 36.5, y: 37.3, w: 26.9, h: 4.0, to: 11, label: "00_Tutorials" }, alt: "Select source file dialog" },
            { src: IMG + "ai-engineering/proto/wx3.png", hot: { x: 57.7, y: 70.7, w: 6.0, h: 3.8, to: 12, label: "Select file" }, alt: "Source file chosen in the Vault" },
            { src: IMG + "ai-engineering/proto/wx4.png", hot: { x: 42.5, y: 41.8, w: 13.2, h: 11.1, to: 13, label: "Preprocessor" }, alt: "NX source file set" },
            { src: IMG + "ai-engineering/proto/wp1.png", hot: { x: 81.9, y: 71.0, w: 16.8, h: 4.1, to: 14, label: "Add layer" }, alt: "Preprocessor panel with AI button and no layers" },
            { src: IMG + "ai-engineering/proto/wp2.png", hot: { x: 81.9, y: 77.1, w: 16.7, h: 9.1, to: 15, label: "Compute normals" }, alt: "Layer types listed after Add layer" },
            { src: IMG + "ai-engineering/proto/wp3.png", hot: { x: 94.7, y: 11.4, w: 2.2, h: 3.4, to: 16, label: "Expand panel" }, scroll: { src: IMG + "ai-engineering/proto/wp3s.png", x: 81.22, y: 36.57, w: 18.35, h: 63.43, alt: "All parameters of the Compute normals layer" }, alt: "Compute normals layer added to Preprocessor" },
            { src: IMG + "ai-engineering/proto/wp4.png", scroll: { src: IMG + "ai-engineering/proto/wp4_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, hot: { x: 12.93, y: 22.6, w: 82.22, h: 7.7, to: 17, label: "Select input mesh" }, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, alt: "Preprocessor dialog with no input mesh, Apply disabled" },
            { src: IMG + "ai-engineering/proto/wp4d.png", hot: { x: 34.3, y: 55.4, w: 21.7, h: 4.8, to: 18, label: "battery_surface" }, alt: "Input mesh dropdown open" },
            { src: IMG + "ai-engineering/proto/wp4b.png", hot: { x: 31.1, y: 90.6, w: 4.7, h: 4.5, to: 19, label: "Apply" }, scroll: { src: IMG + "ai-engineering/proto/wp4b_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, alt: "Input mesh selected, Apply enabled" },
            { src: IMG + "ai-engineering/proto/wp4c.png", scroll: [ { src: IMG + "ai-engineering/proto/wp4c_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, hot: { x: 12.93, y: 49.95, w: 18.48, h: 6.37, to: 20, label: "Cell Normals True" }, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp4c_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Results after the first apply" },
            { src: IMG + "ai-engineering/proto/wp5.png", hot: { x: 31.1, y: 90.6, w: 4.7, h: 4.5, to: 21, label: "Apply" }, scroll: [ { src: IMG + "ai-engineering/proto/wp5_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp5_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Cell Normals set to True" },
            { src: IMG + "ai-engineering/proto/wp6.png", hot: { x: 65.9, y: 48.3, w: 10.6, h: 3.5, to: 22, label: "Scalars" }, scroll: [ { src: IMG + "ai-engineering/proto/wp6_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp6_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Results after Cell Normals is applied" },
            { src: IMG + "ai-engineering/proto/wp6s.png", hot: { x: 76.5, y: 48.3, w: 10.6, h: 3.5, to: 23, label: "Table" }, scroll: [ { src: IMG + "ai-engineering/proto/wp6s_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp6s_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Scalars view of the results" },
            { src: IMG + "ai-engineering/proto/wp6t.png", hot: { x: 55.1, y: 42.4, w: 32.3, h: 4.6, to: 24, label: "Sample" }, scroll: [ { src: IMG + "ai-engineering/proto/wp6t_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp6t_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Table view of the results" },
            { src: IMG + "ai-engineering/proto/wp6d.png", hot: { x: 55.6, y: 57.2, w: 31.3, h: 4.3, to: 25, label: "Run 087 Peak temperature outlier" }, alt: "Sample dropdown open" },
            { src: IMG + "ai-engineering/proto/wp6r.png", hot: { x: 55.3, y: 48.3, w: 10.6, h: 3.5, to: 26, label: "Mesh" }, scroll: [ { src: IMG + "ai-engineering/proto/wp6r_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp6r_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Table view for run 087" },
            { src: IMG + "ai-engineering/proto/wp6m.png", hot: { x: 12.4, y: 91.4, w: 14.1, h: 4.3, to: 27, label: "Add layer" }, scroll: [ { src: IMG + "ai-engineering/proto/wp6m_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp6m_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Mesh view for run 087" },
            { src: IMG + "ai-engineering/proto/wp9.png", hot: { x: 13.0, y: 78.9, w: 13.0, h: 10.0, to: 28, label: "Add scalar to mesh field" }, alt: "Layer types listed" },
            { src: IMG + "ai-engineering/proto/wp10.png", hot: { x: 43.4, y: 55.9, w: 7.4, h: 2.2, to: 29, label: "Block + key" }, scroll: { src: IMG + "ai-engineering/proto/wp10_sv.png", x: 54.54, y: 58.96, w: 33.07, h: 37.34, alt: "Results, scrollable", label: "Results. Scroll to see more." }, alt: "Add scalar to mesh field layer added" },
            { src: IMG + "ai-engineering/proto/wp10b.png", hot: { x: 34.5, y: 61.4, w: 18.0, h: 3.9, to: 30, label: "Fill block and key" }, scroll: { src: IMG + "ai-engineering/proto/wp10b_sv.png", x: 54.54, y: 58.96, w: 33.07, h: 37.34, alt: "Results, scrollable", label: "Results. Scroll to see more." }, alt: "Block + key selected" },
            { src: IMG + "ai-engineering/proto/wp10c.png", hot: { x: 31.1, y: 90.6, w: 4.7, h: 4.5, to: 31, label: "Apply" }, scroll: { src: IMG + "ai-engineering/proto/wp10c_sv.png", x: 54.54, y: 58.96, w: 33.07, h: 37.34, alt: "Results, scrollable", label: "Results. Scroll to see more." }, alt: "Block, key and field name filled in; Apply enabled" },
            { src: IMG + "ai-engineering/proto/wp10d.png", hot: { x: 63.5, y: 32.9, w: 9.2, h: 3.1, to: 32, label: "1. Compute normals" }, scroll: { src: IMG + "ai-engineering/proto/wp10d_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." }, alt: "Layer 2 applied" },
            { src: IMG + "ai-engineering/proto/wp10e.png", hot: { x: 55.1, y: 32.9, w: 7.6, h: 3.1, to: 33, label: "Importer output" }, scroll: [ { src: IMG + "ai-engineering/proto/wp10e_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, { src: IMG + "ai-engineering/proto/wp10e_sv.png", x: 54.54, y: 53.09, w: 33.07, h: 43.2, alt: "Results, scrollable", label: "Results. Scroll to see more." } ], alt: "Compute normals selected" },
            { src: IMG + "ai-engineering/proto/wp10f.png", hot: { x: 78.5, y: 5.8, w: 4.0, h: 4.3, to: 34, label: "AI" }, scroll: { src: IMG + "ai-engineering/proto/wp10f_si.png", x: 30.85, y: 32.87, w: 22.84, h: 56.2, alt: "Input fields, scrollable", label: "Input fields. Scroll to see more." }, alt: "Importer output shown" },
            { src: IMG + "ai-engineering/proto/wpa1.png", hot: { x: 65.3, y: 48.7, w: 17.5, h: 3.8, to: 35, label: "Review my layers and suggest next steps" }, alt: "Config AI Assistant opened" },
            { src: IMG + "ai-engineering/proto/wpa2.png", auto: { to: 36, ms: 1400 }, alt: "Reading the current configuration" },
            { src: IMG + "ai-engineering/proto/wpa3.png", auto: { to: 37, ms: 1600 }, alt: "Running the layers on sample runs" },
            { src: IMG + "ai-engineering/proto/wpa4.png", auto: { to: 38, ms: 2200 }, alt: "Comparing the layers with what the data needs" },
            { src: IMG + "ai-engineering/proto/wpa5.png", hot: { x: 82.3, y: 83.4, w: 3.7, h: 3.5, to: 39, label: "Apply" }, alt: "Suggested next steps" },
            { src: IMG + "ai-engineering/proto/wpb5.png", hot: { x: 85.2, y: 6.2, w: 2.2, h: 3.5, to: 40, label: "Close" }, alt: "Three layers added by the agent" },
            { src: IMG + "ai-engineering/proto/wpz1.png", hot: { x: 91.14, y: 2.04, w: 6.96, h: 4.72, to: 41, label: "Save &amp; Run" }, alt: "Pipeline canvas with the Preprocessor panel after the dialog is closed" },
            { src: IMG + "ai-engineering/proto/wpr1.png", hot: { x: 30.24, y: 43.8, w: 38.43, h: 5.48, to: 42, label: "Run label" }, alt: "Run pipeline dialog with the run name filled in" },
            { src: IMG + "ai-engineering/proto/wpr2.png", hot: { x: 30.24, y: 50.14, w: 38.43, h: 4.47, to: 43, label: "Workshop" }, alt: "Run label options listed" },
            { src: IMG + "ai-engineering/proto/wpr3.png", hot: { x: 38.96, y: 76.33, w: 14.2, h: 3.17, to: 44, label: "Run only selected components" }, alt: "Run label set to Workshop" },
            { src: IMG + "ai-engineering/proto/wpr4.png", hot: { x: 30.52, y: 65.73, w: 37.87, h: 4.18, to: 45, label: "Preprocessor" }, alt: "No components selected, Run disabled" },
            { src: IMG + "ai-engineering/proto/wpr5.png", hot: { x: 64.77, y: 88.31, w: 4.14, h: 5.19, to: 46, label: "Run" }, alt: "Preprocessor selected, Run enabled" },
            { src: IMG + "ai-engineering/proto/wpr6.png", alt: "Run - Demo 1 running" }
          ] },
        { layout: "pr3", crumb: ["Unified Pipeline", "Outcome"], title: "Outcome", lead: "Unifying simulation and AI into one seamless workflow, with zero handoffs.",
          principles: [
            { tag: "Vision", h: "End-to-end product north star", p: "Defined the ICP and multi-stage user journey across simulation and ML, aligning leadership around a single product strategy validated directly with customers." },
            { tag: "Workflow", h: "One unified loop, IDE to UI", p: "Eliminated tool-switching between simulation setup, model training, and evaluation, establishing one coherent workflow agreed across product and engineering." },
            { tag: "Foundations", h: "Scalable research &amp; UI architecture", p: "Built a shared customer-insight repository and unified design system primitives so every team ships faster on common, research-backed foundations." }
          ] },

        { layout: "finale", crumb: ["What this work represents"], kicker: "",
          title: "From fragmented tools<br>to trusted intelligent systems",
          steps: [
            { k: "Foundation", h: "AI Workbench", p: "Turned raw YAML and scattered scripts into an auditable platform, cutting setup from hours to minutes and making model errors visually inspectable." },
            { k: "Intelligence", h: "Configuration Agent", p: "Established a 5-level autonomy and trust system validated in live React/TypeScript, scaling across both power-user IDEs and guided web UIs." },
            { k: "Scale", h: "Unified Platform", p: "Connected simulation and AI into one continuous product loop backed by shared design primitives and customer research." }
          ] },
      ]
    }
  ];

  /* Standalone page: this deck is the whole presentation.
     Merged into presentation.html (which sets OUTCOME_MERGE first): hand the slides over instead. */
  if (window.OUTCOME_MERGE) {
    window.OUTCOME_SLIDES = OUTCOME_PROJECTS[0].slides;
  } else {
    window.DECK_START = "outcome";
    window.DECK_HOME = "presentation.html";
    window.PROJECTS_OVERRIDE = OUTCOME_PROJECTS;
  }
})();
