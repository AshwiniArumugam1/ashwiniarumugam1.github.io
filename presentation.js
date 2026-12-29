/* Case study presentation.
   To change a slide, edit the data below. Each project is a list of slides.
   Slide layouts:
     split  text on the left, visuals on the right
     stack  title across the top, visuals filling the rest of the screen
     shots  built screens or video filling the slide, no title (the breadcrumb names it)
     section    a large title on its own, with an optional line or two beneath
     titlepage  title and statements on the left, a monochrome flow diagram on the right
     principles three principles plus the autonomy levels
     pr3        three principles as cards, each with an icon or a real screen
     environments  two real screens side by side, with what was explored
     tiers      three autonomy tiers on a spectrum, with what was designed for
     flowcompare two step-by-step lanes, without and with the agent
     challenge  a before and after comparison with a drawn diagram in each half
     diagram    heading above a scrolling picture of a website diagram
     outcome    a sentence and a grid of short findings
     figma  one full-bleed image of a Figma slide (tall: true scrolls)
     text   text only (optionally with big numbers in "stats")
   A visual is { src, alt, cap } and can have video: true. Use 1 to 4 per slide. */

const IMG = "images/";
const AI = IMG + "ai-engineering/";
const ML = IMG + "mlplatform/";
const CD = IMG + "cordant/";
const CD_IMG = IMG + "cordant/";
const FIG = IMG + "physicsx-deck/";
const ml = (id) => `${ML}21bc6c_${id}.png`;

