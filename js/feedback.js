// Форма обратной связи: валидация, сохранение и вывод отзывов.
(function () {
  const STORAGE_KEY = "auroraReviews";
  const MAX_REVIEWS = 20;
  const form = document.getElementById("feedback-form");
  const list = document.getElementById("feedback-list");
  const status = document.getElementById("feedback-status");
  if (!form || !list) return;

  const fields = {
    name: document.getElementById("feedback-name"),
    rating: document.getElementById("feedback-rating"),
    message: document.getElementById("feedback-message"),
  };
  const errors = {
    name: document.getElementById("feedback-name-error"),
    message: document.getElementById("feedback-message-error"),
  };

  function readReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  }

  function writeReviews(reviews) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
      return true;
    } catch (error) {
      return false;
    }
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function renderReviews() {
    const reviews = readReviews();
    list.replaceChildren();
    if (!reviews.length) {
      const empty = document.createElement("li");
      empty.className = "notice";
      empty.textContent = "Отзывов пока нет. Ваш отзыв станет первым.";
      list.append(empty);
      return;
    }
    reviews.forEach(function (review) {
      const item = document.createElement("li");
      item.className = "feedback__item";

      const head = document.createElement("div");
      head.className = "feedback__item-head";

      const author = document.createElement("span");
      author.className = "feedback__author";
      author.textContent = review.name;

      const rating = document.createElement("span");
      rating.className = "feedback__rating";
      rating.textContent = "★".repeat(Number(review.rating) || 0);

      const message = document.createElement("p");
      message.className = "feedback__message";
      message.textContent = review.message;

      const date = document.createElement("time");
      date.className = "feedback__date";
      date.dateTime = review.date;
      date.textContent = formatDate(review.date);

      head.append(author, rating);
      item.append(head, message, date);
      list.append(item);
    });
  }

  function setError(field, message) {
    const input = fields[field];
    const box = errors[field];
    if (message) {
      input.setAttribute("aria-invalid", "true");
      box.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      box.textContent = "";
    }
  }

  function validate() {
    const name = fields.name.value.trim();
    const message = fields.message.value.trim();
    let valid = true;

    if (name.length < 2) {
      setError("name", "Введите имя или позывной: не менее 2 символов.");
      valid = false;
    } else if (name.length > 40) {
      setError("name", "Имя не должно превышать 40 символов.");
      valid = false;
    } else {
      setError("name", "");
    }

    if (message.length < 10) {
      setError("message", "Расскажите чуть подробнее: не менее 10 символов.");
      valid = false;
    } else if (message.length > 500) {
      setError("message", "Отзыв не должен превышать 500 символов.");
      valid = false;
    } else {
      setError("message", "");
    }

    return valid ? { name: name, message: message } : null;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "";
    const values = validate();
    if (!values) {
      status.textContent = "Проверьте выделенные поля.";
      return;
    }

    const review = {
      name: values.name,
      message: values.message,
      rating: fields.rating.value,
      date: new Date().toISOString(),
    };
    const reviews = [review].concat(readReviews()).slice(0, MAX_REVIEWS);

    if (!writeReviews(reviews)) {
      status.textContent =
        "Не удалось сохранить отзыв: хранилище браузера недоступно.";
      return;
    }

    form.reset();
    setError("name", "");
    setError("message", "");
    status.textContent = "Спасибо! Отзыв сохранён в этом браузере.";
    renderReviews();
  });

  fields.name.addEventListener("input", function () {
    if (fields.name.getAttribute("aria-invalid")) setError("name", "");
  });

  fields.message.addEventListener("input", function () {
    if (fields.message.getAttribute("aria-invalid")) setError("message", "");
  });

  renderReviews();
})();
