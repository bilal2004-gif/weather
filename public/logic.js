
async function getweather() {
   let location= document.querySelector("#location").value
   let resultdiv=document.querySelector("#result")
    if(!location){
       resultdiv.innerHTML=`<P>Plz Enter a Location</P>`;
       return;
    }  
    try {
       const response=await fetch(`http://api.weatherapi.com/v1/current.json?key=ac03acb3f1e94d77924112549261209&q=${location}&aqi=yes`)
       const data= await response.json();
       resultdiv.innerHTML=
           `<p><strong>Location:</strong> ${data.location.name},${data.location.country}</P>
            <P><strong>Temperature:</strong> ${data.current.temp_c}°C</P>
            <P><strong>Condition:</strong> ${data.current.condition.text}</P>
            <P><strong>feels like:</strong> ${data.current.feelslike_c}°C</P>
            <P><strong>rain_chance:</strong> ${data.current.chance_of_rain}%</P>
            <P><strong>cloud:</strong> ${data.current.cloud}%</P>
            <P><strong>humidity:</strong> ${data.current.humidity}%</P> `;
    } catch (error) {
      resultdiv.innerHTML=`<P>city not found</P>`;
      console.log(error)
    } 
}


