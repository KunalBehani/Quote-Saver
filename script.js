const input = document.getElementById("quoteInput");
const addBtn = document.getElementById("addQuoteBtn");
const list = document.getElementById("quoteList");
const emptyState = document.getElementById("emptyState");
const countLabel = document.getElementById("countLabel");
const clearAllBtn = document.getElementById("clearAllBtn");
const STORAGE_KEY = "quoteSaverQuotes";
let quotes = [];

function loadQuotes() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    quotes = JSON.parse(saved);
  } else {
    quotes = [];
  }
  renderList();
}

function saveQuotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
}

function renderList() {
  list.innerHTML = "";
  if (quotes.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
  quotes.forEach((quote, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const deleteBtn = document.createElement("button");
    span.textContent = quote;
    span.className = "quote-text";
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => {
      deleteQuote(index);
    });
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
  updateCountLabel();
}

function updateCountLabel() {
  if (quotes.length === 1) {
    countLabel.textContent = "1 quote saved";
  } else {
    countLabel.textContent = quotes.length + " quotes saved";
  }
}

function addQuote() {
  const text = input.value.trim();
  if (!text) return;
  quotes.push(text);
  saveQuotes();
  renderList();
  input.value = "";
  input.focus();
}

function deleteQuote(index) {
  quotes.splice(index, 1);
  saveQuotes();
  renderList();
}

function clearAll() {
  quotes = [];
  saveQuotes();
  renderList();
}

addBtn.addEventListener("click", addQuote);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addQuote();
  }
});

clearAllBtn.addEventListener("click", clearAll);

loadQuotes();
