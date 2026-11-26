const photos = [
  {
    title: "새벽의 능선",
    date: "2026-03-18",
    location: "강원도, 대한민국",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85",
    alt: "호수 너머로 산 능선이 이어지는 고요한 새벽 풍경"
  },
  {
    title: "바람이 지나간 자리",
    date: "2025-11-02",
    location: "아이슬란드",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    alt: "황금빛 아침 햇살이 비치는 넓은 초원"
  },
  {
    title: "물의 가장자리",
    date: "2025-08-21",
    location: "제주도, 대한민국",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85",
    alt: "잔잔한 파도가 해안으로 밀려오는 바다"
  },
  {
    title: "여름의 초록",
    date: "2025-06-14",
    location: "교토, 일본",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=85",
    alt: "햇살이 내려앉은 푸른 들판과 나무"
  },
  {
    title: "구름 아래",
    date: "2024-12-09",
    location: "돌로미티, 이탈리아",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    alt: "구름 사이로 드러난 웅장한 산봉우리"
  },
  {
    title: "호수의 오후",
    date: "2024-09-27",
    location: "스위스",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
    alt: "산과 숲에 둘러싸인 맑은 호수"
  }
];

const grid = document.querySelector("#photo-grid");
const count = document.querySelector("#photo-count");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxTitle = document.querySelector(".lightbox-title");
const lightboxMeta = document.querySelector(".lightbox-meta");

function renderPhotos(sortBy = "newest") {
  const sortedPhotos = [...photos].sort((a, b) => {
    return sortBy === "title"
      ? a.title.localeCompare(b.title, "ko")
      : b.date.localeCompare(a.date);
  });

  grid.replaceChildren(...sortedPhotos.map((photo) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "photo-card";
    card.setAttribute("aria-label", `${photo.title}, ${photo.location}, 크게 보기`);

    const imageWrap = document.createElement("span");
    imageWrap.className = "photo-image-wrap";
    const image = document.createElement("img");
    image.className = "photo-image";
    image.src = photo.image;
    image.alt = photo.alt;
    image.loading = "lazy";
    imageWrap.append(image);

    const info = document.createElement("span");
    info.className = "photo-info";
    const title = document.createElement("span");
    title.className = "photo-title";
    title.textContent = photo.title;
    const date = document.createElement("span");
    date.className = "photo-date";
    date.textContent = photo.date.replaceAll("-", ".");
    info.append(title, date);

    const location = document.createElement("span");
    location.className = "photo-location";
    location.textContent = photo.location;
    card.append(imageWrap, info, location);
    card.addEventListener("click", () => openLightbox(photo));
    return card;
  }));
  count.textContent = `(${photos.length})`;
}

function openLightbox(photo) {
  lightboxImage.src = photo.image.replace("w=1200", "w=2000");
  lightboxImage.alt = photo.alt;
  lightboxTitle.textContent = photo.title;
  lightboxMeta.textContent = `${photo.location} · ${photo.date.replaceAll("-", ".")}`;
  lightbox.showModal();
}

document.querySelectorAll(".sort-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".sort-button.is-active").classList.remove("is-active");
    button.classList.add("is-active");
    document.querySelectorAll(".sort-button").forEach((sortButton) => {
      sortButton.setAttribute("aria-pressed", String(sortButton === button));
    });
    renderPhotos(button.dataset.sort);
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

renderPhotos();
