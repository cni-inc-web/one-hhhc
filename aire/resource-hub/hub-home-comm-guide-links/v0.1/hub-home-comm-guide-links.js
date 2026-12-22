<script>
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

      // Check each topic within each section
      document.querySelectorAll(".aire-resource-hub_comm-guide-topic-section")
        .forEach(section => {
          const topics = section.querySelectorAll(".aire-resource-hub_comm-guide-topic");

          topics.forEach(topic => {
            const topicName = topic.textContent.trim().toLowerCase();

            if (!availableTopics.has(topicName)) {
              const wrapper = topic.closest(".aire-resource-hub_comm-guide-topics");

              if (wrapper) {
                wrapper.style.display = "none";
              }
            }
          });

          // Hide section if all topic groups are hidden
          const allHidden = [...topics].every(topic => {
            const wrapper = topic.closest(".aire-resource-hub_comm-guide-topics");
            return !wrapper || getComputedStyle(wrapper).display === "none";
          });

          if (allHidden) {
            section.style.display = "none";
          }
        });

      console.log("Available topics:", [...availableTopics]);
    })
    .catch(error => {
      console.error("Resource Hub filter error:", error);
    });
});
</script>