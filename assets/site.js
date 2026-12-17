(() => {
  const search = document.querySelector(".search");
  if (search) {
    const input = search.querySelector("input");
    const list = Array.from(document.querySelectorAll(".entry"));
    const empty = document.getElementById("empty");
    const filter = () => {
      const words = input.value.trim().toLowerCase().split(/\s+/);
      let hits = 0;
      for (const article of list) {
        const text = article.textContent.toLowerCase();
        article.hidden = !words.every(word => text.includes(word));
        if (!article.hidden) hits += 1;
      }
      empty.hidden = hits > 0;
    };
    input.addEventListener("input", filter);
    window.addEventListener("pageshow", filter);
    search.hidden = false;
    filter();
  }
  for (const table of document.querySelectorAll(".prose > table")) {
    const wrapper = document.createElement("div");
    wrapper.className = "table-wrap";
    table.before(wrapper);
    wrapper.append(table);
  }
})();
