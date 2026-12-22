/* Hides Topic Box if A Post is Not Made Using It */

document.addEventListener("DOMContentLoaded", function () {
  const referenceUrl = "https://hhhunt-communities-combined-site.webflow.io/new-home-communities/the-aire/resource-hub/hidden-page-for-reference";

  fetch(referenceUrl)
    .then(response => {
      if (!response.ok) throw new Error("Failed to load reference page");
      return response.text();
    })
    .then(html => {
      const parser = new DOMParser();
      const referenceDoc = parser.parseFromString(html, "text/html");

      const availableTopics = new Set(
        [...referenceDoc.querySelectorAll(".resource-hub_topic-for-filter")]
          .map(el => el.textContent.trim().toLowerCase())
          .filter(Boolean)
      );

      document.querySelectorAll(".aire-comm-guide_heading")
        .forEach(heading => {
          const topic = heading.textContent.trim().toLowerCase();

          if (!availableTopics.has(topic)) {
            const wrapper = heading.closest(".aire-comm-guide_topic-wrapper");

            if (wrapper) {
              wrapper.style.display = "none";
            }
          }
        });

      console.log("Available topics:", [...availableTopics]);
    })
    .catch(error => {
      console.error("Resource Hub filter error:", error);
    });
});