const PROJECTS = window.PROJECTS_OVERRIDE || [
  {
    key: "physicsx",
    org: "PhysicsX",
    name: "AI Engineering Platform and Agents",
    when: "April 2025 &ndash; October 2026",
    what: "One platform for simulation, AI and design, plus agents that guide pipeline configuration.",
    slides: [], // filled from presentation-outcome.js (OUTCOME_SLIDES)
  },

  {
    key: "seldon",
    org: "Seldon",
    name: "Machine Learning Platform",
    when: "July 2023 &ndash; April 2025",
    what: "Model serving, monitoring and management, as one unified experience.",
    slides: [
      { layout: "detail", crumb: ["Machine Learning Platform"], title: "Machine Learning Platform", lead: "One unified experience for serving, monitoring and managing machine learning models",
        sections: [{ h: "Role", p: "Senior Product Designer &ndash; UX &amp; Insights" }, { h: "Scope", p: "Discovery, Service design, Research, Prototype, Design system, User testing" }, { h: "Date", p: "July 2023 &ndash; April 2025" }],
        media: [{ src: ml("453f412ce81146ff8f119a0e32d702a6"), alt: "High fidelity design of the redesigned platform" }] },
      { layout: "figma", src: ml("abc15c2d5a7a4524841c978f5b1c6347"), alt: "Heuristic evaluation", tall: true, crumb: ["Discover", "Discovering the need"],
        intro: { h: "Discovering the need", paras: ["Seldon&rsquo;s platform serves Data Scientists and MLOps Engineers. Their interactions across touchpoints and interfaces were fragmented, leading to inefficiencies and hindering feature adoption.", "My task was to unify the experience to streamline workflows, improve adoption efficiency, and enhance user satisfaction."] } },
      { layout: "pr3", plain: true, crumb: ["Discover", "Approach"], title: "Approach",
        principles: [
          { h: "Discovery", p: "Competitor analysis, heuristic analysis, stakeholder interviews and customer research." },
          { h: "Ideation", p: "Design thinking workshop, feature prioritisation, user journey map, brainstorming, personas, user flows and design plan." },
          { h: "Design", p: "Collaborative iteration, low fidelity wireframes, design system and high fidelity designs." },
          { h: "Test", p: "Design critique sessions, design implementation, design audit, usability testing and Mixpanel." }
        ] },
      { layout: "gallery", crumb: ["Empathise and define", "Market research"], title: "Market research", lead: "A competitor analysis to benchmark features, navigation patterns and information architecture.",
        media: [
          { src: ml("e7378cf79f864dcfa6e0423846edc802"), alt: "Arize ML user flow diagram", pc: { pros: ["High level overview of all the models and the performance indicators of them", "Varied KPIs are recorded in detail and shown to the user", "Flexibility in choosing between different datasets &ndash; prod, training, evaluation", "User defined threshold interface", "Detailed drift analysis at model and feature level", "Customizable dashboard with predefined widgets", "More user control with interactive, shareable and customizable UI", "Model comparison feature"], cons: ["Doesn&rsquo;t focus on alerts on the models", "This high-level dashboard lacks any visuals, which limits the amount of information it can provide users to make informed decisions", "There are too many tabs on the model detail page, and the information is dispersed", "Arize relies heavily on drift analysis to predict model performance", "Visualisations on the dashboard widget are restricted to bar charts", "Explainability is limited to feature importance chart"] }, cap: "Arize ML" },
          { src: ml("83351e194f264c75beeeb621b2efe092"), alt: "Fiddler AI user flow diagram", pc: { pros: ["Custom dashboard to proactively monitor priority indicators", "Custom time range selection", "Data drift visualisation includes filter and search interaction capabilities", "Customize alerts &ndash; update or set new alerts to receive notifications on priority issues", "Monitor and analyse models for different metrics &ndash; Accuracy, Precision, Recall, F1 Score, fpr, tpr", "Explain data using different explainability types including custom types", "Local and global explanation types in XAI to gain insights into how an ML model behaves and makes predictions", "Feature importance and attribution on the models to understand the factors influencing model predictions", "Share explanation with other scientists"], cons: ["Monitoring data is distributed across different tabs &ndash; Home, Projects, Custom Dashboard", "Overview of all model performance has limited data and no interaction points", "Nested navigation forcing users to remember previous clicks"] }, cap: "Fiddler AI" },
          { src: ml("f88eeedb1e9f4b13a4cd0172240db9bc"), alt: "Vertex AI user flow diagram", cap: "Vertex AI" }
        ] },
      { layout: "gallery", crumb: ["Empathise and define", "Market research"], title: "Market research: Verta and Vertex AI",
        media: [
          { src: ml("9a40ef71a0b54351a93dd2cafa290431"), alt: "Verta user flow diagram", cap: "Verta user flow" },
          { src: ml("b571fb705ad1465d9e5a3e4efc78c05d"), alt: "Verta product screens", cap: "Verta product screens" },
          { src: ml("8ee31293dda54062ba224c5d0bf1784d"), alt: "Vertex AI product screens", cap: "Vertex AI product screens" }
        ] },
      { layout: "gallery", crumb: ["Empathise and define", "Customer research"], title: "Customer research", lead: "Led a generative research study to identify diverse customer use cases and uncover opportunities. Performed usability testing on existing workflows to uncover pain points and opportunities for improvement, informing the redesign strategy.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/guide-all.png", alt: "User interview guide" }
        ] },
      { layout: "gallery", crumb: ["Empathise and define", "Research synthesis"], title: "Research synthesis", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/synthesis-all.png", alt: "Research synthesis" }
        ] },
      { layout: "gallery", crumb: ["Empathise and define", "Research insights"], title: "Research insights",
        media: [
          { src: ml("4086dbc89f9b4656a7076d193943ca70"), alt: "Research insights, image 1 of 9" },
          { src: ml("a5af9b2baa6b4fd9b4bafe1bc877254f"), alt: "Research insights, image 2 of 9" },
          { src: ml("67f95a4abe404841876ab5a3bf6df4c6"), alt: "Research insights, image 3 of 9" },
          { src: ml("d14d8672a76647d6bcff92e4f99c9a16"), alt: "Research insights, image 4 of 9" },
          { src: ml("b38cea7bd8354a7ebc3ae9df0d398a40"), alt: "Research insights, image 5 of 9" },
          { src: ml("ecfc14ef276f464bbc06e9d433908d62"), alt: "Research insights, image 6 of 9" },
          { src: ml("b1e643d83a3e4febba36ba2761bda83e"), alt: "Research insights, image 7 of 9" },
          { src: ml("a704af3b612f472298a5a7c671923527"), alt: "Research insights, image 8 of 9" },
          { src: ml("a3f363f230f94bcf8f0cdf5ae8380803"), alt: "Research insights, image 9 of 9" }
        ] },
      { layout: "pr3", plain: true, crumb: ["Empathise and define", "Research findings"], title: "Research findings",
        principles: [
          { h: "Competitor study", p: "Seldon&rsquo;s key differentiator is model serving: deploying multiple models in a serverless architecture, with scale-to-zero and cloud-agnostic flexibility for diverse environments." },
          { h: "Customer research", list: ["The UI presented an overly long list of form fields", "Deploying custom models was confusing and frustrating for users", "Challenging to identify, interpret and resolve errors"] },
          { h: "Heuristic evaluation", p: "A scalable design system was essential for a consistent, cohesive experience across the platform, while supporting future growth and adaptability." }
        ] },
      { layout: "figma", src: "images/mlplatform/product-roadmap.jpg", alt: "Product roadmap strategy", imgMax: 1000, tall: true, crumb: ["Ideate", "Design thinking workshop"],
        intro: { h: "Design thinking workshop", paras: ["Collaborated with cross-functional teams across pre-sales, customer success, product and technology to align on the enterprise product&rsquo;s goals and strategy.", "Worked closely with the VP of Product and Product Managers on a product design strategy: drafting the product roadmap, running impact versus effort analysis and optimising user journeys."] } },
      { layout: "pr3", plain: true, crumb: ["Strategy", "Redesign strategy"], title: "Enterprise platform redesign strategy",
        principles: [
          { h: "Business vision", p: "Enhance adoption and usage of the Enterprise Platform. Redesign the primary workflows and revamp the visual design to drive growth." },
          { h: "Project goal", p: "Redesign the enterprise platform to simplify complex workflows for both MLOps Engineers and Data Scientists, with a new scalable design system for a consistent experience." },
          { h: "Project KPIs", list: ["Improve adoption of the platform to deploy models in production, reducing dependency on the platform SDK", "Reduce the support tickets raised for deployment and error handling in the UI", "Improve user experience and visual standards"] }
        ] },
      { layout: "gallery", crumb: ["Design", "User personas"], title: "User personas", lead: "Created personas to give the team a deep understanding of who the users are and what they need to achieve.",
        media: [
          { src: ml("556136380ef548509bc5c4aa2e7335a2"), alt: "User personas, image 1 of 2", cap: "MLOps Engineer" },
          { src: ml("ad397925c5884b808ed187a57a962fed"), alt: "User personas, image 2 of 2", cap: "Data Scientist" }
        ] },
      { layout: "gallery", crumb: ["Design", "Task flows and Storyboarding"], title: "Task flows and Storyboarding", lead: "Task flows that map what users need to do and where they get stuck, and storyboards that visualise key task flows and clear call-to-action paths.",
        media: [
          { src: ml("dabfcebbc54040459b7dd3ac76f57b67"), alt: "User flows", cap: "User flows" },
          { src: ml("6b5fb0064b0541d1968d24d2b8dd44c5"), alt: "Deployment task flow", cap: "Deployment task flow" },
          { src: ml("68dafb361d03442e8327ef8c9d8c42f2"), alt: "Storyboard of key task flows", cap: "Storyboard" }
        ] },
      { layout: "gallery", crumb: ["Design", "Error scenarios"], title: "Error scenarios", lead: "Documented error scenarios and designed strategies for error prevention and efficient error handling, improving trust and minimising frustration.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/error-all.png", alt: "Error scenarios table: feature, error type, trigger, problem, error message, priority and questions for front end and back end" }
        ] },
      { layout: "gallery", crumb: ["Design", "Design plan"], title: "Design plan", lead: "A detailed execution plan aligning UX research, UX design and visual design with the backend development timeline, for timely delivery.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/design-plan.png", alt: "Design plan" }
        ] },
      { layout: "gallery", crumb: ["Prototype", "Low fidelity wireframes"], title: "Old design and new improved design", lead: "Created POCs and iterated on low fidelity wireframes to validate concepts before detailed visual design.",
        compare: [
          { h: "Old design", media: [
            { src: ml("317c3561d7cf4edc96ab29d7bfefd335"), alt: "Old design 1 of 5" },
            { src: ml("3cc6b3593b2c474d91f74200734affcf"), alt: "Old design 2 of 5" },
            { src: ml("3ca328957870433aa86f3047236cfb26"), alt: "Old design 3 of 5" },
            { src: ml("abae734031444f6490f12e3f53578b1e"), alt: "Old design 4 of 5" },
            { src: ml("918957be0e854c66a62326717e58df27"), alt: "Old design 5 of 5" }
          ] },
          { h: "New improved design", media: [
            { src: ml("e81eacd18a5f41ecb842fa47a4e87a33"), alt: "New improved design 1 of 4" },
            { src: ml("7e343fc919dd42cb87ed2cfbf6605119"), alt: "New improved design 2 of 4" },
            { src: ml("2b9ec76f0baa4455b48b95e17c69c8bf"), alt: "New improved design 3 of 4" },
            { src: ml("1f36336d60ca4a58bbf9db54eceee742"), alt: "New improved design 4 of 4" }
          ] }
        ] },
      { layout: "gallery", crumb: ["Prototype", "Low fidelity wireframes"], title: "Wireframe iteration",
        media: [
          { src: ml("97f70ebec3a44dd89dd14b1afaf9d0d4"), alt: "Wireframe iteration, image 1 of 2" },
          { src: ml("8b06b011e6874c87b3598e785d71fdf8"), alt: "Wireframe iteration, image 2 of 2" },
          { src: ml("7e18693203b941f094f7ca9a0ce885b5"), alt: "Wireframe iteration detail" }
        ] },
      { layout: "gallery", crumb: ["Prototype", "Design critique sessions"], title: "Design critique sessions", lead: "Collected structured feedback from cross-functional teams, refined the designs through iterations and finalised the visual design.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/design-critique.png", alt: "Design critique session" }
        ] },
      { layout: "gallery", crumb: ["Prototype", "Visual design"], title: "Visual design", lead: "Established a design system based on Material Design 5 principles to ensure consistency across the platform and facilitate an efficient handover to the front-end development team.", galClass: "gal-fullw",
        media: [
          { src: ml("453f412ce81146ff8f119a0e32d702a6"), alt: "Seldon design system: colours, typography, buttons, dropdowns, chips, tooltips, navigation, tables and form fields" }
        ] },
      { layout: "gallery", crumb: ["Prototype", "High fidelity designs"], title: "High fidelity designs", lead: "Created responsive high fidelity designs from the new design system, after iterating on critique sessions and usability testing.", galClass: "gal-fullw gal-pair",
        media: [
          { src: ml("1f033a6e93ae4eb089cbfa1a192aff18"), alt: "High fidelity designs, image 1 of 8" },
          { src: ml("79cbe2807c6b41ecb25f2a9131ad67ea"), alt: "High fidelity designs, image 2 of 8" },
          { src: ml("d47f44e3847a48bb92f573b3620e054c"), alt: "High fidelity designs, image 3 of 8" },
          { src: ml("645016da718b44a5bd7bb69ac1737fb3"), alt: "High fidelity designs, image 4 of 8" },
          { src: ml("6f9fd15b12234ef9a10bf58101df51ee"), alt: "High fidelity designs, image 5 of 8" },
          { src: ml("51d88b4d0f694a4e9bacff71d85071c1"), alt: "High fidelity designs, image 6 of 8" },
          { src: ml("9ac5ee58f090425a83f4ebe967ade836"), alt: "High fidelity designs, image 7 of 8" },
          { src: ml("2e89353ba5dd48d9bf323b715297a361"), alt: "High fidelity designs, image 8 of 8" }
        ] },
      { layout: "gallery", crumb: ["Prototype", "Handover to development"], title: "Handover to development", lead: "Annotated design files to clarify intent, updated Jira stories, created detailed documentation and ran design audits for consistency.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/handover-all.png", alt: "Annotated handover files: design annotations and developer comments" }
        ] },
      { layout: "pr3", plain: true, crumb: ["Results", "Enterprise redesign results"], title: "Enterprise redesign results",
        principles: [
          { h: "50%+", p: "increase in UI-based model deployments." },
          { h: "Error handling", p: "Alerts for drift and outlier detection helped users identify and resolve issues faster." },
          { h: "Secrets management", p: "Optimised, strengthening security and compliance while streamlining the experience." }
        ] },
      { layout: "pr3", plain: true, crumb: ["Service design", "Service design strategy"], title: "Service design strategy",
        principles: [
          { h: "Project goal", p: "Streamline the installation of Seldon to minimise setup time and time to value, and improve technical documentation so it is easier to understand and engage with." },
          { h: "Project KPIs", list: ["Reduce installation time for the enterprise platform to below 3 months", "Cut time to deploy the first model to production from 6 months to under a month", "Improve engagement with technical documentation", "Increase user satisfaction by improving documentation clarity"] }
        ] },
      { layout: "gallery", crumb: ["Service design", "Installation and time to value"], title: "Streamlining installation and time to value", lead: "A cross-functional design thinking workshop with Product, Technical, Customer Success and Pre-Sales.", galClass: "gal-fullw gal-stack",
        media: [
          { src: ml("c1d63424d4464805aa4cc4a6c644ffa1"), alt: "Design thinking workshop, image 1 of 2", cap: "Design thinking workshop" },
          { src: ml("83dcaff4a71946b59172bfccc1d4761b"), alt: "Design thinking workshop, image 2 of 2", cap: "Design thinking workshop" },
          { src: ml("153399b4317343efb3513a0ae046f2cc"), alt: "Workflow proposal 1", cap: "Workflow proposal 1" },
          { src: ml("f87b8e41bfd14defade09896bc829b46"), alt: "Workflow proposal 2", cap: "Workflow proposal 2" }
        ] },
      { layout: "gallery", crumb: ["Service design", "Installation and time to value"], title: "Impact versus effort and the optimised workflow", lead: "Optimised the process from customer scoping and pre-sales to platform setup and first model deployment.", galClass: "gal-eq",
        media: [
          { src: ml("aa3969d0a917486b9d51e8cc05d2f1d8"), alt: "Impact versus effort matrix", cap: "Impact versus effort" },
          { src: ml("f948ebd9a23e440dad4b5ac6413e5786"), alt: "Optimised workflow", cap: "Optimised workflow" }
        ] },
      { layout: "figma", src: ml("91247a3eda2a43e09aaf7b55f0dc575b"), alt: "User journey map", tall: true, crumb: ["Service design", "Customer journey map"],
        intro: { h: "Customer journey map", paras: ["Mapped existing touchpoints and areas for improvement across Pre-Sales, Installation, Deployment and Post-Deployment, tailored to MLOps, DevOps and Data Scientist personas."] } },
      { layout: "gallery", crumb: ["Service design", "User needs and pain points"], title: "User needs and pain points", galClass: "gal-fullw",
        media: [
          { src: ml("c24557bd73b148e5b400a7f38bb64bd0"), alt: "User needs and pain points" }
        ] },
      { layout: "gallery", crumb: ["Service design", "Redefined user personas"], title: "Redefined user personas", lead: "Updated the primary (DevOps) and secondary (Data Scientist) personas, and introduced a new Business Leader persona.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/personas-all.png", alt: "Redefined user personas: Mars (DevOps), Dior (Data Scientist) and Bret (Business Leader)" }
        ] },
      { layout: "gallery", crumb: ["Service design", "Card sorting"], title: "Card sorting exercise", lead: "Open card sorting with Product and Sales, validated with tree testing (Useberry) with Customer Success and Engineering.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/cardsort-all.png", alt: "Card sorting exercise: instructions and example, participant results and follow-up questions" }
        ] },
      { layout: "gallery", crumb: ["Service design", "Documentation structure"], title: "Proposed documentation structure", lead: "Proposed a structure to the Tech Writer for implementation.", galClass: "gal-fullw",
        media: [
          { src: "images/mlplatform/docs-all.png", alt: "Proposed documentation structure: the Core 2 documentation tree and the outline for the Tech Writer" }
        ] },
      { layout: "pr3", plain: true, crumb: ["Results", "Service design results"], title: "Service design results",
        principles: [
          { h: "Months to days", p: "Faster first model deployment to production, boosting adoption and speeding up time to value." },
          { h: "Fewer tickets", p: "A clearer documentation structure improved engagement, leading to fewer support tickets and higher user satisfaction." }
        ] },
    ],
  },

  {
    key: "cordant",
    org: "Baker Hughes &middot; Cordant",
    name: "Industrial Asset Management",
    when: "March 2022 &ndash; April 2023",
    what: "Asset strategy, process optimisation and emission for oil and gas.",
    slides: [
      {
        layout: "split", wide: true, eyebrow: "Baker Hughes &middot; Cordant", title: "Industrial Asset Management",
        lead: "The first suite of its kind in oil and gas, bringing analytics, real-time data and predictive models into a single pane of glass",
        meta: [
          ["Role", "Design Team Lead. First designer on Cordant, alongside the Head of Design"],
          ["Scope", "Research (customer and market), POCs, Product design strategy, Stakeholder management, End-to-end designs, Mentoring designers"],
        ],
        media: [{ src: CD + "cordant-hero.png", alt: "Cordant asset health view with a world map of sites and assets to intervene on, schedule and monitor" }],
      },
      {
        layout: "text", crumb: ["Opportunity"], title: "A first of its kind in oil and gas",
        body: `<p>Industrial customers are looking for solutions that integrate their asset health, strategy and business processes seamlessly, to enhance decision-making and the operational efficiency of their assets.</p>
               <p>Cordant brings advanced analytics and real-time data together with predictive models, in a single pane of glass, so users can see what&rsquo;s happening across their assets and get AI recommendations on what to do next.</p>`,
      },
      {
        layout: "text", crumb: ["Winning the deal"], title: "Proving the concept to win BP",
        body: `<p>I joined at launch as the first designer on Cordant, alongside the Head of Design. I worked on multiple proofs of concept with sales, clients, subject matter experts and engineering, and BP signed as our first customer to build the product.</p>
               <p>I worked with Data Scientists to build the predictive models that would surface data on a single pane of glass interface, so field engineers and operators could make the right decision.</p>`,
      },
      {
        layout: "vision", crumb: ["Setting the direction"], title: "Owned the vision and execution of 3 core products",
        products: [
          { h: "Asset Strategy", p: "SAAS application to improve asset performance efficiency and reduce costs using predictive models" },
          { h: "Process Optimization", p: "Optimize user flows and translate user needs into design solutions" },
          { h: "Emissions Management", p: "Monitor and reduce methane and other GHG emissions" },
        ],
        groupsLabel: "User groups",
        groups: [
          { src: CD + "cordant-field-operators.png", alt: "Field operator monitoring equipment", h: "Field Operators", p: "Monitor and maintain equipment in real-time operations.", need: "Clear dashboards, real-time alerts, and actionable recommendations for quick decision-making." },
          { src: CD + "cordant-data-scientists.png", alt: "Data scientist working with models", h: "Data Scientists", p: "Develop and refine predictive models for asset performance.", need: "Access to granular data, tools for testing models, and APIs for seamless integration." },
          { src: CD + "cordant-control-engineers.png", alt: "Control system engineer at a control panel", h: "Control System Engineers", p: "Optimize and manage process control systems.", need: "Real-time system insights, tailored notifications, and confidence metrics for parameter adjustments." },
        ],
      },
      {
        layout: "text", crumb: ["Building the team"], title: "Scaling design with the product",
        stats: [
          { big: "3", label: "products led" },
          { big: "10", label: "product owners across the globe" },
          { big: "8", label: "designers brought in within four months" },
          { big: "3", label: "implementation teams working in sprints" },
        ],
      },
      {
        layout: "collab", crumb: ["Building the team"], title: "Collaboration &amp; Growth",
        rows: [
          { label: "Design POCs", steps: [
            { img: "collab-puzzle.png", h: "Business &amp; Sales Team", orgs: "Baker Hughes, Accenture", items: ["Requirements Gathering", "Stakeholder Interviews"] },
            { img: "collab-design.png", h: "Design", orgs: "Baker Hughes", items: ["Design POCs", "Market Study", "High fidelity prototypes", "Fast fail approach"], next: { t: "BP Deal Sign", s: "1 to 6 Designers" } },
            { img: "collab-research.png", h: "Research Team", orgs: "Baker Hughes", items: ["Customer Research", "Usability Testing"] },
          ] },
          { label: "Asset Strategy, Process Optimisation, Emissions Management", steps: [
            { img: "collab-puzzle2.png", h: "Product Team", orgs: "Baker Hughes, Accenture", items: ["Requirements Gathering", "Stakeholder Interviews", "Brainstorming Sessions"] },
            { img: "collab-data.png", h: "Data Science Team", orgs: "ARMS Reliability", items: ["Database Architecture", "Predictive Models", "AI Biases"] },
            { img: "collab-designteam.png", h: "Design Team", orgs: "Baker Hughes", items: ["Design Stories", "Ideation &amp; Prototypes", "Critique Sessions", "Iterations"] },
            { img: "collab-eng.png", h: "Engineering Team", orgs: "Baker Hughes", items: ["Development Sprints", "Support Implementation", "Design Audit"], next: { t: "Cordant Launch" } },
          ] },
        ],
      },
      {
        layout: "feat", title: "Key Contributors",
        items: [
          { src: CD + "cordant-enterprise-dashboard.png", alt: "Cordant enterprise dashboard", h: "Enterprise Dashboard", pts: ["Unified interface combining AI insights with real-time data.", "Enabled seamless monitoring and management across diverse assets."] },
          { h: "Asset Dashboard", pts: ["Alerts and Interactive 2D and 3D models for intuitive asset monitoring.", "Parameters displayed with visual hierarchy, including: Trend Analysis, Historical Data and Predictive Model Recommendations.", "User-friendly explanations for actionable insights."] },
          { h: "Time Series Visualisations", pts: ["Designed charts to reveal data trends and correlations.", "Implemented tagging for contextual analysis.", "Provided actionable insights for process optimisation."] },
        ],
      },
      {
        layout: "cases", title: "Cordant APM Use Cases",
        cols: [
          { src: CD + "apm-1.png", alt: "Cordant asset health map view", tag: "Prioritize", h: "Prioritize Work Based on Risk Level", p: "Insights combine with sophisticated failure mode models to provide a sound foundation for data-driven performance management, helping organizations prioritize activities to manage cost and risk in line with corporate risk frameworks and current risk appetite." },
          { src: CD + "apm-2.png", alt: "Cordant defect risk chart and top risk contributors", tag: "Manage", h: "Manage Performance Enterprise Wide", p: "Reduce downtime through proactive strategies and sophisticated health monitoring. Forecast cost, risk and performance to ensure effective strategies are aligned to operation goals." },
          { src: CD + "apm-3.png", alt: "Cordant maintenance execution risk chart", tag: "Optimize", h: "Drive Continuous Improvement", p: "Achieve significant productivity gains with increased operational agility. Sophisticated insights drive improvement workflows across asset health, asset strategy, work execution priorities, and defect elimination studies and solution implementation." },
        ],
      },
      {
        layout: "feat", title: "Design decisions",
        items: [
          { h: "AI Transparency and Control", pts: ["Users could override AI recommendations by connecting with peers for collaborative decision-making.", "Ensured transparency and user confidence."] },
          { h: "Process Optimisation", pts: ["Highlighted data collection patterns.", "Provided clear directions for parameter adjustments.", "Confidence levels ensured users understood what actions to take and when."] },
        ],
      },
      {
        layout: "text", crumb: ["Results"], title: "Launched, and still growing",
        body: `<p>Cordant launched to BP users across several oil and gas operations, and we were in conversations with other customers about adoption. It is currently one of the most successful products at Baker Hughes.</p>
               <p><strong>What I took from it:</strong> how to make advanced analytics and AI usable for non-specialists: show the evidence, keep the person in control, and make the next step clear.</p>
               <p class="note">Due to NDA, project artifacts cannot be shared.</p>
               <p><a class="ext-link" href="https://www.bakerhughes.com/cordant" target="_blank" rel="noopener">Explore the Cordant product &rarr;</a></p>`,
      },
    ],
  },
];

