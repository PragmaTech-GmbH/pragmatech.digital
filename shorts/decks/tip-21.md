---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today episode twenty-one: Common Spring Boot Testing Mistake number three, the Production Parity Trap."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 21</span>Testing Mistake #3:<br>The Production<br>Parity Trap</div>


---

<!--
Voice-over: "You ask your agent for a repository test."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 21/24</div>

# Common Mistake #3<br>**Parity Trap**

---

<!--
Voice-over: "It writes a DataJpaTest. Green within seconds. Nice. But which database did that test use? Not yours."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 21/24</div>

# The agent writes<br>**a repository test**

---

<!--
Voice-over: "By default, DataJpaTest swaps in an embedded in-memory database. Your production runs PostgreSQL."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 21/24</div>

# Silently swapped<br>**for H2**

---

<!--
Voice-over: "H2 in PostgreSQL mode is a costume, not the engine. So the test is green, and the query still fails in production."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 21/24</div>

# H2, dressed as<br>**PostgreSQL**

---

<!--
Voice-over: "The fix: Testcontainers. Start the real PostgreSQL, pinned to your production version. Add ServiceConnection, and Spring Boot wires it up. No manual connection properties."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 21/24</div>

# Test against<br>**the real engine**

---

<!--
Voice-over: "Your agent trusts a green test. So give it feedback from the real database."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 21/24</div>

# Your agent<br>**trusts green**

---

<!--
Voice-over: "Which database do your tests run against: H2 or the real one? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 21/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">Which database do your tests run against?<br>H2 or the real one?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
