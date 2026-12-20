// ---------- Dark mode (every page) ----------
const themeToggle = document.getElementById("theme-toggle");

function setTheme(dark) {
  if (dark) {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark-mode");
    themeToggle.textContent = "Dark mode";
  }
  themeToggle.setAttribute("aria-pressed", String(dark));
}

// use the choice saved from last time
setTheme(localStorage.getItem("theme") === "dark");

themeToggle.addEventListener("click", function () {
  const goDark = !document.body.classList.contains("dark-mode");
  setTheme(goDark);
  localStorage.setItem("theme", goDark ? "dark" : "light");
});


// ---------- Time-based greeting (home page) ----------
const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = "Good morning, and welcome to my portfolio!";
  } else if (hour < 18) {
    greeting.textContent = "Good afternoon, and welcome to my portfolio!";
  } else {
    greeting.textContent = "Good evening, and welcome to my portfolio!";
  }
}


// ---------- Contact form validation (contact page) ----------
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const formStatus = document.getElementById("form-status");

  // shows an error under a field, or clears it if the message is empty
  function showError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    if (message === "") {
      input.classList.remove("invalid");
    } else {
      input.classList.add("invalid");
    }
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading
    formStatus.textContent = "";
    let firstInvalid = null;

    // name
    if (nameInput.value.trim() === "") {
      showError(nameInput, "Please enter your name.");
      firstInvalid = nameInput;
    } else {
      showError(nameInput, "");
    }

    // email: needs something@something.something
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
      showError(emailInput, "Please enter your email.");
      if (firstInvalid === null) {
        firstInvalid = emailInput;
      }
    } else if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      if (firstInvalid === null) {
        firstInvalid = emailInput;
      }
    } else {
      showError(emailInput, "");
    }

    // message
    if (messageInput.value.trim() === "") {
      showError(messageInput, "Please enter your message.");
      if (firstInvalid === null) {
        firstInvalid = messageInput;
      }
    } else {
      showError(messageInput, "");
    }

    if (firstInvalid !== null) {
      firstInvalid.focus();   // send the cursor to the first mistake
    } else {
      formStatus.textContent = "Thank you for reaching out, " + nameInput.value.trim() + "!";
      contactForm.reset();
    }
  });
}


// ---------- Project search and filter (projects page) ----------
const projectSearch = document.getElementById("project-search");

if (projectSearch) {
  const cards = document.querySelectorAll(".project-card");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCount = document.getElementById("project-count");
  let activeFilter = "all";

  function filterProjects() {
    const query = projectSearch.value.trim().toLowerCase();
    let visible = 0;

    cards.forEach(function (card) {
      // the words a search can match: title, tags, and description
      const text = card.querySelector("h4").textContent + " " +
                   card.querySelector(".tags").textContent + " " +
                   card.querySelector(".description").textContent;

      const matchesFilter = activeFilter === "all" || card.dataset.tags.includes(activeFilter);
      const matchesSearch = text.toLowerCase().includes(query);

      if (matchesFilter && matchesSearch) {
        card.hidden = false;
        visible++;
      } else {
        card.hidden = true;
      }
    });

    if (visible === 0) {
      projectCount.textContent = "No projects match. Clear the search or choose All.";
    } else {
      projectCount.textContent = "Showing " + visible + " of " + cards.length + " projects.";
    }
  }

  projectSearch.addEventListener("input", filterProjects);

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.dataset.filter;

      // only the clicked button is turned on
      filterButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });

      filterProjects();
    });
  });

  filterProjects();
}


// ---------- Project pop-ups (projects page) ----------
const detailsButtons = document.querySelectorAll(".details-btn");

detailsButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById(button.dataset.dialog).showModal();
  });
});

const dialogs = document.querySelectorAll(".project-dialog");

dialogs.forEach(function (dialog) {
  dialog.querySelector(".close-btn").addEventListener("click", function () {
    dialog.close();
  });

  // clicking the dark area outside the pop-up closes it too
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});