/* ------------------------------------------------------------------ */

const deck = document.getElementById("deck");
const where = document.getElementById("deck-where");
const crumbs = document.getElementById("deck-crumbs");
const progress = document.getElementById("deck-progress");
progress.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-i]");
  if (b && current.project) show(current.project, Number(b.dataset.i));
});
const prevBtn = document.querySelector(".deck-prev");
const nextBtn = document.querySelector(".deck-next");
const zoom = document.getElementById("deck-zoom");
const zoomImg = zoom.querySelector("img");
const clean = (s) => String(s || "").replace(/&amp;/g, "&").replace(/&ndash;/g, "–").replace(/&middot;/g, "·");

function mediaHTML(items = []) {
  const n = Math.min(items.length, 4);
  const shots = items.slice(0, 4).map((m) => {
    const cap = m.cap ? `<figcaption>${m.cap}</figcaption>` : "";
    const inner = m.video
      ? `<video controls muted playsinline loop preload="none" data-src="${m.src}"${m.speed ? ` data-speed="${m.speed}"` : ""} aria-label="${m.alt}"></video>`
      : `<img src="${m.src}" alt="${m.alt}" loading="lazy" decoding="async">`;
    const marks = m.marks ? `<div class="vmarks" role="group" aria-label="Jump to a point in the video">${m.marks.map((k) => `<button type="button" class="vm-btn" data-t="${k.t}" aria-label="${k.name || k.label}">${k.label}</button>`).join("")}</div>` : "";
    return `<figure class="shot"><div class="frame">${inner}</div>${marks}${cap}</figure>`;
  });
  return `<div class="visual n${n}">${shots.join("")}</div>`;
}

function headHTML(s) {
  const eyebrow = s.eyebrow ? `<p class="eyebrow">${s.eyebrow}</p>` : "";
  const tag = s.layout === "split" && s.meta ? "h1" : "h2";
  const lead = s.lead ? `<p class="lead">${s.lead}</p>` : "";
  return `${eyebrow}<${tag}>${s.title}</${tag}>${lead}`;
}

function flowHTML(f) {
  const nodes = f.nodes.map((n) => `<div class="node${n.active ? " active" : ""}"><h3>${n.name}</h3><p class="sub">${n.sub}</p>${n.design ? `<p class="out"><small>${n.design.label}</small><span>${n.design.text}</span></p>` : ""}<p class="out"><small>Output</small><span>${n.out}</span></p></div>`).join('<div class="down" aria-hidden="true">&darr;</div>');
  const loop = f.loop ? `<div class="loop" aria-hidden="true"><span>${f.loop}</span></div>` : "";
  return `<div class="flowwrap"><div class="flow${f.loop ? " has-loop" : ""}">${nodes}${loop}</div></div>`;
}

