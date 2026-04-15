function getWeather(cityParam){
    let city = cityParam || document.getElementById("city").value;
    if(city==="") { alert("Enter city!"); return; }

    let apiKey="d6fb493db2a77dc6e5316d6c34ab4462"; 
    let url="https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid="+apiKey+"&units=metric";

    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        document.getElementById("city-name").innerText="City: "+data.name;
        document.getElementById("date").innerText="Date: "+new Date().toDateString();
        document.getElementById("main-weather").innerText="Weather: "+data.weather[0].main;
        document.getElementById("description").innerText="Description: "+data.weather[0].description;
        document.getElementById("temperature").innerText="Temperature: "+data.main.temp+"°C";
        document.getElementById("pressure").innerText="Pressure: "+data.main.pressure+" hPa";
        document.getElementById("humidity").innerText="Humidity: "+data.main.humidity+"%";
        document.getElementById("wind").innerText="Wind: "+data.wind.speed+" m/s, "+data.wind.deg+"°";

        let icon=data.weather[0].icon;
        document.getElementById("icon").src="https://openweathermap.org/img/wn/"+icon+"@2x.png";

        let bg=document.querySelector(".weather-background");
        bg.innerHTML=""; 

        
        let hours=new Date().getHours();
        if(hours>=6 && hours<=18) document.body.style.background="linear-gradient(135deg,#4facfe,#00f2fe)";
        else document.body.style.background="linear-gradient(135deg,#2c3e50,#4ca1af)";

        
        const removeAllChildren=(el)=>{while(el.firstChild) el.removeChild(el.firstChild);};
        removeAllChildren(bg);

        
        let mainWeather=data.weather[0].main.toLowerCase();
        if(mainWeather.includes("rain")){
            for(let i=0;i<100;i++){
                let drop=document.createElement("span");
                drop.style.left=Math.random()*100+"%";
                drop.style.animationDuration=(0.5+Math.random())+"s";
                drop.style.height=(5+Math.random()*10)+"px";
                bg.appendChild(drop);
            }
            bg.className="weather-background rain";
        } else if(mainWeather.includes("snow")){
            for(let i=0;i<50;i++){
                let flake=document.createElement("span");
                flake.style.left=Math.random()*100+"%";
                flake.style.animationDuration=(5+Math.random()*5)+"s";
                flake.style.width=(2+Math.random()*3)+"px";
                flake.style.height=(2+Math.random()*3)+"px";
                bg.appendChild(flake);
            }
            bg.className="weather-background snow";
        } else if(mainWeather.includes("cloud")){
            for(let i=0;i<3;i++){
                let cloud=document.createElement("div");
                cloud.classList.add("cloud");
                cloud.style.top=(10+30*i)+"%";
                cloud.style.animationDuration=(20+10*i)+"s";
                bg.appendChild(cloud);
            }
        }
    })
    .catch(err=>{alert("City not found ❌");});
}


window.onload=function(){ getWeather("Biratnagar"); }