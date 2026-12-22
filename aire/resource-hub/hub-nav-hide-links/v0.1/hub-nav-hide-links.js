/* Hides Community Guide Topics in Nav dropdown that don't have posts associated with them*/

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

      // Build a unique list of available topics
      const availableTopics = new Set(
        [...referenceDoc.querySelectorAll(".resource-hub_topic-for-filter")]
          .map(el => el.textContent.trim().toLowerCase())
          .filter(Boolean)
      );

      // Check dropdown links against available topics
      document.querySelectorAll(".aire-resource-hub_dropdown-link")
        .forEach(link => {
          const topic = link.textContent.trim().toLowerCase();

          if (!availableTopics.has(topic)) {
            link.style.display = "none";
          }
        });

      console.log("Available topics:", [...availableTopics]);
    })
    .catch(error => {
      console.error("Resource Hub filter error:", error);
    });
});