function pinsHTML(s, c) {
  const w = c.x1 - c.x0, h = c.y1 - c.y0;
  return s.pins.map((p, i) => `<span class="an-pin" style="left:${(((p.x - c.x0) / w) * 100).toFixed(2)}%;top:${(((p.y - c.y0) / h) * 100).toFixed(2)}%" aria-hidden="true">${i + 1 + (s.start || 0)}</span>`).join("");
}
function pxMock() {
  const layers = ["Preprocessing input", "Decimate surface", "Downsample", "Embedding", "Field statistics", "Function transform", "Merge surfaces", "Point cloud", "Point data", "Pressure drop", "Stack field", "Split data", "Preprocessing output"]
    .map((l, i) => `<li class="${i === 1 ? "on" : ""}"><em>${i + 1}</em><span>${l}</span></li>`).join("");
  const node = (t, d, on) => `<div class="pxm-node${on ? " on" : ""}"><b>${t}</b><span>${d}</span><small>Updated 2025-03-03 11:45:50</small></div>`;
  const yaml = [["k", "preprocessing:"], ["k i1", 'input_format: <q>"obj"</q>'], ["k i1", 'output_format: <q>"mesh"</q>'], ["", ""], ["k i1", "steps:"], ["k i2", 'step: <q>"load_geometry"</q>'], ["k i2", "options:"], ["k i3", "validate_geometry: <t>true</t>"], ["", ""], ["k i1", '- step: <q>"decimate_surface"</q>'], ["k i2", "options:"], ["k i3", 'method: <q>"quadric_edge_collapse"</q>'], ["k i3", "target_reduction: <n>0.8</n>"], ["k i3", "preserve_topology: <t>true</t>"], ["k i3", "preserve_boundaries: <t>true</t>"], ["k i3", "max_error: <n>0.001</n>"], ["k i3", "max_iterations: <n>10</n>"], ["k i3", "compact_result: <t>true</t>"], ["", ""], ["k i1", '- step: <q>"export"</q>'], ["k i2", "options:"], ["k i3", 'path: <q>"processed/simplified.obj"</q>'], ["k i3", 'format: <q>"obj"</q>']]
    .map(([c, t]) => `<div class="${c}">${t || "&nbsp;"}</div>`).join("");
  return `<div class="pxm"><div class="pxm-hd"><b class="pxm-logo">&raquo; PHYSICS X</b><span class="pxm-crumb">Duct Optimization &nbsp;-&nbsp; Disc surface temperature &nbsp;-&nbsp; Preprocessing</span><i class="pxm-btn">Save &amp; Continue</i></div>
  <div class="pxm-body"><div class="pxm-pipe"><a>Hide nodes</a><div class="pxm-start">Start</div>${node("Setup", "Define pipeline objectives")}${node("Data", "Import data for analysis, ensuring consistency and quality.")}${node("Preprocessing", "Prepare and clean data for analysis, ensuring consistency and quality.", true)}</div>
  <div class="pxm-layers"><div class="pxm-top"><span class="pxm-search"></span></div><h4>Layers <i>&middot;&middot;&middot;</i></h4><ol>${layers}</ol></div>
  <div class="pxm-main"><div class="pxm-top"><b>Preprocessing component</b><span class="pxm-r">Preview output<label><i class="pxm-cb"></i>Yaml</label></span></div>
  <div class="pxm-cols"><div class="pxm-form"><h5>Decimate surface</h5>
  <label>*Input mesh</label><div class="pxm-in">Data from importer</div>
  <label>*Method</label><div class="pxm-in pxm-sel">edge_collapse</div>
  <label>Reduction percentage</label><div class="pxm-slider"><span>0</span><div><i></i><u></u></div><span>100%</span></div><div class="pxm-pct">50%</div>
  <label>Output</label><div class="pxm-in">outputpath/tempstorage.obj</div>
  <div class="pxm-chk"><i class="pxm-cb"></i>Preserve normals</div>
  <a class="pxm-link">Hide advanced parameters</a>
  <label>min_triangle_count</label><div class="pxm-in pxm-unit">1<span>int</span></div>
  <label>maximum_error</label><div class="pxm-in pxm-unit">0.001<span>length units</span></div>
  <div class="pxm-chk2"><span class="pxm-chk"><i class="pxm-cb"></i>Preserve topology</span><span class="pxm-chk"><i class="pxm-cb"></i>Preserve boundaries</span></div></div>
  <div class="pxm-yaml">${yaml}</div></div></div></div></div>`;
}
function annotCrop(s) {
  const c = s.crop || { x0: 0, y0: 0, x1: 1, y1: 1 };
  const w = c.x1 - c.x0, h = c.y1 - c.y0;
  const ar = (w * s.w) / (h * s.h);
  const pins = s.pins.map((p, i) => `<span class="an-pin" style="left:${(((p.x - c.x0) / w) * 100).toFixed(2)}%;top:${(((p.y - c.y0) / h) * 100).toFixed(2)}%" aria-hidden="true">${i + 1 + (s.start || 0)}</span>`).join("");
  const imgStyle = `width:${(100 / w).toFixed(3)}%;height:${(100 / h).toFixed(3)}%;left:${((-c.x0 / w) * 100).toFixed(3)}%;top:${((-c.y0 / h) * 100).toFixed(3)}%`;
  if (s.mock) return `<div class="an-crop an-mock" style="aspect-ratio:${ar.toFixed(4)};--ar:${ar.toFixed(4)}">${pxMock()}${pinsHTML(s, c)}</div>`;
  return `<div class="an-crop" style="aspect-ratio:${ar.toFixed(4)};--ar:${ar.toFixed(4)}"><img src="${s.src}" alt="${s.alt}" style="${imgStyle}" loading="lazy" decoding="async">${pins}</div>`;
}

