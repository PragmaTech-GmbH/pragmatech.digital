---
title: "Agentic Spring Boot Testing - Build the Fast Feedback Engine for Your Project"
description: "Agents write the code, your Fast Feedback Engine proves it works. Online course and Engine Kit for Spring Boot: build a fast, comprehensive test suite that your team and your coding agents (Claude Code, Codex, GitHub Copilot, Cursor) can trust."
layout: "course-landing"
# Publish date and author for link previews and the schema.org Course data (partials/course/seo.html).
date: 2026-10-02T09:00:00+02:00
metaAuthor: "PragmaTech GmbH"
# ISO 8601 duration of the video lessons.
courseDuration: "PT3H"
image: "/generated/images/courses/agentic-testing-course-thumbnail.webp"
share_image: "/images/courses/agentic-testing-course-thumbnail.png"
twitter_image: "/images/courses/agentic-testing-course-thumbnail-x.png"
# Hides the site-wide announcement banner (hugo.yaml bannerText) on this page.
hideBanner: true

# All copy for the landing page lives in this frontmatter. The layout
# (themes/pragmatech-theme/layouts/_default/course-landing.html) only renders it via
# the partials in themes/pragmatech-theme/layouts/partials/course/.

hero:
  eyebrow: "Now available - on-demand course"
  headlineLead: "Agents write the code."
  headlineAccent: "Your Fast Feedback Engine proves it works."
  subline: "Online course and Engine Kit to build your own Fast Feedback Engine and achieve confidence in every commit in the agentic development era."
  ctas:
    primary: { text: "See what you get", href: "#kit" }
    secondary: { text: "See licenses", href: "#pricing" }
  toolsLabel: "Works with"
  tools:
    - { name: "Claude Code", icon: "images/logos/claude.svg", color: "#d97757" }
    - { name: "Codex", icon: "images/logos/openai.svg" }
    - { name: "GitHub Copilot", icon: "images/logos/copilot.svg" }
    - { name: "Cursor", icon: "images/logos/cursor.svg" }
  chips:
    - "Faster feedback"
    - "More verified changes per day"
    - "Fewer failed deployments"
    - { text: "Tailored for Spring Boot Teams", logo: "/generated/images/logos/spring.webp" }
  flow:
    alt: "Animation: code changes from developers and from AI agents flow into the Fast Feedback Engine. Changes that pass leave on the right and get deployed. Failing changes are thrown out below the engine."
    developer: "developer"
    agent: "AI agent"
    engine: "Fast Feedback Engine"
    deployed: "deployed"
    deployedNote: "verified changes ship"
    rejected: "Regression/Failure detected"

proofBar:
  logosLabel: "Teams we worked with"
  stats:
    - { value: "10+ years", label: "of Spring Boot testing and developer productivity consulting", href: "#instructor" }
    - { value: "11,000+", label: "people in our academy, workshops, talks and webinars", href: "#instructor" }
    - { value: "26 to 12 min", label: "build time at ImmoScout24", href: "#proof" }
    - { value: "15 to 3 min", label: "build time at AboutBits", href: "#proof" }

story:
  eyebrow: "The new bottleneck"
  headline: "Coding agents made code generation cheap. Meaningful verification is now the bottleneck."
  cheap: { label: "Now cheap", text: "Writing code and tests" }
  expensive: { label: "Now expensive", text: "Knowing that it works" }

pains:
  headline: "Accepting AI code blindly is a bet"
  intro: "Green tests give you a feeling of safety, not safety. These are the six ways it goes wrong. Each one points to the engine part that fixes it."
  items:
    - category: "False security"
      title: "The agent grades its own homework"
      text: "It writes the code and the tests. Both can be wrong in the same way."
      fix: { part: "Part 1", text: "test strategy" }
    - category: "Flying blind"
      title: "Green on the PR, broken in production"
      text: "No test ran the real query or the real database."
      fix: { part: "Part 5", text: "gates and real infrastructure" }
    - category: "Tests that assert nothing"
      title: "Forty tests, one real check"
      text: "Most of them only check for status 200."
      fix: { part: "Part 3", text: "harness the agent follows" }
    - category: "Review fatigue"
      title: "Nobody reads the tenth generated file"
      text: "So the team approves it and hopes for the best."
      fix: { part: "Part 6", text: "reviewer skill" }
    - category: "Slow feedback"
      title: "20 minutes to learn it is broken"
      text: "Every extra agent change makes the wait longer."
      fix: { part: "Part 2", text: "one context per build" }
    - category: "Fear of shipping"
      title: "Nobody trusts a green build"
      text: "So nobody dares to ship, and the bugs pile up."
      fix: { part: "Part 4", text: "fast gates before every merge" }
  survey:
    stats:
      - { value: "58%", label: "have CI pipelines above 10 minutes" }
      - { value: "63%", label: "lose 1 hour or more per week" }
    note: "Spring Boot Testing and AI Survey 2026, 614 developers. Self-selected audience."

life:
  headline: "What changes once the engine runs"
  highlights:
    - "The fear of releasing is replaced by evidence."
    - "Find the bugs before your customers do."
  topicLabel: "Topic"
  withoutLabel: "Without the engine"
  withLabel: "With the engine"
  rows:
    - { topic: "Release day", without: "The team waits, adds manual checks and avoids Fridays.", with: "A green run means the change is safe to ship. Releasing is routine." }
    - { topic: "Bugs", without: "The customer finds them first. Fixes happen under pressure, with an incident and a rollback.", with: "The suite finds them first, on the developer's machine or in the pipeline." }
    - { topic: "Waiting", without: "20 minutes or more per change. Developers switch tasks and lose focus.", with: "Feedback in minutes or seconds. Developers stay in flow." }
    - { topic: "AI code", without: "Reviewed line by line, or accepted blindly. Both are risky.", with: "Verified automatically. The review looks at design, not at every line." }
    - { topic: "Agents", without: "Tests that assert nothing. False safety.", with: "Agents choose the right test type first and prove their change with meaningful tests." }
    - { topic: "Refactoring", without: "Nobody dares to touch old code. Technical debt grows.", with: "The team and its agents can change code, because the suite shows quickly what broke." }
    - { topic: "Production", without: "Failed deployments and outages cost money and trust.", with: "Fewer failed deployments and fewer bugs that reach production." }
  note: "This is the goal state. It takes a first setup and regular maintenance. You can measure it: build time, failed deployments, bugs found before and after release."

