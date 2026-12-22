document.addEventListener("DOMContentLoaded", () => {
  const topics = new Set(
    [...document.querySelectorAll(".hub_topic")]
      .map(el => el.textContent.trim())
      .filter(Boolean)
  );

  document.querySelectorAll(".hub_lifestyle-topic-filter").forEach(filter => {
    const topic = filter.textContent.trim();

    if (!topics.has(topic)) {
      filter.style.display = "none";
    }
  });

  console.log("Available topics:", [...topics]);
});