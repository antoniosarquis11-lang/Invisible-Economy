const storyData = {
  coffee: {
    title: "The Hidden Economy of a €3 Coffee",
    text: "You paid €3. But the beans are only one tiny part of the story."
  },
  airlines: {
    title: "The Hidden Economy of Airline Tickets",
    text: "The same seat can have ten different prices before takeoff."
  },
  supermarkets: {
    title: "The Hidden Economy of Supermarkets",
    text: "A supermarket is not just a shop. It is a behavioral machine."
  },
  spotify: {
    title: "The Hidden Economy of Spotify",
    text: "The platform sells access, attention, and scale — not just music."
  },
  luxury: {
    title: "The Hidden Economy of Luxury Brands",
    text: "In luxury, scarcity is not a problem. It is the product."
  },
  delivery: {
    title: "The Hidden Economy of Food Delivery",
    text: "The platform connects everyone — and extracts value from every side."
  }
};

const breakdownText = {
  beans: "<strong>Coffee beans:</strong> The raw coffee is usually a surprisingly small part of the final café price.",
  inputs: "<strong>Milk, cup, water:</strong> Small inputs add up: milk, sugar, packaging, equipment, cleaning, and utilities.",
  wages: "<strong>Staff wages:</strong> A café sells service and preparation as much as the drink itself.",
  rent: "<strong>Rent & utilities:</strong> In a dense city, part of your coffee pays for access to a valuable location.",
  taxes: "<strong>Taxes & fees:</strong> VAT, card fees, accounting, licenses, and other charges are hidden in the final price.",
  margin: "<strong>Café margin:</strong> The café needs a margin to survive, invest, and absorb slow hours."
};

const futureStories = {
  airlines: "Airline story preview: dynamic pricing, overbooking, luggage fees, route competition, and fuel costs.",
  supermarkets: "Supermarket story preview: shelf placement, loyalty-card data, supplier pressure, and discount psychology.",
  spotify: "Spotify story preview: royalties, playlist power, recommendation algorithms, and the attention economy.",
  luxury: "Luxury story preview: scarcity, symbolic value, brand premium, and status signaling.",
  delivery: "Delivery story preview: platform fees, courier incentives, restaurant margins, and urban density."
};

function scrollToTarget(selector) {
  const target = document.querySelector(selector);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => scrollToTarget(button.dataset.scroll));
});

document.querySelectorAll(".object-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".object-card").forEach(item => item.classList.remove("active"));
    card.classList.add("active");
    const selected = storyData[card.dataset.object];
    document.getElementById("preview-title").textContent = selected.title;
    document.getElementById("preview-text").textContent = selected.text;
  });
});

document.querySelectorAll(".filter").forEach(filter => {
  filter.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    filter.classList.add("active");
    const value = filter.dataset.filter;
    document.querySelectorAll(".story-card").forEach(card => {
      card.classList.toggle("hidden", value !== "all" && card.dataset.category !== value);
    });
  });
});

const xrayButton = document.getElementById("xray-toggle");
const xrayStage = document.getElementById("xray-stage");
xrayButton.addEventListener("click", () => {
  xrayStage.classList.toggle("is-xray");
  xrayButton.textContent = xrayStage.classList.contains("is-xray") ? "Hide X-Ray Mode" : "Switch to X-Ray Mode";
});

function selectBreakdown(key) {
  document.querySelectorAll("[data-break]").forEach(item => item.classList.remove("active"));
  document.querySelectorAll(`[data-break="${key}"]`).forEach(item => item.classList.add("active"));
  document.getElementById("break-explanation").innerHTML = breakdownText[key];
}

document.querySelectorAll("[data-break]").forEach(button => {
  button.addEventListener("click", () => selectBreakdown(button.dataset.break));
});

document.querySelectorAll("[data-answer]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-answer]").forEach(item => {
      item.classList.remove("correct", "wrong");
    });

    if (button.dataset.answer === "correct") {
      button.classList.add("correct");
      document.getElementById("quiz-feedback").innerHTML = "<strong>Correct.</strong> The raw coffee is usually one of the smallest parts of the final café price. Most of the price comes from rent, labor, taxes, equipment, convenience, and margin.";
    } else {
      button.classList.add("wrong");
      document.getElementById("quiz-feedback").innerHTML = "<strong>Not quite.</strong> Rent and wages are usually much larger than the coffee beans themselves. The correct answer is coffee beans.";
    }
  });
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

document.querySelectorAll("[data-future]").forEach(button => {
  button.addEventListener("click", () => showToast(futureStories[button.dataset.future]));
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
