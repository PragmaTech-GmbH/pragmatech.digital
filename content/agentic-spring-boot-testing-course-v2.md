---
title: "Build your team's Fast Feedback Engine | Agentic Testing for Spring Boot"
description: "A practical blueprint for connecting Spring Boot development, coding agents, local tests and CI in your own repository."
layout: course-landing-v2
standalone: true
robots: "noindex, nofollow"
build:
  list: never

hero:
  label: "Agentic Testing for Spring Boot"
  title: "Different agents."
  accent: "One engineering standard."
  intro: "Your agents can write more code than your team can review. Build your own Fast Feedback Engine to catch mistakes as you develop, before they pile up in pull requests."
  offer: "Equip five developers with the Spring Boot course, the Fast Feedback Engine Kit and a two-hour workshop with Philip Riecks on your codebase."

problem:
  title: "More code to review. Less time to verify it."
  intro: "An agent opens a pull request with hundreds of lines of code and a dozen new tests. The build is green. Would your team merge it?"
  symptoms:
    - title: "The tests miss the same mistake."
      text: "When the agent writes both the feature and its tests, a misunderstood requirement can slip through both."
    - title: "Feedback arrives too late."
      text: "By the time CI reports a failure, the developer has moved on and the agent has started the next change."
    - title: "Reviewers become the safety net."
      text: "Instead of reviewing design decisions, senior developers have to reconstruct what each change actually does."

engine:
  title: "We give you the blueprint. You build the engine."
  definition: "A Fast Feedback Engine isn't a tool you buy from PragmaTech. It's a set of engineering practices your Spring Boot team applies throughout development, from the first change in the IDE to the last check before release."
  example: "For example, your team decides how to test a new endpoint. An agent skill captures that decision, a local command runs the right tests, and CI enforces the same standard on every pull request."
  kitTitle: "What we provide"
  kitIntro: "The course shows you how to adapt the Fast Feedback Engine Kit to your repository. You choose what fits, edit the files and maintain them with your code."
  contents:
    - "Reusable agent skills for Spring Boot testing and review"
    - "Tooling recommendations for your local development setup"
    - "Recommended MCP servers and guidance on permissions"
    - "CI/CD workflows and build performance checks"
  qualities:
    - title: "Blazing fast"
      text: "Run the smallest useful test while the change is still fresh. Reuse Spring contexts and containers instead of restarting them for every test."
    - title: "Comprehensive"
      text: "Cover the risks that matter, from business rules and HTTP behavior to database queries against real infrastructure."
    - title: "Trustworthy"
      text: "Check the intended behavior, not just a successful response. A useful test goes red when you break the feature it protects."

agents: ["Claude Code", "Copilot", "Codex", "Cursor"]

layers:
  - title: "Engineering practices"
    action: "Define the change"
    learn: "Break a feature into small pull requests with clear acceptance criteria."
    job: "How do we work together?"
    text: "Agree on what a change should do before writing code. Keep changes small enough that a teammate can review the intent, whether a person or an agent wrote the first draft."
    examples: "Small changes · TDD · Git workflows · Code review"
    kit: "Team playbook and review checklist"
  - title: "Agent tools & permissions"
    action: "Connect the tools"
    learn: "Configure code navigation, choose MCP servers and set approval boundaries."
    job: "What can our agents access?"
    text: "Connect agents to the tools developers use to understand the codebase and run the project. Decide together which actions need approval."
    examples: "Coding agents · MCP servers · Language servers · Hooks"
    kit: "mcp/ · Tool configuration and permissions"
  - title: "Agent rules & skills"
    action: "Apply team rules"
    learn: "Decide what belongs in AGENTS.md, a reusable skill or a one-off prompt."
    job: "How do agents learn our standards?"
    text: "Write down project conventions once. Turn recurring decisions into reusable skills so a new agent can follow the same practices as the rest of the team."
    examples: "AGENTS.md · CLAUDE.md · Testing and review skills"
    kit: "Project instructions and seven SKILL.md files"
  - title: "Spring Boot test strategy"
    action: "Choose the tests"
    learn: "Choose between a unit test, a Spring slice and a full integration test."
    job: "How do we know a change works?"
    text: "Match the test to the risk. Check isolated logic quickly and exercise real dependencies where the interaction matters."
    examples: "Unit tests · Spring slices · Integration tests · End-to-end tests"
    kit: "Unit, slice and integration testing skills"
  - title: "Fast local builds"
    action: "Run locally"
    learn: "Reuse Spring contexts and Testcontainers to shorten the local feedback loop."
    job: "How soon can we spot a mistake?"
    text: "Make the same fast feedback available on every laptop. Give developers and agents a repeatable way to build, run and test the part they just changed."
    examples: "Maven · Gradle · Spring context caching · Testcontainers"
    kit: "local/ · Development hooks and test commands"
  - title: "CI/CD quality gates"
    action: "Verify before release"
    learn: "Set a build budget and flag regressions in your CI pipeline."
    job: "What needs to be true before we ship?"
    text: "Apply the team's release criteria to every change. Track how long verification takes so the pipeline stays useful as the codebase grows."
    examples: "CI pipelines · Build budgets · Regression detection"
    kit: "ci/ + audit/ · Pipeline examples and build budgets"

demo:
  title: "Would your tests catch a missing validation rule?"
  intro: "A coding agent changes the Spring PetClinic owner form. A missing last name should trigger a field error. The form still returns HTTP 200, even if the controller forgets to validate it."
  checks:
    - title: "Without a shared rule"
      code: |-
        mockMvc.perform(invalidForm)
            .andExpect(status().isOk());
      result: "Still green. The server responded, but the test never checked the validation error."
    - title: "With your team's web testing skill"
      code: |-
        mockMvc.perform(invalidForm)
            .andExpect(model()
                .attributeHasFieldErrors(
                    "owner", "lastName"));
      result: "Fails as intended. The model no longer reports the missing last name."
  takeaway: "Fix it once in the team's workflow: teach the skill to check field errors, run the test locally, then keep it in CI. The next developer starts with the same rule."

kit:
  - file: "AGENTS.md / CLAUDE.md"
    description: "Project instructions and the commands your team uses."
  - file: "skills/"
    description: "Seven editable skills for unit, slice, Web MVC, integration and end-to-end tests, Testcontainers and test review."
  - file: "local/ + mcp/"
    description: "Local hooks, tool configuration and guidance on which MCP servers to connect."
  - file: "audit/ + ci/"
    description: "A baseline scorecard, pipeline examples and checks for rising Spring context counts."
---
