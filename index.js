const subjects = [
  "Believe in yourself",
  "Push beyond your limits",
  "Trust the journey",
  "Stay strong",
  "Embrace the unknown"
];

const contexts = [
  "because every sunrise brings a new opportunity",
  "as challenges are just hidden chances",
  "even when the path isn’t clear",
  "because you’ve already come so far",
  "since growth comes from discomfort"
];

const endings = [
  "to dance in the storm!",
  "to rise like a phoenix!",
  "to build your future!",
  "to shine in your own way!",
  "to unlock your potential!"
];

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateMessage() {
  const subject = getRandomElement(subjects);
  const context = getRandomElement(contexts);
  const ending = getRandomElement(endings);

  const message = `${subject}, ${context} ${ending}`;
  console.log("\nYour Inspirational Message\n");
  console.log(message);
}

generateMessage();
