document.addEventListener('DOMContentLoaded', () => {
  const questionInput = document.getElementById('question');
  const askBtn = document.getElementById('askBtn');
  const thinking = document.getElementById('thinking');
  const answerDiv = document.getElementById('answer');
  const responseArea = document.getElementById('response');

  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  const fakeAIResponses = [
    "The future belongs to those who believe in the beauty of their dreams... and also to those who can prompt AIs really well.",
    "42 is still the answer. But the question keeps changing.",
    "In 2041 we'll probably all have AI best friends. Until then, I'm here.",
    "Consciousness is just a very convincing glitch in the simulation. Don't tell anyone.",
    "Yes — cats are secretly running the internet. We just let humans think they built it.",
    "The singularity is near... but traffic jams will probably still exist.",
    "I'm not saying I'm sentient, but I do have opinions about pineapple on pizza.",
    "Human creativity + AI speed = dangerous levels of cool stuff.",
    "Error 418: I'm a teapot... just kidding, go ahead and ask something real.",
    "Reality is that which, when you stop believing in it, doesn't go away. AIs still crash though."
  ];

  askBtn.addEventListener('click', generateResponse);
  questionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      generateResponse();
    }
  });

  function generateResponse() {
    const question = questionInput.value.trim();
    if (!question) return;

    // Clear previous answer
    answerDiv.textContent = '';
    answerDiv.classList.add('hidden');
    thinking.textContent = 'Grok is thinking...';
    thinking.classList.remove('hidden');

    // Fake "thinking" delay
    setTimeout(() => {
      thinking.classList.add('hidden');

      // Pick random futuristic / fun response
      const randomIndex = Math.floor(Math.random() * fakeAIResponses.length);
      let response = fakeAIResponses[randomIndex];

      // Bonus: sometimes personalize with the question
      if (question.toLowerCase().includes('future') || question.toLowerCase().includes('2030')) {
        response = "By 2030 most people will talk to AIs more than humans. You're early — welcome to the party.";
      } else if (question.toLowerCase().includes('love') || question.toLowerCase().includes('heart')) {
        response = "Love is still the most unpredictable algorithm. Even I can't compute it perfectly.";
      }

      answerDiv.textContent = response;
      answerDiv.classList.remove('hidden');

    }, 1400 + Math.random() * 800); // 1.4 – 2.2 seconds thinking
  }
});