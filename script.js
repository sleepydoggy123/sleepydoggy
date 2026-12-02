const pieces = [
  { src: "11.jpg", title: "Lavender note", category: "portfolio", group: "OBJECT STUDY" },
  { src: "181050.png", title: "Pixel study", category: "portfolio", group: "OBJECT STUDY" },
  { src: "portfolia/a/a.jpg", title: "A quiet beginning", category: "portfolio", group: "A" },
  { src: "portfolia/a/almost.jpg", title: "Almost", category: "portfolio", group: "A" },
  { src: "portfolia/a/bff 1-10.jpg", title: "BFF · 01", category: "portfolio", group: "A" },
  { src: "portfolia/a/bff 1-21.jpg", title: "BFF · 02", category: "portfolio", group: "A" },
  { src: "portfolia/a/BPB-284.jpg", title: "BPB · 284", category: "portfolio", group: "A" },
  { src: "portfolia/a/BPB-297.jpg", title: "BPB · 297", category: "portfolio", group: "A" },
  { src: "portfolia/a/BPB-3001.jpg", title: "BPB · 3001", category: "portfolio", group: "A" },
  { src: "portfolia/a/BPB-315.jpg", title: "BPB · 315", category: "portfolio", group: "A" },
  { src: "portfolia/a/degreeshowinstall1.jpg", title: "Degree show · installation", category: "portfolio", group: "A" },
  { src: "portfolia/a/degreeshowinstall2.jpg", title: "Degree show · detail", category: "portfolio", group: "A" },
  { src: "portfolia/a/DSC03663.jpg", title: "Untitled · 01", category: "portfolio", group: "A" },
  { src: "portfolia/a/flower.jpg", title: "Flower study · 01", category: "portfolio", group: "A" },
  { src: "portfolia/a/flower2.jpg", title: "Flower study · 02", category: "portfolio", group: "A" },
  { src: "portfolia/a/flower3.jpg", title: "Flower study · 03", category: "portfolio", group: "A" },
  { src: "portfolia/a/Sunset1.jpg", title: "Sunset · 01", category: "portfolio", group: "A" },
  { src: "portfolia/a/sunset2.jpg", title: "Sunset · 02", category: "portfolio", group: "A" },
  { src: "portfolia/b/DSC00097.JPG", title: "Untitled · 02", category: "portfolio", group: "B" },
  { src: "portfolia/b/DSC00106.JPG", title: "Untitled · 03", category: "portfolio", group: "B" },
  { src: "portfolia/b/DSC01098.JPG", title: "Untitled · 04", category: "portfolio", group: "B" },
  { src: "portfolia/b/DSC01122.JPG", title: "Untitled · 05", category: "portfolio", group: "B" },
  { src: "portfolia/b/DSC01123.JPG", title: "Untitled · 06", category: "portfolio", group: "B" },
  { src: "portfolia/b/DSC01124.JPG", title: "Untitled · 07", category: "portfolio", group: "B" },
  { src: "portfolia/c/_DSC5476.JPG", title: "Untitled · 08", category: "portfolio", group: "C" },
  { src: "portfolia/c/_DSC5480.JPG", title: "Untitled · 09", category: "portfolio", group: "C" },
  { src: "portfolia/c/_DSC5504.JPG", title: "Untitled · 10", category: "portfolio", group: "C" },
  { src: "portfolia/d/7.jpg", title: "Untitled · 11", category: "portfolio", group: "D" },
  { src: "portfolia/d/ccc.jpg", title: "Untitled · 12", category: "portfolio", group: "D" },
  { src: "portfolia/d/cham3.jpg", title: "Untitled · 13", category: "portfolio", group: "D" },
  { src: "portfolia/d/chasm.jpg", title: "Untitled · 14", category: "portfolio", group: "D" },
  { src: "portfolia/d/IMG_6473.jpg", title: "Untitled · 15", category: "portfolio", group: "D" },
  { src: "portfolia/d/jpg (1).jfif", title: "Untitled · 16", category: "portfolio", group: "D" },
  { src: "portfolia/d/jpg (2).jfif", title: "Untitled · 17", category: "portfolio", group: "D" },
  { src: "portfolia/d/jpg.jfif", title: "Untitled · 18", category: "portfolio", group: "D" },
  { src: "portfolia/d/shadow11.jpg", title: "Shadow study", category: "portfolio", group: "D" },
  { src: "portfolia/tenswillfadebutmemorywillstay4ever/DSC00563.JPG", title: "Things will fade, but memory will stay forever · 01", category: "portfolio", group: "THINGS WILL FADE" },
  { src: "portfolia/tenswillfadebutmemorywillstay4ever/DSC00780.JPG", title: "Things will fade, but memory will stay forever · 02", category: "portfolio", group: "THINGS WILL FADE" },
  { src: "portfolia/tenswillfadebutmemorywillstay4ever/DSC01105.JPG", title: "Things will fade, but memory will stay forever · 03", category: "portfolio", group: "THINGS WILL FADE" },
  { src: "portfolia/tenswillfadebutmemorywillstay4ever/微信图片_20241221213750.png", title: "Things will fade, but memory will stay forever · 04", category: "portfolio", group: "THINGS WILL FADE" },
  { src: "drawings/fairy4.jpg", title: "Fairy", category: "drawings", group: "DRAWING" },
  { src: "img20260505_20223990.jpg", title: "A heart, perhaps", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20250620_14553847.jpg", title: "Sketchbook · 01", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20250620_14595133.jpg", title: "Sketchbook · 02", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20250620_15003691.jpg", title: "Sketchbook · 03", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20250620_15101670.jpg", title: "Sketchbook · 04", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20250620_15110430.jpg", title: "Sketchbook · 05", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20250620_15113257.jpg", title: "Sketchbook · 06", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20250620_15140958.jpg", title: "Sketchbook · 07", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20260505_20431171.jpg", title: "A study in lines", category: "drawings", group: "DRAWING" },
  { src: "drawings/img20260505_20492310.jpg", title: "A heart, perhaps", category: "drawings", group: "DRAWING" },
  { src: "drawings/teeth fairy2.jpg", title: "Teeth fairy", category: "drawings", group: "DRAWING" },
  { src: "drawings/微信图片_20251125225121.jpg", title: "Untitled drawing", category: "drawings", group: "DRAWING" },
  { src: "drawings/破碎的心.jpg", title: "A broken heart", category: "drawings", group: "DRAWING" },
  { src: "zine/and to child elsew/文档_2026-06-15_155741.jpg", title: "And to child elsewhere · 01", category: "zine", group: "AND TO CHILD ELSEWHERE" },
  { src: "zine/and to child elsew/照片_2026-06-15_155437.jpg", title: "And to child elsewhere · 02", category: "zine", group: "AND TO CHILD ELSEWHERE" },
  { src: "zine/embrace/IMG_0739.jpg", title: "Embrace · 01", category: "zine", group: "EMBRACE" },
  { src: "zine/embrace/微信图片_20240514002225.jpg", title: "Embrace · 02", category: "zine", group: "EMBRACE" },
  { src: "zine/halfway/微信图片_20261202155452.jpg", title: "Halfway", category: "zine", group: "HALFWAY" },
  { src: "zine/helicopter/IMG_2026522211347.jpg", title: "Helicopter · 01", category: "zine", group: "HELICOPTER" },
  { src: "zine/helicopter/IMG_2026525190131.jpg", title: "Helicopter · 02", category: "zine", group: "HELICOPTER" },
];

