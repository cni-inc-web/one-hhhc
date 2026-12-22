document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".hub_article-body").forEach((article) => {
    /*
    //Add separator lines under headings
    
    article.querySelectorAll("h2").forEach((heading) => {
      const separator = document.createElement("div");
      separator.className = "hub_heading-separator";
      heading.insertAdjacentElement("afterend", separator);
    });

    */

    article.querySelectorAll(".hub_whats-new_date").forEach((date, index) => {
      if (index === 0) return;

      const separator = document.createElement("div");
      separator.className = "hub_section-separator";
      date.insertAdjacentElement("beforebegin", separator);
    });
  });
});