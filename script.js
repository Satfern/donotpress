document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btn");
  let textCount = 0;
  let wish = "";

  btn.addEventListener("click", () => {
    if (textCount === 0) {
      btn.innerHTML = "Can you read?";
    } else if (textCount === 1) {
      btn.innerHTML = "Are you serious?";
    } else if (textCount === 2) {
      btn.innerHTML = "You are serious";
    } else if (textCount === 3) {
      btn.innerHTML = "Stop";
    } else if (textCount === 4) {
      btn.innerHTML = "Please";
    } else if (textCount === 5) {
      btn.innerHTML = "Ok, so you don't listen either"
    } else if (textCount === 6) {
      btn.innerHTML = "Press Me!";
    } else if (textCount === 7) {
      btn.innerHTML = "Reverse psychology doesn't work either"
    } else if (textCount === 8) {
      btn.innerHTML = "";
    } else if (textCount === 9) {
      btn.innerHTML = "I thought that would work";
    } else if (textCount === 10) {
      btn.innerHTML = "What do you want?";
    } else if (textCount === 11) {
      btn.innerHTML = "I'll do anything";
    } else if (textCount === 12) {
      btn.innerHTML = "I mean it"
    } else if (textCount === 13) {
      btn.innerHTML = "Name it";
    } else if (textCount === 14) {
      btn.innerHTML = "Submit"
      const textarea = document.createElement("textarea");
      textarea.rows = 10;
      textarea.cols = 10;
      textarea.placeholder = "Write your Wish...";
      textarea.id = "wish";

      document.getElementById("container").appendChild(textarea);

      textarea.addEventListener("input", () => {
      wish = textarea.value;
      });

      textarea.addEventListener("input", () => {
      wish = textarea.value;
      btn.disabled = wish.trim() === "";
    });

    btn.disabled = true;

    } else if (textCount === 15) {
      btn.textContent = wish.slice(0,1).toUpperCase() + wish.slice(1,wish.length).toLowerCase() + "?";
       document.getElementById("wish")?.remove();
    } else if (textCount === 16) {
      btn.innerHTML = "That's ridiculous";
    } else if (textCount === 17) {
      btn.innerHTML = "But, so be it";
    } else if (textCount === 18) {
      btn.innerHTML = "Did it work?";
      } else if (textCount === 19) {
        btn.innerHTML = "Of course it didn't";
      } else if (textCount === 20) {
        btn.innerHTML = "I'm a button, not God";
      } else if (textCount === 21) {
        btn.innerHTML = "Thanks for wasting my time";
      } else if (textCount === 22) {
        btn.innerHTML = "Have a miserable life";
      } else if (textCount === 23) {
        btn.innerHTML = "I meant to say good";
      } else if (textCount === 24) {
        btn.innerHTML = "Alright";
      } else if (textCount === 25) {
        btn.innerHTML = "Goodbye"
      } else if (textCount === 26) {
        document.getElementById("btn")?.remove();
        const p = document.createElement("p");
        p.textContent = "Thank you for playing!";
        document.getElementById("container").appendChild(p);
      }

    textCount++;
  });
});