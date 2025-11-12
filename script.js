const input = document.querySelector('.search-form input');
const btn = document.querySelector('.search-form button'); // ✅ precise selector
const dictionary = document.querySelector('.dictionary-app');
const themeToggle = document.getElementById('theme-toggle');

async function dictionaryFn(word) {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const data = await res.json();
    return data[0];
  } catch (err) {
    console.log("Error fetching data:", err);
  }
}

btn.addEventListener('click', fetchAndCreate);

async function fetchAndCreate() {
  if (input.value.trim() === "") {
    alert("Please enter a word!");
    return;
  }

  const data = await dictionaryFn(input.value);
  console.log(data);

  if (!data) {
    dictionary.innerHTML = `<p style="color:white;">No meaning found. Try another word.</p>`;
    return;
  }

  const partOfSpeechList = data.meanings.map(m => m.partOfSpeech).join(', ');
  const definition = data.meanings[0]?.definitions[0]?.definition || "No definition available";
  const example = data.meanings[0]?.definitions[0]?.example || "No example available";
  const phonetic = data.phonetic || data.phonetics[0]?.text || "";
  const audio = data.phonetics[0]?.audio || "";

  dictionary.innerHTML = `
    <div class="card">
      <div class="property"><span>Word:</span><span>${data.word}</span></div>
      <div class="property"><span>Phonetic:</span><span>${phonetic}</span></div>
      <div class="property"><span>Audio:</span>
        ${audio ? `<audio controls src="${audio}"></audio>` : "Not available"}
      </div>
      <div class="property"><span>Definition:</span><span>${definition}</span></div>
      <div class="property"><span>Example:</span><span>${example}</span></div>
      <div class="property"><span>Parts of Speech:</span><span>${partOfSpeechList}</span></div>
    </div>
  `;
}

// 🌙 Dark mode toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  themeToggle.textContent = isLight ? '🌞 Light Mode' : '🌙 Dark Mode';
});
