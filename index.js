// ===== 1. Show an alert when the contact form is submitted =====
const emailError = document.getElementById("emailError");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  emailError.textContent = ""; // clear any previous red message

  // Check if anything is empty
  if (name === "" || email === "" || message === "") {
    alert("Please fill out all the required fields.");
    return;
  }

  // Check email format (needs an "@" and a proper domain like "gmail.com")
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    emailError.textContent = "Please enter a valid email address (e.g. name@gmail.com).";
    return;
  }

  alert("Thanks " + name + "! Your message has been sent.");

  contactForm.reset();
});


// ===== 2. Change the portfolio background color when a title is clicked =====
const portfolioSection = document.getElementById("portfolio");

const DEFAULT_COLOR = "#f8f9fa"; // light background to reset to

// Each project gets one color — rename these keys to match your actual projects
const projectColors = {
  student:  "#b6d6c5",
  todo:     "#f8d5a8",
  pass:     "#b3cff2"
};

let activeProject = null; // tracks which project is currently colored (only one at a time)
const cards = {}; // stores each project's card element so we can reset it later

function changeColors(project, titleElement) {
  const card = titleElement.closest(".project-card");
  cards[project] = card; // remember this card for later resets

  if (activeProject === project) {
    // Clicking the SAME title again -> turn it off
    card.style.backgroundColor = DEFAULT_COLOR;
    portfolioSection.style.backgroundColor = DEFAULT_COLOR;
    activeProject = null;

  } else {
    // Reset the previously active card (if there was one) back to light
    if (activeProject !== null && cards[activeProject]) {
      cards[activeProject].style.backgroundColor = DEFAULT_COLOR;
    }

    // Turn on the newly clicked project
    card.style.backgroundColor = projectColors[project];
    portfolioSection.style.backgroundColor = projectColors[project];
    activeProject = project;
  }
}