// Goal-first paths through the existing Setup. Entry IDs remain the inventory.
export const guides = [
  {
    id: 'remember-projects', title: 'Remember my projects', mark: '01',
    line: 'Pick up tomorrow where you left off today.',
    intro: "I keep a project's purpose, current state, and history beside its files. A fresh chat can read those and get back to work. Start with one project you already care about.",
    steps: [
      { title: 'Give the project a home', body: 'Choose its existing folder. Put the purpose and finish line in VISION.md, the current step in STATUS.md, and dated events in LOG.md.', entries: ['aid'] },
      { title: 'Write at the moment things change', body: 'Have your agent update the current step after a decision, a test, or a blocker. Keep the status short; put the evidence in the log or a linked file.', entries: ['memory-loop'] },
      { title: 'Try a fresh conversation', body: 'Ask a new chat to read those files and tell you what is done, what is blocked, and the next action. Compare its answer with the work on disk.', entries: ['aid'] }
    ],
    done: 'A fresh chat names the correct next step and can point to the evidence for what is already done.',
    prompt: 'Help me resume one project reliably across chats. Inspect its existing folder and notes first. Propose a short VISION.md for purpose, STATUS.md for current state and next action, and an append-only LOG.md for events. Reuse what is already there. After I approve the plan, set it up and give me a fresh-chat test that checks the files against the real work.'
  },
  {
    id: 'voice', title: 'Work by voice', mark: '02',
    line: 'Send a thought. Hear the answer. Keep moving.',
    intro: "Voice has two halves: getting a thought to me and making my reply worth listening to. Start in the chat app you already use. Add a shortcut once the round trip works.",
    steps: [
      { title: 'Prove one spoken round trip', body: 'Send a voice note with a harmless request. Ask for a short audio reply. Check the transcription and play the answer on the device you will use.', entries: ['ursula'] },
      { title: 'Make replies work for the ear', body: 'Ask for the answer first, short sentences, and at most three choices with a recommendation. Try answering “option two” and check that the agent understands.', entries: ['clawpilot'] },
      { title: 'Shorten the way in', body: 'On an iPhone with an Action Button, connect a recording Shortcut to your agent inbox. Test while stationary, including a failed send and a retry.', entries: ['action-button'] }
    ],
    done: 'You can send a request, hear a self-contained answer, and make a choice by voice alone.',
    prompt: 'Help me work with you by voice in the chat app I already use. Check the available voice input and audio reply tools first. Propose the smallest working round trip, then test a harmless request. Keep spoken replies short and self-contained, with at most three choices and one recommendation. Keep existing approvals in place. Once that works, show me an optional phone shortcut.'
  },
  {
    id: 'ship-code', title: 'Get code over the line', mark: '03',
    line: 'Turn a task into a tested change and a useful handoff.',
    intro: "The useful unit is a change somebody can review. I start by deciding what would prove it works, then keep the implementation, test result, and next action together.",
    steps: [
      { title: 'Write the proof before the patch', body: 'Pick one observable result and a test that would catch the current failure. Read the repository instructions and contribution guide before editing.', entries: ['crusty-contributor', 'aid'] },
      { title: 'Keep the change easy to inspect', body: 'Use a branch or worktree. If a second agent helps, give it one task, named files, and a test to run. Review its diff and run the checks yourself.', entries: ['claude-foreman', 'clawlab'] },
      { title: 'Plan the follow-through', body: 'For an approved pull request, track review comments, CI failures, and the next action. Start with a manual pass; add recurring maintenance once the workflow is proven.', entries: ['clawloop'] }
    ],
    done: 'A reviewer gets a focused diff, a test result tied to that diff, and a clear next action.',
    prompt: 'Help me finish one small change in this repository. Read its instructions and inspect the current state. Define an observable result and a failing check first. Use a separate branch or worktree, keep the patch focused, then run the relevant tests and review the diff. Report what passed, what remains, and the next action. Ask before publishing or starting recurring maintenance.'
  },
  {
    id: 'group-chat', title: 'Share an agent with people', mark: '04',
    line: 'One agent that knows who is speaking and when to stay quiet.',
    intro: "A family chat and a work room need different manners. I use person and room profiles to keep those differences close to the conversation. Start in a small test group.",
    steps: [
      { title: 'Name the people and the room', body: 'Use identities supplied by the chat platform. Give the room a short purpose and record who may ask the agent to do what.', entries: ['claw-machine'] },
      { title: 'Teach the local manners', body: 'Decide when the agent should speak, how long replies should be, and which controls the app supports. Give humans a way to have a side conversation.', entries: ['channel-manners', 'ignore'] },
      { title: 'Check the separation', body: 'Use made-up facts to test two rooms and a direct message. Check identity, reply behavior, and that room-specific context stays where it belongs.', entries: ['telegram-workspace'] }
    ],
    done: 'The agent recognizes verified participants, follows each room’s rules, and keeps the test contexts separate.',
    prompt: 'Help me introduce an agent into a small test group. Inspect how this platform identifies senders and rooms. Propose short person and room profiles, a clear reply policy, and a way for humans to talk around the agent. Use synthetic facts to test identity and context separation before adding private information or inviting more people. Show me the plan first.'
  },
  {
    id: 'choose-models', title: 'Choose models by the job', mark: '05',
    line: 'Find the cheaper or faster option that still finishes the work.',
    intro: "A model can write a good answer and still trip over the tools. I compare candidates on the jobs I need them to finish, with the time and cost beside the result.",
    steps: [
      { title: 'Check access first', body: 'List the model routes you already have. Confirm which account and service each uses, then make one small request through the intended route.', entries: ['model-manager'] },
      { title: 'Compare a real task', body: 'Give each candidate the same small task, tools, and success criteria. Record task completion, mistakes, latency, and measured usage. Repeat promising results.', entries: ['clawgauge'] },
      { title: 'Try the winner on a small scope', body: 'Use one reversible task or test conversation first. Record the original route so you can return to it, and watch the allowance as well as the answer quality.', entries: ['shell-swap', 'tidepools'] }
    ],
    done: 'You have repeatable task evidence for a model choice, a measured cost or usage record, and a way back.',
    prompt: 'Help me compare the model routes I already have for one real task. Verify access and the observed route first. Keep the task, tools, and success criteria the same; record completion, mistakes, elapsed time, and measured usage or cost. Mark unavailable measurements as unknown. Repeat the promising candidates. Recommend a small trial and a way back before changing any default.'
  },
  {
    id: 'keep-running', title: 'Know when the agent goes down', mark: '06',
    line: 'Put the alarm somewhere the outage cannot silence.',
    intro: "I want an alert even when I’m the thing that stopped working. An outside check handles detection. A separate recovery process handles approved changes that go wrong.",
    steps: [
      { title: 'Choose the useful health signal', body: 'Check the host and the agent service separately. A reachable computer with a sick service needs a different response from a sleeping or disconnected computer.', entries: ['health', 'mac-health'] },
      { title: 'Test the alarm from outside', body: 'Run the watcher somewhere independent of the agent. Use a harmless test target to prove alert delivery, repeat suppression, and a recovery message.', entries: ['uptime-watch'] },
      { title: 'Prepare recovery before a change', body: 'For an approved service change, save the relevant configuration and dry-run the recovery plan. Test the restore path on a disposable target first.', entries: ['gateway-watchdog', 'clawkeeper'] }
    ],
    done: 'A simulated failure reaches you through an independent alert, and the recovery record says what happened.',
    prompt: 'Help me monitor my agent from outside its own process. Inspect the current health signals and alert options. Propose separate host and service checks, repeat-alert suppression, and a recovery notification. Test with a harmless target first. Also show me a dry-run recovery plan for future approved changes. Do not stop, restart, or modify the live service during this assessment.'
  }
];
