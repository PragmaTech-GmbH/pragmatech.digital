---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today episode sixteen: See What Your Agent Changed in Your API."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 16</span>See What Your<br>Agent Changed<br>in Your API</div>

---

<!--
Voice-over: "Your agent renames one field in a DTO."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 16/24</div>

# The agent<br>**renames a field**

---

<!--
Voice-over: "The code compiles, the tests are green because the agent updated them too, and the pull request has forty changed files. Would you spot it in the review?"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 16/24</div>

# Green everywhere.<br>**Would you spot it?**

---

<!--
Voice-over: "Your OpenAPI spec would. It's generated from your code, so every API change shows up there. A diff tool like oasdiff compares the spec on main with the spec of your pull request."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 16/24</div>

# Your OpenAPI spec<br>**shows the change**

---

<!--
Voice-over: "You get two things. A readable changelog right in the pull request: what was added, what changed, what is gone."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 16/24</div>

# Changelog<br>**in the pull request**

---

<!--
Voice-over: "And a check that turns red on a breaking change."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 16/24</div>

# A check that<br>**turns red**

---

<!--
Voice-over: "One limit: the diff shows what changed, not who it breaks. So pair it with consumer-driven contracts. The diff shows the change, the contracts name the consumer that relies on it."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 16/24</div>

# Diff +<br>**contracts**

---

<!--
Voice-over: "How do you spot a breaking API change: in code review, with a tool, or when a consumer complains? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 16/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">How do you spot a breaking<br>API change? Review, tool, or complaint?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
