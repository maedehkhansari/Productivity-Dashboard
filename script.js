const motivationalQuotes = [
  {
    author: "Mahatma Gandhi",
    text: "Be the change that you wish to see in the world.",
  },
  {
    author: "Walt Disney",
    text: "The best way to get started is to quit talking and begin doing.",
  },
  {
    author: "Steve Jobs",
    text: "Your time is limited, so don’t waste it living someone else’s life.",
  },
  {
    author: "Albert Einstein",
    text: "In the middle of every difficulty lies opportunity.",
  },
  {
    author: "Nelson Mandela",
    text: "It always seems impossible until it’s done.",
  },
  {
    author: "Theodore Roosevelt",
    text: "Believe you can and you’re halfway there.",
  },
  {
    author: "Winston Churchill",
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  },
  {
    author: "Henry Ford",
    text: "Whether you think you can or you think you can’t, you’re right.",
  },
  {
    author: "Eleanor Roosevelt",
    text: "The future belongs to those who believe in the beauty of their dreams.",
  },
  {
    author: "Pablo Picasso",
    text: "Everything you can imagine is real.",
  },
  {
    author: "William James",
    text: "Act as if what you do makes a difference. It does.",
  },
  {
    author: "Oprah Winfrey",
    text: "Turn your wounds into wisdom.",
  },
  {
    author: "Dalai Lama",
    text: "Happiness is not something ready-made. It comes from your own actions.",
  },
  {
    author: "Arthur Ashe",
    text: "Start where you are. Use what you have.",
  },
  {
    author: "Steve Jobs",
    text: "Stay hungry for learning.",
  },
  {
    author: "Buddha",
    text: "What we think, we become.",
  },
  {
    author: "C. S. Lewis",
    text: "Hardships often prepare ordinary people for an extraordinary destiny.",
  },
  {
    author: "Wayne Gretzky",
    text: "You miss 100% of the shots you don’t take.",
  },
  {
    author: "Henry David Thoreau",
    text: "Success usually comes to those who are too busy to be looking for it.",
  },
  {
    author: "Sam Levenson",
    text: "Don’t watch the clock; do what it does. Keep going.",
  },
  {
    author: "T. S. Eliot",
    text: "Every moment is a fresh beginning.",
  },
  {
    author: "Norman Vaughan",
    text: "Dream big and dare to fail.",
  },
  {
    author: "Chris Grosser",
    text: "Opportunities don’t happen. You create them.",
  },
  {
    author: "Jerry Dunn",
    text: "Don’t limit yourself. Challenge your boundaries.",
  },
  {
    author: "Henry Ford",
    text: "Quality means doing it right when no one is looking.",
  },
  {
    author: "Eleanor Roosevelt",
    text: "Do one thing every day that scares you.",
  },
  {
    author: "Confucius",
    text: "It does not matter how slowly you go as long as you do not stop.",
  },
  {
    author: "Ralph Waldo Emerson",
    text: "What lies within us is more important than what lies behind us or ahead of us.",
  },
  {
    author: "Unknown",
    text: "Small steps every day lead to big results.",
  },
  {
    author: "Walt Disney",
    text: "If you can dream it, you can do it.",
  },
];

function generateRandomQuotes() {
  const myArrayLength = motivationalQuotes.length - 1;
  const randomNumber = Math.floor(Math.random() * myArrayLength);
  const randomQoute = motivationalQuotes[randomNumber];

  document.getElementById('quote-author').innerText = randomQoute.author;
  document.getElementById('quote-text').innerText = randomQoute.text;
}
