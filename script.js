// 1. Wildlife Species Dataset
const speciesData = [
  {
    id: 1,
    name: "Snow Leopard",
    scientific: "Panthera uncia",
    category: "Mammals",
    status: "Vulnerable",
    statusClass: "vulnerable",
    habitat: "High Alpine Cliffs (Himalayas)",
    population: "~4,000 – 6,500",
    role: "Alpine Apex Predator",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=800&q=80",
    description: "Elusive mountain felids adapted to sub-zero elevations above 3,000 meters.",
    fact: "Their thick tail acts as both a balance beam on rocky ledges and a warm scarf over their face while sleeping."
  },
  {
    id: 2,
    name: "Great Indian Bustard",
    scientific: "Ardeotis nigriceps",
    category: "Birds",
    status: "Critically Endangered",
    statusClass: "critically-endangered",
    habitat: "Arid Grasslands (Thar Desert)",
    population: "Under 150",
    role: "Grassland Indicator Species",
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80",
    description: "One of the heaviest flying birds on Earth, native to dry open grasslands.",
    fact: "Underground powerline cabling and predator-proof breeding enclosures are actively helping chick survival."
  },
  {
    id: 3,
    name: "Hawksbill Sea Turtle",
    scientific: "Eretmochelys imbricata",
    category: "Marine",
    status: "Critically Endangered",
    statusClass: "critically-endangered",
    habitat: "Tropical Coral Reefs",
    population: "~20,000 – 23,000 nesting females",
    role: "Coral Reef Health Maintainer",
    image: "https://images.unsplash.com/photo-1518467166778-b88f373ffec7?auto=format&fit=crop&w=800&q=80",
    description: "Named for their narrow, pointed beak used to extract sponges from reef crevices.",
    fact: "By consuming toxic sea sponges, they prevent sponges from outgrowing and suffocating coral reefs."
  },
  {
    id: 4,
    name: "King Cobra",
    scientific: "Ophiophagus hannah",
    category: "Reptiles",
    status: "Vulnerable",
    statusClass: "vulnerable",
    habitat: "Dense Rainforests & Bamboo Thickets",
    population: "Declining across range",
    role: "Ophiophagous (Snake-eating) Regulator",
    image: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80",
    description: "The world’s longest venomous snake, capable of growing over 5 meters in length.",
    fact: "It is the only snake species known to construct an above-ground nest out of dry leaves to guard its eggs."
  },
  {
    id: 5,
    name: "African Savanna Elephant",
    scientific: "Loxodonta africana",
    category: "Mammals",
    status: "Endangered",
    statusClass: "endangered",
    habitat: "Sub-Saharan Savannas & Woodlands",
    population: "~415,000",
    role: "Ecosystem Engineer",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80",
    description: "The largest land mammal on Earth, shaping entire landscapes as they migrate.",
    fact: "Elephants disperse seeds across tens of kilometers and dig dry riverbeds to create waterholes for other wildlife."
  },
  {
    id: 6,
    name: "Gharial",
    scientific: "Gavialis gangeticus",
    category: "Reptiles",
    status: "Critically Endangered",
    statusClass: "critically-endangered",
    habitat: "Clean, Fast-Flowing River Systems",
    population: "~650 – 900 mature adults",
    role: "Freshwater Fish Specialist",
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80",
    description: "Distinguished by its long, thin snout lined with over 100 interlocking sharp teeth.",
    fact: "Male gharials grow a hollow bulbous knob on their snout tip called a 'ghara' that amplifies vocal buzzes."
  }
];

// 2. Conservation Tracker Data
const trackerData = [
  {
    name: "Snow Leopard Corridor",
    region: "Ladakh & Spiti Highlands",
    progress: 74,
    metric: "74% Camera-Trap Coverage"
  },
  {
    name: "Olive Ridley Nesting Beaches",
    region: "Odisha Coastline",
    progress: 88,
    metric: "88% Hatchery Protection"
  },
  {
    name: "Mountain Gorilla Habitat",
    region: "Virunga Massif",
    progress: 81,
    metric: "81% Ranger Patrol Reach"
  },
  {
    name: "Great Indian Bustard Zones",
    region: "Jaisalmer Sanctuary",
    progress: 46,
    metric: "46% Powerlines Undergrounded"
  }
];

