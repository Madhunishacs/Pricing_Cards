
const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {

    prices.forEach(price => {
        price.textContent = Number(
            price.dataset[period]
        ).toLocaleString("en-IN");
    });

    units.forEach(unit => {
        unit.textContent =
            period === "monthly" ? "per month" : "per year";
    });

    monthlyBtn.classList.toggle("active", period === "monthly");
    yearlyBtn.classList.toggle("active", period === "yearly");

    monthlyBtn.setAttribute("aria-pressed", period === "monthly");
    yearlyBtn.setAttribute("aria-pressed", period === "yearly");
}

monthlyBtn.addEventListener("click", () => {
    setPeriod("monthly");
});

yearlyBtn.addEventListener("click", () => {
    setPeriod("yearly");
});

setPeriod("monthly");
