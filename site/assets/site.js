"use strict";
const search = document.querySelector("[data-search]");
if (search) {
  const clean = text => text.toLowerCase().replaceAll("ё", "е").trim();
  search.addEventListener("input", () => {
    const query = clean(search.value);
    let shown = 0;
    for (const section of document.querySelectorAll(".section")) {
      let count = 0;
      for (const card of section.querySelectorAll(".card")) {
        card.hidden = !clean(card.dataset.title).includes(query) && card.dataset.number !== query;
        count += Number(!card.hidden);
      }
      section.hidden = count === 0;
      shown += count;
    }
    document.querySelector("[data-empty]").hidden = shown > 0;
  });
}
const video=document.querySelector("video[data-start]");
if (video) {
  const start=Number(video.dataset.start);
  const end=Number(video.dataset.end);
  video.addEventListener("loadedmetadata", () => {
    if (start>0 && video.currentTime<start) video.currentTime=start;
  }, {once:true});
  video.addEventListener("timeupdate", () => {
    if (start>0 && video.currentTime>=end && !video.paused) video.pause();
  });
  document.querySelectorAll("[data-seek]").forEach(button => button.addEventListener("click", () => {
    video.currentTime=Number(button.dataset.seek);
    video.scrollIntoView({block:"start"});
    video.play().catch(() => video.focus());
  }));
}
