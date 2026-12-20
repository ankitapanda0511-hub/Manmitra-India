// Instant Quick Exit (Button + Esc key)
function quickExit() {
  window.location.replace("https://ncert.nic.in");
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") quickExit();
});

// Calming Breath Timer
function startBreathing() {
  const text = document.getElementById("breath-text");
  text.innerText = "Breathe IN slowly through your nose... (4 seconds)";
  setTimeout(() => { text.innerText = "HOLD gently... (3 seconds)"; }, 4000);
  setTimeout(() => { text.innerText = "Breathe OUT slowly... (4 seconds)"; }, 7000);
  setTimeout(() => { text.innerText = "You're safe. Take another breath anytime."; }, 11000);
}

// Live Helpline Search
function filterHelplines() {
  const query = document.getElementById("search-box").value.toLowerCase();
  const cards = document.getElementsByClassName("helpline-card");
  for (let i = 0; i < cards.length; i++) {
    cards[i].style.display = cards[i].innerText.toLowerCase().includes(query) ? "block" : "none";
  }
}

// 6-Language Opening Scripts
const scripts = {
  exam: {
    en: "Hi, I'm a student feeling overwhelmed by exam pressure. I don't want to share my name yet, I just need someone to talk to.",
    hi: "नमस्ते, मैं एक छात्र हूँ और परीक्षा के दबाव से बहुत घबराया हुआ हूँ। मैं अभी नाम नहीं बताना चाहता, बस बात करना चाहता हूँ।",
    pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਇੱਕ ਵਿਦਿਆਰਥੀ ਹਾਂ ਅਤੇ ਪੇਪਰਾਂ ਦੇ ਦਬਾਅ ਕਾਰਨ ਬਹੁਤ ਘਬਰਾਹਟ ਮਹਿਸੂਸ ਕਰ ਰਿਹਾ ਹਾਂ। ਮੈਂ ਹਾਲੇ ਨਾਮ ਨਹੀਂ ਦੱਸਣਾ ਚਾਹੁੰਦਾ, ਬਸ ਗੱਲ ਕਰਨੀ ਚਾਹੁੰਦਾ ਹਾਂ।",
    ta: "வணக்கம், நான் ஒரு மாணவன். தேர்வு அழுத்தத்தால் மிகவும் பதட்டமாக உணர்கிறேன். என் பெயரை இப்போது சொல்ல விரும்பவில்லை, யாரிடமாவது பேச வேண்டும்.",
    bn: "নমস্কার, আমি একজন ছাত্র এবং পরীক্ষার চাপে খুব দিশেহারা বোধ করছি। আমি এখনই নাম বলতে চাইছি না, শুধু কারো সাথে কথা বলতে চাই।",
    mr: "नमस्कार, मी एक विद्यार्थी आहे आणि परीक्षेच्या ताणामुळे खूप अस्वस्थ वाटत आहे. मला आत्ता नाव सांगायचे नाही, फक्त कोणाशीतरी बोलायचे आहे."
  },
  family: {
    en: "Hi, I'm a teen dealing with heavy stress at home and feel nobody understands. Can I talk anonymously for a few minutes?",
    hi: "नमस्ते, मैं घर के तनाव से बहुत परेशान हूँ और लगता है कोई नहीं समझ रहा। क्या मैं बिना नाम बताए कुछ मिनट बात कर सकता हूँ?",
    pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਘਰ ਦੇ ਤਣਾਅ ਕਾਰਨ ਬਹੁਤ ਪਰੇਸ਼ਾਨ ਹਾਂ ਅਤੇ ਲੱਗਦਾ ਹੈ ਕੋਈ ਨਹੀਂ ਸਮਝ ਰਿਹਾ। ਕੀ ਮੈਂ ਬਿਨਾਂ ਨਾਮ ਦੱਸੇ ਕੁਝ ਮਿੰਟ ਗੱਲ ਕਰ ਸਕਦਾ ਹਾਂ?",
    ta: "வணக்கம், வீட்டில் ஏற்படும் மன அழுத்தத்தால் மிகவும் சிரமப்படுகிறேன். என் பெயரைச் சொல்லாமல் சில நிமிடங்கள் பேசலாமா?",
    bn: "নমস্কার, আমি বাড়ির চাপে খুব মানসিক অশান্তিতে আছি। আমি কি নাম না বলে কয়েক মিনিট কথা বলতে পারি?",
    mr: "नमस्कार, घरातील ताणामुळे मला खूप त्रास होत आहे आणि कोणीच समजून घेत नाही असे वाटते. मी नाव न सांगता काही मिनिटे बोलू शकतो का?"
  },
  silent: {
    en: "Hi, I've been feeling really low and exhausted lately and don't know how to explain it. Could you just listen for a bit?",
    hi: "नमस्ते, मैं कुछ दिनों से बहुत उदास और थका हुआ महसूस कर रहा हूँ। क्या आप बस थोड़ी देर मेरी बात सुन सकते हैं?",
    pa: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਕੁਝ ਦਿਨਾਂ ਤੋਂ ਬਹੁਤ ਉਦਾਸ ਅਤੇ ਥੱਕਿਆ ਹੋਇਆ ਮਹਿਸੂਸ ਕਰ ਰਿਹਾ ਹਾਂ। ਕੀ ਤੁਸੀਂ ਬਸ ਥੋੜ੍ਹੀ ਦੇਰ ਮੇਰੀ ਗੱਲ ਸੁਣ ਸਕਦੇ ਹੋ?",
    ta: "வணக்கம், சில நாட்களாக மிகவும் சோர்வாகவும் வருத்தமாகவும் உணர்கிறேன். சற்று நேரம் நான் சொல்வதைக் கேட்க முடியுமா?",
    bn: "নমস্কার, গত কয়েকদিন ধরে আমার মন খুব খারাপ এবং ক্লান্ত লাগছে। আপনি কি একটু সময় আমার কথা শুনবেন?",
    mr: "नमस्कार, गेल्या काही दिवसांपासून मला खूप उदास आणि थकल्यासारखे वाटत आहे. तुम्ही फक्त थोडा वेळ माझे म्हणणे ऐकून घ्याल का?"
  }
};