engine:
  eyebrow: "The idea"
  headline: "What is a Fast Feedback Engine?"
  goalLabel: "The goal: every change is checked, and the check is"
  definition: "A fast, comprehensive test suite plus the agent setup around it. It verifies every change, from a human or from an AI agent, in minutes and with confidence."
  properties:
    - { title: "Fast", text: "Minutes, not tens of minutes." }
    - { title: "Comprehensive", text: "Every change is verified by meaningful tests." }
    - { title: "Trustworthy", text: "Green means safe to ship." }
  dora:
    label: "Why it matters now"
    headline: "Fast feedback is the engine of the AI world."
    text: "When AI generates code by the bucket, the bottleneck moves from writing it to verifying it. Fast feedback loops - automated testing and CI - keep speed honest."
    points:
      - "Throughput is no longer the constraint. Human time, attention and QA capacity is."
      - "The hard problem is designing environments, feedback loops and control systems so that agents can build and maintain reliable software."
      - "Unattended agents parallelize the work, but only fast feedback keeps scarce developer attention from becoming the next bottleneck."
    source: "DORA's Core Model lists fast feedback as a capability that predicts software delivery performance."
  stages:
    - { title: "Build", text: "Build the engine for your project.", items: "Skill Library - agent project files - test strategy" }
    - { title: "Plug in", text: "Connect it to the development process.", items: "CI gates - agent loop - local feedback - MCP" }
    - { title: "Maintain", text: "Keep it fast and trusted.", items: "Reviewer skill - context budget - profiler - updates" }
  closing: "Once the engine is in place, it checks every change from your developers and from your agents. Reliably and blazingly fast."

inspect:
  eyebrow: "Teardown"
  headline: "Let's inspect the inside of the engine"
  intro: "Six parts that every Fast Feedback Engine needs. Click a numbered part for the short version. It is free to use today, no email needed."
  alt: "Cutaway of the Fast Feedback Engine with six numbered parts: test strategy, speed, agent harness, tools, gates and daily workflow."
  tabsLabel: "Engine parts"
  mistakeLabel: "Common mistake:"
  svg:
    developer: "human commit"
    agent: "agent change"
    fuel: "CLAUDE.md / AGENTS.md"
    cylinders: "7 skills - the cylinders"
    block: "test suite - the block"
    buildTime: "build time"
    contextStarts: "ctx starts"
    service: "service panel"
    serviceItems: "reviewer - profiler"
    serviceUpdates: "updates"
    verified: "verified"
    verifiedTime: "in 4.1 s"
  # Tips are drafts from the course material. Philip reviews every tip before publication.
  parts:
    - id: 1
      name: "Test strategy"
      hotspot: { x: 430, y: 110 }
      title: "The right test for each job"
      job: "Decide what to test at which level, before any code is written."
      tips:
        - "Test the logic with fast unit tests and keep the Spring context out of it."
        - "Use slice tests (for example @WebMvcTest) for one layer, not @SpringBootTest for everything."
        - "Keep a few full integration tests for the paths that really need the whole application."
      mistake: "The agent starts the whole application for a utility class."
      artifact: "7 skills (the cylinders)"
      taught: "Kit: skills/"
    - id: 2
      name: "Speed"
      hotspot: { x: 280, y: 310 }
      title: "One context per build"
      job: "Keep feedback in seconds or minutes, not tens of minutes."
      tips:
        - "Share one Spring context across the integration tests. Avoid @DirtiesContext and a new @MockitoBean mix in every class."
        - "Reuse Testcontainers between tests and test classes."
        - "Run tests in parallel where they are independent."
      mistake: "Every test class starts its own context and its own containers."
      artifact: "Gauges: build time, context starts"
      taught: "Kit: audit/ and skills/"
    - id: 3
      name: "Agent harness"
      hotspot: { x: 250, y: 30 }
      title: "Where each instruction belongs"
      job: "Make a general agent behave like your team."
      tips:
        - "Put rules that always apply in CLAUDE.md or AGENTS.md."
        - "Put knowledge for one task in a skill. The agent loads it when it writes a test."
        - "Use a prompt only for the task at hand. Do not repeat rules in every prompt."
      mistake: "A long instruction file that the agent ignores half the time."
      artifact: "Fuel line: CLAUDE.md, AGENTS.md"
      taught: "Kit: local/"
    - id: 4
      name: "Tools and MCP"
      hotspot: { x: 132, y: 170 }
      title: "The agent's hands"
      job: "Let the agent run, read and check things itself."
      tips:
        - "Tell the agent the exact command for one test, one class and the full build."
        - "Give the agent code navigation through a language server (LSP) instead of text search."
        - "Add only the MCP servers you need, and decide which commands the agent may run without asking."
      mistake: "Ten MCP servers and no rules for what the agent may run."
      artifact: "Connectors: LSP, Playwright, GitHub MCP"
      taught: "Kit: mcp/ and local/"
    - id: 5
      name: "Gates"
      hotspot: { x: 540, y: 190 }
      title: "Plug the engine in"
      job: "Make the engine check every change, from people and from agents."
      tips:
        - "Run the fast checks on every change, locally and in CI. Keep the slow checks for the pipeline."
        - "Count Spring context starts in CI and fail the build above a limit (for example with Spring Test Profiler)."
        - "Review the test setup before each pull request, so anti-patterns show up early."
      mistake: "A green pipeline that nobody trusts, and tests that nobody dares to change."
      artifact: "Plug: CI pipeline and agent loop"
      taught: "Kit: ci/"
    - id: 6
      name: "Daily workflow"
      hotspot: { x: 485, y: 322 }
      title: "Keep it fast and trusted"
      job: "Keep the engine healthy while code and models change."
      tips:
        - "Work in small, atomic changes. One topic per branch, one git worktree per task."
        - "Decide as a team when to write the test first. It suits an agent well, but it is not a rule for every change."
        - "Re-check your skills when you change the model or the tool. Behavior can differ."
      mistake: "The agent changes production code and tests in one large step, then you review 2,000 lines."
      artifact: "Service panel: reviewer skill, profiler, updates"
      taught: "Kit: local/ and the Playbook lessons"
  week:
    headline: "From zero to a first running engine in less than a week"
    days:
      - { day: "DAY 1", text: "Measure the baseline: build time and context starts. Watch the concept videos." }
      - { day: "DAY 2", text: "Copy the skills into your project. Run the onboarding prompt." }
      - { day: "DAY 3", text: "Let the agent write tests for one new feature. Review, adjust the skills." }
      - { day: "DAY 4", text: "Run the reviewer skill on one existing test package. Fix the biggest findings." }
      - { day: "DAY 5", text: "Add the CI gate. Measure again and compare with the baseline." }
    note: "Rough estimate for one project. It describes a first working setup, not the final result, and maintaining the engine is ongoing. Your time depends on the size and state of your test suite. The Team License includes a 2-hour Onboarding Workshop on your codebase."

