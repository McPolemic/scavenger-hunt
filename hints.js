const hints = {
  begin: "The first clue is behind one of the Oddbods on our fridge.",
  masha: "The next clue is under the air hockey table.",
  captain: "They're getting trickier... Check the center console of the car.",
  jojo: "Good job! Now, out to the backyard. That playhouse looks suspicious...",
  mapmen: "Your painting easel holds the next secret.",
  harold: "Weird, I didn't hear the mail come, but it looks like you have a letter waiting.",
  george: "I don't see anything on your dresser, but that doesn't mean there's nothing *in* the dresser.",
  underpants: "So close! The next password is in your bathroom.",
  blackpink: "Last clue! It looks like someone in the house is hiding something. Check all around them.",
  victory: "Congratulations! You win!",
};
const keys = Object.keys(hints);

const unlockHint = password => {
  const key = password.toLowerCase().replace(/[\W_]/g, "");
  if (!keys.includes(key)) {
    revealHint("Invalid password.");
  } else {
    // Confetti 🎉
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });

    revealHint(hints[key]);
  }
};

function revealHint(hint) {
  const hintElement = document.querySelector(".hint");
  console.log("Hint Element: ", hintElement);
  hintElement.classList.remove("hidden");
  hintElement.textContent = hint;
}

document.addEventListener("DOMContentLoaded", function() {
  const passwordForm = document.querySelector("form");

  passwordForm.addEventListener("submit", event => {
    event.preventDefault();

    const password = passwordForm.elements.password.value;
    unlockHint(password);

    passwordForm.reset();
    passwordForm.elements.password.focus();
  });
});
