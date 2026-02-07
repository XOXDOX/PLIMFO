const heroImages = {
  Semua: "https://source.unsplash.com/1600x900/?magazine,reading",
  Olahraga: "https://source.unsplash.com/1600x900/?sports,stadium",
  AI: "https://source.unsplash.com/1600x900/?artificial-intelligence,technology",
  Kuliner: "https://source.unsplash.com/1600x900/?food,cuisine"
};
const articles = [
  {
    id: "olahraga-1",
    title: "The Science of Endurance Running",
    author: "Olimfo Editorial",
    date: "2026-01-15",
    category: "Olahraga",
    image: "https://unsplash.com/photos/woman-jogs-past-a-yellow-delivery-robot-on-sidewalk-E0ilXeYCu6o",
    tags: ["training", "physiology", "marathon"],
    excerpt: "How physiology, pacing, and recovery shape distance performance.",
    content: "Endurance running is a delicate balance of physiology, psychology, and strategy. Sustainable pacing is the cornerstone, allowing athletes to maintain a steady output while avoiding early lactate accumulation. Aerobic capacity improves through long runs that build mitochondrial density and capillary networks, enabling more efficient oxygen delivery to working muscles. Strength training enhances economy and injury resilience, while mobility preserves efficient biomechanics over time. Nutrition and hydration tailor energy availability to the demands of training and racing. \n\nPacing decisions are rooted in perceived exertion, heart-rate zones, and increasingly, power metrics. Runners learn to distribute effort evenly, reserving energy for late-race surges. Strategic workouts such as tempo runs and intervals amplify the ability to sustain speed near lactate threshold. Smart recovery consolidates gains with sleep, low-intensity movement, and periodization that cycles stress and rest. Wearables provide live feedback, but mindful self-awareness remains essential to interpret signals in context. \n\nModern coaching blends data with experience. Long-term progress is driven by consistency rather than spikes in training volume. The best programs respect individuality, aligning load progression with each runner's response. Over months and years, small improvements compound—transforming sustainable habits into exceptional race-day performances."
  },
  {
    id: "olahraga-2",
    title: "Inside Elite Coaching: Strategy, Culture, Results",
    author: "Olimfo Editorial",
    date: "2026-01-22",
    category: "Olahraga",
    image: "https://source.unsplash.com/800x600/?coach,soccer",
    tags: ["coaching", "leadership", "culture"],
    excerpt: "How elite coaches align tactics, culture, and development.",
    content: "Elite coaches blend tactical clarity with human leadership. The best plans are simple enough to execute under pressure yet flexible enough to adapt mid-game. They translate complex principles into frameworks players can feel: spacing, timing, and roles. Culture anchors those frameworks—trust, accountability, and communication—so players know what to expect from each other. \n\nDevelopment is a process, not a slogan. Coaches structure deliberate practice with constraints that force learning. Players refine decision-making through small-sided games that replicate real tempo and stress. Feedback is specific, immediate, and trackable, focusing on controllable actions. Technology extends the coaching lens with video, tracking, and analytics, but the message still travels person-to-person. \n\nResults follow when alignment persists across months and seasons. Teams build identity from shared standards, not motivational speeches. Grand goals become weekly micro-goals: recovery, detail, repetition. Sustained excellence emerges where clarity meets care—systems and relationships working in concert."
  },
  {
    id: "olahraga-3",
    title: "Basketball Analytics: Decisions at Game Speed",
    author: "Olimfo Editorial",
    date: "2026-01-28",
    category: "Olahraga",
    image: "https://source.unsplash.com/800x600/?basketball,court",
    tags: ["analytics", "decision-making", "strategy"],
    excerpt: "How data informs spacing, shot selection, and matchups.",
    content: "Basketball analytics translates possessions into probabilities. Spacing creates high-value shots by stretching help defenders and enabling drive-and-kick actions. Shot selection optimizes expected points: corner threes, restricted-area finishes, and free throws usually outperform midrange pull-ups unless a specific player elevates their efficiency. Lineup data reveals matchups and synergy, highlighting groups that accelerate pace or reduce fouling. \n\nOn the floor, decisions must be instantaneous. Players learn trigger rules—one-more pass, paint-touch collapse, baseline drift—that encode analytics into muscle memory. Coaches design sets to attack weak help, flood a zone with overload, or pull rim protection outside. Defensive metrics inform coverages: switching to flatten actions, top-locking shooters, or funneling drives toward length. \n\nThe best teams combine numbers with nuance. Context matters: fatigue, whistle patterns, and spacing discipline can swing outcomes beyond pure models. Analytics frames the question; experience chooses the right answer at game speed."
  },
  {
    id: "olahraga-4",
    title: "Recovery That Wins: Sleep, Load, and Adaptation",
    author: "Olimfo Editorial",
    date: "2026-02-02",
    category: "Olahraga",
    image: "https://source.unsplash.com/800x600/?recovery,athlete",
    tags: ["recovery", "adaptation", "sleep"],
    excerpt: "Why recovery practices determine long-term performance.",
    content: "Recovery consolidates the benefits of training. Sleep is the primary performance enhancer, regulating hormones, restoring the nervous system, and integrating motor learning. Load management structures training stress to fit capacity, avoiding injury-inducing spikes. Active recovery promotes circulation, reduces stiffness, and maintains momentum without accumulating fatigue. \n\nAdaptation requires patience. Athletes progress by alternating focused stress with adequate rest, building tissues that tolerate higher intensity. Cold exposure, compression, and manual therapy may support recovery, but without consistent sleep and smart programming, they are accessories rather than drivers. Nutrition balances energy, protein, and micronutrients to fuel repair. \n\nThe competitive edge comes from consistency. Teams invest in recovery because performance is a season-long project. Those who respect the process can train harder, last longer, and peak when it counts."
  },
  {
    id: "olahraga-5",
    title: "Youth Sports: Character Through Competition",
    author: "Olimfo Editorial",
    date: "2026-02-05",
    category: "Olahraga",
    image: "https://source.unsplash.com/800x600/?youth,sports",
    tags: ["youth", "development", "education"],
    excerpt: "How youth sports teach resilience, teamwork, and respect.",
    content: "Youth sports are classrooms for character. Competition introduces stress and feedback in safe doses, showing kids how to respond rather than react. Coaches teach effort, teamwork, and respect through clear standards and joyful repetition. \n\nPrograms thrive when they balance teaching with play. Skill development occurs through games that invite curiosity and problem-solving. Parents support by praising effort, not outcomes, while administrators build inclusive environments with diverse pathways for participation. \n\nThe goal is lifelong engagement. When kids feel capable and connected, they keep moving, learning, and contributing. The lessons outlast the scoreboard."
  },
  {
    id: "ai-1",
    title: "Beyond Language: Transformers for Vision and Audio",
    author: "Olimfo Editorial",
    date: "2026-01-12",
    category: "AI",
    image: "https://source.unsplash.com/800x600/?artificial-intelligence,neural-network",
    tags: ["transformers", "multimodal", "vision"],
    excerpt: "How transformer architectures unify signals across modalities.",
    content: "Transformers model relationships through attention, making them well-suited beyond text. In vision, patches replace tokens, enabling models to reason about spatial relationships. For audio, frames capture temporal structure while attention aggregates meaningful segments. Multimodal models align representations from images, audio, and text into shared spaces, unlocking retrieval, captioning, and grounding tasks. \n\nTraining relies on scale and diversity. Pretraining with contrastive objectives connects modalities, while fine-tuning personalizes capabilities to downstream tasks. Efficient variants reduce latency through sparse attention and distillation, allowing deployment on edge devices. \n\nThe trend is integration. Systems increasingly combine perception, reasoning, and action, moving toward agents that understand scenes, interpret instructions, and respond in context."
  },
  {
    id: "ai-2",
    title: "Responsible AI: Governance, Risk, and Accountability",
    author: "Olimfo Editorial",
    date: "2026-01-20",
    category: "AI",
    image: "https://source.unsplash.com/800x600/?ethics,ai",
    tags: ["governance", "risk", "trust"],
    excerpt: "Why trustworthy AI needs policy, tooling, and process.",
    content: "Responsible AI is a system, not a checklist. Governance defines roles, approval gates, and documentation that make decisions traceable. Risk management identifies harms across privacy, bias, security, and misuse, then mitigates them with controls and monitoring. Accountability assigns ownership for incidents and remediation so organizations learn and improve. \n\nTooling operationalizes responsibility. Evaluations measure robustness and fairness, red-teaming probes failure modes, and telemetry surfaces drift and anomalies. Policies become living processes when connected to the developer workflow. \n\nTrust grows from transparency and continuous improvement. Clear communication about capabilities and limits, combined with user controls, sets realistic expectations. Responsible AI aligns progress with public interest."
  },
  {
    id: "ai-3",
    title: "AI in Healthcare: Diagnostics With Context",
    author: "Olimfo Editorial",
    date: "2026-01-27",
    category: "AI",
    image: "https://source.unsplash.com/800x600/?healthcare,medical,ai",
    tags: ["healthcare", "diagnostics", "context"],
    excerpt: "From pattern recognition to clinically useful decisions.",
    content: "AI aids diagnostics by surfacing patterns in complex data—images, signals, and notes. Models identify early signs that humans may miss, flag anomalies, and prioritize cases. Yet clinical usefulness depends on context: patient history, comorbidities, and workflow integration. Hybrid approaches combine model outputs with clinician judgment, enabling decision support rather than replacement. \n\nDeployment requires rigor. Data governance protects privacy, domain shift is managed through continuous evaluation, and interfaces fit into existing systems. Explanations help clinicians understand confidence and limitations, while escalation paths handle uncertainty. \n\nThe aim is better outcomes. When AI augments expertise and respects clinical realities, diagnostics become faster, safer, and more equitable."
  },
  {
    id: "ai-4",
    title: "Edge AI: Private, Fast, and Useful",
    author: "Olimfo Editorial",
    date: "2026-02-01",
    category: "AI",
    image: "https://source.unsplash.com/800x600/?edge,ai,chip",
    tags: ["edge", "privacy", "latency"],
    excerpt: "Why on-device models enable privacy and real-time interaction.",
    content: "Edge AI processes data where it is generated, reducing latency and preserving privacy. Smaller models and hardware acceleration make real-time inference practical on phones, sensors, and appliances. Use cases include vision for safety, speech for accessibility, and personalization without cloud dependence. \n\nDesign balances efficiency and accuracy. Quantization, pruning, and distillation reduce model size, while caching and batching stabilize performance. Security hardening prevents model tampering and protects local data. \n\nEdge deployments create resilient systems that keep working offline. The future blends local intelligence with cloud orchestration for scalable, trustworthy experiences."
  },
  {
    id: "ai-5",
    title: "Prompt Design as Product: UX for Language Models",
    author: "Olimfo Editorial",
    date: "2026-02-04",
    category: "AI",
    image: "https://source.unsplash.com/800x600/?prompt,ux,ai",
    tags: ["prompting", "ux", "language-models"],
    excerpt: "How structured prompts and feedback loops create reliable experiences.",
    content: "Prompt design is a UX discipline. Structured instructions, examples, and constraints guide model behavior while guardrails handle errors and edge cases. Feedback loops capture user signals and improve responses over time. Interfaces clarify intent with mode switching, input validation, and visible system state. \n\nReliability grows from measurement. Test suites evaluate regressions, content policies protect users, and sandboxing limits impact from failures. Teams iterate prompts the way they iterate copy and flows—through design, testing, and continuous learning. \n\nWell-designed prompts turn raw capability into dependable products. The craft is to make powerful systems feel simple, safe, and useful."
  },
  {
    id: "kuliner-1",
    title: "Fermentation: Flavor, Texture, and Time",
    author: "Olimfo Editorial",
    date: "2026-01-10",
    category: "Kuliner",
    image: "https://source.unsplash.com/800x600/?fermentation,kimchi",
    tags: ["fermentation", "technique", "flavor"],
    excerpt: "How microbes build complexity in everyday foods.",
    content: "Fermentation transforms simple ingredients into layered flavors. Microbes metabolize sugars, producing acids, alcohols, and gases that create distinctive aromas and textures. Techniques range from lactic fermentations for vegetables to yeasts in bread and beverages. Temperature, salt, and time steer outcomes toward crispness, tang, or softness. \n\nSafety is managed through clean vessels, proper salt ratios, and oxygen control. Starter cultures create consistency, while wild ferments embrace terroir. The craft is learning to taste the process—observing bubbles, aromas, and firmness as signals of progress. \n\nThe result is living food. Ferments sharpen dishes, enrich nutrition, and connect cooks to traditions that value patience and care."
  },
  {
    id: "kuliner-2",
    title: "Coffee Extraction: Precision in Every Cup",
    author: "Olimfo Editorial",
    date: "2026-01-18",
    category: "Kuliner",
    image: "https://source.unsplash.com/800x600/?coffee,barista",
    tags: ["coffee", "extraction", "precision"],
    excerpt: "Why grind, dose, and water chemistry matter.",
    content: "Coffee extraction balances dissolution and flow. Grind size regulates surface area, while dose sets concentration. Water chemistry—hardness, alkalinity, and temperature—shapes which compounds dissolve and how they taste. Even distribution and stable pressure minimize channeling, allowing uniform extraction across the basket. \n\nDialing-in is iterative. Taste guides adjustments, aiming for sweetness, clarity, and mouthfeel without bitterness or sourness. Tools help but cannot replace the palate; the goal is repeatable quality. \n\nWhen process and ingredients align, each cup reveals origin, roast, and craft with remarkable precision."
  },
  {
    id: "kuliner-3",
    title: "Street Food Economies: Quick, Local, Creative",
    author: "Olimfo Editorial",
    date: "2026-01-25",
    category: "Kuliner",
    image: "https://source.unsplash.com/800x600/?street-food,market",
    tags: ["street-food", "economy", "culture"],
    excerpt: "How vendors innovate within constraints of speed and space.",
    content: "Street food thrives on constraints. Vendors design menus for speed, consistency, and portability, using batch prep and modular components. Creativity emerges from local ingredients and techniques—grilling, stir-frying, stewing—adapted to small stalls and changing crowds. \n\nEconomies are relational. Regular customers provide feedback and stability, while vendors share knowledge across networks. Regulations shape hygiene and access to space, and smart compliance builds trust. \n\nThe cuisine is communal. Street food connects neighborhoods through taste, memory, and stories, turning daily meals into shared culture."
  },
  {
    id: "kuliner-4",
    title: "Pastry Techniques: Structure and Tenderness",
    author: "Olimfo Editorial",
    date: "2026-01-30",
    category: "Kuliner",
    image: "https://source.unsplash.com/800x600/?pastry,dessert",
    tags: ["pastry", "technique", "baking"],
    excerpt: "How lamination, emulsions, and temperature shape results.",
    content: "Pastry rewards precision. Lamination builds flaky layers through cold butter and gentle folds, while emulsions stabilize custards and creams. Temperature controls everything: butter plasticity, gluten development, and sugar crystallization. \n\nMise en place reduces errors. Accurate weighing, pre-chilled tools, and time management prevent rushed steps. Bakers learn tactile cues—dough elasticity, cream sheen, caramel color—to decide when to proceed. \n\nThe craft is patience and restraint. When structure and tenderness align, texture becomes a language that speaks for itself."
  },
  {
    id: "kuliner-5",
    title: "Regional Italian: A Map of Flavor",
    author: "Olimfo Editorial",
    date: "2026-02-03",
    category: "Kuliner",
    image: "https://source.unsplash.com/800x600/?italian-food,pasta",
    tags: ["italy", "regional", "tradition"],
    excerpt: "Why geography and history define techniques and ingredients.",
    content: "Italian cuisine is a mosaic of regions. Northern dishes lean on butter, rice, and alpine cheeses, while the south celebrates olive oil, tomatoes, and seafood. Pasta shapes and sauces reflect local resources and histories. \n\nTradition guides adaptation. Home cooks respect methods—slow braises, careful emulsions, fresh herbs—while substituting ingredients with intent. Wine pairings and simple desserts complete balanced meals. \n\nThe map is living. Regional cooking evolves with migration, agriculture, and taste, preserving identity while welcoming change."
  }
];
const state = {
  category: "Semua",
  query: ""
};
const hero = document.getElementById("hero");
const navItems = Array.from(document.querySelectorAll(".nav-item"));
const searchInput = document.getElementById("searchInput");
const articlesEl = document.getElementById("articles");
const modal = document.getElementById("modal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalText = document.getElementById("modalText");
function setHero(category) {
  const url = heroImages[category] || heroImages.Semua;
  hero.style.backgroundImage = "url('" + url + "')";
}
function formatDate(iso) {
  const d = new Date(iso);
  const day = d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  return day;
}
function matchesQuery(article, q) {
  if (!q) return true;
  const s = q.toLowerCase();
  return article.title.toLowerCase().includes(s) || article.excerpt.toLowerCase().includes(s) || article.content.toLowerCase().includes(s) || article.tags.join(" ").toLowerCase().includes(s);
}
function createCard(article) {
  const card = document.createElement("article");
  card.className = "card";
  const img = document.createElement("img");
  img.className = "card-image";
  img.src = article.image;
  img.alt = article.title;
  card.appendChild(img);
  const body = document.createElement("div");
  body.className = "card-body";
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = article.title;
  body.appendChild(title);
  const meta = document.createElement("div");
  meta.className = "card-meta";
  const cat = document.createElement("span");
  const catClass = article.category === "Olahraga" ? "olahraga" : article.category === "AI" ? "ai" : "kuliner";
  cat.className = "badge " + catClass;
  cat.textContent = article.category;
  const date = document.createElement("span");
  date.textContent = formatDate(article.date);
  meta.appendChild(cat);
  meta.appendChild(date);
  body.appendChild(meta);
  const excerpt = document.createElement("p");
  excerpt.className = "card-excerpt";
  excerpt.textContent = article.excerpt;
  body.appendChild(excerpt);
  card.appendChild(body);
  const actions = document.createElement("div");
  actions.className = "card-actions";
  const readBtn = document.createElement("button");
  readBtn.className = "button primary";
  readBtn.textContent = "Baca Artikel";
  readBtn.addEventListener("click", function () {
    openModal(article);
  });
  actions.appendChild(readBtn);
  const shareBtn = document.createElement("button");
  shareBtn.className = "button";
  shareBtn.textContent = "Salin Tautan";
  shareBtn.addEventListener("click", function () {
    const url = location.origin + location.pathname + "#article-" + article.id;
    navigator.clipboard.writeText(url);
    shareBtn.textContent = "Tersalin";
    setTimeout(function () {
      shareBtn.textContent = "Salin Tautan";
    }, 1200);
  });
  actions.appendChild(shareBtn);
  card.appendChild(actions);
  return card;
}
function render() {
  setHero(state.category);
  navItems.forEach(function (b) {
    if (b.dataset.category === state.category) {
      b.classList.add("active");
    } else {
      b.classList.remove("active");
    }
  });
  const filtered = articles.filter(function (a) {
    const inCategory = state.category === "Semua" ? true : a.category === state.category;
    return inCategory && matchesQuery(a, state.query);
  });
  articlesEl.innerHTML = "";
  filtered.forEach(function (a) {
    const card = createCard(a);
    articlesEl.appendChild(card);
  });
}
function openModal(article) {
  modalImage.src = article.image;
  modalImage.alt = article.title;
  modalTitle.textContent = article.title;
  modalMeta.textContent = article.author + " • " + formatDate(article.date) + " • " + article.category;
  modalText.innerHTML = "";
  article.content.split("\n\n").forEach(function (p) {
    const el = document.createElement("p");
    el.textContent = p;
    modalText.appendChild(el);
  });
  modal.classList.add("show");
}
function closeModal() {
  modal.classList.remove("show");
}
navItems.forEach(function (btn) {
  btn.addEventListener("click", function () {
    state.category = btn.dataset.category;
    render();
  });
});
searchInput.addEventListener("input", function () {
  state.query = searchInput.value.trim();
  render();
});
modalBackdrop.addEventListener("click", closeModal);
modalClose.addEventListener("click", closeModal);
window.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeModal();
});
window.addEventListener("hashchange", function () {
  const id = location.hash.replace("#article-", "");
  const article = articles.find(function (a) { return a.id === id; });
  if (article) openModal(article);
});
render();
