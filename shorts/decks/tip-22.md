---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today episode twenty-two: Stop Feeding Your Agent Build Noise."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 22</span>Stop Feeding<br>Your Agent<br>Build Noise</div>


---

<!--
Voice-over: "Every time your agent runs the build, it reads the whole log: 353 lines, roughly 16,000 tokens. Most of it is noise."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 22/24</div>

# The agent reads<br>**the whole log**

---

<!--
Voice-over: "Fix one: Maven's quiet mode, dash q. In a Spring Boot build, add one flag so the test logs go to files. Put it in your CLAUDE.md. Same build, same tests: one line."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 22/24</div>

# Quiet mode<br>**in CLAUDE.md**

---

<!--
Voice-over: "And when a test fails, the failure is still there."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 22/24</div>

# The failure<br>**stays visible**

---

<!--
Voice-over: "Fix two works for every command, not only Maven: rtk. It sits between your agent and the shell and filters the output before the agent reads it. Git, test runs, Docker logs."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 22/24</div>

# rtk sits between<br>**agent and shell**

---

<!--
Voice-over: "One setup command, and rtk gain shows what you saved. On my machine: 1.5 million tokens, 32 percent. Estimated by rtk."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 22/24</div>

# rtk gain<br>**shows the savings**

---

<!--
Voice-over: "Less noise, same signal."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 22/24</div>

# Two fixes<br>**one clean log**

---

<!--
Voice-over: "Which build tool does your agent run: Maven or Gradle? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 22/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">Which build tool does your agent run?<br>Maven or Gradle?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
