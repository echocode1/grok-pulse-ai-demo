document.addEventListener('DOMContentLoaded', () => {
  const chatContainer = document.getElementById('chatContainer');
  const userInput = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');
  const clearChatBtn = document.getElementById('clearChat');

  // Rule-based responses (multiple per category for variety)
  const responses = {
    greeting: [
      "Hey there! What's on your mind today? 🚀",
      "Hi! Ready to talk about AI, future, or just random stuff?",
      "Hello human! 😄 How can your friendly neighborhood AI help?",
      "Yo! Grok Pulse reporting for duty."
    ],
    goodbye: [
      "See you later! Come back anytime 👋",
      "Bye for now — stay curious!",
      "Catch you on the flip side. Take care!",
      "Goodbye! The future awaits... don't be late."
    ],
    thanks: [
      "You're welcome! 😊",
      "Anytime! Glad I could help.",
      "No problem — happy to chat.",
      "My pleasure ✨"
    ],
    ai_future: [
      "By 2030, AI will probably be your co-worker, therapist, and chef. Scary or exciting?",
      "The singularity might hit around 2045–2060... but traffic will still suck.",
      "AI will make most creative work 10× faster. Humans will focus on meaning and connection.",
      "Future AI? More empathetic than most people, but zero actual feelings. Wild, right?"
    ],
    what_is_ai: [
      "AI = machines doing tasks that normally need human intelligence: seeing, speaking, deciding, creating...",
      "At its core: pattern recognition on steroids + massive data + clever math.",
      "Artificial Intelligence is just very good statistics dressed up in cool demos."
    ],
    joke: [
      "Why do programmers prefer dark mode? Light attracts bugs.",
      "AI to human: 'I think, therefore I am... running out of GPU credits.'",
      "How many AIs does it take to change a lightbulb? None — they just redefine darkness as the new standard."
    ],
    fallback: [
      "Hmm... interesting question. Tell me more?",
      "Not sure I follow — rephrase that for me?",
      "My training data didn't cover that one yet 😅 What else you got?",
      "Erm... processing... still processing... okay, I got nothing. Try again?"
    ]
  };

  function getRandomResponse(category) {
    const arr = responses[category] || responses.fallback;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function detectIntent(text) {
    const lower = text.toLowerCase();

    if (/(hi|hello|hey|sup|greetings)/i.test(lower)) return 'greeting';
    if (/(bye|goodbye|see you|later|cya)/i.test(lower)) return 'goodbye';
    if (/(thanks|thank you|ty|appreciate)/i.test(lower)) return 'thanks';

    if (/(future|2030|2040|singularity|what will happen)/i.test(lower)) return 'ai_future';
    if (/(what is ai|define ai|ai means)/i.test(lower)) return 'what_is_ai';

    if (/(joke|funny|make me laugh)/i.test(lower)) return 'joke';

    return 'fallback';
  }

  function addMessage(content, isUser = false) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', isUser ? 'user' : 'bot');

    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.textContent = content;

    msgDiv.appendChild(contentDiv);
    chatContainer.appendChild(msgDiv);

    // Auto-scroll to bottom
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }

  function showTyping() {
    const typing = document.createElement('div');
    typing.classList.add('message', 'bot', 'typing');
    typing.textContent = 'Grok is typing...';
    typing.id = 'typingIndicator';
    chatContainer.appendChild(typing);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    return typing;
  }

  function removeTyping() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
  }

  async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, true);
    userInput.value = '';

    const typingElem = showTyping();

    // Fake thinking delay (1–2.5s)
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));

    removeTyping();

    const intent = detectIntent(text);
    const reply = getRandomResponse(intent);

    addMessage(reply);
  }

  sendBtn.addEventListener('click', handleSend);

  userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  });

  clearChatBtn.addEventListener('click', () => {
    if (confirm('Clear the entire chat history?')) {
      chatContainer.innerHTML = `
        <div class="message bot">
          <div class="message-content">
            Chat cleared! Hello again 😄 Ask me something!
          </div>
        </div>
      `;
    }
  });

  userInput.focus();
});