// 3. Quiz Questions
const quizQuestions = [
  {
    question: "Which animal is known as an 'ecosystem engineer' for creating waterholes and dispersing seeds across savannas?",
    options: ["Snow Leopard", "African Savanna Elephant", "King Cobra", "Hawksbill Turtle"],
    answer: 1,
    explanation: "African elephants knock down trees to keep grasslands open and dig dry riverbeds to access groundwater."
  },
  {
    question: "What unique nesting behavior is the King Cobra famous for?",
    options: ["Laying eggs underwater", "Building leaf nests on the forest floor", "Nesting in tall tree canopies", "Giving birth to live young"],
    answer: 1,
    explanation: "Female King Cobras gather leaf litter into a mound to incubate and guard their eggs until just before hatching."
  },
  {
    question: "How do Hawksbill Sea Turtles protect coral reefs?",
    options: ["By eating overgrowth of sea sponges", "By planting new coral polyps", "By chasing away sharks", "By filtering microplastics"],
    answer: 0,
    explanation: "Hawksbills feed primarily on sponges, preventing them from smothering slow-growing corals."
  },
  {
    question: "What does the bulbous 'ghara' on a male Gharial's snout help it do?",
    options: ["Store extra oxygen underwater", "Crush turtle shells", "Amplify buzzing vocalizations", "Sense magnetic fields"],
    answer: 2,
    explanation: "The hollow nasal boss acts as a resonator to produce loud buzzing sounds during courtship."
  }
];

// DOM Elements
const speciesGrid = document.getElementById("speciesGrid");
const filterPills = document.getElementById("filterPills");
const searchInput = document.getElementById("searchInput");
const trackerGrid = document.getElementById("trackerGrid");

let activeCategory = "all";