sources:
  eyebrow: "What goes into the engine"
  headline: "Ten years of work flow into one course and one Engine Kit"
  intro: "Everything the engine teaches comes from real projects, workshops, talks and open source. Not from a prompt."
  alt: "Diagram: six sources, from consulting to open source, feed PragmaTech's years of expertise in developer experience and in productive and automated testing for Spring Boot. One arrow leads from that expertise to the creation of the Fast Feedback Engine. The same content is listed below."
  expertiseTitle:
    - "PragmaTech's years"
    - "of expertise"
  expertiseLines:
    - "Developer experience"
    - "Productive and automated"
    - "testing for Spring Boot"
  resultTitle: "Fast Feedback Engine"
  resultLines:
    - "The course, the Engine Kit"
    - "and the setup for your agent"
  resultLabel: "Creation of the"
  items:
    - { group: "Practice", title: "Consulting and client results", short: "10+ teams, ImmoScout24, AboutBits", text: "6 years in 10+ Spring Boot teams. ImmoScout24 26 to 12 min, AboutBits 15 to 3 min" }
    - { group: "Practice", title: "Workshops", short: "Spring I/O, in-house", text: "Spring I/O 2025 and 2026, in-house workshops" }
    - { group: "Teaching", title: "Conference talks", short: "20+ talks", text: "20+ talks: Devoxx Belgium, Spring I/O, JCON Europe, SpringOne" }
    - { group: "Teaching", title: "Courses and books", short: "10,000+ students, 3 books", text: "Testing Masterclass, TDD with Spring Boot, Hands-On Mocking with Mockito. Testing Spring Boot Applications Demystified, Stratospheric, Java Testing Toolbox" }
    - { group: "Teaching", title: "Blog, YouTube, newsletter", short: "Since 2017, 10K readers", text: "Blog since 2017, YouTube since 2018, newsletter with 10,000 readers" }
    - { group: "Open source", title: "Spring Test Profiler", short: "Open source tool", text: "Finds slow and wasteful Spring tests, for example too many context starts" }

company:
  logosLabel: "Teams that worked with or learned from PragmaTech"
  logos:
    - { file: "scout24", name: "ImmoScout24" }
    - { file: "aboutbits", name: "AboutBits" }
    - { file: "datev", name: "DATEV" }
    - { file: "entur", name: "Entur" }
    - { file: "rewegroup", name: "REWE Group" }
    - { file: "schaeffler", name: "Schaeffler" }
    - { file: "infinum", name: "Infinum" }
    - { file: "exxeta", name: "Exxeta" }
    - { file: "extenda", name: "Extenda Retail" }
  logosNote: "Logos show teams that took part in consulting, workshops, talks or sessions. Only ImmoScout24 and AboutBits are consulting cases with published results."

cases:
  eyebrow: "Proof: two consulting projects"
  headline: "We did this by hand first. Then we packed it into the engine."
  intro: "Both results came from hands-on consulting on real codebases. The course packs the same method for your team and your agents."
  labels: { situation: "The problem", rootCause: "", didLabel: "What we did", result: "The result" }
  bill:
    title: "What the saved minutes add up to"
    buildsPerDay: 2
    workDays: 200
    hoursPerDay: 8
    hourlyRate: 100
    lines: { team: "developers", builds: "builds per developer per day", days: "working days per year", saved: "minutes saved per build", total: "Waiting time saved per year", unitHours: "hours", unitDays: "working days", perHour: "per developer hour", euroTotal: "Saved per year" }
  items:
    - key: immoscout24
      company: "ImmoScout24"
      logo: "scout24"
      tags: ["3 weeks", "Consulting"]
      situation: "Every pull request waited 26 minutes for the build. Developers waited on every change."
      did:
        - "Found why the tests started the application again and again."
        - "Fixed the setup so the tests share one application start."
        - "Trained the team so the minutes do not come back."
      result: "The build now takes 12 minutes. The team ships faster."
      metricLabel: "Build time per pull request"
      before: "26 min"
      after: "12 min"
      afterPercent: 46
      reduction: "-54%"
      saved: "14 minutes saved on every run"
      minutesSaved: 14
      teamSize: 5
      buildsPerDay: 3
      workDays: 240
      enginePart: "IN THE ENGINE:"
      engineText: "the same speed checks are part of the course."
    - key: aboutbits
      company: "AboutBits"
      logo: "aboutbits"
      tags: ["2 weeks", "Consulting"]
      situation: "The tests ran one after another and took 15 minutes on every push."
      did:
        - "Made the tests independent of each other."
        - "Ran them in parallel."
      result: "The build now takes 3 minutes. Feedback arrives in a coffee break."
      metricLabel: "Build time per push"
      before: "15 min"
      after: "3 min"
      afterPercent: 20
      reduction: "-80%"
      saved: "12 minutes saved on every run"
      minutesSaved: 12
      teamSize: 6
      enginePart: "IN THE ENGINE:"
      engineText: "your agent learns to write tests that can run in parallel."
  note: "These results came from my hands-on consulting work on specific projects. Your result depends on your project. The Fast Feedback Engine gives your team the same method. It does not promise the same numbers."

