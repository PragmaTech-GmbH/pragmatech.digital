---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today, episode seven: Common Spring Boot Testing Mistake number two, the Context Tax."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 07</span>Testing Mistake #2:<br>The Context Tax</div>

---

<!--
Voice-over: "Every ApplicationContext you use for testing comes with a price. And your agent pays it more often than you think."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 07/24</div>

# Common Mistake #2<br>**The Context Tax**

---

<!--
Voice-over: "Here's your test. @SpringBootTest with one mock. Spring starts the context once, and keeps it in the cache."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 07/24</div>

# Your test<br>**One context, cached**

<div class="takeaway" style="font-size:0.7em;color:#94a3b8">Example values · mid-size Spring Boot app</div>

---

<!--
Voice-over: "Now your agent writes a new test. Same annotations, but one different mock, because that's the fastest way to get the test green. For Spring, that's a different configuration. Cache miss. A second context starts."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 07/24</div>

# Your agent's new test<br>**One different mock**

<div class="takeaway" style="font-size:0.7em;color:#94a3b8">Example values · mid-size Spring Boot app</div>

---

<!--
Voice-over: "Check your build log. Two test classes, two context starts, and more than sixteen seconds just for startup. Same app, started twice."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 07/24</div>

# Check your build log<br>**Two context starts**

---

<!--
Voice-over: "Every new mock combination starts one more context. And agents add a new mock for every test class. How to detect and avoid it? That's coming up in Agentic Advent."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 07/24</div>

# The tax<br>**adds up**

---

<!--
Voice-over: "How many Spring contexts does your test suite start? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 07/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">How many Spring contexts<br>does your test suite start?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