// Render Species Cards
function renderSpecies() {
  const query = searchInput.value.toLowerCase().trim();
  const filtered = speciesData.filter(item => {
    const matchesCat = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.habitat.toLowerCase().includes(query) ||
      item.scientific.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    speciesGrid.innerHTML = `<p style="color: var(--text-muted);">No wildlife species matched your search filter.</p>`;
    return;
  }

  speciesGrid.innerHTML = filtered.map(animal => `
    <article class="species-card" onclick="openModal(${animal.id})">
      <img src="${animal.image}" alt="${animal.name}" loading="lazy" />
      <div class="species-card-body">
        <div class="species-card-top">
          <span class="species-category">${animal.category}</span>
          <span class="status-tag ${animal.statusClass}">${animal.status}</span>
        </div>
        <h3>${animal.name}</h3>
        <small class="scientific-name">${animal.scientific}</small>
        <p>${animal.description}</p>
      </div>
    </article>
  `).join("");
}

// Filter & Search Listeners
filterPills.addEventListener("click", (e) => {
  if (!e.target.classList.contains("pill")) return;
  document.querySelectorAll(".pill").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.category;
  renderSpecies();
});

searchInput.addEventListener("input", renderSpecies);

// Render Conservation Tracker
function renderTracker() {
  trackerGrid.innerHTML = trackerData.map(item => `
    <div class="tracker-card">
      <div class="tracker-top">
        <strong>${item.name}</strong>
        <span style="color: var(--accent-gold); font-weight: 700;">${item.progress}%</span>
      </div>
      <small style="color: var(--text-muted);">${item.region}</small>
      <div class="progress-bar-bg">
        <div class="progress-bar-fill" style="width: ${item.progress}%;"></div>
      </div>
      <small style="color: #cfe0d8;">${item.metric}</small>
    </div>
  `).join("");
}

// Modal Logic
const modal = document.getElementById("speciesModal");
const closeModalBtn = document.getElementById("closeModalBtn");

window.openModal = function(id) {
  const animal = speciesData.find(s => s.id === id);
  if (!animal) return;

  document.getElementById("modalImg").src = animal.image;
  document.getElementById("modalTitle").textContent = animal.name;
  document.getElementById("modalScientific").textContent = animal.scientific;
  
  const statusEl = document.getElementById("modalStatus");
  statusEl.textContent = animal.status;
  statusEl.className = `status-tag ${animal.statusClass}`;

  document.getElementById("modalDesc").textContent = animal.description;
  document.getElementById("modalHabitat").textContent = animal.habitat;
  document.getElementById("modalPop").textContent = animal.population;
  document.getElementById("modalRole").textContent = animal.role;
  document.getElementById("modalFact").textContent = animal.fact;

  modal.classList.remove("hidden");
};

closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// Quiz Logic
let currentQuizIdx = 0;
let quizScore = 0;

const quizProgress = document.getElementById("quizProgress");
const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");

function loadQuizQuestion() {
  const current = quizQuestions[currentQuizIdx];
  quizProgress.textContent = `Question ${currentQuizIdx + 1} of ${quizQuestions.length}`;
  quizQuestion.textContent = current.question;
  quizFeedback.textContent = "";
  nextQuestionBtn.classList.add("hidden");

  quizOptions.innerHTML = current.options.map((opt, idx) => `
    <button class="quiz-option-btn" onclick="selectAnswer(${idx}, this)">${opt}</button>
  `).join("");
}

window.selectAnswer = function(selectedIdx, btnEl) {
  const current = quizQuestions[currentQuizIdx];
  const allBtns = document.querySelectorAll(".quiz-option-btn");
  allBtns.forEach(b => b.disabled = true);

  if (selectedIdx === current.answer) {
    btnEl.classList.add("correct");
    quizScore++;
    quizFeedback.innerHTML = `<strong style="color: var(--accent-emerald);">Correct!</strong> ${current.explanation}`;
  } else {
    btnEl.classList.add("wrong");
    allBtns[current.answer].classList.add("correct");
    quizFeedback.innerHTML = `<strong style="color: #ff8b88;">Not quite.</strong> ${current.explanation}`;
  }

  nextQuestionBtn.textContent = currentQuizIdx < quizQuestions.length - 1 ? "Next Question →" : "See Final Score";
  nextQuestionBtn.classList.remove("hidden");
};

nextQuestionBtn.addEventListener("click", () => {
  currentQuizIdx++;
  if (currentQuizIdx < quizQuestions.length) {
    loadQuizQuestion();
  } else {
    quizProgress.textContent = "Challenge Complete";
    quizQuestion.textContent = `You scored ${quizScore} out of ${quizQuestions.length}!`;
    quizOptions.innerHTML = "";
    quizFeedback.textContent = "Thank you for testing your wildlife conservation knowledge.";
    nextQuestionBtn.textContent = "Restart Quiz";
    currentQuizIdx = -1;
  }
});

// Adoption Certificate Generator
let selectedTier = "Forest Scout ($25)";
const tierSelector = document.getElementById("tierSelector");
const adoptForm = document.getElementById("adoptForm");

tierSelector.addEventListener("click", (e) => {
  if (!e.target.classList.contains("tier-btn")) return;
  document.querySelectorAll(".tier-btn").forEach(b => b.classList.remove("active"));
  e.target.classList.add("active");
  selectedTier = e.target.dataset.tier;
});

adoptForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("guardianName").value.trim();
  const species = document.getElementById("adoptSpeciesSelect").value;
  if (!name) return;

  document.getElementById("certUserName").textContent = name;
  document.getElementById("certTier").textContent = selectedTier;
  document.getElementById("certSpeciesName").textContent = species;
  document.getElementById("certDate").textContent = `Issued on ${new Date().toLocaleDateString()}`;

  document.getElementById("certificateBox").classList.remove("hidden");
});

// Mobile Nav Toggle
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Initialize Page
renderSpecies();
renderTracker();
loadQuizQuestion();