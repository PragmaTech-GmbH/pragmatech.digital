---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today, episode four: Common Spring Boot Testing Mistake number one, the Golden Hammer."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 04</span>Testing Mistake #1:<br>The Golden Hammer</div>

---

<!--
Voice-over: "Ask your agent for a controller test, and chances are you get @SpringBootTest. It starts your entire application, database included, to check one HTTP endpoint."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 04/24</div>

# Controller test?<br>**@SpringBootTest.**

<div class="takeaway">The whole application starts<br>to check one HTTP endpoint.</div>

---

<!--
Voice-over: "If all you have is a hammer, everything looks like a nail." (on-screen text, or spoken)
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 04/24</div>

# The Golden<br>**Hammer**

<div class="takeaway">If all you have is a hammer,<br>everything looks like a nail.</div>

---

<!--
Voice-over: "Did you know you can slice the context? @WebMvcTest starts only the web layer. You mock the service behind the controller, and the test runs in a fraction of the time."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 04/24</div>

# Slice the context.<br>**@WebMvcTest**

<div class="takeaway">Only the web layer starts.<br>Mock the service behind it.</div>

---

<!--
Voice-over: "And the web layer is only one slice. There's one for JPA, for JSON, for HTTP clients, and you can even write your own."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 04/24</div>

# There is a slice<br>**for that**

<div class="takeaway">JPA, JSON, HTTP clients<br>and your own.</div>

---

<!--
Voice-over: "What's your most used test slice annotation? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 04/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">What's your most used<br>test slice annotation?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