demo:
  headline: "Same prompt, same project, different harness"
  intro: "Claude Code on Spring PetClinic, asked to write tests for the OwnerController. Once without the engine, once with the Fast Feedback Engine from this course. The difference is not one prompt. It is the setup around the agent. Scroll down and watch both sessions run."
  replayLabel: "Replay both sessions"
  caption: "Illustrative session, condensed. Output is shortened and numbers are rounded from a single local run; they will differ on your project and machine."
  panels:
    - key: without
      tone: bad
      title: "spring-petclinic - claude - without the engine"
      badge: "no engine"
      lines:
        - { type: cmd,      text: "claude" }
        - { type: user,     text: "write tests for the OwnerController" }
        - { type: thinking, text: "Thinking about what to test", hold: 900 }
        - { type: tool,     text: "Read(src/main/java/org/springframework/samples/petclinic/owner/OwnerController.java)" }
        - { type: tool,     text: "Read(src/main/java/org/springframework/samples/petclinic/owner/OwnerRepository.java)" }
        - { type: tool,     text: "Write(src/test/java/org/springframework/samples/petclinic/owner/OwnerControllerTest.java)" }
        - { type: result,   text: "@SpringBootTest + @AutoConfigureMockMvc, 5 @MockitoBean, 12 tests" }
        - { type: tool,     text: "Bash(./mvnw test -Dtest=OwnerControllerTest)" }
        - { type: result,   text: "Tests run: 12, Failures: 0, Errors: 0, Skipped: 0" }
        - { type: hr }
        - { type: warn,     text: "Context read: 2 full files, 640 lines" }
        - { type: warn,     text: "Spring contexts started: 1 (full application)" }
        - { type: warn,     text: "Testcontainers started: 1 (postgres:16)" }
        - { type: err,      text: "Tests with meaningful assertions: 5 / 12" }
        - { type: err,      text: "Time elapsed: 38.4 s" }
        - { type: muted,    text: "Done. I added 12 tests covering the OwnerController." }
      footer: "green, slow, and 7 tests only check status 200"
    - key: with
      tone: good
      title: "spring-petclinic - claude - with the Fast Feedback Engine"
      badge: "Engine Kit loaded"
      lines:
        - { type: cmd,      text: "claude" }
        - { type: user,     text: "write tests for the OwnerController" }
        - { type: thinking, text: "Loading skills: slice-testing-webmvc, integration-testing, test-setup-reviewer", hold: 900 }
        - { type: tool,     text: "LSP(documentSymbol OwnerController.java)" }
        - { type: result,   text: "5 handlers: initCreationForm, processCreationForm, initFindForm, processFindForm, showOwner" }
        - { type: tool,     text: "LSP(findReferences OwnerRepository.findByLastNameStartingWith)" }
        - { type: result,   text: "2 call sites in OwnerController, no existing test" }
        - { type: tool,     text: "LSP(goToDefinition AbstractIntegrationTest)" }
        - { type: result,   text: "shared @SpringBootTest base, one reused PostgreSQL container" }
        - { type: thinking, text: "Plan: @WebMvcTest slice for the 5 handlers, one happy-path integration test on the shared context", hold: 700 }
        - { type: tool,     text: "Write(src/test/java/.../owner/OwnerControllerWebMvcTest.java)" }
        - { type: result,   text: "@WebMvcTest(OwnerController.class), 7 tests: validation, 404, find by last name, create, update" }
        - { type: tool,     text: "Write(src/test/java/.../owner/OwnerCreationIT.java)" }
        - { type: result,   text: "extends AbstractIntegrationTest, 1 happy-path test: create owner, find it in the list" }
        - { type: tool,     text: "Skill(test-setup-reviewer)" }
        - { type: result,   text: "0 findings" }
        - { type: tool,     text: "Bash(./mvnw test -Dtest='OwnerControllerWebMvcTest,OwnerCreationIT')" }
        - { type: result,   text: "Tests run: 8, Failures: 0, Errors: 0, Skipped: 0" }
        - { type: hr }
        - { type: ok,       text: "Context read: 3 symbols via LSP, 0 full files" }
        - { type: ok,       text: "Spring contexts started: 1, slice context reused from cache" }
        - { type: ok,       text: "Testcontainers started: 0 (reused)" }
        - { type: ok,       text: "Tests with meaningful assertions: 8 / 8" }
        - { type: ok,       text: "Time elapsed: 4.1 s" }
        - { type: muted,    text: "Done. 7 slice tests and 1 integration test, all following the project test strategy." }
      footer: "green, fast, and every test asserts behavior"
  focusLabel: "What the engine adds"
  focus:
    - icon: standards
      title: "Project files the agent follows"
      text: "CLAUDE.md and AGENTS.md carry your test strategy, so the agent knows the rules before the first prompt."
    - icon: practices
      title: "Skills that pick the test type"
      text: "Unit, slice or integration: the skill decides before a line of test code is written, and a reviewer checks the result."
    - icon: overhead
      title: "Code navigation (LSP)"
      text: "LSP navigation instead of reading whole files, sliced contexts, and one cached integration context per build."
    - icon: parallel
      title: "A CI gate on context starts"
      text: "Tests run in parallel forks from day one, and the pipeline fails when a change adds context starts."

diagram:
  courseLabel: "Part 1"
  courseTitle: "Online course"
  courseText: "A pragmatic, hands-on course that teaches what you need to know: six modules, recorded on Spring PetClinic."
  skillsLabel: "Part 2"
  skillsTitle: "Skill library"
  skills:
    - "unit-testing"
    - "slice-testing"
    - "slice-testing-webmvc"
    - "integration-testing"
    - "e2e-testing"
    - "testcontainers-setup"
    - "test-setup-reviewer"
  projectLabel: "Result"
  projectTitle: "Your project"
  outcomes:
    - "The agent picks the right test type before writing a line"
    - "A fast, parallel suite with cached contexts"
    - "The reviewer skill on every pull request"
  agentsLabel: "Works with"
  agents: ["Claude Code", "Codex", "GitHub Copilot", "Cursor"]

