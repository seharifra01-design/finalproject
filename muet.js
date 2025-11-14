// Sample News Data (10+ items)
const newsData = [
  { title: "AI Research Breakthrough", category: "AI", img: "card4.jpg", description: "MUET researchers develop new AI algorithm to optimize energy usage." },
  { title: "Tech Innovation Lab Opens", category: "Tech", img: "https://source.unsplash.com/600x400/?tech,laboratory", description: "State-of-the-art technology lab inaugurated for student innovation projects." },
  { title: "University Annual Fest", category: "University", img: "https://source.unsplash.com/600x400/?university,event", description: "Annual cultural and academic fest celebrates student achievements." },
  { title: "AI Workshop", category: "AI", img: "https://source.unsplash.com/600x400/?artificial,intelligence", description: "Hands-on workshop on AI and Machine Learning for students." },
  { title: "Cybersecurity Seminar", category: "Tech", img: "https://source.unsplash.com/600x400/?cybersecurity", description: "Experts share insights on the latest cybersecurity trends." },
  { title: "Campus Green Initiative", category: "University", img: "https://source.unsplash.com/600x400/?university,green", description: "Students participate in planting trees and cleaning campus." },
  { title: "AI Hackathon", category: "AI", img: "https://source.unsplash.com/600x400/?hackathon,ai", description: "Inter-university AI hackathon held at MUET." },
  { title: "Tech Conference 2025", category: "Tech", img: "https://source.unsplash.com/600x400/?conference,technology", description: "Annual tech conference showcases latest innovations." },
  { title: "University Sports Day", category: "University", img: "https://source.unsplash.com/600x400/?sports,university", description: "Students compete in various sports events." },
  { title: "AI Research Collaboration", category: "AI", img: "https://source.unsplash.com/600x400/?ai,research", description: "Collaboration with international AI labs announced." }
];

let currentIndex = 0;
const itemsPerLoad = 4;

const newsletterList = document.getElementById("newsletter-list");
const loadMoreBtn = document.getElementById("load-more");

// Render function
function renderNews(items) {
  const fragment = document.createDocumentFragment();
  items.forEach(item => {
    const div = document.createElement("article");
    div.className = "newsletter-item";
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <a href="#" class="read-more">View / Download</a>
    `;
    fragment.appendChild(div);
  });
  newsletterList.appendChild(fragment);
}

// Initial load
renderNews(newsData.slice(currentIndex, currentIndex + itemsPerLoad));
currentIndex += itemsPerLoad;

// Load more click
loadMoreBtn.addEventListener("click", () => {
  renderNews(newsData.slice(currentIndex, currentIndex + itemsPerLoad));
  currentIndex += itemsPerLoad;
  if(currentIndex >= newsData.length) {
    loadMoreBtn.style.display = "none";
  }
});

// Filter buttons
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const category = btn.getAttribute("data-category");
    currentIndex = itemsPerLoad;
    newsletterList.innerHTML = "";
    if(category === "All") {
      renderNews(newsData.slice(0, currentIndex));
    } else {
      const filtered = newsData.filter(n => n.category === category);
      renderNews(filtered.slice(0, itemsPerLoad));
      // Adjust load more for filtered items
      loadMoreBtn.onclick = () => {
        const nextItems = filtered.slice(currentIndex, currentIndex + itemsPerLoad);
        renderNews(nextItems);
        currentIndex += itemsPerLoad;
        if(currentIndex >= filtered.length) loadMoreBtn.style.display = "none";
      };
      loadMoreBtn.style.display = filtered.length > itemsPerLoad ? "block" : "none";
    }
  });
});
