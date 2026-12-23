const weddingData = {
  countdownDate: "2027-02-10T11:00:00",
  musicFile: "Seetha Kalyanam Female.mp3"
};


// =========================================================
// COUNTDOWN
// =========================================================

function tick() {
  const diff = new Date(weddingData.countdownDate) - new Date();
  const vals = [0, 0, 0, 0];

  if (diff > 0) {
    vals[0] = Math.floor(diff / 86400000);
    vals[1] = Math.floor(diff / 3600000) % 24;
    vals[2] = Math.floor(diff / 60000) % 60;
    vals[3] = Math.floor(diff / 1000) % 60;
  }

  ["days", "hours", "minutes", "seconds"].forEach((id, i) => {
    const element = document.getElementById(id);
    if (element) element.textContent = String(vals[i]).padStart(2, "0");
  });
}

tick();
setInterval(tick, 1000);


// =========================================================
// LANDING PAGE
// =========================================================

const landingPage = document.getElementById("landingPage");
const openInvitation = document.getElementById("openInvitation");
const intro = document.getElementById("intro");

// Keep the invitation button inactive until its reveal finishes.
if (landingPage) {
  landingPage.classList.add("landing-reveal-running");

  setTimeout(function () {
    landingPage.classList.remove("landing-reveal-running");
  }, 13000);
}

const floatingConfetti = document.getElementById("floatingConfetti");
let confettiStarted = false;

function createWeddingPetal() {
  if (!floatingConfetti) return;

  const particle = document.createElement("div");
  const isLeaf = Math.random() > 0.55;
  particle.className = isLeaf ? "wedding-leaf" : "wedding-petal";

  // Keep most particles near the sides so invitation text stays readable.
  const side = Math.random() > 0.5 ? "left" : "right";

  if (side === "left") {
    particle.style.left = (Math.random() * 25) + "%";
  } else {
    particle.style.left = (75 + Math.random() * 25) + "%";
  }

  const duration = 7 + Math.random() * 5;
  const delay = Math.random() * 0.4;
  particle.style.animationDuration = duration + "s";
  particle.style.animationDelay = delay + "s";

  const scale = 0.65 + Math.random() * 0.7;
  particle.style.transform = "scale(" + scale + ")";
  floatingConfetti.appendChild(particle);

  setTimeout(function () {
    particle.remove();
  }, (duration + delay) * 1000 + 500);
}

function startWeddingConfetti() {
  if (confettiStarted) return;
  confettiStarted = true;

  for (let i = 0; i < 4; i++) {
    setTimeout(function () {
      createWeddingPetal();
    }, i * 450);
  }

  setInterval(function () {
    createWeddingPetal();
  }, 1800);
}


// =========================================================
// BACKGROUND MUSIC
// =========================================================

const music = document.getElementById("bgMusic");

// Music starts only after the visitor taps Open Invitation.
if (music && weddingData.musicFile) {
  music.src = weddingData.musicFile;
  music.loop = true;
  music.volume = 0.5;
}


// =========================================================
// OPEN INVITATION CLICK
// =========================================================

if (openInvitation) {
  openInvitation.addEventListener("click", async function () {
    // Do not open before the landing reveal has finished.
    if (landingPage && landingPage.classList.contains("landing-reveal-running")) {
      return;
    }

    // Start music from the visitor's button click.
    if (music) {
      try {
        await music.play();
        console.log("Wedding music started.");
      } catch (error) {
        console.log("Music could not start:", error);
      }
    }

    // Start floating wedding petals.
    startWeddingConfetti();

    // Fade out the landing page.
    if (landingPage) {
      landingPage.classList.add("landing-hidden");
    }

    // Unlock page scrolling.
    document.body.classList.remove("landing-open");

    // Move to the intro section, then reveal the names one by one.
    if (intro) {
      setTimeout(function () {
        intro.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        setTimeout(function () {
          intro.classList.add("intro-names-reveal");
        }, 700);
      }, 350);
    }
  });
}

// The celebration cards use native horizontal touch scrolling in CSS.
// No JavaScript carousel, autoplay, cloning or infinite-loop logic is needed.
