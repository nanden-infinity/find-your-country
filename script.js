"use strict";
function des(){
  
  const formulario = document.querySelector(".form");
  const btn = document.querySelector(".btn-country");
  
  const countriesContainer = document.querySelector(".countries");
  const renderCountry = function (data, className = "") {
    const html = `
    <article class="country ${className}">
    <img class="country__img" src="${data.flags.png}" />
    <div class="country__data">
    <h3 class="country__name">${data.name.common}</h3>
    <h4 class="country__region">${data.region}</h4>
    <p class="country__row"><span>👫</span>${(
      +data.population / 1000000
    ).toFixed(1)} people</p>
    <p class="country__row"><span>🗣️</span>${data.languages}</p>
    <p class="country__row"><span>💰</span>${data.currencies.EUR.name}</p>
    </div>
    </article>
    `;
    countriesContainer.insertAdjacentHTML("beforeend", html);
    countriesContainer.style.opacity = 1;
  };
  
  const renderError = function (msg) {
    countriesContainer.insertAdjacentText("beforeend", msg);
    countriesContainer.style.opacity = 1;
  };
  
  const getJSON = function (url, errorMsg = "Something went wrong") {
    return fetch(url).then((response) => {
      if (!response.ok) throw new Error(`${errorMsg} (${response.status})`);
      
      return response.json();
    });
  };
  
  ///////////////////////////////////////
  // Our First AJAX Call: XMLHttpRequest
  
  const getCountryData = function (country) {
    const request = new XMLHttpRequest();
    request.open("GET", `https://restcountries.com/v3.1/name/${country}`);
    request.send();
    
    request.addEventListener("load", function () {
      const [data] = JSON.parse(this.responseText);
      console.log(data);
      getCountryAndNeighbour(country);
      const html = `
      <article class="country">
      <img class="country__img" src="${data.flags.png}" />
      <div class="country__data">
      <h3 class="country__name">${data.name.common}</h3>
      <h4 class="country__region">${data.region}</h4>
      <p class="country__row"><span>👫</span>${(
        +data.population / 1000000
      ).toFixed(1)} people</p>
      <p class="country__row"><span>🗣️</span>${data.languages.por}</p>
      <p class="country__row"><span>💰</span>${data.currencies.EUR.name}</p>
      </div>
      </article>
      `;
      countriesContainer.insertAdjacentHTML("beforeend", html);
      countriesContainer.style.opacity = 1;
    });
  };
  
  getCountryData("portugal");
  
  ///////////////////////////////////////
  // Welcome to Callback Hell
  
  const getCountryAndNeighbour = function (country) {
    // AJAX call country 1
    const request = new XMLHttpRequest();
    request.open("GET", `https://restcountries.com/v3.1/name/${country}`);
    request.send();
    
    request.addEventListener("load", function () {
      const [data] = JSON.parse(this.responseText);
      console.log(data);
      
      // Render country 1
      renderCountry(data);
      
      // Get neighbour country (2)
      const [neighbour] = data.borders;
      console.log(neighbour);
      if (!neighbour) return;
      
      // AJAX call country 2
      const request2 = new XMLHttpRequest();
      request2.open("GET", `https://restcountries.com/v3.1/alpha/${neighbour}`);
      request2.send();
      
      request2.addEventListener("load", function () {
        const data2 = JSON.parse(this.responseText);
        console.log(data2);
        
        renderCountry(data2, "neighbour");
      });
    });
  };
}
  
  // // ///////////////////////////////////////
  // // // Welcome to Callback Hell
  
  // const getCountryAndNeighbour = function (country) {
    //   console.log(country)
    //   // AJAX call country 1
    //   const request = new XMLHttpRequest();
    //   request.open('GET', `https://restcountries.com/v2/name/${country}`);
    //   request.send();
    
    //   request.addEventListener('readystatechange', function () {
      //     const [data] = JSON.parse(this.responseText);
      //     console.log(data);
      
      //     // Render country 1
      
      //     // Get neighbour country (2)
      //     const [neighbour] = data.borders;
      //   console.log()
      //     if (!neighbour) return;
      //       console.log(neighbour)
      //     // AJAX call country 2
      //     const request2 = new XMLHttpRequest();
      //     request2.open('GET', `https://restcountries.eu/rest/v2/alpha/${neighbour}`);
      //     request2.send();
      
      //     request2.addEventListener('load', function () {
        //       const data2 = JSON.parse(this.responseText);
        //           console.log(data2)
        //       renderCountry(data2, 'neighbour');
        //     });
        //   });
        // };
        
        
        




  const formulario = document.querySelector(".form");
  const countriesContainer = document.querySelector(".countries");

 const renderCountry = function (data, className = "") {

  //  const short = data.slice(0,3)
      const [idioma] = Object.keys(data.languages)
      const [moeda] = Object.keys(data.currencies)
         console.log(idioma)
         console.log(moeda)
         console.log(data,data.languages[idioma])
         console.log(data,data.currencies[moeda])
    const html = `
    <article class="country ${className}">
    <img class="country__img" src="${data.flags.png}" />
    <div class="country__data">
    <h3 class="country__name">${data.name.common}</h3>
    <h4 class="country__region">${data.region}</h4>
    <p class="country__row"><span>👫</span>${(
      +data.population / 1000000
    ).toFixed(1)} people</p>
    <p class="country__row"><span>🗣️</span>${data.languages[idioma]}</p>
    <p class="country__row"><span>💰</span>${data.currencies.EUR?.name|| data.currencies[moeda]?.name }</p>
    </div>
    </article>
    `;
    countriesContainer.insertAdjacentHTML("beforeend", html);
    countriesContainer.style.opacity = 1;
  };



  function close(){
    const paisprincipal = function(pais){
      const request2 = new XMLHttpRequest();
      
      request2.open("GET", `https://restcountries.com/v3.1/name/${pais}`);
      request2.send();
      request2.addEventListener("load", function () {
        // Dados de pais principal
        const [data] = JSON.parse(this.responseText);
        const [neighbour] = data.borders;
        renderCountry(data);
        if (!neighbour) return;
        // Dados do pais vizinho
        const response = new XMLHttpRequest();
        response.open("GET", `https://restcountries.com/v3.1/alpha/${neighbour}`);
        response.send();
        
        response.addEventListener("load", function () {
          const [dataneighbour] = JSON.parse(this.responseText);
          // insertHtml(data3);
         
          renderCountry(dataneighbour, "neighbour");
        });
      });
    }
    
  }
      

formulario.addEventListener("submit", function (e) {
  e.preventDefault();
  const pais = this.elements.search.value
  console.log(pais);
  this.reset();
  paisprincipal(pais);
});
const search = formulario.elements.search;
search.addEventListener("keydown", function () {
  countriesContainer.innerHTML = "";
  
});

  const renderError = function (msg) {
    countriesContainer.insertAdjacentText("beforeend", msg);
    countriesContainer.style.opacity = 1;
  };
 async function paisprincipal(pais){
  const request = await fetch(`https://restcountries.com/v3.1/name/${pais}`);
    const [data] = await request.json()
    if(data && request.status !== 404){ 
         renderCountry(data);  

           const [neighbour] = data.borders;
           if(!neighbour) return;
          const request = await fetch(`https://restcountries.com/v3.1/alpha/${neighbour}`);
          const [dataneighbour] = await request.json();
          renderCountry(dataneighbour, "neighbour");
    } else{
      return renderError(`Country not found`);
    }

  }
  