included:
  headline: "What you get: the Fast Feedback Engine Kit"
  intro: "Five building blocks, taught in the course and adapted to your project and your coding agent. Markdown, pipeline files, scripts and configs - not just a folder of skills."
  treeTitle: "fast-feedback-engine/"
  tree:
    - { dir: "audit/", text: "measure build time, context starts, slow and flaky tests" }
    - { dir: "ci/", text: "pipeline blueprints with a context budget gate" }
    - { dir: "local/", text: "agent project files, hooks, permissions, worktree helper" }
    - { dir: "skills/", text: "the testing skills and the reviewer" }
    - { dir: "mcp/", text: "MCP configurations and tool guide" }
  formatLabel: "Format"
  format:
    - "25 lessons (video and text), about 3 hours of video"
    - "Written summary and code for every lesson"
    - "Engine Kit with 12 months of updates, 24 for teams"
    - "Finish in one evening, apply the next morning"
  items:
    - icon: audit
      title: "Engine audit tooling"
      text: "Audit your existing feedback engine and find the bottlenecks."
      points: ["Measure build time and test speed", "Spot slow, flaky and wasteful tests", "Know what to fix first"]
    - icon: pipeline
      title: "CI/CD blueprints"
      text: "Pipeline setups that keep the engine fast and trusted."
      points: ["Gates that stop red changes", "Fast, parallel builds", "Checks for human and agent changes"]
    - icon: developer
      title: "Local development blueprints"
      text: "Feedback on the developer's machine, before the pull request."
      points: ["Fast local test loops", "Project files for your agent", "Habits for small, checked changes"]
    - icon: code
      title: "Agentic Skill Library"
      text: "An extensive library of testing skills for Spring Boot."
      points: ["Unit, slice, integration and end-to-end tests", "For Claude Code, Codex, Copilot and Cursor", "Maintained, with updates"]
    - icon: plug
      title: "MCPs and tools"
      text: "Recommended MCP servers and other tools for your agent."
      points: ["What to connect", "What to keep away from your agent"]

skillAnatomy:
  eyebrow: "Anatomy of a skill"
  headline: "What is inside one SKILL.md"
  intro: "A skill is not a clever prompt. It is a small, readable file that carries the testing judgment of a senior Spring Boot engineer: what to test, which test type to pick, where the test belongs, and what a good one looks like. Your agent reads it before it writes a line."
  parts:
    - icon: experience
      title: "Years of experience, compressed"
      text: "Every rule comes from real projects: ten years of Spring Boot testing, consulting and reviews, written down as the decisions I make instead of the patterns an agent picks up from public code."
    - icon: judgment
      title: "Judgment: what to test and how"
      text: "Unit, slice, integration or end-to-end, and why. The skill decides the test type from the class under test, so the agent stops reaching for @SpringBootTest as its default answer."
    - icon: references
      title: "References, not guesswork"
      text: "Links to the Spring Boot, JUnit, Mockito and Testcontainers documentation that a rule builds on, so the agent looks up the current API instead of inventing one."
    - icon: examples
      title: "Examples to copy from"
      text: "Each skill carries good and bad examples from the PetClinic reference suite. The agent has a template to follow, and you have a diff that shows what changed."
  fileLabel: "skills/unit-testing/SKILL.md"
  fileLines:
    - { type: meta,    text: "---" }
    - { type: meta,    text: "name: unit-testing" }
    - { type: meta,    text: "description: <when the agent picks this skill>" }
    - { type: meta,    text: "---" }
    - { type: heading, text: "## Hard requirements" }
    - { type: body,    text: "<rules every unit test must follow>" }
    - { type: heading, text: "## Parallel by default" }
    - { type: body,    text: "<how to keep tests isolated and parallelizable>" }
    - { type: heading, text: "## Example" }
    - { type: body,    text: "<a sample unit test to copy from>" }
    - { type: heading, text: "## References" }
    - { type: body,    text: "<docs the rules build on>" }
  fit:
    label: "Fit for your project"
    items:
      - "Written for a specific Spring Boot version: Spring Boot 3 and 4, Maven and Gradle."
      - "Brownfield and greenfield: they work in a legacy suite and in a service you start today."
      - "Expect some tuning: the rules are plain Markdown, so you bend them towards your conventions and your idea of a good test."

