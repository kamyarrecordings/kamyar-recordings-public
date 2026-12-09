(() => {
  "use strict";

  const compilationUrl = "https://music.amazon.in/albums/B0CJMS1KVY";
  const catalog = [
    { title: "نبض | Nabz", artists: ["ابوالفضل احمدیان", "پریسا کامیار"], year: 2022, url: "https://music.apple.com/us/album/nabz-single/1660372163", cover: "/assets/cover-nabz.webp" },
    { title: "دلت میاد | Delet Miad", artists: ["مجید ملوندی"], year: 2023, url: compilationUrl },
    { title: "دریا | Darya", artists: ["شاهین دریایی"], year: 2023, url: "https://music.apple.com/us/album/darya-%D8%AF%D8%B1%DB%8C%D8%A7-single/1693150947", cover: "/assets/cover-darya.webp" },
    { title: "یار مو مشکی | Yare Moo Meshki", artists: ["منصور فرهادیان"], year: 2023, url: compilationUrl },
    { title: "اصلاً انگاری | Aslan Engari", artists: ["نیهاد"], year: 2023, url: compilationUrl },
    { title: "Idol", artists: ["منصور فرهادیان"], year: 2023, url: "https://music.apple.com/us/album/idol-single/1710130543" },
    { title: "ای کاش | Ey Kash", artists: ["مهیار فلاحی"], year: 2023, url: compilationUrl },
    { title: "تختهٔ عشق | Takhteye Eshgh", artists: ["منصور فرهادیان"], year: 2023, url: compilationUrl },
    { title: "نگین دلم | Negin Delam", artists: ["میثم قربانی"], year: 2023, url: compilationUrl },
    { title: "خفن | Khafan", artists: ["مهیار فلاحی"], year: 2023, url: compilationUrl },
    { title: "به خاطر من | Be Khatere Man", artists: ["میثم قربانی"], year: 2023, url: compilationUrl },
    { title: "سلفی | Selfie", artists: ["نیهاد"], year: 2023, url: compilationUrl },
    { title: "نمی‌شم ازت عصبانی | Nemisham Azat Asabani", artists: ["مهیار فلاحی"], year: 2023, url: compilationUrl },
    { title: "دلت میاد — ریمیکس Hypersia", artists: ["مجید ملوندی", "Hypersia"], year: 2023, url: "https://music.apple.com/gb/album/delet-miad-hypersia-remix-single/1695658913" },
    { title: "تختهٔ عشق — Slap House Version", artists: ["منصور فرهادیان"], year: 2023, url: compilationUrl },
    { title: "عشق ناز — ریمیکس هادی برهان", artists: ["ماهور افشار", "هادی برهان"], year: 2023, url: compilationUrl },
    { title: "پریشون — ریمیکس فرهنگ", artists: ["مهیار فلاحی", "فرهنگ"], year: 2023, url: compilationUrl },
    { title: "پریشون | Parishoon", artists: ["مهیار فلاحی"], year: 2023, url: "https://www.youtube.com/watch?v=YPEjjrFsjJ0" },
    { title: "میکس برترین آثار بهار و تابستان ۲۰۲۳", artists: ["آرین فلاحی"], year: 2023, url: compilationUrl },
    { title: "دلبرم | Delbaram", artists: ["آراز ده‌نوی"], year: 2023, url: "https://music.apple.com/us/album/delbaram-single/1676750601" },
    { title: "یه دنده | Ye Dandeh", artists: ["نیهاد"], year: 2023, url: "https://www.youtube.com/watch?v=c_HmHcmw7FI" },
    { title: "هوایی | Havaei", artists: ["ماهور افشار"], year: 2023, url: "https://www.youtube.com/watch?v=2V1EI9z8odA" },
    { title: "نقشهٔ گنج | Naghshe Ganj", artists: ["ماهور افشار"], year: 2023, url: "https://www.youtube.com/watch?v=b3MgZ0Ma75s" },
    { title: "ایران ما | Irane Ma", artists: ["ماهور افشار"], year: 2023, url: "https://www.youtube.com/watch?v=voCqpA1RqZ8" },
    { title: "مرز جنون | Marze Jonoun", artists: ["منصور فرهادیان"], year: 2023, url: "https://www.youtube.com/watch?v=45EYdGEGLXc" },
    { title: "ساعت جفت | Saat Joft", artists: ["مجید ملوندی"], year: 2023, url: "https://www.youtube.com/watch?v=9e7TvI3Lx_8" },
    { title: "طوفان | Toofan", artists: ["مجید ملوندی"], year: 2023, url: "https://www.youtube.com/watch?v=D1izgSVwzG4" },
    { title: "یاغی | Yaghi", artists: ["منصور فرهادیان"], year: 2023, url: "https://www.youtube.com/watch?v=cn93zYAlXcc" },
    { title: "کافرکیش | Kafar Kish", artists: ["رضا بشیر"], year: 2023, url: "https://www.youtube.com/watch?v=NRQYEaGPGZw" },
    { title: "ویرانی | Virani", artists: ["رضا بشیر"], year: 2023, url: "https://www.youtube.com/watch?v=L0zuTVVe4ts" },
    { title: "حسرت | Hasrat", artists: ["ابوالفضل احمدیان", "پریسا کامیار"], year: 2023, url: "https://www.youtube.com/watch?v=6Y1_TlWfQHM" },
    { title: "خواب ابدی | Eternal Sleep", artists: ["مسیح شعبانی"], year: 2023, url: "https://www.youtube.com/watch?v=LJ1KZvWNgTc" },
    { title: "چرخهٔ آفرینش | Creation Cycle", artists: ["مسیح شعبانی"], year: 2023, url: "https://www.youtube.com/watch?v=3Dmi6kfvDk8" },
    { title: "رویاهایت را زندگی کن | Live Your Dreams", artists: ["مسیح شعبانی"], year: 2023, url: "https://www.youtube.com/watch?v=thwQdK_1A48" },
    { title: "کامیاب | Kamyab", artists: ["رهام آژیده"], year: 2024, url: "https://music.apple.com/us/album/kamyab-single/1792028605", cover: "/assets/cover-kamyab.webp" },
    { title: "Hiss", artists: ["مهیار فلاحی"], year: 2024, url: "https://music.amazon.es/albums/B0DTT1MLHT" },
    { title: "بگو دوستت دارم | Begoo Dooset Daram", artists: ["علی کرمی"], year: 2024, url: "https://music.apple.com/us/album/begoo-dooset-daram-single/1792132591" },
    { title: "می‌شم به فدات | Misham Be Fadat", artists: ["محمدرضا آسیلیان"], year: 2024, url: "https://music.apple.com/us/album/misham-be-fadat-single/1753776974" },
    { title: "Bug", artists: ["حمید احمدی"], year: 2024, url: "https://music.apple.com/us/album/bug-single/1758247229" },
    { title: "تو بیا | To Bia", artists: ["هیرا"], year: 2024, url: "https://music.apple.com/us/album/to-bia-single/1761884657" },
    { title: "فرودگاه | Forodgah", artists: ["کوروش کیان"], year: 2024, url: "https://music.apple.com/us/album/forodgah-single/1765700939" },
    { title: "عشقم سن‌سن | Eshgim Sen Sen", artists: ["علی کرمی"], year: 2024, url: "https://music.apple.com/us/album/eshgim-sen-sen-single/1765753417" },
    { title: "محض | Mahz", artists: ["دوران"], year: 2024, url: "https://music.apple.com/us/album/mahz-single/1766194896" },
    { title: "تعصب | Taassob", artists: ["محمدرضا آسیلیان"], year: 2024, url: "https://music.apple.com/us/album/taassob-single/1770816880" },
    { title: "آتیش | Atish", artists: ["هیرا"], year: 2024, url: "https://music.amazon.com/albums/B0DJWCLSFF" },
    { title: "نازلی گوزلرین | Nazli Gozlarin", artists: ["علی کرمی"], year: 2024, url: "https://music.apple.com/us/album/nazli-gozlarin-single/1773529270" },
    { title: "جادوگر | Jadoogar", artists: ["گروه فرتاک"], year: 2024, url: "https://music.apple.com/us/album/jadoogar-single/1777298113" },
    { title: "من نباشم | Man Nabasham", artists: ["محمدرضا آسیلیان"], year: 2024, url: "https://music.apple.com/us/album/man-nabasham-single/1792110098" },
    { title: "روتو برنگردون | Rooto Barnagardoon", artists: ["محمدرضا آسیلیان"], year: 2024, url: "https://music.amazon.in/albums/B0D42563MX" },
    { title: "کافه‌ها | Cafeha", artists: ["سینا صادقیان"], year: 2024, url: "https://www.youtube.com/watch?v=Qe9oAi6ZRpg" },
    { title: "قصه | Ghesseh", artists: ["شاهین فیروزی"], year: 2024, url: "https://www.youtube.com/watch?v=mItxou59Bgs" },
    { title: "منو بنداز وسط | Mano Bendaz Vasat", artists: ["رابین رضائی"], year: 2024, url: "https://www.youtube.com/watch?v=-dihOroGEr0" },
    { title: "ای داد | Ey Dad", artists: ["رابین رضائی"], year: 2024, url: "https://www.youtube.com/watch?v=6vMfFduiNPI" },
    { title: "بی‌هوا | Bi Hava", artists: ["محمدرضا آسیلیان"], year: 2024, url: "https://www.youtube.com/watch?v=6MvVQzpCSJk" },
    { title: "تلافی | Talafi", artists: ["هیرا"], year: 2024, url: "https://www.youtube.com/watch?v=dpsIeLaYCbA" },
    { title: "یه نشونی | Ye Neshooni", artists: ["هیرا"], year: 2024, url: "https://www.youtube.com/watch?v=Bogchew4C-I" },
    { title: "به تو دل‌گیره | Be To Del Gire", artists: ["هیرا"], year: 2024, url: "https://www.youtube.com/watch?v=GGKCTFXi-98" },
    { title: "الحق | Alhagh", artists: ["هیرا"], year: 2024, url: "https://www.youtube.com/watch?v=QkHxmcTVroc" },
    { title: "حق دارم | Hagh Daram", artists: ["هیرا"], year: 2024, url: "https://www.youtube.com/watch?v=g-vYqnHnPS8" },
    { title: "کاش می‌شد | Kash Mishod", artists: ["مجید ملوندی"], year: 2024, url: "https://www.youtube.com/watch?v=x1pe7V17V8Q" },
    { title: "خود من | Khode Man", artists: ["مجید ملوندی"], year: 2024, url: "https://www.youtube.com/watch?v=AWE9IeblHSI" },
    { title: "برگرد به من | Bargard Be Man", artists: ["مهیار فلاحی"], year: 2024, url: "https://www.youtube.com/watch?v=rcuBsNmKV-Q" },
    { title: "بهونهٔ قلبم | Bahooneye Ghalbam", artists: ["رهام آژیده", "اشکان جامه"], year: 2024, url: "https://www.youtube.com/watch?v=-CxYZJtgUXk" },
    { title: "گلی | Goli", artists: ["رهام آژیده"], year: 2024, url: "https://www.youtube.com/watch?v=Sh5jl2CVR_M" },
    { title: "شهر دودی | Shahre Doodi", artists: ["نیهاد"], year: 2024, url: "https://www.youtube.com/watch?v=9e2jrubKk_c" },
    { title: "زمستان | Winter", artists: ["مسیح شعبانی"], year: 2024, url: "https://www.youtube.com/watch?v=2-TP10TKyIg" },
    { title: "پاییز | Paeez", artists: ["مجید ملوندی"], year: 2024, url: "https://www.youtube.com/watch?v=JfrHU3_BJws" },
    { title: "دلبر | Delbar", artists: ["محمدرضا آسیلیان"], year: 2025, url: "https://music.apple.com/us/album/delbar-single/1793400514" },
    { title: "نفس | Nafas", artists: ["ابوالفضل جعفری"], year: 2025, url: "https://music.apple.com/us/album/nafas-single/1822902234" },
    { title: "زخم دوری | Zakhme Dori", artists: ["شاهسان"], year: 2025, url: "https://music.apple.com/us/album/zakhme-dori-single/1838499540" },
    { title: "ای وای | Ey Vay", artists: ["میثم قربانی"], year: 2025, url: "https://music.apple.com/us/album/ey-vay-single/1852231278" },
    { title: "عین خودت | Eyne Khodet", artists: ["منصور فرهادیان"], year: 2025, url: "https://music.apple.com/us/album/eyne-khodet-single/1803422949" },
    { title: "فاصله | Faseleh", artists: ["رضا فراهانی"], year: 2026, url: "https://www.youtube.com/watch?v=bJu0WsSYtk4" },
    { title: "به یاد من باش | Be Yade Man Bash", artists: ["مصطفی عربیان"], year: 2026, url: "https://www.youtube.com/watch?v=IefQAKSx9gQ" }
  ];

  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const fa = (value) => String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);
  const palette = ["#263e36", "#5b332f", "#273957", "#4d3b64", "#5d4c25", "#284850"];

  function coverMarkup(item, index) {
    if (item.cover) return `<img class="track-art" src="${esc(item.cover)}" alt="جلد ${esc(item.title)}" width="520" height="520" loading="lazy">`;
    const color = palette[index % palette.length];
    return `<div class="catalog-cover" aria-hidden="true" style="--cover-color:${color}"><span>Kamyar</span><strong>${esc(item.title.split("|")[0].trim())}</strong></div>`;
  }

  function trackMarkup(item, index) {
    return `<article class="track catalog-track" data-year="${item.year}" data-search="${esc((item.title + " " + item.artists.join(" ")).toLowerCase())}">
      ${coverMarkup(item, index)}
      <div class="track-copy"><h3>${esc(item.title)}</h3><p>${esc(item.artists.join("، "))}</p></div>
      <time datetime="${item.year}">${fa(item.year)}</time>
      <a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">شنیدن اثر<span class="sr-only">، ${esc(item.title)}</span></a>
    </article>`;
  }

  function renderCatalog() {
    const target = document.querySelector("[data-catalog-list]");
    if (!target) return;
    const search = document.querySelector("[data-catalog-search]");
    const year = document.querySelector("[data-catalog-year]");
    const count = document.querySelector("[data-catalog-count]");
    const empty = document.querySelector("[data-catalog-empty]");
    const years = [...new Set(catalog.map((item) => item.year))].sort((a, b) => b - a);
    year.innerHTML += years.map((value) => `<option value="${value}">${fa(value)}</option>`).join("");

    const update = () => {
      const query = search.value.trim().toLowerCase();
      const selectedYear = year.value;
      const filtered = catalog.filter((item) => (!selectedYear || String(item.year) === selectedYear) && (!query || `${item.title} ${item.artists.join(" ")}`.toLowerCase().includes(query)));
      target.innerHTML = filtered.map(trackMarkup).join("");
      count.textContent = `${fa(filtered.length)} اثر از ${fa(catalog.length)} اثر`;
      empty.hidden = filtered.length !== 0;
    };
    search.addEventListener("input", update);
    year.addEventListener("change", update);
    update();
  }

  function renderArtists() {
    const target = document.querySelector("[data-artist-list]");
    if (!target) return;
    const artists = new Map();
    catalog.forEach((item) => item.artists.forEach((artist) => {
      if (!artists.has(artist)) artists.set(artist, []);
      artists.get(artist).push(item);
    }));
    const sorted = [...artists.entries()].sort((a, b) => a[0].localeCompare(b[0], "fa"));
    document.querySelector("[data-artist-count]").textContent = `${fa(sorted.length)} هنرمند`;
    target.innerHTML = sorted.map(([artist, works], index) => `<article class="artist-card">
      <div class="artist-monogram" style="--cover-color:${palette[index % palette.length]}">${esc(artist.slice(0, 1))}</div>
      <div><h2>${esc(artist)}</h2><p>${fa(works.length)} اثر در آرشیو</p><ul>${works.slice(0, 4).map((work) => `<li>${esc(work.title)}</li>`).join("")}</ul>${works.length > 4 ? `<small>و ${fa(works.length - 4)} اثر دیگر</small>` : ""}</div>
    </article>`).join("");
  }

  window.KamyarCatalog = catalog;
  renderCatalog();
  renderArtists();
})();
