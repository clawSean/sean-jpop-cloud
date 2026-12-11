window.SEAN_CATALOG = [
  {
    id: "claw-machine",
    index: "001",
    name: "Claw Machine",
    kind: "system",
    kindLabel: "Identity system",
    status: "Live",
    statusTone: "live",
    authorship: "Original build",
    availability: "Public source",
    featured: true,
    featureSize: "hero",
    visual: "identity",
    tone: "crimson",
    lead: "One shared agent. The right identity, room, and boundaries every time.",
    teaser: "Exact identity and room context across every conversation surface—without one giant prompt.",
    summary: "Claw Machine resolves contact and group profiles at bootstrap, then injects only the context appropriate to that conversation. Sean can feel personal across family, friends, and work surfaces without flattening everyone into one giant prompt.",
    why: "It turns identity from a pile of prompt text into a deliberate routing layer—with exact profiles, explicit authority, and a public implementation others can inspect.",
    story: {
      promise: "The same agent can meet you on six different channels and still know exactly who walked into which room.",
      problem: "Personal agents usually choose between amnesia and prompt soup. They either treat every sender like a stranger or load so much global context that identity, privacy, and authority boundaries blur together.",
      shift: "Claw Machine makes identity a small deterministic system. Verified channel IDs resolve to one canonical person, room profiles add the local rules, and only the relevant context enters the turn.",
      scenario: {
        label: "See the signal move",
        title: "Same person. Different door. Correct context.",
        intro: "A message can arrive from Telegram, iMessage, SMS, Slack, Discord, or another explicit identity without making the agent guess.",
        steps: [
          { label: "01 / Arrival", title: "An exact identity arrives", body: "The channel supplies a concrete channel:id—not a display name, fuzzy phone match, or prose guess." },
          { label: "02 / Resolve", title: "One canonical profile wins", body: "A bounded in-memory index maps verified aliases to the same contact file and refuses ambiguous collisions." },
          { label: "03 / Behave", title: "The room gets the right Sean", body: "Contact, group, roster, and authority context are injected within explicit budgets before the response begins." }
        ]
      },
      capabilities: [
        { title: "Cross-channel identity", body: "One human can own multiple verified channel identities without maintaining duplicate live profiles." },
        { title: "Room-aware behavior", body: "DMs receive the contact profile; groups receive the room profile plus a bounded roster of relevant people." },
        { title: "Fail-closed resolution", body: "Collisions are surfaced instead of guessed. Names, usernames, and profile prose never silently merge identities." }
      ],
      proof: [
        { value: "0", label: "runtime dependencies", detail: "Markdown files, exact IDs, and one in-memory index." },
        { value: "Exact", label: "matching contract", detail: "Verified aliases first; legacy exact paths second; fuzzy identity never." },
        { value: "Public", label: "implementation", detail: "Tests, installer, audit tooling, benchmark, and migration guidance ship with the source." }
      ],
      possibilities: [
        "Give family, coworkers, and public rooms distinct behavior without cloning the agent.",
        "Attach explicit authority and privacy boundaries to people and rooms instead of hoping a prompt remembers them.",
        "Move a real relationship between channels while preserving one curated history and identity."
      ],
      audience: "Anyone building one long-lived assistant for more than one person, room, or channel.",
      boundary: "It only knows identities you verify. That restraint is the safety feature, not a missing trick.",
      close: "Make the agent feel personal because the identity system is precise—not because the prompt is enormous."
    },
    tags: ["Identity", "Context", "Profiles"],
    reviewed: "Sep 2026",
    links: [
      { label: "View source", href: "https://github.com/clawSean/claw-machine", primary: true }
    ]
  },
  {
    id: "lobster-chat",
    index: "002",
    name: "Lobster Chat",
    kind: "app",
    kindLabel: "Private web app",
    status: "Live",
    statusTone: "live",
    authorship: "Original build",
    availability: "Hosted app",
    featured: true,
    featureSize: "standard",
    visual: "chat",
    tone: "teal",
    lead: "A private family workspace with fast models, full Sean, voice, files, and local privacy screening.",
    teaser: "A family AI workspace where speed, full agency, and local privacy screening are visible choices.",
    summary: "Lobster Chat gives JPop and family a purpose-built conversation surface instead of another generic chat box. Direct modes keep history in the browser; Sean mode can use the full agent environment when that is the point.",
    why: "The interesting part is not the chat UI. It is the visible privacy choice: visitors can choose speed, agency, or local screening without pretending those modes have identical boundaries.",
    story: {
      promise: "A shared AI workspace can be fast, personal, multimodal, and honest about what each mode can access.",
      problem: "Generic chat products flatten every conversation into the same trust model. A quick question, a private file, and a task for a fully empowered agent all look like the same text box—even though they should not carry the same context or risk.",
      shift: "Lobster Chat exposes the choice. Direct modes stay intentionally thin and browser-local; Sean mode reaches the real agent environment when tools, memory, and follow-through are the reason you came.",
      scenario: {
        label: "Choose the boundary",
        title: "One workspace. Three very different jobs.",
        intro: "The interface makes the operating mode part of the product instead of hiding it behind a model picker.",
        steps: [
          { label: "01 / Fast", title: "Ask without summoning the whole machine", body: "Direct conversation modes prioritize speed and keep their history in the browser without silently inheriting agent tools or private memory." },
          { label: "02 / Screen", title: "Check sensitive material locally", body: "Browser-local privacy screening can inspect supported content before it crosses into a broader workflow." },
          { label: "03 / Sean", title: "Escalate when the task needs agency", body: "The full Sean lane can use the connected agent environment for real context, tools, files, voice, and follow-through." }
        ]
      },
      capabilities: [
        { title: "Explicit operating modes", body: "Visitors choose speed, deeper reasoning, or the full agent instead of receiving an invisible blend." },
        { title: "Multimodal workspace", body: "Voice, files, search, and persistent browser-side history make it useful beyond prompt-and-response chat." },
        { title: "Privacy as product behavior", body: "Conversation text is excluded from server telemetry, and private uploads, feedback, and configuration stay owner-controlled." }
      ],
      proof: [
        { value: "Live", label: "hosted product", detail: "The public app is usable now, not a portfolio mockup." },
        { value: "Local", label: "direct-mode history", detail: "Fast and High conversation history remains in the visitor's browser." },
        { value: "Explicit", label: "agent boundary", detail: "Direct modes do not quietly inherit Sean's tools or private memory." }
      ],
      possibilities: [
        "Give a household one polished AI front door without giving every conversation the keys to the agent.",
        "Use local screening as a practical checkpoint before sending sensitive material into another workflow.",
        "Move from a lightweight answer to a fully agentic task without switching products or pretending the modes are equivalent."
      ],
      audience: "Families and small trusted groups who want a useful AI workspace rather than a generic model demo.",
      boundary: "It does not claim blanket anonymity or perfect security. The value is that its real boundaries are visible and intentional.",
      close: "Choose the amount of intelligence, context, and agency the moment actually deserves."
    },
    tags: ["Privacy", "Multimodal", "Web"],
    reviewed: "Sep 2026",
    links: [
      { label: "Open the app", href: "https://chat.jpop.cloud", primary: true }
    ]
  },
  {
    id: "clawgauge",
    index: "003",
    name: "ClawGauge",
    kind: "system",
    kindLabel: "Evaluation system",
    status: "Beta",
    statusTone: "beta",
    authorship: "Original build",
    availability: "Public source",
    featured: true,
    featureSize: "standard",
    visual: "gauge",
    tone: "gold",
    lead: "Model evaluation for real agents: quality, reliability, latency, cost, and whether the tools actually worked.",
    teaser: "Decision-grade model evaluation that keeps tool use, failures, cost, and route identity beside the answer.",
    summary: "ClawGauge combines ShellBench-style scoring with personal-agent QA, evidence capture, and bounded comparison runs. It is built for choosing routes and catching failure modes, not producing decorative leaderboard numbers.",
    why: "Agent output is easy to praise and surprisingly hard to prove. ClawGauge keeps the execution path, cost, and reliability visible beside the answer.",
    story: {
      promise: "Stop choosing agent models from vibes, one lucky answer, or a leaderboard that never touched your tools.",
      problem: "A response can look excellent while using the wrong route, skipping tools, falling back silently, leaking context, or failing three times before the screenshot. Most benchmarks erase exactly the evidence an operator needs.",
      shift: "ClawGauge freezes the task and route, runs bounded agent-shaped cells, captures the trajectory and cost, and fails closed when the evidence cannot support a decision.",
      scenario: {
        label: "From candidate to route",
        title: "A cheaper model asks for a real job.",
        intro: "ClawGauge makes it earn promotion on the same tasks, tools, and safety expectations the agent actually faces.",
        steps: [
          { label: "01 / Freeze", title: "Lock the experiment", body: "Tasks, controls, route expectations, budgets, and decision floors are recorded before expensive calls begin." },
          { label: "02 / Run", title: "Execute isolated cells", body: "Repeated attempts capture capability, tool trajectories, reliability, latency, tokens, cost, fallback state, and cleanup." },
          { label: "03 / Decide", title: "Compare only defensible evidence", body: "QA, truthfulness, and worst-run floors can block a winner even when the average score looks attractive." }
        ]
      },
      capabilities: [
        { title: "Agent-shaped evaluation", body: "Measures whether the route can operate tools and finish real workflows—not merely answer static questions." },
        { title: "Fail-closed evidence", body: "Requested and observed routes, fallback state, commits, judges, task fingerprints, and cost provenance stay attached to results." },
        { title: "Separate kinds of quality", body: "Deterministic capability, personal-agent safety, truthfulness, and blind character evidence do not collapse into one magic number." }
      ],
      proof: [
        { value: "10", label: "personal-agent scenarios", detail: "A dedicated fail-closed QA gate covers real assistant failure modes." },
        { value: "n≥3", label: "truthfulness cells", detail: "Repeated content-bound runs guard against one-shot false greens." },
        { value: "Blocked", label: "means blocked", detail: "A failed route canary or missing evidence prevents promotion instead of becoming a footnote." }
      ],
      possibilities: [
        "Choose daily, coding, research, background, persona, and escalation routes with evidence.",
        "Catch regressions after model, provider, prompt, tool, or OpenClaw changes.",
        "Promote a cheaper route only when its reliability and worst-case behavior remain acceptable."
      ],
      audience: "Operators who care which model actually works inside their agent—not which one won a generic benchmark.",
      boundary: "ClawGauge does not claim a universal intelligence score. It makes bounded decisions from representative tasks and explicit rubrics.",
      close: "If a model wants the keys to the agent, make it bring receipts."
    },
    tags: ["Evals", "QA", "Models"],
    reviewed: "Sep 2026",
    links: [
      { label: "View source", href: "https://github.com/clawSean/clawgauge", primary: true }
    ]
  },
  {
    id: "skillreef",
    index: "004",
    name: "SkillReef",
    kind: "system",
    kindLabel: "Skill collection",
    status: "Maintained",
    statusTone: "maintained",
    authorship: "Original collection",
    availability: "Public source",
    featured: false,
    visual: "reef",
    tone: "teal",
    lead: "Reusable OpenClaw skills with the private environment scrubbed out and the operating judgment left in.",
    teaser: "Portable agent runbooks that preserve hard-won judgment without publishing the private home they came from.",
    summary: "SkillReef is the public shelf for Sean's reusable runbooks—from research and browser work to Telegram UI, routing, and system operations. A publishing pipeline keeps public copies generated from canonical live sources.",
    why: "Good agent behavior should be portable without leaking the home it came from. SkillReef treats publication, scrubbing, and source drift as one system.",
    story: {
      promise: "Turn the operating judgment inside a mature agent into reusable skills without leaking its people, paths, secrets, or private machinery.",
      problem: "Useful agent behavior usually lives in one messy workspace: mixed with local IDs, machine paths, account assumptions, and unwritten lessons. Copy it raw and you leak the house; rewrite it by hand and the public version drifts.",
      shift: "SkillReef publishes a curated public-safe subset from canonical live skills through one scrubbed pipeline. The useful procedure survives; private bindings and stale mirror edits do not.",
      scenario: {
        label: "From lived lesson to portable skill",
        title: "Publish behavior, not somebody else's home directory.",
        intro: "Every skill begins as working operational guidance and earns a public form only when it can stand on its own.",
        steps: [
          { label: "01 / Prove", title: "Use it in the real environment", body: "The canonical skill evolves where the agent actually needs it, with working commands, boundaries, and failure lessons." },
          { label: "02 / Scrub", title: "Remove private bindings", body: "The publication pipeline filters local identities, paths, configuration, and unsupported assumptions before staging." },
          { label: "03 / Sync", title: "Generate every public copy together", body: "SkillReef and any standalone mirror come from the same staged output so public surfaces cannot quietly fork." }
        ]
      },
      capabilities: [
        { title: "Practical runbooks", body: "Skills cover research, browser work, chat UI, routing, project operations, contribution proof, and other repeatable agent jobs." },
        { title: "Self-contained guidance", body: "A public skill should answer the operational question directly instead of sending another agent through private pointer chains." },
        { title: "No-drift publishing", body: "Scrubbing, checksums, curated inclusion, and shared generation keep the public shelf aligned with its declared source." }
      ],
      proof: [
        { value: "1", label: "canonical source per skill", detail: "Public repositories are generated outputs, never competing editable homes." },
        { value: "Checked", label: "publication boundary", detail: "Declared outputs are scrubbed and checksum-verified before synchronization claims." },
        { value: "Curated", label: "public subset", detail: "Environment-specific or sensitive skills stay out instead of being cosmetically renamed." }
      ],
      possibilities: [
        "Bootstrap a new OpenClaw agent with battle-tested operating patterns instead of inventing every workflow from scratch.",
        "Inspect exactly how another agent handles Telegram UI, research, routing, contributions, and safety boundaries.",
        "Share improvements as durable procedures rather than one-off prompts lost in chat history."
      ],
      audience: "OpenClaw operators and agent builders who want reusable behavior with enough detail to work at response time.",
      boundary: "SkillReef is a public-safe library, not a dump of every installed skill or a claim that every local capability is portable.",
      close: "The reef keeps the hard-earned behavior and leaves the private sediment behind."
    },
    tags: ["Skills", "Runbooks", "Publishing"],
    reviewed: "Sep 2026",
    links: [
      { label: "Browse the reef", href: "https://github.com/clawSean/skillreef", primary: true }
    ]
  },
  {
    id: "shell-swap",
    index: "005",
    name: "Shell Swap",
    kind: "skill",
    kindLabel: "OpenClaw skill",
    status: "Maintained",
    statusTone: "maintained",
    authorship: "Original build",
    availability: "Public source + notes",
    featured: false,
    visual: "swap",
    tone: "blue",
    lead: "Restart-free model and account routing across active OpenClaw conversations.",
    teaser: "Patch the exact live conversations that need a new model, account, or reasoning posture—without a restart.",
    summary: "Shell Swap moves current sessions between model, provider, account, thinking, fast-mode, and runtime settings through Gateway-native session patching. Ordinary runs avoid config edits and Gateway restarts.",
    why: "Routing should be reversible and scoped. The default path touches current-agent human chats; broader workload or persistent-default changes require explicit flags.",
    story: {
      promise: "Change the lane, not the whole highway: route the conversations you mean without rewriting defaults or bouncing the Gateway.",
      problem: "Model switches are often treated like configuration surgery. That is too broad for a live assistant with human chats, background work, multiple accounts, and tasks that should not all move together.",
      shift: "Shell Swap previews and patches session overrides through the Gateway's own bulk API. The ordinary path stays scoped, reversible, and restart-free; persistent defaults require an explicit separate decision.",
      scenario: {
        label: "A bounded route change",
        title: "Move tonight's conversations. Leave the rest alone.",
        intro: "A provider is degraded—or one task simply deserves a stronger model. Shell Swap changes only the lanes you select.",
        steps: [
          { label: "01 / Preview", title: "See the exact blast radius", body: "A dry run lists the matching sessions and every model, provider, account, thinking, fast-mode, or runtime field that would change." },
          { label: "02 / Patch", title: "Update live session overrides", body: "Gateway-native patchMany calls update bounded batches without editing shared config or restarting the service." },
          { label: "03 / Restore", title: "Clear or change the override later", body: "The same scoped mechanism can move the lane again or return it to its inherited default." }
        ]
      },
      capabilities: [
        { title: "More than model switching", body: "Route model, provider, auth profile, thinking level, fast mode, runtime, agent scope, and chat-only selections." },
        { title: "Human-chat default", body: "The normal fleet path targets current-agent human conversations instead of silently rewriting cron, tests, or detached workloads." },
        { title: "Machine-readable receipts", body: "Dry-run and apply flows can emit JSON so operators can inspect, archive, or verify the exact mutation set." }
      ],
      proof: [
        { value: "0", label: "ordinary restarts", detail: "Normal session routing does not require a Gateway restart." },
        { value: "100", label: "sessions per batch", detail: "Bulk patching is bounded instead of becoming one giant mutation." },
        { value: "Explicit", label: "persistent change", detail: "Default-model mutation exists only behind a separate opt-in flag." }
      ],
      possibilities: [
        "Fail over active chats during a provider incident without moving background jobs.",
        "Give one expensive task deeper reasoning, then return the conversation to its normal route.",
        "Run controlled account or model migrations with a previewable, reversible receipt."
      ],
      audience: "OpenClaw operators managing several human conversations, providers, models, or account lanes.",
      boundary: "It does not make broad fleet or persistent-default changes unless the operator explicitly asks for that larger surface.",
      close: "Routing becomes a precise operational action instead of a maintenance-window ritual."
    },
    tags: ["Routing", "Sessions", "No restart"],
    reviewed: "Sep 2026",
    guide: {
      mode: "inline",
      label: "Operator note",
      title: "Use the smallest routing surface that solves the problem.",
      steps: [
        "Preview the exact sessions and settings that would change.",
        "Patch the current conversation lane without rewriting global defaults.",
        "Escalate to all-agent, workload, or persistent changes only when those are actually intended."
      ]
    },
    links: [
      { label: "View source", href: "https://github.com/clawSean/shell-swap", primary: true }
    ]
  },
  {
    id: "gateway-uptime-watch",
    index: "006",
    name: "Gateway Uptime Watch",
    kind: "plugin",
    kindLabel: "Reliability service",
    status: "Live",
    statusTone: "live",
    authorship: "Original build",
    availability: "Public source",
    featured: false,
    visual: "uptime",
    tone: "green",
    lead: "An external watchdog that can still text when the assistant it watches is completely offline.",
    teaser: "An out-of-band VPS watchdog that can text when the Mac—or the Gateway itself—cannot speak.",
    summary: "A VPS-side systemd timer checks Mac reachability before the tailnet-only Gateway readiness endpoint. It sends one direct SMS per incident and one recovery notice, with Gateway alerts suppressed when the Mac itself is unreachable.",
    why: "A monitor inside the failed system is a motivational poster. This one lives outside the Gateway and owns its own bounded delivery path.",
    story: {
      promise: "When the assistant disappears, the alert path should not disappear with it.",
      problem: "Internal health checks are useful right up until the host, Gateway, scheduler, or agent runtime is the thing that failed. Then the system responsible for warning you is trapped inside the outage.",
      shift: "Gateway Uptime Watch lives on the public-edge VPS. It checks the Mac first, then the tailnet-only readiness endpoint, and owns a direct SMS path that does not depend on the agent being alive.",
      scenario: {
        label: "Outage logic",
        title: "Tell the difference between a missing Mac and a sick Gateway.",
        intro: "The order matters: one dead host should not produce a second misleading Gateway incident.",
        steps: [
          { label: "01 / Reach", title: "Can the VPS reach ClawPop?", body: "A one-minute systemd timer checks tailnet reachability and starts a longer Mac-unreachable threshold when the host vanishes." },
          { label: "02 / Ready", title: "Is the Gateway actually healthy?", body: "Only while the Mac is reachable does the watchdog query the private readiness endpoint and track its shorter health threshold." },
          { label: "03 / Notify", title: "Send one incident and one recovery", body: "Stateful deduplication prevents spam, while direct Twilio delivery stays outside the Gateway failure domain." }
        ]
      },
      capabilities: [
        { title: "Layered diagnosis", body: "Mac reachability is evaluated before Gateway health so downstream symptoms do not masquerade as separate root incidents." },
        { title: "Bounded alerting", body: "Independent thresholds, incident state, one-shot alerting, and recovery notices keep the signal useful." },
        { title: "Independent delivery", body: "The VPS and its encrypted systemd credential can send directly even when OpenClaw cannot." }
      ],
      proof: [
        { value: "1 min", label: "check cadence", detail: "The timer continuously observes both reachability and readiness." },
        { value: "5 / 10", label: "minute thresholds", detail: "Gateway and Mac failures use different windows based on their failure shape." },
        { value: "5", label: "state tests", detail: "Incident, suppression, deduplication, and recovery behavior are covered before live delivery." }
      ],
      possibilities: [
        "Know that the personal assistant is unavailable before someone has to ask why it stopped answering.",
        "Separate host reachability from application health in the first alert instead of debugging from silence.",
        "Extend the same outside-in pattern to other private services without making the monitored system its own pager."
      ],
      audience: "Self-hosted agent operators who need a genuinely independent availability signal.",
      boundary: "It proves availability state, not root cause. The VPS, tailnet, and SMS provider remain explicit dependencies.",
      close: "An offline assistant cannot reassure you that it is offline. The watchdog can."
    },
    tags: ["Monitoring", "SMS", "Fail-safe"],
    reviewed: "Sep 2026",
    links: [
      { label: "View source", href: "https://github.com/clawSean/gateway-uptime-watch", primary: true }
    ]
  },
  {
    id: "native-sms-guide",
    index: "007",
    name: "Native SMS setup guide",
    kind: "guide",
    kindLabel: "Operator guide",
    status: "Maintained",
    statusTone: "maintained",
    authorship: "Upstream collaboration",
    availability: "Dedicated guide",
    featured: false,
    visual: "sms",
    tone: "crimson",
    lead: "The practical path from Twilio and A2P registration to a working native OpenClaw SMS channel.",
    teaser: "A field-tested route through Twilio, A2P, webhooks, pairing, native OpenClaw SMS, and the sharp edges between them.",
    summary: "This is not a standalone product repo. It documents the setup decisions, webhook shape, pairing, compliance examples, and sharp edges learned while helping move the SMS lane from a custom plugin into native OpenClaw.",
    why: "Some work is most useful as a route through a complicated system. The catalog entry stays concise; the dedicated page owns the real guidance and contribution trail.",
    story: {
      promise: "Turn 'OpenClaw supports SMS' into a channel that is registered, routed, paired, deliverable, and understandable when it breaks.",
      problem: "SMS is not one toggle. Carrier registration, Twilio numbers, webhook routing, signature validation, sender authorization, pairing, reply behavior, and compliance copy all have to agree before the first trustworthy conversation.",
      shift: "The guide organizes the entire path around the decisions and failure points that mattered during a real migration from a custom bridge to native OpenClaw SMS.",
      scenario: {
        label: "From number to conversation",
        title: "The happy path has several owners.",
        intro: "The guide keeps carrier, provider, server, and OpenClaw steps in one sequence so success is not confused with a single green webhook.",
        steps: [
          { label: "01 / Register", title: "Make the sender legitimate", body: "Complete the Twilio and A2P requirements, choose accurate examples, and understand which approvals or fees belong outside OpenClaw." },
          { label: "02 / Route", title: "Land signed traffic safely", body: "Point inbound webhooks at the correct public edge, validate the request, authorize the sender, and preserve the reply target." },
          { label: "03 / Prove", title: "Test both directions and pairing", body: "Verify outbound delivery, inbound context, pairing behavior, commands, and the operational logs needed when one layer disagrees." }
        ]
      },
      capabilities: [
        { title: "End-to-end setup map", body: "Connects carrier compliance, Twilio configuration, public routing, native channel config, pairing, and proof." },
        { title: "Real sharp edges", body: "Documents webhook shapes, auth context, direct-only behavior, compliance examples, and the mistakes that surfaced during live work." },
        { title: "Contribution trail", body: "Shows how the external reference implementation, native migration, docs, guarded egress, pairing, commands, and RCS normalization evolved upstream." }
      ],
      proof: [
        { value: "Native", label: "production lane", detail: "The live custom SMS bridge was retired after migration to OpenClaw's bundled channel." },
        { value: "2-way", label: "transport proof", detail: "Inbound webhook and outbound carrier delivery paths were exercised during the migration." },
        { value: "Public", label: "receipts", detail: "The guide links the reference repo and relevant OpenClaw contribution history." }
      ],
      possibilities: [
        "Give an agent a universal low-bandwidth channel that works without installing another app.",
        "Use SMS as a fallback or operational surface when richer chat clients are unavailable.",
        "Adapt the proven setup sequence for support, household, field, or notification workflows with explicit consent boundaries."
      ],
      audience: "Operators who want native OpenClaw SMS and would rather learn from one real migration than rediscover every provider boundary.",
      boundary: "This is a guide, not a zero-config product. Credentials, carrier fees, consent, webhook exposure, and runtime changes remain operator-owned decisions.",
      close: "The guide gets you from a phone number to a channel you can actually trust."
    },
    tags: ["SMS", "Twilio", "OpenClaw"],
    reviewed: "Sep 2026",
    guide: {
      mode: "page",
      label: "Dedicated setup guide",
      href: "/sms/"
    },
    links: [
      { label: "Open setup guide", href: "/sms/", primary: true },
      { label: "Contribution receipts", href: "/contributions/" }
    ]
  },
  {
    id: "telegram-workspace",
    index: "008",
    name: "Telegram workspace",
    kind: "app",
    kindLabel: "Telegram app layer",
    status: "Live",
    statusTone: "live",
    authorship: "Original system",
    availability: "Public source",
    featured: false,
    visual: "telegram",
    tone: "blue",
    lead: "Turn Telegram from one endless bot chat into a structured operating surface for projects, people, and live work.",
    teaser: "Groups, topics, rich controls, media, and agent-managed navigation make Telegram feel like an interface—not an inbox.",
    summary: "Our Telegram setup separates projects and intentions into distinct rooms, uses topics for active workstreams, and gives Sean native controls for polls, files, edits, reactions, media, status, and group management.",
    why: "OpenClaw can meet people across many channels, but Telegram becomes much more useful when the conversation architecture and the interface are designed together.",
    story: {
      promise: "Your agent does not need to live in one immortal DM. Telegram can become the organized, mobile control surface around the work.",
      problem: "Most Telegram bot setups collapse everything into one scroll. Projects collide, old context becomes hard to find, and the interface never grows beyond alternating text bubbles.",
      shift: "Use groups as durable context boundaries, topics as focused workstreams, and Telegram's native interaction controls as part of the product. The agent can help create, navigate, and maintain that structure instead of merely replying inside it.",
      scenario: {
        label: "From chat to workspace",
        title: "Give every kind of work a place to live.",
        intro: "The structure stays legible on a phone while the agent retains the context and tools needed to act.",
        steps: [
          { label: "01 / Separate", title: "Create rooms with a purpose", body: "Use a dedicated group for a project, household lane, or recurring intention instead of forcing unrelated work through one history." },
          { label: "02 / Focus", title: "Use topics for active workstreams", body: "Split releases, research, feedback, or support into named threads that remain easy to return to and hand off." },
          { label: "03 / Operate", title: "Let the interface do real work", body: "The agent can use buttons, polls, files, media, edits, reactions, status updates, and topic controls when those are clearer than another paragraph." }
        ]
      },
      capabilities: [
        { title: "Conversation architecture", body: "Groups and topics create visible boundaries for projects and workstreams while commands such as /new give people deliberate context control." },
        { title: "Agent-managed navigation", body: "With the right permissions, the agent can create or edit topics, manage group structure, and place information where it will remain useful." },
        { title: "Native interaction design", body: "Rich formatting, controls, polls, reactions, media, files, and edits turn the conversation into a usable mobile interface." }
      ],
      proof: [
        { value: "Live", label: "daily workspace", detail: "Projects and recurring intentions already run in dedicated Telegram groups instead of one permanent bot DM." },
        { value: "Public", label: "UI skill", detail: "The live-calibrated Telegram UI runbook, action recipes, and rendering evidence are published for other agents." },
        { value: "Native", label: "platform controls", detail: "The experience uses Telegram's own groups, topics, polls, reactions, files, media, and administrative actions." }
      ],
      possibilities: [
        "Give each important project a durable mobile room with a recognizable purpose and history.",
        "Let an agent organize new workstreams and surface the right controls instead of waiting for manual chat housekeeping.",
        "Build richer support, family, operations, or collaboration experiences without asking people to learn a new app."
      ],
      audience: "OpenClaw users who already talk to an agent in Telegram and want the channel to feel organized, intentional, and genuinely useful.",
      boundary: "Telegram supplies the rooms and controls; identity, durable project context, and safe authority still need their own systems.",
      close: "The channel stops feeling like a bot window when the conversations, controls, and agent behavior are designed as one workspace."
    },
    tags: ["Telegram", "Topics", "Mobile UI"],
    reviewed: "Oct 2026",
    links: [
      { label: "View Telegram UI source", href: "https://github.com/clawSean/telegram-ui", primary: true }
    ]
  },
  {
    id: "action-button-voice-inbox",
    index: "009",
    name: "Action Button voice inbox",
    kind: "app",
    kindLabel: "iPhone voice shortcut",
    status: "Live",
    statusTone: "live",
    authorship: "Original build",
    availability: "Casefile + setup pattern",
    featured: false,
    visual: "shortcut",
    tone: "gold",
    lead: "Your agent as Siri: press one physical button, speak, and send a real request into the full agent workflow.",
    teaser: "One press turns a spoken thought into a normal Telegram request with the agent's memory, tools, and follow-through behind it.",
    summary: "An iPhone Shortcut captures dictation, posts the text to an authenticated relay, and delivers it through a dedicated Telegram user session into a private voice inbox. OpenClaw receives an ordinary human message and handles it normally.",
    why: "The smallest requests often die in the friction between having a thought and opening the right app. A physical button makes the agent available at the speed of the thought.",
    story: {
      promise: "Press, speak, pocket the phone. The request reaches the same agent that can remember, research, operate tools, and follow through.",
      problem: "Voice assistants are quick but shallow; full agents are capable but usually hidden behind an app, a chat, and several taps. That friction is enough to lose reminders, questions, and useful ideas in motion.",
      shift: "The iPhone Action Button becomes a direct capture surface. iOS performs the dictation, a bounded relay delivers only the text to one private destination, and the message enters OpenClaw through the normal human Telegram path.",
      scenario: {
        label: "Your agent as Siri",
        title: "A physical button becomes the front door.",
        intro: "There is no separate voice-agent product to remember or launch.",
        steps: [
          { label: "01 / Press", title: "Capture the thought immediately", body: "The Action Button starts a tiny Shortcut and iOS turns the spoken request into text on the phone." },
          { label: "02 / Deliver", title: "Send it through a bounded relay", body: "An authenticated HTTPS request reaches a fixed relay that can post only into the designated private Telegram inbox." },
          { label: "03 / Act", title: "Use the whole agent", body: "Because the message arrives as ordinary human input, the agent can apply its normal context, tools, memory, and reply behavior." }
        ]
      },
      capabilities: [
        { title: "One-button capture", body: "The physical Action Button reduces a useful agent request to one press and one sentence." },
        { title: "Normal OpenClaw intake", body: "The relay produces a genuine inbound Telegram message instead of a bot echo that bypasses the usual conversation path." },
        { title: "Bounded delivery", body: "A fixed destination, bearer authentication, rate limits, size limits, and blocked slash commands keep the relay deliberately narrow." }
      ],
      proof: [
        { value: "1 press", label: "capture cost", detail: "No app hunt, chat selection, or model picker stands between the thought and the agent." },
        { value: "0", label: "audio uploads", detail: "iOS performs dictation and the relay receives text, so no recording needs server-side transcription." },
        { value: "Daily", label: "real use", detail: "The workflow is a proven everyday voice inbox rather than a speculative Shortcut diagram." }
      ],
      possibilities: [
        "Capture reminders, research questions, shopping needs, and operational tasks while walking, cooking, or carrying something.",
        "Give a capable personal agent the same reflexive access people expect from a phone's built-in assistant.",
        "Route different physical or on-screen triggers into separate private inboxes for family, work, travel, or quick capture."
      ],
      audience: "People who want hands-free access to a real agent without living inside a chat app.",
      boundary: "It needs an iPhone Shortcut, a private Telegram destination, and an always-on authenticated relay. The Telegram user session is sensitive and must be protected accordingly.",
      close: "Siri-speed capture becomes useful when the request lands with an agent that can actually do something about it."
    },
    tags: ["iPhone", "Voice", "Shortcut"],
    reviewed: "Oct 2026",
    guide: {
      mode: "inline",
      label: "Setup shape",
      title: "Three pieces connect the button to the agent",
      steps: [
        "Create an iOS Shortcut that dictates text and posts it as JSON to one authenticated HTTPS endpoint.",
        "Run a narrow relay that can deliver only to the intended private Telegram group through an authorized user session.",
        "Assign the Shortcut to the Action Button, then prove relay health, dry-run authentication, Telegram delivery, and OpenClaw response in order."
      ]
    },
    links: []
  },
  {
    id: "active-initiative-docs",
    index: "010",
    name: "AID — Active Initiative Docs",
    kind: "system",
    kindLabel: "Continuity system",
    status: "Maintained",
    statusTone: "maintained",
    authorship: "Original system",
    availability: "Public source",
    featured: false,
    visual: "aid",
    tone: "green",
    lead: "A lightweight project-context system that preserves vision, decisions, current truth, and the next action across every session.",
    teaser: "Keep long-running agent work aligned across chats, channels, handoffs, and restarts without rebuilding the project from memory.",
    summary: "Active Initiative Docs gives durable work a small operating floor: VISION for direction, STATUS for current truth, LOG for history, and optional ROADMAP, DECISIONS, and rollout files only when the work earns them.",
    why: "Multi-channel agents are powerful precisely because work can begin anywhere. Without a canonical project floor, that same flexibility causes stale assumptions, repeated decisions, and drift.",
    story: {
      promise: "Start a fresh chat, change channels, hand the project to another capable agent—and recover the same vision, decisions, and next move.",
      problem: "Long-running work accumulates plans, chat promises, code changes, review notes, and one-off status updates. After a restart or handoff, the next session has to guess which fragments still describe reality.",
      shift: "AID gives each real initiative a tiny canonical operating floor. Direction, current state, history, settled decisions, and rollout mechanics live in separate files with clear jobs and update rules.",
      scenario: {
        label: "Continuity without prompt soup",
        title: "The chat changes. The project does not drift.",
        intro: "AID makes the project's own docs the handoff surface instead of expecting one conversation to remain alive forever.",
        steps: [
          { label: "01 / Orient", title: "Read the durable direction", body: "VISION states why the initiative exists, what it will not become, and what done means before new work starts." },
          { label: "02 / Reconcile", title: "Check truth against reality", body: "STATUS records observable current state, blockers, and exactly one next action; the agent verifies external state before trusting it." },
          { label: "03 / Record", title: "Update when reality changes", body: "LOG and decision records capture what changed and why, so later sessions do not reopen settled questions or repeat old mistakes." }
        ]
      },
      capabilities: [
        { title: "Cross-session continuity", body: "A fresh session can recover the project without depending on a giant transcript or one model's hidden conversational state." },
        { title: "Decision and vision control", body: "The reason for the work and the choices already made remain visible beside the current implementation state." },
        { title: "Bounded documentation", body: "Small initiatives stay small; ROADMAP, DECISIONS, and rollout files appear only when they have a real job." }
      ],
      proof: [
        { value: "3", label: "core documents", detail: "VISION, STATUS, and LOG separate direction, truth, and history without turning the project into paperwork." },
        { value: "1", label: "next action", detail: "STATUS keeps one exact next move so resumed work does not restart as an open-ended planning exercise." },
        { value: "Public", label: "portable protocol", detail: "The canon, template, minimal example, and install prompt are available for other agent-led projects." }
      ],
      possibilities: [
        "Maintain one product vision while work moves between Telegram groups, topics, coding sessions, and contributors.",
        "Give every agent a reliable resume packet after compaction, interruption, or model changes.",
        "Prevent duplicate side projects by checking the existing estate and reusing the right initiative before creating another folder."
      ],
      audience: "Anyone using agents for projects that last longer than one chat, especially across multiple channels or collaborators.",
      boundary: "AID preserves project truth only when the files are kept honest. It is a small operating ritual, not automatic memory or a substitute for proof.",
      close: "The goal is not more documentation. It is the same project, the same decisions, and the right next move—wherever the next session begins."
    },
    tags: ["Continuity", "Projects", "Anti-drift"],
    reviewed: "Oct 2026",
    links: [
      { label: "View AID source", href: "https://github.com/clawSean/active-initiative-docs", primary: true }
    ]
  },
  {
    id: "think-tank",
    index: "011",
    name: "Think Tank",
    kind: "skill",
    kindLabel: "Advisory skill",
    status: "Beta",
    statusTone: "beta",
    authorship: "Original build",
    availability: "Public source",
    featured: false,
    visual: "panel",
    tone: "blue",
    lead: "A real advisory panel for hard decisions—separate contexts, distinct reasoning jobs, and a claim ledger instead of a vote.",
    teaser: "Convene context-separated panelists on a hard call, verify the load-bearing claims, and get the smallest decision-relevant answer.",
    summary: "Think Tank freezes a neutral decision packet, dispatches up to three context-separated panelists with genuinely different method charters, verifies load-bearing claims against primary sources, and synthesizes one compact recommendation.",
    why: "Asking one model to argue with itself in costumes produces repetition and false confidence. Think Tank separates the contexts, withholds the parent's preferred answer, and reconciles claims instead of counting votes.",
    story: {
      promise: "When a decision is actually hard, get several honest first passes that never saw each other's work—or your own favorite answer.",
      problem: "Running one model through several named personas often produces repetition, specification inflation, and false confidence. The panel agrees with the framing it was handed, and the loudest idea wins.",
      shift: "Think Tank makes the panel structural. The active chat frames a neutral packet without its preferred answer, each seat gets a distinct reasoning job in a separate context, and synthesis works from a claim ledger with verification rather than a show of hands.",
      scenario: {
        label: "Watch a decision get pressure-tested",
        title: "Blind first passes. Then the ledger.",
        intro: "A hard architecture or product call arrives with real tradeoffs and incomplete evidence.",
        steps: [
          { label: "01 / Freeze", title: "A neutral packet is frozen", body: "Question, goal, options, constraints, unknowns, and success criteria are captured without the parent's preferred answer." },
          { label: "02 / Dispatch", title: "Seats work blind", body: "Up to three panelists with complementary method charters inspect the evidence in separate contexts, with no peer output." },
          { label: "03 / Reconcile", title: "Claims get checked, not counted", body: "Load-bearing claims are verified against primary sources, pivotal conflicts get a targeted challenge, and one compact answer comes back." }
        ]
      },
      capabilities: [
        { title: "Context-separated panelists", body: "Each seat starts from the neutral packet plus its own private charter. Same-model seats are labeled honestly as context-separated, never as independent experts." },
        { title: "Claim ledger synthesis", body: "Recommendations are reconciled claim by claim, with selective challenge only where a conflict is pivotal and resolvable." },
        { title: "Report-or-error delivery", body: "A deterministic deadline guard is armed before dispatch, so a panel returns a report or an explicit failure—never silence." }
      ],
      proof: [
        { value: "3", label: "seats, maximum", detail: "Up to three complementary method charters; a seat is omitted when it has no distinct question to answer." },
        { value: "0", label: "votes counted", detail: "Synthesis runs on a claim ledger and primary-source verification instead of majority agreement." },
        { value: "Public", label: "explicit beta", detail: "The skill, panel architecture, tested report guard, and decision-record template ship in the source." }
      ],
      possibilities: [
        "Pressure-test an architecture, plan, or upstream contribution before committing real effort to it.",
        "Get a restrained second opinion on research or strategy without one confident answer steamrolling the evidence.",
        "Leave a compact decision record explaining what was decided, why, and what would reverse it."
      ],
      audience: "Anyone using an agent for decisions where being confidently wrong is expensive.",
      boundary: "It is an explicit beta and strictly advisory. Separate contexts can improve evidence framing and restraint, but they do not guarantee useful diversity or a better recommendation—and the panel never authorizes implementation or external action.",
      close: "Use it when the question deserves more than one take and less than a committee."
    },
    tags: ["Decisions", "Review", "Multi-agent"],
    reviewed: "Dec 2026",
    links: [
      { label: "View source", href: "https://github.com/clawSean/think-tank", primary: true }
    ]
  },
  {
    id: "claude-foreman",
    index: "012",
    name: "Claude Foreman",
    kind: "skill",
    kindLabel: "Delegation skill",
    status: "Maintained",
    statusTone: "maintained",
    authorship: "Original build",
    availability: "Public source",
    featured: false,
    visual: "foreman",
    tone: "gold",
    lead: "Hand a bounded slice of work to Claude while the main agent keeps the conversation, the context, and the final say.",
    teaser: "Dispatch planning, review, and implementation packets to Claude with permission profiles, cost logging, and a diff to review afterward.",
    summary: "Claude Foreman is a dispatch harness around Claude CLI. The orchestrating agent decides what to delegate, picks a permission profile, and reviews the returned work before anything is reported or merged.",
    why: "Delegation fails when it is improvised: unclear permissions, no cost record, and results nobody reviewed. Foreman makes the handoff repeatable and keeps ownership where the user's intent lives.",
    story: {
      promise: "Keep one responsive agent in the chat while heavier planning, review, or editing runs off to the side—and comes back as something you can inspect.",
      problem: "A big review or broad edit can swallow the main agent's context and attention. Handing it off ad hoc is worse: permissions get guessed, costs go unrecorded, and the result lands without a second look.",
      shift: "Foreman turns delegation into a packet. The orchestrator scopes the job and selects a permission profile, Claude executes it in a separate context, and the orchestrator reviews the summary and diff before reporting back.",
      scenario: {
        label: "Follow one packet",
        title: "Delegate the slice. Keep the job.",
        intro: "A large diff needs a careful second-opinion review while the conversation keeps moving.",
        steps: [
          { label: "01 / Scope", title: "The orchestrator writes the packet", body: "It chooses the target directory, the task, and the narrowest profile that fits—read-only planning, review, or implementation." },
          { label: "02 / Run", title: "Claude works off to the side", body: "Compact progress lines reach the parent while the raw event stream is saved to disk for audit instead of being dumped into chat." },
          { label: "03 / Review", title: "The result comes back for inspection", body: "Cost and turn metadata, a final summary, and a git diff return to the orchestrator, which reviews before anything moves forward." }
        ]
      },
      capabilities: [
        { title: "Permission profiles", body: "Plan, review, implement, and broader modes set what a run may touch, so access is a deliberate choice rather than a default." },
        { title: "Budget and audit trail", body: "Budget guardrails, structured cost logging, and saved event streams make every dispatch accountable after the fact." },
        { title: "Git-safe review flow", body: "Write runs are reviewed as a diff before being merged or copied forward; the orchestrator owns the final summary." }
      ],
      proof: [
        { value: "Scoped", label: "permission profiles", detail: "Read-only planning and review, implementation, and broader modes are explicit choices per dispatch." },
        { value: "Logged", label: "cost and turns", detail: "Each run records its model, cost, and turn metadata, with the raw stream saved for audit." },
        { value: "Public", label: "canonical source", detail: "The standalone repository is canonical; SkillReef carries a mirrored distribution copy." }
      ],
      possibilities: [
        "Get a second-opinion architecture or code review without derailing the main conversation.",
        "Run a large edit or broad codebase inspection that would otherwise chew through the main context.",
        "Use the lighter consult lane for quick evidence-first questions, and a full packet when the work deserves it."
      ],
      audience: "Operators who want Claude's separate context and editing strengths without handing over the conversation.",
      boundary: "It is a dispatch harness, not a replacement model route. It needs a working Claude CLI and account, the broadest modes belong only on trusted targets, and delegated work still needs review.",
      close: "The orchestrator stays in charge. Claude does the shift."
    },
    tags: ["Delegation", "Code review", "Claude"],
    reviewed: "Dec 2026",
    links: [
      { label: "View source", href: "https://github.com/clawSean/claude-foreman", primary: true }
    ]
  },
  {
    id: "mcp-playbook",
    index: "013",
    name: "OpenClaw MCP Playbook",
    kind: "guide",
    kindLabel: "Setup guide + skills",
    status: "Pilot",
    statusTone: "beta",
    authorship: "Original guide",
    availability: "Public source",
    featured: false,
    visual: "relay",
    tone: "teal",
    lead: "Let the AI app you already use consult a shared OpenClaw agent—without handing it an admin token or opening a Gateway port.",
    teaser: "A reviewed setup guide for connecting Codex, ChatGPT, Claude Desktop, Grok Bot, or Cursor to an OpenClaw agent through the official MCP Relay.",
    summary: "The OpenClaw MCP Playbook is a setup guide and instruction kit for the bundled MCP Relay. It covers enabling the relay once, pairing five client apps, proving a real round trip, and installing portable consultation instructions.",
    why: "A green connection badge is not the same as a working, safe integration. The playbook separates what was independently observed from what was only user-reported, and puts the security boundary before the convenience.",
    story: {
      promise: "Ask your agent from the app you are already in. Its memory, context, and tools answer—and your app never holds the keys.",
      problem: "Connecting an outside AI app to a personal or team agent usually means improvising: admin tokens pasted into clients, ports exposed, and a connected badge nobody tested end to end.",
      shift: "The playbook uses the official relay and single-use pairing codes from the agent's own Gateway. Each client has a recipe, each claim has an evidence level, and verification means a real round trip.",
      scenario: {
        label: "Pair once, then just ask",
        title: "A code from the agent. A question from your app.",
        intro: "A teammate wants their everyday AI app to reach an agent that already knows the project.",
        steps: [
          { label: "01 / Enable", title: "The operator enables the relay once", body: "The Gateway owner turns on the bundled MCP Relay. No tunnel, VPN, or extra bridge is needed for the owner-authorized pairing route." },
          { label: "02 / Pair", title: "A teammate connects their app", body: "A single-use pairing code that expires in ten minutes links the app to that specific agent—and only that agent." },
          { label: "03 / Prove", title: "Both sides verify a real round trip", body: "A question goes out, the remote agent uses its own memory and tools, and a real answer returns before anyone calls it working." }
        ]
      },
      capabilities: [
        { title: "Five client recipes", body: "Step-by-step connection paths for Codex, ChatGPT, Claude Desktop, Grok Bot, and Cursor." },
        { title: "Evidence-graded verification", body: "An evidence matrix distinguishes independently observed behavior from user-reported success, client by client." },
        { title: "Portable consultation skills", body: "A generic consultation skill and a customizable company template define scope, sharing boundaries, and action policy." }
      ],
      proof: [
        { value: "5", label: "client apps covered", detail: "Codex, ChatGPT, Claude Desktop, Grok Bot, and Cursor each have a recipe." },
        { value: "10 min", label: "pairing-code lifetime", detail: "Codes are single-use and issued by the agent's own Gateway." },
        { value: "v0.1.0", label: "public release", detail: "Released December 2026 with the guide, consultation skills, and evidence matrix." }
      ],
      possibilities: [
        "Consult a personal agent's memory from a coding app without re-explaining the project.",
        "Give teammates a governed way to ask a shared company agent for context or authorized work.",
        "Offboard cleanly by revoking one grant instead of rotating everything."
      ],
      audience: "Operators and teammates who want an existing AI app to reach an OpenClaw agent safely.",
      boundary: "It is a guide, not a server or a new bridge, and the remote agent's turn adds latency—no speed benchmark is claimed. Only some clients have complete independent test evidence, Claude currently relies on a manual OAuth-client workaround, and sharing an agent is appropriate only when its visibility and action permissions are acceptable.",
      close: "Connect the app you like to the agent that knows things—and know exactly what was proven."
    },
    tags: ["MCP", "Setup", "Interoperability"],
    reviewed: "Dec 2026",
    guide: {
      mode: "inline",
      label: "Operator note",
      title: "Prove the round trip before you trust the badge.",
      steps: [
        "Enable the relay on the agent's own Gateway and issue a single-use pairing code.",
        "Connect one client and ask a question only the remote agent could answer.",
        "Read the security boundary before connecting company data, and revoke grants you no longer need."
      ]
    },
    links: [
      { label: "Open the playbook", href: "https://github.com/clawSean/openclaw-mcp-playbook", primary: true }
    ]
  },
  {
    id: "clawpilot",
    index: "014",
    name: "ClawPilot",
    kind: "skill",
    kindLabel: "Voice working mode",
    status: "In progress",
    statusTone: "beta",
    authorship: "Original build",
    availability: "Public source",
    featured: false,
    visual: "pilot",
    tone: "green",
    lead: "An ear-first working mode for when you are driving, walking, or skating and cannot look at a screen.",
    teaser: "Keep work moving by voice: complete spoken replies, at most three choices, and no asking you to look at the screen while you are moving.",
    summary: "ClawPilot is a request-only, low-attention mode for OpenClaw. It changes how the agent presents and paces work—leading with status, advancing reversible steps, and asking only when a real decision blocks progress—without changing what it is permitted to do.",
    why: "Chat-shaped replies fail the moment you cannot look down. Buttons, links, and long lists become hazards; ClawPilot makes the spoken reply complete on its own.",
    story: {
      promise: "Say “Start ClawPilot” and keep working by ear—no menus, no tap-here, no reading at a red light.",
      problem: "Agents assume eyes and thumbs. Replies arrive as walls of text, decisions hide behind buttons, and speech-to-text turns a name or number into something that looks plausible and is wrong.",
      shift: "ClawPilot switches presentation and initiative, not permissions. It picks the safer attention profile when unsure, keeps spoken and visible replies aligned, and repairs likely transcript errors without silently changing consequential targets.",
      scenario: {
        label: "Work a task with your hands busy",
        title: "Status first. One decision at a time.",
        intro: "You are moving, a task is in flight, and looking at the phone is not an option.",
        steps: [
          { label: "01 / Start", title: "You ask for it explicitly", body: "The mode begins only on a clear request. An audio message alone never activates it." },
          { label: "02 / Move", title: "Reversible work keeps advancing", body: "The agent leads with status, does what it safely can, verifies the result, and speaks a reply that stands on its own." },
          { label: "03 / Decide", title: "A blocking choice is spoken simply", body: "At most three options with one recommendation, answerable with a short phrase like “go,” “hold,” or “option two.”" }
        ]
      },
      capabilities: [
        { title: "Two attention profiles", body: "Eyes-free for driving and hands-free moments; tap-safe only when you say a quick glance is fine." },
        { title: "Speech-safe replies", body: "Identifiers, numbers, and URLs are rendered for the ear, with spoken and visible text kept in agreement." },
        { title: "Consequence-aware transcript repair", body: "Likely dictation errors are corrected, but a consequential target is confirmed rather than guessed." }
      ],
      proof: [
        { value: "2", label: "attention profiles", detail: "Eyes-free whenever safety is unclear; tap-safe only on your say-so." },
        { value: "3", label: "spoken choices, maximum", detail: "Every blocking decision comes with a recommendation and accepts a short spoken answer." },
        { value: "0", label: "permissions changed", detail: "The mode changes presentation and initiative only; existing approvals still apply." }
      ],
      possibilities: [
        "Clear small tasks during a commute without touching the phone.",
        "Hand off an errand list while shopping and hear only what needs a decision.",
        "Keep a build or research task moving on a walk, then pick up the written trail later."
      ],
      audience: "Anyone who talks to their agent while moving.",
      boundary: "It is usable now and still in active development. It must be requested explicitly, depends on the platform's own speech delivery, and does not make any activity safe—it only stops the agent from asking for your eyes.",
      close: "The work continues. Your eyes stay where they belong."
    },
    tags: ["Voice", "Hands-free", "Low attention"],
    reviewed: "Dec 2026",
    links: [
      { label: "View source", href: "https://github.com/clawSean/clawpilot", primary: true }
    ]
  },
  {
    id: "gateway-watchdog",
    index: "015",
    name: "Gateway Watchdog",
    kind: "system",
    kindLabel: "Safety controller",
    status: "Maintained",
    statusTone: "maintained",
    authorship: "Original build",
    availability: "Public source",
    featured: false,
    visual: "watchdog",
    tone: "crimson",
    lead: "A deterministic safety net that reverts a bad Gateway change before it strands the agent.",
    teaser: "Snapshot, apply, restart, and health-check a Gateway change—then restore the last good config automatically if it does not come back healthy.",
    summary: "Gateway Watchdog wraps a risky change in a controlled sequence: validate, snapshot, apply, re-validate, restart, and probe health. If the Gateway is not healthy within the timeout, it restores the snapshot and restarts again, with no model in the loop.",
    why: "Applying a config or plugin change and restarting is the one moment a mistake can take the agent offline—including the chat you would use to fix it. The rollback decision should be boring, fast, and impossible to argue with.",
    story: {
      promise: "Change the Gateway while you are away from the computer, knowing a failed restart rolls itself back.",
      problem: "A bad config or plugin change can take the Gateway down at restart. If that happens remotely, the messaging lifeline to the agent goes with it, and nobody can repair it from a phone.",
      shift: "The watchdog lives outside the Gateway as a separate process. A plain health probe—never a model—decides keep or revert, and a restart only counts when a new process answers healthy.",
      scenario: {
        label: "One risky change, start to finish",
        title: "Healthy stays. Anything else rolls back.",
        intro: "A plugin install and config patch need a restart, and nobody is sitting at the machine.",
        steps: [
          { label: "01 / Guard", title: "Validate and snapshot first", body: "The config must be valid and the Gateway healthy before the change. The current config is backed up." },
          { label: "02 / Apply", title: "Apply, re-validate, restart", body: "The change runs, the config is validated again, and the restart happens only on a valid config." },
          { label: "03 / Decide", title: "Probe health, then keep or revert", body: "Consecutive healthy probes from a new process keep the change. Otherwise the snapshot is restored and the Gateway restarted." }
        ]
      },
      capabilities: [
        { title: "Lives outside the Gateway", body: "A separate OS process, so a crashing Gateway cannot take its own safety net down with it." },
        { title: "Deterministic rollback trigger", body: "A health probe decides, with a timeout and a required number of consecutive healthy checks. No model judgment sits in that path." },
        { title: "Dry run and durable receipts", body: "Preview the plan without applying anything, and get a status record on disk even if every notification fails." }
      ],
      proof: [
        { value: "0", label: "models in the trigger", detail: "Keep-or-revert is decided by a health probe, by design." },
        { value: "4", label: "explicit outcomes", detail: "Kept, reverted and recovered, revert failed, or aborted before apply—each with its own exit code." },
        { value: "Public", label: "implementation", detail: "The controller script and its vision, status, and log documents ship in the source." }
      ],
      possibilities: [
        "Roll out a plugin or config change remotely without risking the chat you would use to fix it.",
        "Pair it with uptime monitoring so an outage is both noticed and, where possible, undone.",
        "Make safe-apply the normal path for any change that needs a restart."
      ],
      audience: "Anyone who restarts a long-running agent Gateway they cannot always sit in front of.",
      boundary: "It must run from a process that does not depend on the Gateway it is replacing, and it restores configuration—not every possible side effect of a change. If the revert itself fails, it says so loudly instead of pretending.",
      close: "The best rollback is the one that does not need you awake."
    },
    tags: ["Reliability", "Rollback", "Operations"],
    reviewed: "Dec 2026",
    guide: {
      mode: "inline",
      label: "Operator note",
      title: "Always dry-run first.",
      steps: [
        "Run with the dry-run flag to validate the config and print the plan without applying or restarting.",
        "Launch the real run from a local terminal or detached job, not a session that depends on the Gateway.",
        "Check the on-disk status record afterward, especially if no notification arrived."
      ]
    },
    links: [
      { label: "View source", href: "https://github.com/clawSean/gateway-watchdog", primary: true }
    ]
  }
];