curriculum:
  headline: "Curriculum"
  intro: "Six modules. Every lesson is hands-on in Spring PetClinic with Claude Code for the demos. The skills are standardized, so you can easily adopt them for other coding agents like Codex, GitHub Copilot and Cursor."
  conceptsLabel: "Concepts you will take with you"
  concepts:
    - { term: "Context starvation", text: "why an agent without your test strategy defaults to @SpringBootTest and mocks everywhere" }
    - { term: "The four default failures", text: "the checklist to spot agent-written tests that prove nothing" }
    - { term: "Slice first", text: "the decision rule for unit, slice or integration test, encoded in a skill" }
    - { term: "One context per build", text: "how cached contexts and reused containers keep the suite under a minute" }
    - { term: "The reviewer loop", text: "letting the agent audit its own output before you read a single line" }
    - { term: "Harness over prompts", text: "where an instruction belongs: CLAUDE.md or AGENTS.md, a skill, or the prompt" }
  modules:
    - title: "Why AI-generated tests are bad by default"
      summary: "What agents optimize for when you say \"write tests\", and why the result looks fine and proves nothing."
      lessons:
        - { title: "Welcome and how to get the most out of this course", duration: 3, free: true }
        - { title: "What an agent does when you say \"write tests\"", duration: 4 }
        - { title: "Context starvation: the agent does not know your test strategy", duration: 4 }
        - { title: "The four default failures: @SpringBootTest everywhere, mocks everywhere, no assertions, one context per class", duration: 4, free: true }
    - title: "Building the harness"
      summary: "The project files that turn a generic agent into one that tests the way your team does."
      lessons:
        - { title: "CLAUDE.md and AGENTS.md: what belongs in, what does not", duration: 5 }
        - { title: "My agentic development setup: how I work with coding agents day to day", duration: 5 }
        - { title: "Skills vs. rules vs. prompts: where each instruction lives", duration: 4 }
        - { title: "Installing the Skill Library in PetClinic for Claude Code, Copilot and Cursor", duration: 6 }
    - title: "The Skill Library applied to Spring PetClinic"
      summary: "One skill per lesson, each applied to real PetClinic code, each result reviewed."
      lessons:
        - { title: "unit-testing: owner and pet logic without a Spring context", duration: 6 }
        - { title: "slice-testing: @DataJpaTest for the repositories", duration: 6 }
        - { title: "slice-testing-webmvc: @WebMvcTest for the controllers", duration: 7 }
        - { title: "integration-testing: one @SpringBootTest setup, reused everywhere", duration: 6 }
        - { title: "testcontainers-setup: PostgreSQL once per JVM, not once per class", duration: 6 }
        - { title: "test-setup-reviewer: let the agent audit its own output", duration: 4 }
    - title: "Making the suite fast"
      summary: "The settings and conventions that keep an agent-written suite under a minute."
      lessons:
        - { title: "Spring context caching: why 9 contexts become 2", duration: 5 }
        - { title: "Parallel execution with Surefire, Failsafe and Gradle", duration: 5 }
        - { title: "Testcontainers reuse and a single container per build", duration: 5 }
        - { title: "Measuring what changed with the Spring Test Profiler", duration: 5 }
    - title: "The daily workflow"
      summary: "TDD, pull requests and maintenance with an agent that follows your rules."
      lessons:
        - { title: "TDD with an agent: red, green, refactor with guardrails", duration: 6 }
        - { title: "Reviewing agent pull requests with the test-setup-reviewer skill", duration: 5 }
        - { title: "Keeping skills updated as your project evolves", duration: 4 }
        - { title: "Adapting the skills to your team conventions", duration: 5 }
    - title: "Wrap-up"
      summary: "A checklist you can hand to your team and where to go from here."
      lessons:
        - { title: "The checklist: what a trustworthy agent-written test looks like", duration: 4 }
        - { title: "Where to go next: Masterclass, community, updates", duration: 3 }
        - { title: "Certificate and course resources", duration: 3 }

instructor:
  # `intro` and `bullets` accept inline Markdown links (external links open in a new tab).
  headline: "Your instructor"
  name: "Philip Riecks"
  role: "Founder of PragmaTech GmbH and rieckpil.de"
  image: "/images/rieckpil-speaker.jpeg"
  imageAlt: "Philip Riecks speaking at a conference"
  imageCaption: "Philip Riecks - international speaker and Spring Boot testing expert"
  intro: "I started developing Java applications in 2015. Since 2017 I have published Spring Boot testing content on [rieckpil.de](https://rieckpil.de/), and since 2018 on [YouTube](https://www.youtube.com/@rieckpil). As a consultant I spend my days inside client teams fixing slow and flaky Spring Boot test suites. The engine in this course is what I build in that work every day."
  bullets:
    - "10+ years on the developer frontlines, 6 years as a consultant inside the engine rooms of 10+ Spring Boot teams"
    - "10,000+ students across my Spring Boot testing courses, including the Testing Spring Boot Applications Masterclass"
    - "20+ conference talks in the USA, Belgium, Spain, Germany and Switzerland"
    - "Author of Testing Spring Boot Applications Demystified, Stratospheric and the Java Testing Toolbox"
    - "Creator of the [Spring Test Profiler](https://github.com/PragmaTech-GmbH/spring-test-profiler) and a weekly testing newsletter read by 10,000 developers"
  talksLabel: "Spoken at"
  talks: ["Devoxx Belgium", "Spring I/O", "JCON Europe", "SpringOne"]

testimonials:
  headline: "Students from the PragmaTech Testing Academy"
  intro: "Our existing training materials and courses like the Testing Spring Boot Applications Masterclass, TDD with Spring Boot and Hands-On Mocking with Mockito."
  photo:
    webp: "/generated/images/webinar/philip-presenting.webp"
    src: "/images/webinar/philip-presenting.jpg"
    alt: "Philip Riecks speaking at the Java User Group Zürich"
    caption: "Speaking at the Java User Group Zürich"
  students:
    - { text: "Philip has made a fantastic overview of the full testing landscape of Spring.", person: "Wim Deblauwe", photo: "wim-deblauwe", position: "Software Engineer", initials: "WD" }
    - { text: "I find it wonderful for learning how to test Spring Boot applications leveraging modern testing frameworks and libraries.", person: "Siva", photo: "siva", position: "Software Engineer, AtomicJar", initials: "S" }
    - { text: "After watching the Testing Spring Boot Applications Masterclass course I feel more confident in writing different types of tests for my apps.", person: "Anton Ždanov", photo: "anton-zdanov", position: "Full Stack Developer", initials: "AZ" }
    - { text: "The depth and completeness of the content truly stands out. Exceptional content with comprehensive coverage and rich examples.", person: "Xavier Escudero", position: "Course Student", initials: "XE" }
    - { text: "Your courses are genuinely excellent. Very focused and hands-on, far more so than many of the other resources on the internet or YouTube that essentially stop at Hello World. I've been a Java and Spring developer for many years, and I learned a lot from you, especially about integration testing.", person: "Oli", position: "Course Student", initials: "O" }
    - { text: "This is probably the best resource that I got in this regard for real-world TDD examples with Spring.", person: "Siddharth Goel", position: "Course Student", initials: "SG" }
  expertsLabel: "Endorsed by"
  experts:
    - { text: "Philip transfers this knowledge to you and his courses leave you smarter than before.", person: "Tom Hombergs", photo: "tom-hombergs", position: "Founder, reflectoring.io", initials: "TH" }
    - { text: "Philip managed to publish high quality articles and videos covering a wide range of topics.", person: "Vlad Mihalcea", photo: "vlad-mihalcea", position: "Founder, vladmihalcea.com", initials: "VM" }
    - { text: "Tons of actionable tutorials and content across the Spring universes. Highly recommended!", person: "Marco Behler", photo: "marco-behler", position: "Founder, marcobehler.com", initials: "MB" }