function slideHTML(s) {
  if (s.layout === "titlepage") {
    const pts = s.points ? `<ol class="points">${s.points.map((p) => `<li>${p}</li>`).join("")}</ol>` : "";
    const lead = s.lead ? `<p class="lead">${s.lead}</p>` : "";
    const ico = {
      db: '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="8" rx="9" ry="3.5"/><path d="M7 8v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8M7 16v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-8"/></svg>',
      model: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="8" cy="9" r="3"/><circle cx="8" cy="23" r="3"/><circle cx="16" cy="16" r="3"/><circle cx="24" cy="9" r="3"/><circle cx="24" cy="23" r="3"/><path d="M10.6 10.5l2.8 3.6M10.6 21.5l2.8-3.6M18.6 14.1l2.8-3.6M18.6 17.9l2.8 3.6"/></svg>',
      opt: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5l-8 21M16 5l8 21M11 19h10"/><circle cx="16" cy="5" r="2"/></svg>',
      flow: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="2"/><rect x="18" y="18" width="9" height="9" rx="2"/><path d="M9.5 14v4.5a2 2 0 0 0 2 2H18"/></svg>'
    };
    const ba = s.ba ? `<div class="flowwrap"><div class="ba">
      <p class="ba-l">Before</p>
      <div class="ba-before">${s.ba.before.map((b, i) => `${i ? '<span class="ba-arrow" aria-hidden="true">&rarr;</span>' : ""}<div class="ba-step"><span class="ba-ico">${ico[b.icon]}</span><strong>${b.h}</strong><span>${b.p}</span></div>`).join("")}</div>
      <p class="ba-l">After</p>
      <div class="ba-after"><span class="ba-ico">${ico.flow}</span><strong>${s.ba.after.h}</strong><span>${s.ba.after.steps}</span><em>${s.ba.after.tag}</em></div>
    </div></div>` : "";
    return `<div class="copy"><h1>${s.title}</h1>${lead}${pts}</div>${ba || flowHTML(s.flow)}`;
  }
  if (s.layout === "ledger") {
    const head = s.cols.map((c) => `<span>${c}</span>`).join("");
    const rows = s.rows.map((r, i) => `<div class="lg-row"><div class="lg-ch"><span class="lg-n">${i + 1}</span><small>${r.k}</small><strong>${r.h}</strong></div><div class="lg-chips">${r.skills.map((x) => `<span>${x}</span>`).join("")}</div><p>${r.cust}</p><p>${r.co}</p></div>`).join("");
    return `<div class="lg"><p class="fin-k">${s.kicker}</p><h2 class="fin-t lg-t">${s.title}</h2><div class="lg-head"><span></span>${head}</div>${rows}</div>`;
  }
  if (s.layout === "finale") {
    const steps = s.steps.map((st, i) => `<div class="fin-step s${i}"><span class="fin-n">${i + 1}</span><small>${st.k}</small><h3>${st.h}</h3><p>${st.p}</p></div>`).join("");
    return `<div class="fin"><p class="fin-k">${s.kicker}</p><h2 class="fin-t">${s.title}</h2><div class="fin-steps">${steps}</div></div>`;
  }
  if (s.layout === "thesis") {
    const kick = s.kicker ? `<p class="dkicker">${s.kicker}</p>` : "";
    const meta = s.meta ? `<dl class="th-meta">${s.meta.map((m) => `<div><dt>${m.k}</dt><dd>${m.v}</dd></div>`).join("")}</dl>` : "";
    if (s.anatomy) {
      const a = s.anatomy;
      const row = a.pipeline.map((c, i) => `${i ? '<span class="an2-arr" aria-hidden="true">&rarr;</span>' : ""}<div class="an2-comp${c.on ? " on" : ""}"><strong>${c.h}</strong><span>${c.v}</span></div>`).join("");
      const tiles = a.parts.map((t) => `<div class="an2-tile${t.on ? " on" : ""}"><strong>${t.h}</strong><span>${t.p}</span>${t.items ? `<ul>${t.items.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}</div>`).join("");
      return `<div class="copy">${kick}<h1${s.small ? ' class="th-sm"' : ""}>${s.title}</h1><p class="lead">${s.subtitle}</p>${meta}</div><figure class="th-viz th-ba"><div class="an2"><p class="ba-l">Pipeline</p><div class="an2-row">${row}</div><p class="ba-l">Inside one component</p><div class="an2-tiles">${tiles}</div><div class="an2-agent"><span></span><span></span><em>${a.agent}</em></div></div></figure>`;
    }
    if (s.ba) {
      const bi = {
        db: '<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="8" rx="9" ry="3.5"/><path d="M7 8v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V8M7 16v8c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-8"/></svg>',
        model: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="8" cy="9" r="3"/><circle cx="8" cy="23" r="3"/><circle cx="16" cy="16" r="3"/><circle cx="24" cy="9" r="3"/><circle cx="24" cy="23" r="3"/><path d="M10.6 10.5l2.8 3.6M10.6 21.5l2.8-3.6M18.6 14.1l2.8-3.6M18.6 17.9l2.8 3.6"/></svg>',
        opt: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5l-8 21M16 5l8 21M11 19h10"/><circle cx="16" cy="5" r="2"/></svg>',
        flow: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="5" width="9" height="9" rx="2"/><rect x="18" y="18" width="9" height="9" rx="2"/><path d="M9.5 14v4.5a2 2 0 0 0 2 2H18"/></svg>'
      };
      const baHtml = `<div class="ba">
      <p class="ba-l">Before</p>
      <div class="ba-before">${s.ba.before.map((b, i) => `${i ? '<span class="ba-arrow" aria-hidden="true">&rarr;</span>' : ""}<div class="ba-step"><span class="ba-ico">${bi[b.icon]}</span><strong>${b.h}</strong><span>${b.p}</span></div>`).join("")}</div>
      <p class="ba-l">After</p>
      <div class="ba-after"><span class="ba-ico">${bi.flow}</span><strong>${s.ba.after.h}</strong><span>${s.ba.after.steps}</span><em>${s.ba.after.tag}</em></div>
    </div>`;
      return `<div class="copy">${kick}<h1${s.small ? ' class="th-sm"' : ""}>${s.title}</h1><p class="lead">${s.subtitle}</p>${meta}</div><figure class="th-viz th-ba">${baHtml}</figure>`;
    }
    return `<div class="copy">${kick}<h1${s.small ? ' class="th-sm"' : ""}>${s.title}</h1><p class="lead">${s.subtitle}</p>${meta}</div><figure class="th-viz"><img${s.round ? ' class="th-round"' : ""} src="${s.image}" alt="${s.alt}" decoding="async"></figure>`;
  }
  if (s.layout === "loop") {
    const nodes = s.nodes.map((n, i) => `<div class="lp-node"><small>0${i + 1}</small><h3>${n.h}</h3><p>${n.p}</p></div>${i < s.nodes.length - 1 ? '<i class="lp-arr" aria-hidden="true"></i>' : ""}`).join("");
    return `<div class="ch-head"><h2>${s.title}</h2><p class="ch-lead">${s.lead}</p></div>
      <div class="lp"><div class="lp-row">${nodes}</div><div class="lp-back" aria-hidden="true"><span>${s.back}</span></div></div>`;
  }
  if (s.layout === "annot") {
    const list = s.pins.map((p, i) => `<li><span class="an-n">${i + 1}</span><div><strong>${p.h}</strong><span>${p.p}</span></div></li>`).join("");
    return `<div class="ch-head"><h2>${s.title}</h2>${s.lead ? `<p class="ch-lead">${s.lead}</p>` : ""}</div>
      <div class="an-row"><ol class="an-list">${list}</ol><figure class="an-fig">${annotCrop(s)}</figure></div>`;
  }
  if (s.layout === "annotcar") {
    const scrollFig = (p) => `<div class="an-scrollwrap"><div class="an-scroller" tabindex="0" role="region" aria-label="${p.alt}. Scroll to explore."><div class="an-inner" style="aspect-ratio:${p.w}/${p.h}"><img src="${p.src}" alt="${p.alt}" decoding="async" draggable="false">${p.pins.map((q, n) => `<span class="an-pin" style="left:${(q.x * 100).toFixed(2)}%;top:${(q.y * 100).toFixed(2)}%" aria-hidden="true">${n + 1 + (p.start || 0)}</span>`).join("")}</div></div><span class="an-hint" aria-hidden="true">Scroll to explore</span></div>`;
    const page = (p, i) => `<div class="ac-page${p.scroll ? " ac-scroll" : ""}${i === 0 ? " on" : ""}"><div class="ac-copy"><h2>${p.title}</h2>${p.lead ? `<p class="ac-lead">${p.lead}</p>` : ""}<ol class="an-list">${p.pins.map((q, n) => `<li><span class="an-n">${n + 1 + (p.start || 0)}</span><div><strong>${q.h}</strong><span>${q.p}</span></div></li>`).join("")}</ol></div><figure class="an-fig">${p.scroll ? scrollFig(p) : annotCrop(p)}</figure></div>`;
    return `<div class="ac" data-i="0"><div class="ac-stage">${s.pages.map(page).join("")}</div><div class="ac-nav"><button type="button" class="ac-btn" data-d="-1" aria-label="Previous screen">&#8592;</button><span class="ac-count">1 / ${s.pages.length}</span><button type="button" class="ac-btn" data-d="1" aria-label="Next screen">&#8594;</button></div></div>`;
  }
  if (s.layout === "kubeflow") {
    const pts = s.points.map((p) => `<p class="sec-p">${p}</p>`).join("");
    return `<div class="kf-band"><div class="kf-copy"><h2>${s.title}</h2>${pts}</div><figure class="kf-fig"><div class="kf-lanes">${s.lanes.map((l) => `<section class="kf-lane kf-${l.kind}"><h3>${l.h}</h3><div class="kf-row">${l.items.map((it) => it.op ? `<span class="kf-op" aria-hidden="true">${it.op}</span>` : `<div class="kf-card${it.hl ? " is-own" : ""}"><strong>${it.n}</strong><span>${it.d}</span></div>`).join("")}</div></section>`).join("")}</div></figure></div>`;
  }
  if (s.layout === "challenge") {
    const names = ["YAML files", "Schemas", "Parameters", "Pipeline definitions", "Documentation"];
    const cy = (i) => 21 + i * 42;
    const before = `<svg viewBox="0 0 520 250" role="img" aria-label="Before: the engineer has to work through YAML files, schemas, parameters, pipeline definitions and documentation to reach a configuration they cannot be sure is right">
      ${names.map((n, i) => `<path d="M94,105 L188,${cy(i)}" class="ch-tangle"/><path d="M324,${cy(i)} L410,105" class="ch-tangle"/>`).join("")}
      ${names.map((n, i) => `<g><rect x="188" y="${cy(i) - 15}" width="136" height="30" rx="15" class="ch-chip"/><text x="256" y="${cy(i) + 4.5}" text-anchor="middle" class="ch-chip-t">${n}</text></g>`).join("")}
      <circle cx="58" cy="105" r="36" class="ch-person"/>
      <circle cx="58" cy="96" r="9" class="ch-hd"/><path d="M40,124 C40,108 76,108 76,124" class="ch-body"/>
      <text x="58" y="163" text-anchor="middle" class="ch-label">Engineer</text>
      <rect x="410" y="45" width="100" height="124" rx="12" class="ch-card ch-card-q"/>
      <text x="460" y="118" text-anchor="middle" class="ch-qmark">?</text>
      <text x="460" y="190" text-anchor="middle" class="ch-label">Configuration</text>
    </svg>`;
    const arrow = (d, label, lx, ly) => `<path d="${d}" class="ch-arrow" marker-end="url(#ch-head)"/>${label ? `<text x="${lx}" y="${ly}" text-anchor="middle" class="ch-note">${label}</text>` : ""}`;
    const after = `<svg viewBox="0 0 520 250" role="img" aria-label="After: the engineer describes a goal, the agent proposes a configuration, the engineer reviews and guides">
      <defs><marker id="ch-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1,1 L9,5 L1,9" fill="none" stroke="#9fc4aa" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>
      <circle cx="58" cy="105" r="36" class="ch-person"/>
      <circle cx="58" cy="96" r="9" class="ch-hd"/><path d="M40,124 C40,108 76,108 76,124" class="ch-body"/>
      <text x="58" y="163" text-anchor="middle" class="ch-label">Engineer</text>
      <rect x="196" y="55" width="128" height="104" rx="18" class="ch-agent"/>
      <circle cx="260" cy="88" r="12" class="ch-spark"/><path d="M260,78 L260,98 M250,88 L270,88" class="ch-sparkline"/>
      <text x="260" y="124" text-anchor="middle" class="ch-agent-t">Agent</text>
      <text x="260" y="143" text-anchor="middle" class="ch-agent-s">reads the context</text>
      <rect x="410" y="45" width="100" height="124" rx="12" class="ch-card"/>
      <rect x="424" y="62" width="48" height="6" rx="3" class="ch-line"/><rect x="424" y="82" width="72" height="6" rx="3" class="ch-line"/><rect x="424" y="98" width="60" height="6" rx="3" class="ch-line"/><rect x="424" y="114" width="72" height="6" rx="3" class="ch-line"/><rect x="424" y="130" width="40" height="6" rx="3" class="ch-line"/>
      <text x="460" y="190" text-anchor="middle" class="ch-label">Configuration</text>
      ${arrow("M98,100 L190,100", "goal", 144, 90)}
      ${arrow("M330,100 L404,100", "proposes", 367, 90)}
      ${arrow("M460,200 C460,246 58,246 58,172", "review, guide, delegate", 260, 216)}
    </svg>`;
    return `<div class="ch-head"><h2>${s.title}</h2><p class="ch-lead">${s.lead}</p></div>
      <div class="ch-grid">
        <section class="ch-card-col ch-before"><span class="ch-tag">Before</span><h3>${s.before.h}</h3><div class="ch-viz">${before}</div></section>
        <div class="ch-mid" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" class="ch-mid-c"/><path d="M12,20 L28,20 M22,14 L28,20 L22,26" class="ch-mid-a"/></svg></div>
        <section class="ch-card-col ch-after"><span class="ch-tag ch-tag-after">After</span><h3>${s.after.h}</h3><div class="ch-viz">${after}</div></section>
      </div>`;
  }
  if (s.layout === "pr3") {
    const icons = {
      autonomy: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 10h22M5 22h22" class="pi-line"/><circle cx="12" cy="10" r="3.4" class="pi-dot"/><circle cx="21" cy="22" r="3.4" class="pi-dot"/></svg>',
      adaptability: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28V17M16 17C16 11 9 11 9 5M16 17c0-6 7-6 7-12" class="pi-line"/><path d="M5.5 8.5L9 5l3.5 3.5M19.5 8.5L23 5l3.5 3.5" class="pi-line"/></svg>',
      transparency: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16c3.5-6 8-9 13-9s9.5 3 13 9c-3.5 6-8 9-13 9S6.5 22 3 16z" class="pi-line"/><circle cx="16" cy="16" r="4" class="pi-dot"/></svg>'
    };
    const cards = s.principles.map((p, i) => `<article class="p3-card">${p.tag ? `<span class="p3-tag">${p.tag}</span>` : p.img ? `<div class="p3-shot"><img src="${p.img}" alt="${p.alt}" loading="lazy"></div>` : s.plain ? "" : `<div class="p3-icon">${icons[p.icon]}</div>`}${p.tag || s.plain ? "" : `<small>0${i + 1}</small>`}<h3>${p.h}</h3>${p.sub ? `<p class="p3-sub">${p.sub}</p>` : ""}${p.p ? `<p>${p.p}</p>` : ""}${p.list ? `<ul class="p3-list">${p.list.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}</article>`).join("");
    return `<div class="ch-head"><h2>${s.title}</h2>${s.lead ? `<p class="ch-lead">${s.lead}</p>` : ""}</div><div class="p3-grid${s.principles.length === 2 ? " p3-n2" : s.principles.length === 4 ? " p3-n4" : ""}">${cards}</div>${s.banner ? `<p class="p3-banner">${s.banner}</p>` : ""}${s.strip ? `<div class="p3-strip">${s.strip.map((t, i) => `${i ? '<span class="p3-strip-arr" aria-hidden="true">&rarr;</span>' : ""}<figure><img src="${t.src}" alt="${t.alt}" loading="lazy" decoding="async"><figcaption>${t.cap}</figcaption></figure>`).join("")}</div>` : ""}`;
  }
  if (s.layout === "gallery" && s.compare) {
    const col = (c) => `<div class="cmp-col"><h3>${c.h}</h3>${c.media.map((m) => `<figure class="gal-fig"><div class="gal-img"><img src="${m.src}" alt="${m.alt}" loading="lazy" decoding="async"></div></figure>`).join("")}</div>`;
    return `<div class="ch-head"><h2>${s.title}</h2>${s.lead ? `<p class="ch-lead">${s.lead}</p>` : ""}</div><div class="gal-cmp">${s.compare.map(col).join("")}</div>`;
  }
  if (s.layout === "gallery") {
    const figs = s.media.map((m) => `<figure class="gal-fig"><div class="gal-img${m.pc ? " gal-box" : ""}"><img src="${m.src}" alt="${m.alt}" loading="lazy" decoding="async">${m.pc ? `<div class="pc"><div><h4>Pros</h4><ul>${m.pc.pros.map((x) => `<li>${x}</li>`).join("")}</ul></div><div><h4>Cons</h4><ul>${m.pc.cons.map((x) => `<li>${x}</li>`).join("")}</ul></div></div>` : ""}</div>${m.cap ? `<figcaption>${m.cap}</figcaption>` : ""}</figure>`).join("");
    return `<div class="ch-head"><h2>${s.title}</h2>${s.lead ? `<p class="ch-lead">${s.lead}</p>` : ""}</div><div class="gal gal-n${s.media.length}${s.galClass ? " " + s.galClass : ""}${s.media.some((m) => m.cap) ? "" : " gal-nocap"}">${figs}</div>`;
  }
  if (s.layout === "section") {
    const pts = (s.points || []).map((p) => `<p class="sec-p">${p}</p>`).join("");
    return `<h1 class="sec-h">${s.title}</h1>${pts}`;
  }
  if (s.layout === "compare") {
    const fig = (src, alt) => `<figure><div class="cp-img"><img src="${src}" alt="${alt}" loading="lazy"></div></figure>`;
    const pairs = s.pairs.map((p, i) => {
      let inner;
      if (p.annot) {
        const list = p.annot.pins.map((q, n) => `<li><span class="an-n">${n + 1}</span><div><strong>${q.h}</strong><span>${q.p}</span></div></li>`).join("");
        inner = `<figure class="cp-text"><p class="cp-lead">${p.annot.lead}</p><ol class="an-list">${list}</ol></figure><figure><div class="cp-img">${annotCrop(p.annot)}</div></figure>`;
      } else inner = fig(p.l, p.la) + fig(p.r, p.ra);
      return `<div class="cp-pair${i === 0 ? " on" : ""}" data-h="${p.h}" data-tl="${p.tl || s.left}" data-tr="${p.tr || s.right}">${inner}</div>`;
    }).join("");
    return `<div class="cp" data-i="0"><div class="cp-tags"><span class="cp-tag cp-tl">${s.pairs[0].tl || s.left}</span><span class="cp-tag cp-tag-new cp-tr">${s.pairs[0].tr || s.right}</span></div>
      <div class="cp-stage">${pairs}</div>
      <div class="cp-bar"><span class="cp-title">${s.pairs[0].h}</span><div class="pt-nav"><button type="button" class="cp-btn" data-d="-1" aria-label="Previous comparison">&#8592;</button><span class="cp-count">1 / ${s.pairs.length}</span><button type="button" class="cp-btn" data-d="1" aria-label="Next comparison">&#8594;</button></div></div></div>`;
  }
  if (s.layout === "proto") {
    const steps = s.steps.map((st, i) => `<li><span class="pt-n">${i + 1}</span><div><strong>${st.h}</strong><span>${st.p}</span></div></li>`).join("");
    const imgs = s.shots.map((sh, i) => `<img src="${sh.src}" alt="${sh.alt}" data-cap="${sh.cap}" loading="lazy"${i === 0 ? ' class="on"' : ""}>`).join("");
    return `<div class="ch-head"><h2>${s.title}</h2>${s.lead ? `<p class="ch-lead">${s.lead}</p>` : ""}</div>
      <div class="pt-row"><ol class="pt-steps">${steps}</ol><figure class="pt-fig" data-i="0"><div class="pt-img">${imgs}</div>
      <div class="pt-bar"><figcaption>${s.shots[0].cap}</figcaption><div class="pt-nav"><button type="button" class="pt-btn" data-d="-1" aria-label="Previous screenshot">&#8592;</button><span class="pt-count">1 / ${s.shots.length}</span><button type="button" class="pt-btn" data-d="1" aria-label="Next screenshot">&#8594;</button></div></div></figure></div>`;
  }
  if (s.layout === "walkthrough") {
    const imgs = s.steps.map((st, i) => `<img src="${st.src}" alt="${st.alt}" loading="lazy"${i === 0 ? ' class="on"' : ""}>`).join("");
    const btns = s.steps.map((st, i) => `<button type="button" class="wk-btn${i === 0 ? " on" : ""}" data-i="${i}" data-cap="${st.cap}">${st.label}</button>`).join("");
    return `<div class="wk"><div class="wk-side"><div class="wk-btns" role="group" aria-label="Walkthrough steps">${btns}</div><p class="wk-cap">${s.steps[0].cap}</p></div><div class="wk-img">${imgs}</div></div>`;
  }
  if (s.layout === "walkscroll") {
    const panes = s.steps.map((st, i) => `<div class="an-scrollwrap wks-pane${i === 0 ? " on" : ""}"><div class="an-scroller" tabindex="0" role="region" aria-label="${st.alt}. Scroll to explore."><div class="an-inner" style="aspect-ratio:${st.w}/${st.h}"><img src="${st.src}" alt="${st.alt}" decoding="async" draggable="false"></div></div><span class="an-hint" aria-hidden="true">Scroll to explore</span></div>`).join("");
    const btns = s.steps.map((st, i) => `<button type="button" class="wk-btn${i === 0 ? " on" : ""}" data-i="${i}" data-cap="${st.cap}">${st.label}</button>`).join("");
    return `<div class="wk"><div class="wk-side"><div class="wk-btns" role="group" aria-label="Screens">${btns}</div><p class="wk-cap">${s.steps[0].cap}</p></div><div class="wks-img">${panes}</div></div>`;
  }
  if (s.layout === "environments") {
    const figs = s.envs.map((e) => (s.captionTop ? `<figure class="env-fig" style="flex:${e.ratio}"><figcaption><strong>${e.h}</strong><span>${e.p}</span></figcaption><div class="env-img"><img src="${e.src}" alt="${e.alt}" loading="lazy"></div></figure>` : `<figure class="env-fig" style="flex:${e.ratio}"><div class="env-img"><img src="${e.src}" alt="${e.alt}" loading="lazy"></div><figcaption><strong>${e.h}</strong><span>${e.p}</span></figcaption></figure>`)).join("");
    const cons = s.considered.map((c) => `<li>${c}</li>`).join("");
    return `${s.title ? `<div class="ch-head"><h2>${s.title}</h2><p class="ch-lead">${s.lead}</p></div>` : ""}
      <div class="env-row">${figs}</div>
      <div class="tr-cons"><p>What we explored</p><ul>${cons}</ul></div>`;
  }
  if (s.layout === "matrix") {
    const lv = s.levels ? `<ol class="mx-levels">${s.levels.map((l, i) => `<li><span class="mx-n">${i + 1}</span><strong>${l.h}</strong><em>${l.p}</em></li>`).join("")}</ol>` : "";
    const hc = s.humanCol;
    const head = s.heads.map((c, i) => `<th scope="col"${i === hc ? ' class="mx-human"' : ""}>${c}</th>`).join("");
    const body = s.rows.map((r) => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td${i === hc ? ' class="mx-human"' : ""}>${c}</td>`).join("")}</tr>`).join("");
    return `<div class="ch-head"><h2>${s.title}</h2>${s.lead ? `<p class="ch-lead">${s.lead}</p>` : ""}</div>${lv}<div class="mx-wrap"><table class="mx-table">${s.widths ? `<colgroup>${s.widths.map((w) => `<col style="width:${w}">`).join("")}</colgroup>` : ""}<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>${s.foot ? `<p class="mx-foot">${s.foot}</p>` : ""}`;
  }
  if (s.layout === "tiers") {
    const cards = s.tiers.map((t, i) => `<article class="tr-card tr-${i + 1}"><span class="tr-n">${i + 1}</span><h3>${t.h}</h3><p>${t.p}</p><div class="tr-meter" aria-label="Control: agent ${t.agent}%, engineer ${100 - t.agent}%"><i style="width:${t.agent}%"></i></div></article>`).join("");
    const cons = s.considered.map((c) => `<li>${c}</li>`).join("");
    return `<div class="ch-head"><h2>${s.title}</h2><p class="ch-lead">${s.lead}</p></div>
      <div class="tr-axis"><span>Agent acts alone</span><i></i><span>Engineer in control</span></div>
      <div class="tr-grid">${cards}</div><p class="tr-note">The bar shows how much of the decision the agent makes on its own.</p>
      <div class="tr-cons"><p>What we designed for</p><ul>${cons}</ul></div>`;
  }
  if (s.layout === "flowcompare") {
    const lane = (l) => {
      const steps = l.steps.map((st, i) => `<div class="fc-step ${st.who === "Agent" || st.hl ? "is-agent" : "is-eng"}"><span class="fc-who">${st.who}</span><strong>${st.t}</strong>${st.s ? `<em>${st.s}</em>` : ""}</div>${i < l.steps.length - 1 ? '<i class="fc-arr"></i>' : ""}`).join("");
      return `<section class="fc-lane fc-${l.kind}"><header><span class="ch-tag ${l.kind === "with" ? "ch-tag-after" : ""}">${l.h}</span><p>${l.sub}</p></header><div class="fc-row">${steps}<i class="fc-arr"></i><div class="fc-end"><strong>${l.end.t}</strong><em>${l.end.s}</em></div></div></section>`;
    };
    return `<div class="ch-head"><h2>${s.title}</h2>${s.lead ? `<p class="ch-lead">${s.lead}</p>` : ""}</div><div class="fc-lanes">${s.lanes.map(lane).join("")}</div>${s.noLegend ? "" : `<div class="fc-legend"><span class="fc-key fc-key-eng"></span>${(s.legend || ["Engineer", "Agent"])[0]}<span class="fc-key fc-key-ag"></span>${(s.legend || ["Engineer", "Agent"])[1]}</div>`}`;
  }
  if (s.layout === "principles") {
    const cols = s.principles.map((p, i) => `<div class="pr"><small>0${i + 1}</small><h3>${p.h}</h3><p class="sub">${p.sub}</p><p>${p.p}</p></div>`).join("");
    const lv = s.levels.map((l, i) => `<li style="--i:${i}"><strong>${l.h}</strong>${l.p}</li>`).join("");
    return `<div class="pr-head"><h2>${s.title}</h2><p class="pr-lead">${s.lead}</p></div><div class="pr-cols">${cols}</div><p class="pr-levels-title">${s.levelsTitle}</p><ol class="levels">${lv}</ol>`;
  }
  if (s.layout === "outcome") {
    return `<h2>${s.title}</h2><div class="items">${s.items.map((i) => `<div class="item"><h3>${i.h}</h3><p>${i.p}</p></div>`).join("")}</div>`;
  }
  if (s.layout === "diagram") {
    const label = s.label ? `<p class="dg-label">${s.label}</p>` : "";
    const lead = s.lead ? `<p class="dg-lead">${s.lead}</p>` : "";
    return `<div class="dg-scroll" tabindex="0"><div class="dg-head">${label}<h2>${s.title}</h2>${lead}</div><img src="${s.src}" alt="${s.alt}" loading="lazy" decoding="async"></div>`;
  }
  if (s.layout === "detail") {
    const secs = s.sections.map((x) => `<div class="dsec"><h3>${x.h}</h3><p>${x.p}</p></div>`).join("");
    const dmeta = s.meta ? `<dl class="th-meta">${s.meta.map((m) => `<div><dt>${m.k}</dt><dd>${m.v}</dd></div>`).join("")}</dl>` : "";
    return `<div class="copy${s.meta ? " dmeta" : ""}"><div class="dhead">${s.kicker ? `<p class="dkicker">${s.kicker}</p>` : ""}<h2 class="dtitle">${s.title}</h2></div><p class="dlead">${s.lead}</p>${secs}${dmeta}</div>${s.flow ? flowHTML(s.flow) : mediaHTML(s.media)}`;
  }
  if (s.layout === "clickthru") {
    const scr = s.screens.map((sc, i) => {
      const h = sc.hot;
      const hot = h ? `<button type="button" class="ct-hot" data-to="${h.to}" aria-label="${h.label}" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;height:${h.h}%"></button>` : "";
      let sv = "";
      (Array.isArray(sc.scroll) ? sc.scroll : sc.scroll ? [sc.scroll] : []).forEach((v) => {
        const sh = v.hot;
        const shot = sh ? `<button type="button" class="ct-hot" data-to="${sh.to}" aria-label="${sh.label}" style="left:${sh.x}%;top:${sh.y}%;width:${sh.w}%;height:${sh.h}%"></button>` : "";
        sv += `<div class="ct-sv" tabindex="0" aria-label="${v.label || "Scroll to see more."}" style="left:${v.x}%;top:${v.y}%;width:${v.w}%;height:${v.h}%"><div class="ct-in"><img src="${v.src}" alt="${v.alt || ""}" decoding="async">${shot}</div></div>`;
      });
      return `<div class="ct-scr${i === 0 ? " on" : ""}"${sc.auto ? ` data-auto="${sc.auto.to}" data-ms="${sc.auto.ms}"` : ""}><img src="${sc.src}" alt="${sc.alt}" decoding="async">${sv}${hot}</div>`;
    }).join("");
    const first = s.screens[0];
    return `<div class="visual n1"><figure class="shot"><div class="frame ct-frame ct-preview"><div class="ct-scr on"><img src="${first.src}" alt="${first.alt}" loading="eager" decoding="async"></div><button type="button" class="ct-open" aria-label="Open the interactive prototype full screen"></button><button type="button" class="ct-open ct-enlarge" aria-label="Enlarge to full screen" title="Enlarge"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div><template class="ct-tpl">${scr}</template></figure></div>`;
  }
  if (s.layout === "shots") return mediaHTML(s.media);
  if (s.layout === "figma") {
    if (s.pan || s.tall) {
      return s.pan
        ? `<div class="fig-scroll pan" tabindex="0" aria-label="${s.alt}. Scroll or drag to move around."><img src="${s.src}" alt="${s.alt}" decoding="async" draggable="false" style="width:${s.panWidth || 7000}px"></div><p class="pan-hint">Scroll or drag inside the map to explore</p>`
        : `<div class="fig-scroll" tabindex="0">${s.intro ? `<div class="fig-intro"><h2 class="fig-intro-h">${s.intro.h}</h2>${s.intro.paras ? `<div class="fig-intro-paras">${s.intro.paras.map((x) => `<p>${x}</p>`).join("")}</div>` : ""}${s.intro.items ? `<div class="fig-intro-cols">${s.intro.items.map((x) => `<div><h3>${x.h}</h3></div>`).join("")}</div>` : ""}</div>` : ""}<img src="${s.src}"${s.imgMax ? ` style="max-width:${s.imgMax}px"` : ""} alt="${s.alt}" loading="lazy" decoding="async">${s.rows ? `<div class="fig-eda">${s.edaIntro ? `<div class="fig-eda-intro"><h3>${s.edaIntro.h}</h3></div>` : ""}${s.rows.map((row) => `<div class="fig-row">${row.map((m) => `<img src="${m.src}" alt="${m.alt}" style="width:calc((100% - 48px) * ${m.r} / ${s.rows[0].reduce((a, b) => a + b.r, 0)})" loading="lazy" decoding="async">`).join("")}</div>`).join("")}</div>` : ""}</div>`;
    }
    return `<div class="figma-wrap"><img src="${s.src}" alt="${s.alt}" loading="lazy" decoding="async"></div>`;
  }
  const body = s.body ? `<div class="body">${s.body}</div>` : "";
  const meta = s.meta ? `<dl class="meta">${s.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : "";
  const stats = s.stats ? `<div class="stats">${s.stats.map((x) => `<div class="stat"><strong>${x.big}</strong><span>${x.label}</span></div>`).join("")}</div>` : "";
  if (s.layout === "split") {
    return `<div class="copy">${headHTML(s)}${body}${meta}</div>${mediaHTML(s.media)}`;
  }
  if (s.layout === "vision") {
    const prods = s.products.map((x) => `<div class="vis-prod"><h3>${x.h}</h3><p>${x.p}</p></div>`).join("");
    const grps = s.groups.map((g) => `<figure class="vis-grp"><div class="vis-img"><img src="${g.src}" alt="${g.alt}" loading="lazy" decoding="async"></div><figcaption><h3>${g.h}</h3><p>${g.p}</p><p class="need"><span>Need:</span> ${g.need}</p></figcaption></figure>`).join("");
    return `<div class="head">${headHTML(s)}</div><div class="vis-prods">${prods}</div><p class="vis-label">${s.groupsLabel}</p><div class="vis-grps">${grps}</div>`;
  }
  if (s.layout === "collab") {
    const rows = s.rows.map((r) => {
      const steps = r.steps.map((st, i) => {
        const nx = st.next ? `<div class="cl-next">${st.next.img ? `<img src="${CD_IMG}${st.next.img}" alt="">` : ""}<strong>${st.next.t}</strong>${st.next.s ? `<span>${st.next.s}</span>` : ""}</div>` : "";
        const arrow = i < r.steps.length - 1 || st.next ? `<div class="cl-arrow${st.next ? " has-next" : ""}" aria-hidden="true">${nx}<i></i></div>` : "";
        return `<div class="cl-step"><div class="cl-card">${st.img ? `<div class="cl-img"><img src="${CD_IMG}${st.img}" alt="" loading="lazy"></div>` : ""}<h3>${st.h}</h3><p class="cl-org">${st.orgs}</p><ul>${st.items.map((x) => `<li>${x}</li>`).join("")}</ul></div>${arrow}</div>`;
      }).join("");
      return `<div class="cl-row"><p class="cl-label">${r.label}</p><div class="cl-steps">${steps}</div></div>`;
    }).join("");
    return `<div class="head">${headHTML(s)}</div><div class="cl-rows">${rows}</div>`;
  }
  if (s.layout === "feat") {
    const txt = s.items.map((x) => `<div class="ft-txt"><h3>${x.h}</h3><ul>${x.pts.map((t) => `<li>${t}</li>`).join("")}</ul></div>`).join("");
    const imgs = s.items.filter((x) => x.src).map((x) => `<div class="ft-img"><img src="${x.src}" alt="${x.alt}" loading="lazy" decoding="async"></div>`).join("");
    return `<div class="head">${headHTML(s)}</div><div class="ft-wrap${imgs ? "" : " no-img"}"><div class="ft-col">${txt}</div>${imgs ? `<div class="ft-imgs">${imgs}</div>` : ""}</div>`;
  }
  if (s.layout === "cases") {
    const cols = s.cols.map((c) => `<div class="cs-col"><div class="cs-img"><img src="${c.src}" alt="${c.alt}" loading="lazy" decoding="async"></div><p class="cs-tag">${c.tag}</p><h3>${c.h}</h3><p>${c.p}</p></div>`).join("");
    return `<div class="head">${headHTML(s)}</div><div class="cs-cols">${cols}</div>`;
  }
  if (s.layout === "stack") {
    const badges = s.badges ? `<ol class="badges">${s.badges.map((b, i) => `<li><span>${i + 1}</span>${b}</li>`).join("")}</ol>` : "";
    return `<div class="head">${headHTML(s)}${badges}</div>${mediaHTML(s.media)}`;
  }
  return `${headHTML(s)}${body}${stats}`;
}

function introHTML() {
  const items = PROJECTS.map(
    (p) => `<li><button class="project" type="button" data-project="${p.key}">
      <span class="org">${p.org}</span>
      <span class="when">${p.when}</span><span class="name">${p.name}</span>
      <span class="what">${p.what}</span><span class="go">View case study &rarr;</span></button></li>`
  ).join("");
  return `<div class="intro-left">
      <h1>Hi, I&rsquo;m <strong>Ashwini</strong></h1>
      <p class="sub">Lead Product Designer</p>
    </div>
    <div class="intro-right">
      <ol class="timeline">${items}</ol>
    </div>`;
}

/* Outcome-led slides (presentation-outcome.js) are added after the PhysicsX project's own slides,
   and keep their own look: the body gets the "outcome" class only while one of them is on screen. */
if (window.OUTCOME_SLIDES && !window.PROJECTS_OVERRIDE) {
  PROJECTS.find((p) => p.key === "physicsx").slides.push(...window.OUTCOME_SLIDES.map((s) => ({ ...s, look: "outcome" })));
}

/* build every slide once */
const slides = []; // { el, project, index }
function addSlide(html, cls, project, index, label, crumb) {
  const el = document.createElement("section");
  el.className = `slide ${cls}`;
  el.setAttribute("role", "group");
  el.setAttribute("aria-roledescription", "slide");
  el.setAttribute("aria-label", label);
  el.innerHTML = html;
  deck.appendChild(el);
  slides.push({ el, project, index, crumb });
}
addSlide(introHTML(), "intro", null, 0, "Introduction and project list");
PROJECTS.forEach((p) => {
  p.slides.forEach((s, i) => {
    addSlide(slideHTML(s), `${s.layout}${s.layout === "clickthru" ? " shots" : ""}${s.cols ? " cols" : ""}${s.pan || s.tall ? " scrolls" : ""}${s.compact ? " compact" : ""}${s.wide ? " wide" : ""}${s.five ? " five" : ""}${s.side ? " side" : ""}${s.topbar ? " topbar" : ""}${s.tallCards ? " tallcards" : ""}`, p.key, i, `${p.org}, slide ${i + 1} of ${p.slides.length}`, s.crumb);
  });
});

/* state */
let current = { project: null, index: 0 };
const find = (project, index) => slides.find((x) => x.project === project && x.index === index);
const countOf = (key) => PROJECTS.find((p) => p.key === key).slides.length;

function setVideos(active) {
  deck.querySelectorAll("video").forEach((v) => {
    const inActive = active && active.contains(v);
    if (inActive) {
      if (!v.getAttribute("src")) v.src = v.dataset.src;
      if (v.dataset.speed) { v.defaultPlaybackRate = Number(v.dataset.speed); v.playbackRate = Number(v.dataset.speed); }
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  });
}

function show(project, index, push = true) {
  const target = find(project, index) || find(null, 0);
  current = { project: target.project, index: target.index };
  slides.forEach((x) => x.el.classList.toggle("is-active", x === target));
  const intro = current.project === null;
  document.body.classList.toggle("is-intro", intro);
  if (window.OUTCOME_SLIDES && !window.PROJECTS_OVERRIDE) {
    const sd = intro ? null : PROJECTS.find((x) => x.key === current.project).slides[current.index];
    document.body.classList.toggle("outcome", !!(sd && sd.look === "outcome"));
  }

  if (intro) {
    where.textContent = "Case study presentation";
    crumbs.innerHTML = "";
    progress.innerHTML = "";
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    nextBtn.setAttribute("aria-label", "Next slide");
  } else {
    const p = PROJECTS.find((x) => x.key === current.project);
    const n = p.slides.length;
    where.textContent = clean(p.org);
    if (document.body.classList.contains("outcome")) {
      const num = document.createElement("span");
      num.className = "deck-num";
      num.textContent = `${current.index + 1} / ${n}`;
      where.append(num);
    }
    const parts = target.crumb || [];
    crumbs.innerHTML = parts.map((c, i) => `<li${i === parts.length - 1 ? ' aria-current="page"' : ""}>${c}</li>`).join("");
    progress.innerHTML = Array.from({ length: n }, (_, i) => `<button type="button" class="${i < current.index ? "done" : i === current.index ? "now" : ""}" data-i="${i}" aria-label="Go to slide ${i + 1} of ${n}"${i === current.index ? ' aria-current="step"' : ""}></button>`).join("");
    prevBtn.disabled = false;
    nextBtn.disabled = false;
    const last = current.index === n - 1;
    nextBtn.setAttribute("aria-label", last ? "Back to the project list" : "Next slide");
  }
  target.el.scrollTop = 0;
  setVideos(target.el);

  const hash = intro ? "#start" : `#${current.project}/${current.index + 1}`;
  if (push && location.hash !== hash) history.replaceState(null, "", hash);
  document.title = intro ? "Case study presentation | Ashwini Arumugam" : `${clean(PROJECTS.find((x) => x.key === current.project).org)} | Case study presentation`;
}

function next() {
  if (current.project === null) return;
  if (current.index >= countOf(current.project) - 1) show(null, 0);
  else show(current.project, current.index + 1);
}
function prev() {
  if (current.project === null) return;
  if (current.index === 0) show(null, 0);
  else show(current.project, current.index - 1);
}
function closeZoom() { zoom.hidden = true; zoomImg.removeAttribute("src"); }

/* events */
nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);
document.querySelector("[data-home]").addEventListener("click", () => (window.DECK_HOME ? (location.href = window.DECK_HOME) : show(null, 0)));
deck.addEventListener("click", (e) => {
  const card = e.target.closest("[data-project]");
  if (card) return show(card.dataset.project, 0);
  const img = e.target.closest(".shot img, .th-viz img, .kf-tool, .an-crop img, .figma-wrap img, .gal-img img, .fig-scroll:not(.pan) img, .dg-scroll img");
  if (img && !img.closest(".ct-frame")) { zoomImg.src = img.src; zoomImg.alt = img.alt; zoom.hidden = false; zoom.querySelector("button").focus(); }
});
zoom.addEventListener("click", closeZoom);

document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (!zoom.hidden) { if (e.key === "Escape") closeZoom(); return; }
  if (e.target.closest("video") && (e.key === " " || e.key === "ArrowLeft" || e.key === "ArrowRight")) return;
  if (e.target.closest("button, a") && e.key === " ") return; // let focused buttons use the space bar
  if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); next(); }
  else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
  else if (e.key === "Home" || e.key === "Escape") show(null, 0);
});

