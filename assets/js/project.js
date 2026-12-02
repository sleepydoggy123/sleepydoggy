const projectFolders = {
  portfolia: {
    a: {
      cover: "portfolia/a/degreeshowinstall2.jpg",
      files: [
        "portfolia/a/a.jpg",
        "portfolia/a/almost.jpg",
        "portfolia/a/bff 1-10.jpg",
        "portfolia/a/bff 1-21.jpg",
        "portfolia/a/BPB-284.jpg",
        "portfolia/a/BPB-297.jpg",
        "portfolia/a/BPB-3001.jpg",
        "portfolia/a/BPB-315.jpg",
        "portfolia/a/degreeshowinstall1.jpg",
        "portfolia/a/degreeshowinstall2.jpg",
        "portfolia/a/DSC03663.jpg",
        "portfolia/a/flower.jpg",
        "portfolia/a/flower2.jpg",
        "portfolia/a/flower3.jpg",
        "portfolia/a/Sunset1.jpg",
        "portfolia/a/sunset2.jpg",
      ],
    },
    b: {
      cover: "portfolia/b/DSC00106.JPG",
      files: [
        "portfolia/b/DSC00097.JPG",
        "portfolia/b/DSC00106.JPG",
        "portfolia/b/DSC01098.JPG",
        "portfolia/b/DSC01122.JPG",
        "portfolia/b/DSC01123.JPG",
        "portfolia/b/DSC01124.JPG",
      ],
    },
    c: {
      cover: "portfolia/c/_DSC5480.JPG",
      files: [
        "portfolia/c/_DSC5476.JPG",
        "portfolia/c/_DSC5480.JPG",
        "portfolia/c/_DSC5504.JPG",
      ],
    },
    d: {
      cover: "portfolia/d/shadow11.jpg",
      files: [
        "portfolia/d/7.jpg",
        "portfolia/d/IMG_6473.jpg",
        "portfolia/d/ccc.jpg",
        "portfolia/d/cham3.jpg",
        "portfolia/d/chasm.jpg",
        "portfolia/d/jpg (1).jfif",
        "portfolia/d/jpg (2).jfif",
        "portfolia/d/jpg.jfif",
        "portfolia/d/shadow11.jpg",
      ],
    },
    tenswillfadebutmemorywillstay4ever: {
      cover: "portfolia/tenswillfadebutmemorywillstay4ever/DSC01105.JPG",
      files: [
        "portfolia/tenswillfadebutmemorywillstay4ever/DSC00563.JPG",
        "portfolia/tenswillfadebutmemorywillstay4ever/DSC00780.JPG",
        "portfolia/tenswillfadebutmemorywillstay4ever/DSC01105.JPG",
        "portfolia/tenswillfadebutmemorywillstay4ever/微信图片_20241221213750.png",
      ],
    },
  },
  zine: {
    "and to child elsew": {
      cover: "zine/and to child elsew/文档_2026-06-15_155741.jpg",
      files: [
        "zine/and to child elsew/文档_2026-06-15_155741.jpg",
        "zine/and to child elsew/照片_2026-06-15_155437.jpg",
      ],
    },
    embrace: {
      cover: "zine/embrace/IMG_0739.jpg",
      files: [
        "zine/embrace/IMG_0739.jpg",
        "zine/embrace/微信图片_20240514002225.jpg",
      ],
    },
    halfway: {
      cover: "zine/halfway/微信图片_20261202155452.jpg",
      files: [
        "zine/halfway/微信图片_20261202155452.jpg",
      ],
    },
    helicopter: {
      cover: "zine/helicopter/IMG_2026522211347.jpg",
      files: [
        "zine/helicopter/IMG_2026522211347.jpg",
        "zine/helicopter/IMG_2026525190131.jpg",
      ],
    },
  },
};

const drawingFiles = [
  "drawings/fairy4.jpg",
  "drawings/img20250620_14553847.jpg",
  "drawings/img20250620_14595133.jpg",
  "drawings/img20250620_15003691.jpg",
  "drawings/img20250620_15101670.jpg",
  "drawings/img20250620_15110430.jpg",
  "drawings/img20250620_15113257.jpg",
  "drawings/img20250620_15140958.jpg",
  "drawings/img20260505_20431171.jpg",
  "drawings/img20260505_20492310.jpg",
  "drawings/teeth fairy2.jpg",
  "drawings/微信图片_20251125225121.jpg",
  "drawings/破碎的心.jpg",
];

function createImageCard(file, rootPrefix) {
  const card = document.createElement("article");
  card.className = "archive-card";
  const link = document.createElement("a");
  link.className = "archive-image";
  link.href = `${rootPrefix}${file}`;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", file.split("/").pop());

  const image = document.createElement("img");
  image.src = `${rootPrefix}${file}`;
  image.alt = file.split("/").pop();
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => {
    const error = document.createElement("p");
    error.className = "image-error";
    error.textContent = file;
    link.replaceWith(error);
  });
  link.append(image);
  card.append(link);
  return card;
}

function renderImages(list, files, rootPrefix) {
  const grid = document.createElement("div");
  grid.className = "archive-grid";
  const sortedFiles = [...files].sort((first, second) => {
    const firstName = first.split("/").pop();
    const secondName = second.split("/").pop();
    return firstName.localeCompare(secondName, "en", { sensitivity: "base" });
  });
  sortedFiles.forEach((file) => grid.append(createImageCard(file, rootPrefix)));
  list.append(grid);
}

function projectPageFilename(folder) {
  const slug = folder.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `project-${slug}.html`;
}

function renderFolderIndex(list, category) {
  Object.entries(projectFolders[category]).forEach(([folder, data]) => {
    const section = document.createElement("section");
    section.className = "archive-group";

    const heading = document.createElement("div");
    heading.className = "archive-group-heading";
    const titleLink = document.createElement("a");
    titleLink.href = `./${encodeURIComponent(folder)}/${projectPageFilename(folder)}`;
    const title = document.createElement("h2");
    title.textContent = folder;
    titleLink.append(title);
    heading.append(titleLink);

    const grid = document.createElement("div");
    grid.className = "archive-grid";
    const card = document.createElement("article");
    card.className = "archive-card";
    const coverLink = document.createElement("a");
    coverLink.className = "archive-image";
    coverLink.href = `./${encodeURIComponent(folder)}/${projectPageFilename(folder)}`;
    const image = document.createElement("img");
    image.src = `../${data.cover}`;
    image.alt = data.cover.split("/").pop();
    image.loading = "lazy";
    image.decoding = "async";
    coverLink.append(image);
    card.append(coverLink);
    grid.append(card);

    section.append(heading, grid);
    list.append(section);
  });
}

const archive = document.querySelector("[data-archive-page]");

if (archive) {
  const page = archive.dataset.archivePage;
  const list = archive.querySelector("#archive-list");

  if (!list) {
    console.error(`Unable to render archive page: ${page}`);
  } else if (page === "drawings") {
    renderImages(list, drawingFiles, "../");
  } else if (page === "portfolia-index" || page === "zine-index") {
    renderFolderIndex(list, page === "portfolia-index" ? "portfolia" : "zine");
  } else if (page === "folder") {
    const category = archive.dataset.category;
    const folder = archive.dataset.folder;
    const data = projectFolders[category] && projectFolders[category][folder];
    if (!data) {
      console.error(`Unable to render archive folder: ${category}/${folder}`);
      list.textContent = "Archive folder could not be loaded.";
    } else {
      renderImages(list, data.files, "../../");
    }
  } else {
    console.error(`Unknown archive page: ${page}`);
  }
}
