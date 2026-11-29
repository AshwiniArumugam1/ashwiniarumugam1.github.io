const page = document.documentElement;
const word = document.querySelector(".swap-word");

// swapping words: the three lists must be in the same order
const words = ["Designer", "Researcher", "Engineer", "Leader"];
const holdTimes = [2000, 1000, 1000, 1000]; // how long each word stays
const colors = ["#000000", "#525252", "#767676", "#551A8B"];
// pauses for a number of milliseconds
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// types out an element, keeping its <span> and <br> tags
async function typeElement(element, speed, step) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const parts = [];

  // store each piece of text, then empty it
  while (walker.nextNode()) {
    const node = walker.currentNode;
    parts.push({ node: node, text: node.textContent.replace(/\s+/g, " ") });
    node.textContent = "";
  }

  element.style.visibility = "visible";

  // put the text back a few letters at a time
  for (const part of parts) {
    for (let i = step; i < part.text.length + step; i += step) {
      part.node.textContent = part.text.slice(0, i);
      await wait(speed);
    }
  }
}

// types one word, waits, then moves to the next
function typeWord(index, count) {
  word.style.color = colors[index];
  word.textContent = words[index].slice(0, count);

  if (count < words[index].length) {
    setTimeout(() => typeWord(index, count + 1), 120);
  } else {
    const next = (index + 1) % words.length;
    setTimeout(() => typeWord(next, 1), holdTimes[index]);
  }
}

// the page load sequence, in order
async function playIntro() {
  await wait(200);
  page.classList.add("show-header");
  await wait(600);

  const heading = document.querySelector("main h1");
  if (heading) await typeElement(heading, 60, 1);

  // start swapping as soon as the heading has typed
  if (word) setTimeout(() => typeWord(1, 1), holdTimes[0]);

  page.classList.add("show-text"); // dissolve in all paragraphs
  await wait(1200);                // wait for the fade to finish

  page.classList.add("show-rest");
  await wait(600);
  page.classList.remove("animate", "show-header", "show-text", "show-rest");
}

if (page.classList.contains("animate")) {
  playIntro();
}