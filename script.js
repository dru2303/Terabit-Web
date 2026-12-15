const BRAND = "Terabit Network";
const WA = "6281233385804";
const AREA = "Soloraya";
const PAKET = [
    {speed:20, harga:"Rp150.000", cocok:"Media social dan belajar online, 1-3 perangkat", populer:true},
    {speed:30, harga:"Rp200.000", cocok:"Game online dan film HD, 4-6 perangkat"},
    {speed:50, harga:"Rp250.000", cocok:"Live streaming dan keluarga besar, 7-8 perangkat"},
];

document.title = BRAND + " | Internet Fiber Rumah";
document.querySelectorAll("[data-brand]").forEach(e => e.textContent = BRAND);
document.querySelectorAll("[data-area]").forEach(ee => e.textContent = AREA);
document.getElementById("daftarPaket").innerHTML = PAKET.map(p => `
  <article class="paket ${p.populer ? "populer" : ""}">
    ${p.populer ? '<span class="tag">Paling diminati</span>' : ""}
    <h3>Hingga</h3>
    <div class="speed">${p.speed} <small>Mbps</small></div>
    <p>${p.cocok}</p>
    <div class="harga">${p.harga} <small>/ bulan</small></div>
    <a class="btn" data-wa="Halo kak, saya mau tanya paket internet ${p.speed} Mbps.">Pilih paket ${p.speed} Mbps</a>
  </article>`).join("");
  document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(a.dataset.wa);
  a.target = "_blank"; a.rel = "noopener";
});
document.getElementById("tahun").textContent = new Date().getFullYear();
