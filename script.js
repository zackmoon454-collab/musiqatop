const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const resultsDiv = document.getElementById('results');

searchBtn.addEventListener('click', searchMusic);
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') searchMusic();
});

async function searchMusic() {
  const query = searchInput.value.trim();
  if (!query) return;

  resultsDiv.innerHTML = "<p>Izlanmoqda...</p>";

  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&limit=12`);
    const data = await res.json();

    if (!data.results.length) {
      resultsDiv.innerHTML = "<p>Hech narsa topilmadi 😢</p>";
      return;
    }

    resultsDiv.innerHTML = data.results.map(track => `
      <div class="track">
        <img src="${track.artworkUrl100}" alt="${track.trackName}">
        <h3>${track.trackName}</h3>
        <p>${track.artistName}</p>
        <audio controls src="${track.previewUrl}"></audio>
      </div>
    `).join('');
  } catch (err) {
    resultsDiv.innerHTML = "<p>Xatolik yuz berdi. Qayta urinib ko‘ring.</p>";
    console.error(err);
  }
}
