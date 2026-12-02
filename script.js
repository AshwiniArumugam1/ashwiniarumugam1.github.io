const page = document.documentElement;
const word = document.querySelector(".swap-word");

// swapping words: the lists must be in the same order
// the heading reads "Enterprise Product" + one of these
const words = ["Designer", "Design Engineer", "Design Leader"];
const holdTimes = [2000, 1000, 1000]; // how long each word stays
// "Design" stays black. Only the text from this position on gets the colour
// (the number is where the coloured part starts; "Design " is 7 characters)
const colorFrom = [Infinity, 7, 7];
const colors = ["", "#4FC3D9", "#B794E6"]; // Designer, Engineer, Leader (light colours for the dark page)
const loop = false; // false: stop on the last word. true: start again from the first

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
  const typed = words[index].slice(0, count);
  const start = colorFrom[index];
  word.textContent = "";
  word.style.color = ""; // "Design" uses the normal text colour
  word.append(typed.slice(0, start));
  if (typed.length > start) {
    const colored = document.createElement("span");
    colored.style.color = colors[index];
    colored.textContent = typed.slice(start);
    word.append(colored);
  }

  if (count < words[index].length) {
    setTimeout(() => typeWord(index, count + 1), 120);
  } else if (index < words.length - 1) {
    setTimeout(() => typeWord(index + 1, 1), holdTimes[index]);
  } else if (loop) {
    setTimeout(() => typeWord(0, 1), holdTimes[index]);
  }
  // otherwise this was the last word and it stays on screen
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