audience:
  headline: "Is this course for you?"
  items:
    - title: "You have let agents write tests and stopped trusting the result"
      text: "You know the green-but-empty test class. This course gives you the harness that turns the same agent into one that writes tests you would accept in review, plus a reviewer skill that catches the rest."
    - title: "You have not let agents touch your tests yet"
      text: "Good instinct. Start with the guardrails in place: install the Engine Kit, adopt my agentic development setup, and let the agent work inside them from the first prompt. You skip the cleanup phase most teams are in right now. If you still need the testing foundations, the bundled Masterclass covers them."

# Pricing v2: Course, Bundle and Team editions. `key` selects the CopeCart product ID env var
# PPP_PRODUCT_ID_<KEY>. Purchase Power Parity applies only to products with
# `ppp: true`, see BUILD.md.
ppp:
  currency: "€"
  headline: "Pick your license"
  pppScope: "Developer and Bundle licenses"
  guarantee: "60-day money-back guarantee, no questions asked"
  # Webinar attendee gift (17 Dec 2026 15:45 UTC to 18 Dec 2026 16:45 UTC). Shown only while /api/ppp returns a
  # `campaign`; the discount and window live in netlify/edge-functions/ppp.ts. Delete this block after the campaign.
  webinarGift:
    badge: "Webinar attendee gift"
    heroBadge: "Exclusive for Webinar Attendees"
    heroText: "30% Off & 1:1 Consulting Call with me (1 Hour)"
    heroCta: "See the gift"
    headline: "30% off the Course and Bundle editions"
    bonusTag: "Free bonus - only 10 spots"
    bonusValue: "199€"
    bonusValueLabel: "Worth"
    bonusTitle: "1-hour 1:1 consulting call with me"
    bonus: "We look at your setup, fix a problem you have at work, talk through your test strategy, or whatever helps you most. Included for the first 10 buyers of the Course and Bundle editions during the next 24 hours."
    pppHint: "Your regional (PPP) discount is already included on top of the webinar gift."
    countdownLabel: "Gift ends in"
    cardBonus: "Free webinar gift: 1-hour 1:1 consulting call with me, worth 199€ (first 10 buyers)"
  managerTemplate:
    headline: "Need approval from your manager?"
    text: "Use my ready-to-send email template. Copy the subject and body, fill in the placeholders and send it."
    label: "Get the email template"
    href: "/agentic-spring-boot-testing-course/convince-your-manager/"
  rows:
    - { label: "Course and Engine Kit" }
    - { label: "Access to the PragmaTech Testing Course Academy", links: [{ label: "Testing Masterclass", href: "https://rieckpil.de/testing-spring-boot-applications-masterclass/" }, { label: "TDD with Spring Boot", href: "https://rieckpil.de/courses/tdd-with-spring-boot-done-right/" }, { label: "Mockito", href: "https://rieckpil.de/courses/hands-on-mocking-with-mockito/" }] }
    - { label: "Engine Kit updates" }
    - { label: "Onboarding Workshop", note: "2 hours on your codebase: plug the engine into your pipeline" }
    - { label: "Support" }
    - { label: "Invoice for your employer" }
  offerHref: "https://cal.com/pragmatech/pragmatech-discovery?orgRedirection=true"
  offerLabel: "Request an offer"
  products:
    # Keys stay the same: they select the CopeCart product ID env vars PPP_PRODUCT_ID_<KEY>.
    - key: course_edition
      name: "Developer License"
      audience: "For one developer"
      price: 329
      seats: "1 seat"
      license: "one-time payment"
      ppp: true
      tagline: "The course and the Engine Kit."
      checkoutAddOn: { title: "Offline Course Access (download all videos)", label: "add-on in checkout" }
      buyLabel: "Get the Developer License"
      cells: ["yes", "no", "12 months (renewable)", "no", "Course comments", "yes"]
    - key: bundle_edition
      name: "Bundle License"
      badge: "Best value for one developer"
      highlight: true
      price: 490
      seats: "1 seat"
      license: "one-time payment"
      ppp: true
      tagline: "The course, the Engine Kit and the full testing academy."
      checkoutAddOn: { title: "Offline Course Access (download all videos)", label: "add-on in checkout" }
      buyLabel: "Get the Bundle License"
      cells: ["yes", "yes (327€ value)", "12 months (renewable)", "no", "Course comments", "yes"]
    - key: team_edition
      name: "Team License"
      audience: "For teams"
      price: 2990
      seats: "5 seats"
      license: "one-time payment"
      ppp: false
      guarantee: false
      tagline: "One engine for your whole team, plugged into your pipeline in a 2-hour workshop on your codebase."
      # No checkout until the 5-seat CopeCart product exists: the button books a team call.
      ctaHref: "https://cal.com/pragmatech/pragmatech-discovery?orgRedirection=true"
      buyLabel: "Book a team call"
      cells: ["yes", "yes", "24 months (renewable)", "yes", "30 days, direct", "One invoice, quote or purchase order"]
      note: "6 or more developers?"

