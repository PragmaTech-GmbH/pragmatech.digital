---
marp: true
theme: pragmatech-short
size: short
class: tip
paginate: false
---

<!-- _class: tip door -->

<!--
Voice-over: "Welcome to Agentic Advent, 24 bite-sized best practices for AI-assisted Spring Boot development and testing until Christmas. Today, episode five: Spring Test's number one hidden gem."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="series">Agentic Advent</div>
<div class="seriesTitle">24 bite-sized best practices for<br>AI-assisted Spring Boot<br>development and testing</div>

<div class="teaser"><span>Tip 05</span>Spring Test's<br>#1 Hidden Gem</div>

---

<!--
Voice-over: "There's a treasure buried in every Spring Boot project, and many developers don't know it's there: the context cache. It's the golden key to blazing fast tests."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 05/24</div>

# A treasure in<br>**every project**

<div class="takeaway">The context cache is the golden key<br>to blazing fast tests.</div>

---

<!--
Voice-over: "Starting a Spring context takes seconds. So once the first test has started one, Spring keeps it in the cache, under a unique context setup ID."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 05/24</div>

# Starting a context<br>**takes seconds**

<div class="takeaway">After the first test,<br>Spring keeps the started context.</div>

---

<!--
Voice-over: "The next test has the exact same setup ID? It gets the running context handed over and skips the startup."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 05/24</div>

# Same setup ID?<br>**Skip the startup**

<div class="takeaway">The next test gets the running<br>context handed over.</div>

---

<!--
Voice-over: "But change one thing, like a profile, a property or a mocked bean, and you get a new setup ID. Spring starts another context."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 05/24</div>

# Change one thing,<br>**get a new context**

<div class="takeaway">A profile, a property or a mocked bean<br>starts another context.</div>

---

<!--
Voice-over: "Three tests, two context starts. So the fewer different contexts your suite needs, the faster it runs. How to get the most out of it? We'll see in the next episodes."
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 05/24</div>

# Fewer contexts,<br>**faster suite**

<div class="takeaway">How to get the most out of it?<br>See the next episodes.</div>

---

<!--
Voice-over: "Did you already know about the context cache? Yes or no? Comment below to win the Bundle Edition of my Agentic Testing for Spring Boot online course that includes my skill library. On the 24th of December we'll raffle a lucky winner!"
-->

<img class="logo" src="../theme/assets/logo.webp" alt="PragmaTech">

<div class="dayBadge">Agentic Advent · 05/24</div>

# Thank you!<br>**Win the course**

<div class="takeaway" style="top:1290px"><strong style="font-size:1.15em;color:#fff">Did you already know about<br>the context cache? Yes or no?</strong><br><span style="font-size:0.82em">From all comments until 24 December<br>we raffle one Bundle Edition.</span><br><span style="font-size:0.55em;color:#94a3b8">pragmatech.digital/agentic-spring-boot-testing-course</span></div>
