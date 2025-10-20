const currencyConvert = () => {
    //Update first option
let firstOption = document.querySelector('.countryFirst1').addEventListener('click', function () {
    function updateCountry() {
        let arrayOfCountries = ["AUD", 'BGN', 'BRL', 'CAD', 'CHF', 'CNY', 'CZK', 'DKK', 'GBP', 'HKD', 'HUF', 'IDR', 'ILS', 'INR', 'ISK', 'JPY', 'KRW', 'MXN', 'MYR', 'NOK', 'NZD', 'PHP', 'PLN', 'RON', 'SEK', 'SGD', 'THB', 'TRY', 'USD', 'ZAR'];
        let optionFirst = document.querySelector('.countryFirst1');
        for (let i = 0; i < arrayOfCountries.length; i++) {
            console.log(arrayOfCountries[i]);
            let newOption = document.createElement('option');
            newOption.textContent = arrayOfCountries[i];
            optionFirst.appendChild(newOption);
        }
        document.querySelector('.countryFirst').innerText="";
    }
    updateCountry();
    //Update Second Options
let secondOption = document.querySelector('.countrySecond2').addEventListener('click', function () {
    function updateCountry2() {
        let arrayOfCountries = ["AUD", 'BGN', 'BRL', 'CAD', 'CHF', 'CNY', 'CZK', 'DKK', 'GBP', 'HKD', 'HUF', 'IDR', 'ILS', 'INR', 'ISK', 'JPY', 'KRW', 'MXN', 'MYR', 'NOK', 'NZD', 'PHP', 'PLN', 'RON', 'SEK', 'SGD', 'THB', 'TRY', 'USD', 'ZAR'];
        let optionSecond = document.querySelector('.countrySecond2');
        for (let i = 0; i < arrayOfCountries.length; i++) {
            // console.log(arrayOfCountries[i]);
            let newOption = document.createElement('option');
            newOption.textContent = arrayOfCountries[i];
            optionSecond.appendChild(newOption);
        }
        document.querySelector('.countrySecond').innerText="";
    }
    updateCountry2();
})
})
    let convert = document.querySelector(".convert").addEventListener('click', function () {
        let url = "https://api.frankfurter.dev/v1/latest?base=";
        let countryFirst = document.querySelector(".countryFirst1").value;
        let countryName = url + countryFirst;
        if(!countryFirst){
            alert("Please Enter Amount!, And Select country");
        }
        console.log(countryName);
        async function currencyConverter() {
            let getData = await fetch(countryName);
            // console.log(getData);
            let data = await getData.json(getData);
            // console.log(data);
            let gettingData = Object.entries(data);
            // console.log(gettingData);
            for (let i = 0; i < gettingData.length; i++) {
                console.log(gettingData[i]);
            }
            //To get the current exchange rates of different countries
            let currentExchangeRate = data.rates;
            // console.log(currentExchangeRate);
            let rate = Object.entries(currentExchangeRate);
            // console.log(rate);
            for (let i = 0; i < rate.length; i++) {
                // console.log(rate[i]);
                let [key, rates] = rate[i];
                console.log(key, rates);
                let countrySecond = document.querySelector('.countrySecond2').value;
                //Calculate Total Amount 
                function calculation() {
                    if (countrySecond==key) {
                        let from = document.querySelector('.from').value;
                        let total = from * rates;
                        console.log('Total :', total);
                        let totalAmt=document.querySelector('.total');
                        totalAmt.innerHTML=total.toFixed(2);
                    }
                }
                calculation();
            }
        }
        currencyConverter();
    })
};
currencyConvert();











