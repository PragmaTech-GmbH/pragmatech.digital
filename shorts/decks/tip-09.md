---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today episode nine: Find the Context Tax With the Spring Test Profiler."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 09</span>Find the Context Tax<br>With the Spring Test Profiler</div>

---

<!--
Voice-over: "Two days ago we saw the context tax: every new mock combination starts one more Spring context. Your agent adds them without noticing. So how much are you paying?"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# Two days ago<br>**the context tax**

---

<!--
Voice-over: "Add the Spring Test Profiler. It's open source and a single test dependency. Run a build, then open the target slash spring-test-profiler folder, and there is your report."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# One dependency<br>**Spring Test Profiler**

---

<!--
Voice-over: "How many contexts started, your cache hit ratio, and which tests couldn't reuse a context."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# The report<br>**Your context tax**

---

<!--
Voice-over: "In my demo project, the report shows five contexts."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# Demo project<br>**Five contexts**

---

<!--
Voice-over: "The fix is one shared base class, so all integration tests use the same configuration."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# The fix<br>**One shared base class**

---

<!--
Voice-over: "Now it's one context, and the hit ratio goes from 0.44 to 0.89."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# Now it's<br>**one context**

---

<!--
Voice-over: "On two client projects, this took the build from 26 to 12 minutes, and from 15 to 3."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# On two client<br>**projects**

---

<!--
Voice-over: "What slows down your build the most? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 09/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">What slows down<br>your build the most?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
