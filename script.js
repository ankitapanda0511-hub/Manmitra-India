function startBreathing() {
  const text = document.getElementById("breath-text");
  text.innerText = "Breathe IN slowly through your nose... (4 seconds)";
  setTimeout(() => { text.innerText = "HOLD your breath gently... (3 seconds)"; }, 4000);
  setTimeout(() => { text.innerText = "Breathe OUT slowly through your mouth... (4 seconds)"; }, 7000);
  setTimeout(() => { text.innerText = "You're safe. Take another breath whenever you need."; }, 11000);
}

function filterHelplines() {
  const query = document.getElementById("search-box").value.toLowerCase();
  const cards = document.getElementsByClassName("helpline-card");

  for (let i = 0; i < cards.length; i++) {
    const cardText = cards[i].innerText.toLowerCase();
    cards[i].style.display = cardText.includes(query) ? "block" : "none";
  }
}
const scripts = {
  exam: {
    en: "Hi, I'm a student and I'm feeling really overwhelmed by exam pressure right now. I don't want to share my name yet, I just need someone to talk to.",
    hi: "नमस्ते, मैं एक छात्र/छात्रा हूँ और परीक्षा के दबाव से बहुत घबराया हुआ महसूस कर रहा हूँ। मैं अभी अपना नाम नहीं बताना चाहता, बस किसी से बात करना चाहता हूँ।",
    pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਇੱਕ ਵਿਦਿਆਰਥੀ ਹਾਂ ਅਤੇ ਪੜ੍ਹਾਈ ਤੇ ਪੇਪਰਾਂ ਦੇ ਦਬਾਅ ਕਾਰਨ ਬਹੁਤ ਘਬਰਾਹਟ ਮਹਿਸੂਸ ਕਰ ਰਿਹਾ ਹਾਂ। ਮੈਂ ਹਾਲੇ ਆਪਣਾ ਨਾਮ ਨਹੀਂ ਦੱਸਣਾ ਚਾਹੁੰਦਾ, ਬਸ ਕਿਸੇ ਨਾਲ ਗੱਲ ਕਰਨੀ ਚਾਹੁੰਦਾ ਹਾਂ।"
  },
  family: {
    en: "Hi, I'm a teenager dealing with a lot of stress at home and I feel like nobody understands. Can I talk anonymously for a few minutes?",
    hi: "नमस्ते, मैं घर के तनाव से बहुत परेशान हूँ और मुझे लगता है कि कोई मेरी बात नहीं समझ रहा। क्या मैं बिना नाम बताए कुछ मिनट बात कर सकता हूँ?",
    pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਘਰ ਦੇ ਤਣਾਅ ਕਾਰਨ ਬਹੁਤ ਪਰੇਸ਼ਾਨ ਹਾਂ ਅਤੇ ਮੈਨੂੰ ਲੱਗਦਾ ਹੈ ਕਿ ਕੋਈ ਮੇਰੀ ਗੱਲ ਨਹੀਂ ਸਮਝ ਰਿਹਾ। ਕੀ ਮੈਂ ਬਿਨਾਂ ਨਾਮ ਦੱਸੇ ਕੁਝ ਮਿੰਟ ਗੱਲ ਕਰ ਸਕਦਾ ਹਾਂ?"
  },
  silent: {
    en: "Hi, I've been feeling really low and exhausted lately and I don't know how to explain it. Could you just listen for a bit?",
    hi: "नमस्ते, मैं पिछले कुछ दिनों से बहुत उदास और थका हुआ महसूस कर रहा हूँ और समझ नहीं आ रहा कि इसे कैसे समझाऊँ। क्या आप बस थोड़ी देर मेरी बात सुन सकते हैं?",
    pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਪਿਛਲੇ ਕੁਝ ਦਿਨਾਂ ਤੋਂ ਬਹੁਤ ਉਦਾਸ ਅਤੇ ਥੱਕਿਆ ਹੋਇਆ ਮਹਿਸੂਸ ਕਰ ਰਿਹਾ ਹਾਂ ਅਤੇ ਸਮਝ ਨਹੀਂ ਆ ਰਿਹਾ ਕਿ ਇਸਨੂੰ ਕਿਵੇਂ ਦੱਸਾਂ। ਕੀ ਤੁਸੀਂ ਬਸ ਥੋੜ੍ਹੀ ਦੇਰ ਮੇਰੀ ਗੱਲ ਸੁਣ ਸਕਦੇ ਹੋ?"
  }
};

function generateScript() {
  const issue = document.getElementById("issue-select").value;
  const lang = document.getElementById("lang-select").value;
  document.getElementById("script-text").innerText = scripts[issue][lang];
  document.getElementById("script-output").style.display = "block";
}

function copyScript() {
  const text = document.getElementById("script-text").innerText;
  navigator.clipboard.writeText(text);
  alert("Script copied! You can paste it into WhatsApp or read it on a call.");
}

