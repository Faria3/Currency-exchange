
const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// -------------------- Populate dropdowns --------------------
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  // update flag when dropdown changes
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// -------------------- Update Exchange Rate --------------------
const updateExchangeRate = async () => {
  let amountInput = document.querySelector(".amount input");
  let amount = amountInput.value;

  if (amount === "" || amount < 1) {
    amount = 1;
    amountInput.value = "1";
  }

  try {
    // Fetch rates for the selected "from" currency
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`; 
    console.log("Fetching:", URL); // 👈 add this

    let response = await fetch(URL);

    if (!response.ok) {
      throw new Error("API request failed");
    }

    let data = await response.json();

    // Example: data.usd.inr
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalAmount = (amount * rate).toFixed(2);
    msg.innerText = `${amount} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = "⚠️ Error fetching exchange rate.";
    console.error(error);
  }
};

// -------------------- Update Flag --------------------
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode]; // from countryList.js
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// -------------------- Events --------------------
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});
