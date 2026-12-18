---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today, episode fifteen: Common Spring Boot Testing Mistake number four: The Phantom Commit."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 15</span>Testing Mistake #4:<br>The Phantom<br>Commit</div>

---

<!--
Voice-over: "Your agent has a favorite way to clean up test data: Transactional on the test."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# Common Mistake #4<br>**The Phantom Commit**

---

<!--
Voice-over: "Spring opens a transaction before the test and rolls it back afterwards. Nothing is ever committed. But this transaction belongs to the test's thread."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# The test<br>**transaction**

---

<!--
Voice-over: "With MockMvc, your code runs in that same thread and joins the test's transaction. Hibernate keeps one session open the whole time. Lazy loading always works, and some SQL may never reach the database. Green in the test, an exception in production."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# Same thread,<br>**one transaction**

---

<!--
Voice-over: "Now start the application on a random port and send a real HTTP request. The server answers in its own thread, with its own transaction."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# Two threads,<br>**two transactions**

---

<!--
Voice-over: "It can't see your uncommitted test data. And what the server commits, your rollback won't undo."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# The proof<br>**in the log**

---

<!--
Voice-over: "That's the phantom commit: one test, two transactions. So before Transactional goes on a test, ask: which thread runs my code?"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# Which thread<br>**runs my code?**

---

<!--
Voice-over: "(no voice-over: the link is in the description)"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# Save your<br>**free seat**

---

<!--
Voice-over: "How do you clean up your test data: rollback, delete statements, or not at all? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 15/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">How do you clean up test data?<br>Rollback, delete, or not at all?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