# Section below the pricing: what is in the bundle. Emblems: static/images/courses/terminal-<emblem>.svg.
bundle:
  headline: "What is inside the PragmaTech Testing Course Academy"
  intro: "The Bundle and Team licenses include access to three more courses. The Developer License does not include them."
  items:
    - { emblem: "masterclass", price: "189€", url: "https://rieckpil.de/testing-spring-boot-applications-masterclass/", linkLabel: "Visit the course page", badge: "Bundle and Team license", title: "Testing Spring Boot Applications Masterclass", text: "The testing foundations in depth, from unit tests to end-to-end tests.", get: ["JUnit and Mockito", "Testcontainers and LocalStack", "Selenium"] }
    - { emblem: "tdd", price: "99€", url: "https://rieckpil.de/courses/tdd-with-spring-boot-done-right/", linkLabel: "Visit the course page", badge: "Bundle and Team license", title: "TDD with Spring Boot Done Right", text: "Build Spring Boot features test first, step by step.", get: ["The red, green, refactor cycle", "Applied to Spring Boot features"] }
    - { emblem: "mockito", price: "39€", url: "https://rieckpil.de/courses/hands-on-mocking-with-mockito/", linkLabel: "Visit the course page", badge: "Bundle and Team license", title: "Hands-On Mocking with Mockito", text: "Learn to isolate your code in unit tests with Mockito.", get: ["Stubbing and verification", "When to mock and when not to"] }

guarantee:
  eyebrow: "No risk"
  headline: "100% satisfaction guarantee for 60 days"
  text: "Not happy with the course or the skills? No problem. Write me within 60 days of getting access and I send you a refund. No questions asked."
  points:
    - title: "Try everything on your own project"
      text: "Install the Engine Kit, run the audit on your project and let your agent work with it. See the tests it writes. Sixty days is more than a full sprint cycle."
    - title: "One email is enough"
      text: "No form, no reason, no phone call. Write from the address you bought with and the refund goes back the same way you paid."
    - title: "One exception: the Team License"
      text: "For the Team License the guarantee ends once the 2-hour Onboarding Workshop has taken place, because that time is already spent on your codebase."

team:
  headline: "Team License: one Fast Feedback Engine for your whole team"
  text: "One developer improves their own pull requests. A team with one shared engine gets a consistent test suite, faster reviews, and a build that stays fast while the agents write more code. In the workshop we plug the engine into your pipeline."
  bullets:
    - "5 seats and one invoice for your training budget"
    - "2-hour Onboarding Workshop on your codebase, not on a demo project"
    - "30 days of async Q&A support and 24 months of Engine Kit updates"
  overflow: "6 or more developers? Request an offer."
  card:
    label: "Team License"
    title: "2,990€ for 5 seats"
    text: "Quotes and purchase orders welcome; you get the quote within a day."
  testimonial:
    text: "Philip delivered an outstanding session in our Spring Boot CoP, breaking down testing concepts into clear, practical bites. His structured approach to unit, sliced, and integration testing resonated with us."
    person: "Dustin Hütter"
    position: "Engineer, REWE Digital"
    initials: "DH"

faqs:
  headline: "Frequently asked questions"
  items:
    - question: "Do I need the Testing Spring Boot Applications Masterclass first?"
      answer: "No, and you do not need to buy it: the Masterclass is included in the Bundle and Team licenses. This course assumes you have written Spring Boot tests before and know what @SpringBootTest and @WebMvcTest do. Start with the Masterclass modules if you want the foundations first."
    - question: "I already own the Masterclass or one of the bundled courses. Do I pay twice?"
      answer: "No. Take the Developer License for 329€: it is this course plus the Engine Kit, without the three bundled courses."
    - question: "Which coding agents are supported?"
      answer: "The course uses Claude Code for the demos. The kit consists of readable files (Markdown, pipeline files and scripts), so you can easily adopt it for other coding agents like Codex, GitHub Copilot and Cursor. Any agent that reads project files works."
    - question: "Can I use the skills with Codex?"
      answer: "Yes. The demos use Claude Code, but the skills follow the standardized SKILL.md format, so you can easily adopt them for Codex. The testing decisions in the skills are the same for every agent."
    - question: "Does it work with Maven and Gradle?"
      answer: "Yes. PetClinic uses Maven in the lessons, and the skills contain the Gradle equivalents for parallel execution, test tasks and Testcontainers reuse."
    - question: "Which Spring Boot and Java versions are covered?"
      answer: "Recorded with Spring Boot 4 and Java 21. The skills handle the differences to Spring Boot 3.x, for example @MockBean versus @MockitoBean."
    - question: "How long do I have access, and what happens after the update window?"
      answer: "The lessons of all four courses stay yours forever. Engine Kit updates are included for 12 months (Developer and Bundle licenses) or 24 months (Team License). After that you renew for 129€ per year to keep receiving updates, or you keep the version from your purchase window and nothing is taken away."
    - question: "Can I pay from a company training budget or buy for a team?"
      answer: "Yes. Every license comes with an invoice for your employer on request, and 490€ fits most no-approval training budgets. For 6 or more developers, request an offer. For teams, the Team License has 5 seats, a 2-hour Onboarding Workshop on your codebase and 30 days of async Q&A. Email me if you need a purchase order or a custom invoice."
    - question: "Can I share my license with my team?"
      answer: "One license per developer. The Team License covers five developers and a shared repository. For more, request an offer."
    - question: "What do I get in the Team License that I do not get with five Bundle Licenses?"
      answer: "The 2-hour Onboarding Workshop on your codebase, 30 days of direct support, 24 months of updates and one invoice."
    - question: "How much time will we save?"
      answer: "It depends on your project. Use the two consulting cases above as a reference: 26 to 12 minutes at ImmoScout24 and 15 to 3 minutes at AboutBits. Both came from hands-on consulting, and your result depends on your project."
    - question: "Does it work with legacy test suites?"
      answer: "Yes. Brownfield and greenfield projects are covered. Expect some tuning."
    - question: "Is this only for Spring Boot?"
      answer: "Yes. The method fits other stacks, but all examples and skills target Spring Boot."
    - question: "What if the course is not for me?"
      answer: "Email me within 60 days of getting access and you get a full refund, no questions asked. For the Team License the guarantee ends once the Onboarding Workshop has taken place."

finalCta:
  headline: "Put a Fast Feedback Engine into your development process"
  text: "The course, the Engine Kit and the full testing academy. Start on your own project today."
  primaryCta: { label: "See licenses", href: "#pricing" }
  companyNote: "Team of six or more? Request an offer or email me for a quote."

---
