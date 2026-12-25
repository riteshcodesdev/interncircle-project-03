const billingButtons = {
  monthly: document.getElementById("monthly"),
  yearly: document.getElementById("yearly")
};

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".price-unit");

function setBillingPeriod(period) {
  prices.forEach((price) => {
    price.textContent = Number(price.dataset[period]).toLocaleString("en-IN");
  });

  units.forEach((unit) => {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });

  Object.entries(billingButtons).forEach(([key, button]) => {
    const selected = key === period;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

billingButtons.monthly.addEventListener("click", () => setBillingPeriod("monthly"));
billingButtons.yearly.addEventListener("click", () => setBillingPeriod("yearly"));

setBillingPeriod("monthly");
