---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today, episode twelve: Parallel unit tests, sequential integration tests."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 12</span>Parallel Unit Tests,<br>Sequential<br>Integration Tests</div>

---

<!--
Voice-over: "Your agent runs the tests after every change. So every second of your build counts."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# After every change<br>**Tests run**

---

<!--
Voice-over: "The easy win: run your tests in parallel. JUnit supports it, you only have to switch it on."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# The easy win<br>**Run in parallel**

---

<!--
Voice-over: "But switch it on for everything, and your integration tests start to fail. They share a database and a Spring context."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# But not for<br>**everything**

---

<!--
Voice-over: "So split it. Maven already runs two plugins: Surefire for your unit tests, Failsafe for your integration tests. Each plugin takes its own JUnit configuration parameters in the pom.xml."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# So split it<br>**Two plugins**

---

<!--
Voice-over: "For Surefire: parallel enabled, classes and methods concurrent. Your unit tests use all your cores."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# Surefire<br>**Parallel**

---

<!--
Voice-over: "For Failsafe: parallel disabled. Your integration tests run one after the other."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# Failsafe<br>**Sequential**

---

<!--
Voice-over: "Don't put this into junit-platform.properties. That file applies to both plugins."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# Don't use the<br>**properties file**

---

<!--
Voice-over: "Parallel where it's safe. Sequential where state is shared."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# The rule<br>**Split by state**

---

<!--
Voice-over: "Do you run your tests in parallel: all of them, only the unit tests, or none? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 12/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">Do you run your tests<br>in parallel?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
