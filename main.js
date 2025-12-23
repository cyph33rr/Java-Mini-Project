console.log("Main.js working")

const populate = async (value, currency) => {
    let myStr = ""
    const apiKey = "cur_live_vHxo0tYqc9sCxWDf0zHF5LYewKR2l4qQW6eOvfhi"; 
    const url = `https://api.currencyapi.com/v3/latest?apikey=${apiKey}&base_currency=${currency}`;

    try {
        let response = await fetch(url)
        if (!response.ok) throw new Error("API request failed: " + response.status);

        let rJson = await response.json()

        const outputDiv = document.querySelector(".output");
        if (outputDiv) {
            outputDiv.style.display = "block";
        }

        for (let key of Object.keys(rJson["data"])) {
            const currencyData = rJson["data"][key];
            const countryName = currencyCountryMap[key] || key;
            myStr += ` <tr>
                            <td>${countryName}</td>
                            <td>${currencyData["code"]}</td>
                            <td>${(currencyData["value"] * value).toFixed(4)}</td>
                        </tr> 
                    `
        }
        const tableBody = document.querySelector("tbody");
        if (tableBody) tableBody.innerHTML = myStr;

    } catch (err) {
        console.error("Error fetching currency data:", err);
    }
}

const btn = document.querySelector(".btn")
btn.addEventListener("click", (e) => {
    e.preventDefault()
    const value = parseInt(document.querySelector("input[name='quantity']").value);
    const currency = document.querySelector("select[name='currency']").value
    populate(value, currency)
})