let touchX = null;
deck.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
deck.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  touchX = null;
  if (Math.abs(dx) > 60) (dx < 0 ? next : prev)();
}, { passive: true });

/* open from a link such as presentation.html#seldon/3 */
function fromHash() {
  const [key, num] = location.hash.slice(1).split("/");
  if (PROJECTS.some((p) => p.key === key)) {
    const i = Math.min(Math.max((parseInt(num, 10) || 1) - 1, 0), countOf(key) - 1);
    show(key, i, false);
  } else if (window.DECK_START) show(window.DECK_START, 0, false);
  else show(null, 0, false);
}
window.addEventListener("hashchange", fromHash);
fromHash();

/* hide the "Scroll to explore" cue once the screen has been scrolled */
document.addEventListener("scroll", (e) => {
  const t = e.target;
  if (t && t.classList && t.classList.contains("an-scroller")) t.parentNode.classList.toggle("scrolled", t.scrollTop > 12);
}, true);

/* no "Scroll to explore" cue on a screen that already fits its frame */
if (window.ResizeObserver) deck.querySelectorAll(".an-scrollwrap").forEach((w) => {
  const sc = w.querySelector(".an-scroller");
  const upd = () => w.classList.toggle("noscroll", sc.scrollHeight <= sc.clientHeight + 2);
  const ro = new ResizeObserver(upd);
  ro.observe(sc); ro.observe(sc.firstElementChild);
});