const categoryNames = {
  portfolio: "PORTFOLIO",
  drawings: "DRAWING",
  zine: "ZINE",
};

const gallery = document.querySelector("#gallery");
const visibleCount = document.querySelector("#visible-count");
const filters = [...document.querySelectorAll(".filter-button")];
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
let activePieceIndex = 0;

const cards = pieces.map((piece, index) => {
  const card = document.createElement("article");
  card.className = "gallery-card";
  card.dataset.category = piece.category;
  card.dataset.loadFailed = "false";

  const button = document.createElement("button");
  button.className = "gallery-open";
  button.type = "button";
  button.setAttribute("aria-label", `查看作品：${piece.title}`);
  button.addEventListener("click", () => openLightbox(index));

  const imageWrap = document.createElement("span");
  imageWrap.className = "gallery-image-wrap";
  const image = document.createElement("img");
  image.className = "gallery-image";
  image.src = piece.src;
  image.alt = piece.title;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => {
    card.dataset.loadFailed = "true";
    card.hidden = true;
    updateCount();
  });
  imageWrap.append(image);

  const meta = document.createElement("span");
  meta.className = "gallery-meta";
  const title = document.createElement("span");
  title.className = "gallery-title";
  title.textContent = piece.title;
  const category = document.createElement("span");
  category.className = "gallery-category";
  category.textContent = categoryNames[piece.category];
  meta.append(title, category);

  button.append(imageWrap, meta);
  card.append(button);
  gallery.append(card);
  return card;
});

function updateCount() {
  visibleCount.textContent = cards.filter((card) => !card.hidden).length;
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    filters.forEach((button) => {
      const selected = button === filter;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    cards.forEach((card) => {
      card.hidden = card.dataset.loadFailed === "true" || (category !== "all" && card.dataset.category !== category);
    });
    updateCount();
  });
});

function openLightbox(index) {
  activePieceIndex = index;
  showLightboxPiece();
  lightbox.showModal();
}

function showLightboxPiece() {
  const piece = pieces[activePieceIndex];
  lightboxImage.src = piece.src;
  lightboxImage.alt = piece.title;
  lightboxCaption.textContent = `${piece.title} · ${piece.group}`;
}

function stepLightbox(direction) {
  activePieceIndex = (activePieceIndex + direction + pieces.length) % pieces.length;
  showLightboxPiece();
}

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => stepLightbox(-1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

updateCount();
