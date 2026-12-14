/* ================= CẤU HÌNH — CHỈ CẦN SỬA Ở ĐÂY ================= */
const CONFIG = {
  name: "chawdinh",
  handle: "@chawdinh",
  avatar: "avatar.jpg",
  avatarEmoji: "👾",
  bio: "Chào bạn! Mình là chawdinh. Lập trình, game và cà phê là ba thứ giữ mình sống. Ghé chơi nhé ✨",
  tags: ["💻 Code", "🎮 Game", "☕ Cà phê"],

  // color: yellow | orange | pink | green | blue | white
  links: [
    { emoji: "🍜", title: "Nuôi tôi",  desc: "Mời mình một bữa ăn",       url: "https://chawdinh-nuoi-toi.vercel.app/", color: "orange" },
    { emoji: "📘", title: "Facebook",  desc: "Trang cá nhân",              url: "https://www.facebook.com/chau.gold.9?locale=vi_VN", color: "blue" },
    { emoji: "🎵", title: "TikTok",    desc: "Video ngắn mỗi ngày",        url: "https://www.tiktok.com/@chawdinh",   color: "pink" },
    { emoji: "💛", title: "Locket",    desc: "Kết bạn để xem ảnh của mình", url: "https://locket.cam/hk_cd", color: "yellow" },
    { emoji: "💬", title: "Zalo",      desc: "Nhắn tin trực tiếp",         url: "https://zalo.me/0961222577",       color: "blue" },
    { emoji: "🚀", title: "Bump",      desc: "Bump của tôi",                url: "https://bump.app/i/jF4QCTdy7JBs", color: "orange" },
  ],

  footer: "© 2026 chawdinh — Làm bằng cà phê ☕",
};

/* ======================= HÀM TIỆN ÍCH ======================= */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isHttp = (u) => /^(https?:|mailto:)/i.test(u);

let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

async function share() {
  const data = { title: document.title, url: location.href };
  try {
    if (navigator.share) return await navigator.share(data);
    await navigator.clipboard.writeText(data.url);
    toast("Đã sao chép liên kết trang! 🔗");
  } catch {
    toast("Bạn hãy sao chép liên kết trên thanh địa chỉ nhé!");
  }
}

/* ======================= VẼ GIAO DIỆN ======================= */
function render() {
  const c = CONFIG;
  document.title = `Bio — ${c.name}`;

  $("name").textContent = c.name;
  $("handle").textContent = c.handle;
  $("bio").textContent = c.bio;
  $("tags").innerHTML = c.tags.map((t) => `<span>${esc(t)}</span>`).join("");
  $("footer").textContent = c.footer;

  const avatar = $("avatar");
  avatar.textContent = c.avatarEmoji;
  if (c.avatar) {
    const img = new Image();
    img.alt = "Ảnh đại diện " + c.name;
    img.onload = () => avatar.replaceChildren(img);
    img.src = c.avatar;
  }

  $("links").innerHTML = c.links.filter((l) => isHttp(l.url)).map((l) => `
    <a class="link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"
       data-color="${esc(l.color || "yellow")}">
      <span class="icon">${esc(l.emoji)}</span>
      <span class="text"><strong>${esc(l.title)}</strong><small>${esc(l.desc || "")}</small></span>
      <span class="arrow">→</span>
    </a>`).join("");
}

document.addEventListener("click", (e) => e.target.closest("[data-share]") && share());
render();
