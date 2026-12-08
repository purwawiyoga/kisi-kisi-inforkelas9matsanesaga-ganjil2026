(function () {
  "use strict";

  const topics = window.LESSON_DATA.topics;
  const grid = document.getElementById("topic-grid");
  const search = document.getElementById("topic-search");
  const emptyState = document.getElementById("empty-state");
  const home = document.getElementById("beranda");
  const blueprint = document.getElementById("kisi-kisi");
  const detail = document.getElementById("topic-detail");
  const detailHeading = document.getElementById("detail-heading");
  const readingView = document.getElementById("reading-view");
  const mindmapView = document.getElementById("mindmap-view");
  const practiceList = document.getElementById("practice-list");
  const viewButtons = Array.from(document.querySelectorAll(".view-button"));

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createTopicCard(topic) {
    const card = element("a", "topic-card");
    card.href = "#materi/" + topic.id;
    card.setAttribute("aria-label", topic.title + ". " + topic.count);

    const top = element("div", "card-topline");
    top.append(
      element("span", "topic-icon", topic.icon),
      element("span", "topic-unit", topic.unit),
      element("span", "question-count", topic.count)
    );

    const title = element("h3", "", topic.title);
    const indicators = element("ul", "indicator-list");
    topic.indicators.forEach(function (indicator) {
      indicators.appendChild(element("li", "", indicator));
    });

    const action = element("span", "card-action", "Buka materi");
    action.appendChild(element("span", "", "→"));
    card.append(top, title, indicators, action);
    return card;
  }

  function renderCards(query) {
    const term = (query || "").trim().toLocaleLowerCase("id");
    const filtered = topics.filter(function (topic) {
      const searchable = [
        topic.title,
        topic.unit,
        topic.intro,
        topic.indicators.join(" "),
        topic.sections.map(function (section) {
          return section.title + " " + section.paragraphs.join(" ") + " " + section.bullets.join(" ");
        }).join(" ")
      ].join(" ").toLocaleLowerCase("id");
      return searchable.includes(term);
    });

    grid.replaceChildren();
    filtered.forEach(function (topic) {
      grid.appendChild(createTopicCard(topic));
    });
    emptyState.hidden = filtered.length !== 0;
  }

  function renderReading(topic) {
    readingView.replaceChildren();
    readingView.appendChild(element("p", "lesson-intro", topic.intro));

    topic.sections.forEach(function (section) {
      const block = element("section", "lesson-block");
      block.appendChild(element("h2", "", section.title));
      section.paragraphs.forEach(function (paragraph) {
        block.appendChild(element("p", "", paragraph));
      });

      if (section.bullets && section.bullets.length) {
        const list = element("ul", "lesson-list");
        section.bullets.forEach(function (item) {
          list.appendChild(element("li", "", item));
        });
        block.appendChild(list);
      }

      readingView.appendChild(block);
    });

    readingView.appendChild(element("p", "source-note", "Rujukan: " + topic.source + "."));
  }

  function renderMindmap(topic) {
    mindmapView.replaceChildren();
    const map = element("div", "mindmap");
    map.appendChild(element("div", "mindmap-center", topic.title));
    const branches = element("div", "mindmap-branches");

    topic.mindmap.forEach(function (branch) {
      const card = element("article", "map-branch");
      card.appendChild(element("h3", "", branch.title));
      const list = element("ul", "");
      branch.items.forEach(function (item) {
        list.appendChild(element("li", "", item));
      });
      card.appendChild(list);
      branches.appendChild(card);
    });

    map.appendChild(branches);
    mindmapView.appendChild(map);
    mindmapView.appendChild(element("p", "map-hint", "Mulai dari gagasan utama, lalu ikuti cabang untuk mengingat hubungan antarkonsep."));
  }

  function renderPractice(topic) {
    practiceList.replaceChildren();
    topic.practice.forEach(function (item, index) {
      const form = element("form", "practice-card");
      form.noValidate = true;
      const fieldset = element("fieldset", "practice-fieldset");
      fieldset.appendChild(element("legend", "", item.question));
      const options = element("div", "practice-options");
      const name = "practice-" + topic.id + "-" + index;

      item.options.forEach(function (option, optionIndex) {
        const label = element("label", "practice-option");
        const input = document.createElement("input");
        input.type = "radio";
        input.name = name;
        input.value = String(optionIndex);
        label.append(input, element("span", "", option));
        options.appendChild(label);
      });

      const checkButton = element("button", "check-answer", "Periksa jawaban");
      checkButton.type = "submit";
      const feedback = element("p", "quiz-feedback");
      feedback.setAttribute("aria-live", "polite");
      feedback.setAttribute("role", "status");

      fieldset.append(options, checkButton, feedback);
      form.appendChild(fieldset);
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const selected = form.querySelector('input[name="' + name + '"]:checked');
        if (!selected) {
          feedback.className = "quiz-feedback is-neutral";
          feedback.textContent = "Pilih satu jawaban dulu, lalu periksa kembali.";
          return;
        }

        const correct = Number(selected.value) === item.answer;
        feedback.className = correct ? "quiz-feedback is-correct" : "quiz-feedback is-incorrect";
        feedback.textContent = (correct ? "Tepat! " : "Belum tepat. ") + item.feedback;
      });

      practiceList.appendChild(form);
    });
  }

  function setView(view) {
    const showReading = view === "reading";
    readingView.hidden = !showReading;
    mindmapView.hidden = showReading;
    viewButtons.forEach(function (button) {
      const active = button.dataset.view === view;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function openTopic(id) {
    const topic = topics.find(function (item) {
      return item.id === id;
    });
    if (!topic) {
      location.hash = "#kisi-kisi";
      return;
    }

    detailHeading.replaceChildren();
    const titleLine = element("div", "detail-title-line");
    titleLine.append(
      element("span", "topic-icon detail-icon", topic.icon),
      element("span", "topic-unit", topic.unit)
    );
    detailHeading.appendChild(titleLine);
    detailHeading.appendChild(element("h1", "", topic.title));
    detailHeading.appendChild(element("p", "detail-intro", topic.intro));

    const meta = element("div", "detail-meta");
    meta.append(
      element("span", "question-count", topic.count),
      element("span", "source-chip", "Bacaan: " + topic.source)
    );
    detailHeading.appendChild(meta);

    renderReading(topic);
    renderMindmap(topic);
    renderPractice(topic);
    setView("reading");
    home.hidden = true;
    blueprint.hidden = true;
    detail.hidden = false;
    document.title = topic.title + " - Jelajah Informatika IX";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showHome() {
    detail.hidden = true;
    home.hidden = false;
    blueprint.hidden = false;
    document.title = "Jelajah Informatika IX";
  }

  function route() {
    const match = location.hash.match(/^#materi\/([a-z0-9-]+)$/);
    if (match) {
      openTopic(match[1]);
      return;
    }
    showHome();
    if (location.hash === "#kisi-kisi") {
      window.setTimeout(function () {
        blueprint.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 0);
    }
  }

  viewButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setView(button.dataset.view);
    });
  });

  document.getElementById("back-button").addEventListener("click", function () {
    location.hash = "#kisi-kisi";
  });

  search.addEventListener("input", function () {
    renderCards(search.value);
  });

  window.addEventListener("hashchange", route);
  renderCards("");
  route();
})();
