// List of work-related motivational quotes
const quotes = [
    "“Choose a job you love, and you will never have to work a day in your life.” – Confucius",
    "“Hard work beats talent when talent doesn’t work hard.” – Tim Notke",
    "“Opportunities don’t happen. You create them.” – Chris Grosser",
    "“Don’t watch the clock; do what it does. Keep going.” – Sam Levenson",
    "“Success is the sum of small efforts, repeated day in and day out.” – Robert Collier",
    "“The only place where success comes before work is in the dictionary.” – Vidal Sassoon",
    "“Work hard in silence, let your success be your noise.” – Frank Ocean",
    "“Dreams don’t work unless you do.” – John C. Maxwell",
    "“Pleasure in the job puts perfection in the work.” – Aristotle",
    "“It always seems impossible until it’s done.” – Nelson Mandela"
  ];
  
  // Show a random quote
  const quoteElem = document.getElementById("quote");
  quoteElem.innerText = quotes[Math.floor(Math.random() * quotes.length)];
  
  // Auto redirect to login after 10 seconds
  setTimeout(() => {
    window.location.href = "index.html";
  }, 10000);
  