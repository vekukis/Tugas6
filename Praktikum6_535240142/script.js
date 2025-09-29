async function ambilFotoNasa() {
  const inputTanggal = document.getElementById("tanggalLahir").value;
  const divHasil = document.getElementById("hasilFoto");

  if (!inputTanggal) {
    divHasil.innerHTML = "<p class='pesan-error'>⚠️ Harap pilih tanggal terlebih dahulu!</p>";
    return;
  }

  divHasil.innerHTML = "<div style='text-align:center; padding:40px;'><div style='font-size:3em;'>🌍</div><p>Mengambil data...</p></div>";

  const kunciApi = "KlS3V35La54ol4RZ19L4uwLuWPHEGvU7WLiocadV";
  const urlApi = `https://api.nasa.gov/planetary/apod?api_key=${kunciApi}&date=${inputTanggal}`;

  try {
    const respons = await fetch(urlApi);
    if (!respons.ok) throw new Error("Data tidak ditemukan");
    
    const data = await respons.json();

    let kontenMedia = data.media_type === "image" 
      ? `<img src="${data.url}" alt="${data.title}">` 
      : `<iframe src="${data.url}" frameborder="0" allowfullscreen></iframe>`;

    const teksCopyright = data.copyright 
      ? `<p><strong>📷 Copyright:</strong> ${data.copyright}</p>` 
      : `<p><strong>📷 Copyright:</strong> NASA / Domain Publik</p>`;

    divHasil.innerHTML = `
      <h2>${data.title}</h2>
      <p><strong>📅 Tanggal:</strong> ${data.date}</p>
      ${kontenMedia}
      <h3>📖 Deskripsi</h3>
      <div class="penjelasan">${data.explanation}</div>
      ${teksCopyright}
    `;

  } catch (kesalahan) {
    divHasil.innerHTML = `<p class='pesan-error'>❌ Terjadi kesalahan: ${kesalahan.message}</p>`;
  }
}

document.addEventListener("DOMContentLoaded", function() {
  const inputTanggal = document.getElementById("tanggalLahir");
  const hariIni = new Date().toISOString().split('T')[0];
  inputTanggal.setAttribute("max", hariIni);
  inputTanggal.setAttribute("min", "1995-06-16");
  
  inputTanggal.addEventListener("keypress", function(e) {
    if (e.key === "Enter") ambilFotoNasa();
  });
});