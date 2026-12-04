// =====================================
// Online Learning UI - JavaScript
// =====================================

// 1. Search courses
const searchInput = document.getElementById("searchInput");
const courseCards = document.querySelectorAll(".course-card");
const noResults = document.getElementById("noResults");

if (searchInput) {
searchInput.addEventListener("input", function () {
const searchText = this.value.toLowerCase();
let found = 0;

courseCards.forEach(function (card) {
const courseName = card.textContent.toLowerCase();

if (courseName.includes(searchText)) {
card.style.display = "";
found++;
} else {
card.style.display = "none";
}
});

if (noResults) {
noResults.classList.toggle("hidden", found !== 0);
}
});
}

// 2. Save student notes
const notesInput = document.getElementById("notes");
const saveNoteButton = document.getElementById("saveNote");
const savedNotes = document.getElementById("savedNotes");

function showNotes() {
if (!savedNotes) return;

const notes = JSON.parse(localStorage.getItem("studentNotes")) || [];

savedNotes.innerHTML = "";

notes.forEach(function (note, index) {
const noteItem = document.createElement("div");

noteItem.className =
"bg-gray-100 dark:bg-gray-700 p-3 rounded-lg mb-2";

const noteText = document.createElement("p");
noteText.textContent = note;

const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.className =
"text-red-500 text-sm mt-2";

deleteButton.addEventListener("click", function () {
deleteNote(index);
});

noteItem.append(noteText, deleteButton);
savedNotes.appendChild(noteItem);
});
}

function deleteNote(index) {
const notes = JSON.parse(localStorage.getItem("studentNotes")) || [];

notes.splice(index, 1);

localStorage.setItem("studentNotes", JSON.stringify(notes));

showNotes();
}

if (saveNoteButton && notesInput) {
saveNoteButton.addEventListener("click", function () {
const noteText = notesInput.value.trim();

if (noteText === "") {
alert("Please write a note first!");
return;
}

const notes = JSON.parse(localStorage.getItem("studentNotes")) || [];

notes.push(noteText);

localStorage.setItem("studentNotes", JSON.stringify(notes));

notesInput.value = "";

showNotes();

alert("Your note has been saved!");
});
}

showNotes();

// 3. Dark and light mode
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
document.documentElement.classList.add("dark");
}

if (themeToggle) {
themeToggle.addEventListener("click", function () {
document.documentElement.classList.toggle("dark");

const isDark = document.documentElement.classList.contains("dark");

localStorage.setItem("theme", isDark ? "dark" : "light");
});
}

// 4. Mobile menu
const mobileMenuButton = document.getElementById("mobileMenuButton");
const sidebar = document.getElementById("sidebar");

if (mobileMenuButton && sidebar) {
mobileMenuButton.addEventListener("click", function () {
sidebar.classList.toggle("hidden");
});
}

// 5. Course modal
const courseModal = document.getElementById("courseModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

const courseButtons = document.querySelectorAll(".view-course-btn");
const modalCertificates = document.getElementById("modalCertificates");


courseButtons.forEach(function (button) {
button.addEventListener("click", function () {
if (!courseModal) return;

if (modalTitle) {
modalTitle.textContent = button.dataset.title || "Course Details";
}

if (modalDescription) {
modalDescription.textContent =
button.dataset.description || "Welcome to this course!";
}

courseModal.classList.remove("hidden");
courseModal.classList.add("flex");
});
});

if (closeModal && courseModal) {
closeModal.addEventListener("click", function () {
courseModal.classList.add("hidden");
courseModal.classList.remove("flex");
});
}

if (courseModal) {
courseModal.addEventListener("click", function (event) {
if (event.target === courseModal) {
courseModal.classList.add("hidden");
courseModal.classList.remove("flex");
}
});
}

// 6. Login modal (demo only; no real authentication)
const loginModal = document.getElementById("loginModal");
const openLogin = document.getElementById("openLogin");
const closeLogin = document.getElementById("closeLogin");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

if (openLogin && loginModal) {
  openLogin.addEventListener("click", () => {
    loginModal.classList.remove("hidden");
    loginModal.classList.add("flex");
  });
}

function hideLoginModal() {
  if (!loginModal) return;
  loginModal.classList.add("hidden");
  loginModal.classList.remove("flex");
}
if (closeLogin) closeLogin.addEventListener("click", hideLoginModal);
if (loginModal) {
  loginModal.addEventListener("click", (event) => {
    if (event.target === loginModal) hideLoginModal();
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    loginMessage.textContent = "Demo form submitted. Real account verification is not connected.";
    loginMessage.className = "block text-center text-sm font-semibold text-emerald-600";
    loginForm.reset();
  });
}


// 7. Print certificate
const printCertificate = document.getElementById("printCertificate");
if (printCertificate) {
  printCertificate.addEventListener("click", () => window.print());
}



