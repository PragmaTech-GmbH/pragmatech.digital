---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today episode seventeen: Common Spring Boot Testing Mistake number five, the Green Lie."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 17</span>Testing Mistake #5:<br>The Green<br>Lie</div>

---

<!--
Voice-over: "Your agent writes the tests for a new feature."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# Common Mistake #5<br>**The Green Lie**

---

<!--
Voice-over: "The build is green and coverage says 100%. Looks done."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# Build green.<br>**Coverage 100%**

---

<!--
Voice-over: "Now break the code on purpose. Flip one comparison or delete one line."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# Break the code<br>**on purpose**

---

<!--
Voice-over: "Run the tests again. Still green."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# **Still green**

---

<!--
Voice-over: "That's the Green Lie. Coverage shows which lines ran. It doesn't show whether a test notices when they're wrong. A test with a weak assertion still counts as covered. Agents get there fast, because a green build and a coverage number are easy targets."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# Covered is<br>**not tested**

---

<!--
Voice-over: "Mutation testing automates this check. A tool changes your code in small ways, one mutant at a time. If a test turns red, the mutant is killed. If everything stays green, the mutant survived, and you found a gap."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# Mutation testing<br>**in one idea**

---

<!--
Voice-over: "For Java, the tool is PIT. It has a Maven and a Gradle plugin and reports a mutation score: the share of mutants your tests killed. In my demo, coverage says 100 percent, but the mutation score is only 50. So run PIT on the code your agent touched, and let the agent fix the survivors."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# PIT shows<br>**the survivors**

---

<!--
Voice-over: "What's your coverage target: 80%, 100%, or none at all? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 17/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">What is your coverage target?<br>80%, 100%, or none at all?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
