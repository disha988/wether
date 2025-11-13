const input = document.querySelector("input")
const btn = document.querySelector("#btn")
const degree = document.querySelector("#degree")
const fells = document.querySelector("#fells")
btn.addEventListener("click", () => {
   const place = input.value;
   const weather = async () => {
      try {
         const url = await fetch(`http://api.weatherapi.com/v1/current.json?key=0c80b2b56f1943ada19100744230103&q=${place}&aqi=no`)
         const data = await url.json()
         console.log(data)
         degree.innerHTML = `${data.current.temp_c}° C`;
         fells.innerHTML = ` fells like ${data.current.feelslike_c}° C`;


           img.innerHTML = `  <img src="/images/animated/cloudy-day-1.svg" alt="img" width="200px">`
         switch (data.current.condition.text) {
            case "Mist":
               img.innerHTML =  `  <img src="./images/animated/cloudy.svg" alt="img" width="200px">`
              
               break;
            case "Sunny":
               img.innerHTML = `  <img src="./images/animated/snowy-1.svg" alt="img" width="200">`
               break;
            case "Light rain shower":
                  img.innerHTML = `  <img src="./images/animated/thunder.svg" alt="img" width="200">`
                  break;      
            default:
               img.innerHTML = `  <img src="./images/animated/rainy-1.svg" alt="img" width="200">`


         }


      } catch (error) {

         img.innerHTML = "";
         fells.innerHTML = "";
         degree.innerHTML = "No matching location found";
         console.log(error);

      }

   }
   weather()

});