function generateScript() {
  const issue = document.getElementById("issue-select").value;
  const lang = document.getElementById("lang-select").value;
  document.getElementById("script-text").innerText = scripts[issue][lang];
  document.getElementById("script-output").style.display = "block";
}
// WhatsApp Share Function
function shareWhatsApp() {
  const msg = encodeURIComponent("Hey, if you're feeling overwhelmed by exam stress or need someone to talk to, check out MannMitra India (free 24/7 govt helplines, Esc quick-exit, and Hindi/Punjabi/English call scripts): https://manmitra-india.vercel.app/");
  window.open("https://api." + "https://whatsapp.com" + msg, "_blank");
}

// Free Global Impact Counter
const COUNTER_URL = "https://api." + "counterapi.dev/v1/mannmitra-india-hub/helped-students";

fetch(COUNTER_URL)
  .then(res => res.json())
  .then(data => {
    document.getElementById("impact-count").innerText = data.count || 1;
  })
  .catch(() => {
    document.getElementById("impact-count").innerText = "15+";
  });

function recordImpact(type) {
  if (localStorage.getItem("mannmitra_voted")) {
    document.getElementById("impact-thanks").innerText = "You've already checked in today—thank you!";
    document.getElementById("impact-thanks").style.display = "block";
    return;
  }

  fetch(COUNTER_URL + "/up")
    .then(res => res.json())
    .then(data => {
      document.getElementById("impact-count").innerText = data.count;
      document.getElementById("impact-thanks").style.display = "block";
      function shareWhatsApp() {
  const shareText = "Hey, if you're feeling overwhelmed by exam stress or need someone to talk to, check out MannMitra India (free 24/7 govt helplines, Esc quick-exit, and 6-language call scripts): https://manmitra-india.vercel.app/";
  if (navigator.share) {
    navigator.share({ title: "MannMitra India", text: shareText });
  } else {
    navigator.clipboard.writeText(shareText);
    alert("Share message copied! Paste it into any WhatsApp group or chat.");
  }
}

      localStorage.setItem("mannmitra_voted", "true");
    });
}