/* drag to pan the wide journey map */
deck.querySelectorAll(".pan").forEach((el) => {
  let down = false, sx = 0, sy = 0, sl = 0, st = 0;
  el.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") return; down = true; sx = e.clientX; sy = e.clientY; sl = el.scrollLeft; st = el.scrollTop; el.classList.add("dragging"); el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", (e) => { if (!down) return; el.scrollLeft = sl - (e.clientX - sx); el.scrollTop = st - (e.clientY - sy); });
  const end = () => { down = false; el.classList.remove("dragging"); };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".pt-btn");
  if (!btn) return;
  const fig = btn.closest(".pt-fig");
  const imgs = fig.querySelectorAll(".pt-img img");
  const i = (Number(fig.dataset.i) + Number(btn.dataset.d) + imgs.length) % imgs.length;
  fig.dataset.i = i;
  imgs.forEach((im, k) => im.classList.toggle("on", k === i));
  fig.querySelector("figcaption").textContent = imgs[i].dataset.cap;
  fig.querySelector(".pt-count").textContent = `${i + 1} / ${imgs.length}`;
});

function openProto(html) {
  closeProto(true);
  const o = document.createElement("div");
  o.className = "ct-full";
  o.setAttribute("role", "dialog");
  o.setAttribute("aria-modal", "true");
  o.setAttribute("aria-label", "Interactive prototype");
  const crumbs = document.getElementById("deck-crumbs"), where = document.getElementById("deck-where"), prog = document.getElementById("deck-progress");
  const dots = prog ? [...prog.children].map((b) => `<i class="${b.className}"></i>`).join("") : "";
  const chev = (d) => `<svg viewBox="0 0 24 48" width="14" height="28" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  o.innerHTML = `<div class="ct-top"><span class="ct-home">&larr; Projects</span><ol class="deck-crumbs">${crumbs ? crumbs.innerHTML : ""}</ol><p class="deck-where">${where ? where.innerHTML : ""}</p><button type="button" class="ct-close" aria-label="Close prototype">&times;</button></div><div class="frame ct-frame">${html}</div><div class="ct-bot"><button type="button" class="ct-nav" data-dir="prev" aria-label="Previous slide">${chev("M20 2 4 24l16 22")}</button><div class="ct-dots" aria-hidden="true">${dots}</div><button type="button" class="ct-nav" data-dir="next" aria-label="Next slide">${chev("M4 2l16 22L4 46")}</button></div>`;
  document.body.appendChild(o);
  o.querySelector(".ct-close").focus();
  try { if (!document.fullscreenElement) { const r = document.documentElement.requestFullscreen({ navigationUI: "hide" }); if (r && r.catch) r.catch(() => {}); } } catch (err) {}
}
let ctTimer = null;
function ctShow(fr, to) {
  clearTimeout(ctTimer);
  const list = [...fr.querySelectorAll(".ct-scr")];
  list.forEach((x, k) => x.classList.toggle("on", k === to));
  const cur = list[to];
  if (cur && cur.dataset.auto) {
    ctTimer = setTimeout(() => { if (cur.classList.contains("on") && document.body.contains(cur)) ctShow(fr, Number(cur.dataset.auto)); }, Number(cur.dataset.ms) || 1500);
  }
}
function closeProto(keepFs) {
  clearTimeout(ctTimer);
  document.querySelectorAll(".ct-full").forEach((x) => x.remove());
  if (!keepFs && document.fullscreenElement) { try { const r = document.exitFullscreen(); if (r && r.catch) r.catch(() => {}); } catch (err) {} }
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) closeProto(); });
document.addEventListener("keydown", (e) => {
  if (!document.querySelector(".ct-full")) return;
  e.stopImmediatePropagation();
  if (e.key === "Escape") closeProto();
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    const scr = [...document.querySelectorAll(".ct-full .ct-scr")];
    const cur = scr.findIndex((x) => x.classList.contains("on"));
    const nxt = Math.max(0, Math.min(scr.length - 1, cur + (e.key === "ArrowRight" ? 1 : -1)));
    if (nxt !== cur) ctShow(scr[0].closest(".ct-frame"), nxt);
    e.preventDefault();
  }
}, true);

document.addEventListener("click", (e) => {
  if (e.target.closest(".ct-open")) { openProto(e.target.closest("figure").querySelector(".ct-tpl").innerHTML); return; }
  if (e.target.closest(".ct-close")) { closeProto(); return; }
  { const nb = e.target.closest(".ct-nav"); if (nb) {
    /* stay enlarged: keep the browser in full screen, and reopen the prototype if the next slide has one */
    closeProto(true);
    const t = document.querySelector(nb.dataset.dir === "prev" ? ".deck-prev" : ".deck-next"); if (t) t.click();
    setTimeout(() => { const en = [...document.querySelectorAll(".ct-preview .ct-enlarge")].find((x) => x.offsetParent); if (en) en.click(); }, 500);
    return; } }
  const ctb = e.target.closest(".ct-hot");
  if (ctb) {
    const fr = ctb.closest(".ct-frame");
    const to = Number(ctb.dataset.to);
    ctShow(fr, to);
    return;
  }
  const wk = e.target.closest(".wk-btn");
  if (wk) {
    const root = wk.closest(".wk");
    root.querySelectorAll(".wk-btn").forEach((x) => x.classList.toggle("on", x === wk));
    root.querySelectorAll(".wk-img img").forEach((im, k) => im.classList.toggle("on", k === Number(wk.dataset.i)));
    root.querySelectorAll(".wks-pane").forEach((x, k) => x.classList.toggle("on", k === Number(wk.dataset.i)));
    root.querySelector(".wk-cap").textContent = wk.dataset.cap;
    return;
  }
  const vm = e.target.closest(".vm-btn");
  if (vm) {
    const v = vm.closest(".shot").querySelector("video");
    const t = Number(vm.dataset.t);
    if (!v.getAttribute("src")) v.src = v.dataset.src;
    const go = () => { v.currentTime = t; v.play().catch(() => {}); };
    if (v.readyState >= 1) go(); else v.addEventListener("loadedmetadata", go, { once: true });
    vm.closest(".vmarks").querySelectorAll(".vm-btn").forEach((x) => x.classList.toggle("on", x === vm));
    return;
  }
  const ab = e.target.closest(".ac-btn");
  if (ab) {
    const ac = ab.closest(".ac");
    const pgs = ac.querySelectorAll(".ac-page");
    const n = (Number(ac.dataset.i) + Number(ab.dataset.d) + pgs.length) % pgs.length;
    ac.dataset.i = n;
    pgs.forEach((p, k) => p.classList.toggle("on", k === n));
    ac.querySelector(".ac-count").textContent = `${n + 1} / ${pgs.length}`;
    return;
  }
  const btn = e.target.closest(".cp-btn");
  if (!btn) return;
  const cp = btn.closest(".cp");
  const pairs = cp.querySelectorAll(".cp-pair");
  const i = (Number(cp.dataset.i) + Number(btn.dataset.d) + pairs.length) % pairs.length;
  cp.dataset.i = i;
  pairs.forEach((p, k) => p.classList.toggle("on", k === i));
  cp.querySelector(".cp-title").textContent = pairs[i].dataset.h;
  cp.querySelector(".cp-tl").textContent = pairs[i].dataset.tl;
  cp.querySelector(".cp-tr").textContent = pairs[i].dataset.tr;
  cp.querySelector(".cp-count").textContent = `${i + 1} / ${pairs.length}`;
});

/* landing screen: enlarge to full screen, like the prototype */
(() => {
  const b = document.getElementById("deck-fs");
  if (!b) return;
  b.addEventListener("click", () => {
    try {
      if (document.fullscreenElement) { const r = document.exitFullscreen(); if (r && r.catch) r.catch(() => {}); }
      else { const r = document.documentElement.requestFullscreen({ navigationUI: "hide" }); if (r && r.catch) r.catch(() => {}); }
    } catch (err) {}
  });
  document.addEventListener("fullscreenchange", () => document.body.classList.toggle("is-fs", !!document.fullscreenElement));
})();
