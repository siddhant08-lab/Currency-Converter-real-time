const Base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdown = document.querySelectorAll(".dropdown select");

const btn = document.querySelector("form button");

const msg = document.querySelector(".msg");

const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");

//For getting all countrylist into in the option
for(let select of dropdown){
    for(currCode in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;

        if(select.name === "from" && currCode === "USD"){
            newOption.selected = "selected";
        }
        else if(select.name ==="to" && currCode === "INR"){
            newOption.selected = "selected";
        }

        select.append(newOption);
    }
    
    // For changing the flaf if we change the country
     select.addEventListener("change", (evt) => {
       updateFlag(evt.target);
  });
}

const updateFlag = (Element) => {
    let currCode = Element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = Element.parentElement.querySelector("img");
    img.src = newSrc;
    
}

//To print the value of amount in console

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtVal = Number(amount.value);

    if (amtVal < 1 || isNaN(amtVal)) {
        amtVal = 1;
        amount.value = "1";
    }

    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    // Correct API URL
    const URL = `${Base_URL}/${from}.json`;

    try {
        let response = await fetch(URL);

        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        let data = await response.json();

        // Get exchange rate
        let rate = data[from][to];

        if (rate === undefined) {
            throw new Error("Currency rate not found!");
        }

        // Calculate converted amount
        let finalAmount = amtVal * rate;
        msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`

        console.log("Exchange Rate:", rate);
        console.log("Converted Amount:", finalAmount);

    } catch (error) {
        console.error("Error:", error);
    }
});




//const updateExchangeRate = async () => {
//   let amount = document.querySelector(".amount input");
//   let amtVal = amount.value;
//   if (amtVal === "" || amtVal < 1) {
//     amtVal = 1;
//     amount.value = "1";
//   }

//   const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
//   let response = await fetch(URL);
//   let data = await response.json();
//   let rate = data[toCurr.value.toLowerCase()];

//   let finalAmount = amtVal * rate;
//   msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
// }

// const updateFlag = (element) => {
//   let currCode = element.value;
//   let countryCode = countryList[currCode];
//   let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//   let img = element.parentElement.querySelector("img");
//   img.src = newSrc;
// };

// btn.addEventListener("click", (evt) => {
//   evt.preventDefault();
//   updateExchangeRate();
// });

// window.addEventListener("load", () => {
//   updateExchangeRate();
// });


