import cloudicon from "./assets/cloudicon.png";
import "./Weather.css";
import { useEffect,useRef,useState } from "react";
const API_KEY ="606caa1c36f789938b32fa2e5a674f0c"

function Weather() {
  const inputref = useRef()
  const [weatherdata,setweatherdata]=useState(false)
 const search = async (city)=>{
  if(city === ""){
    alert("Enter City Name")
    return;
  }
  try {
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    const response = await fetch(url)
    const data = await response.json()
    if(!response.ok){
      alert(data.message)
      return;

    }
    console.log(data);
    setweatherdata({
      humidity:data.main.humidity,
      windspeed:data.wind.speed,
      temp:Math.floor(data.main.temp),
      location:data.name,
      
    })
    
  } catch (error) {
    
  }
 } 
 useEffect(()=>{
  search("delhi")
 },[])
  return (
    <>
      <div className="weather h-dvh md:h-fit flex flex-col  items-center justify-around ">
        <div className="flex justify-center items-center gap-5 p-5 ">
          <input
          ref={inputref}
            type="text"
            placeholder="Search a Location"
            className=" bg-white  md:w-100 text-xl p-2 px-5 rounded-2xl"
          />
          <button className=" bg-white p-2 px-3 rounded-full cursor-pointer" onClick={()=>search(inputref.current.value)}>
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
        </div>
          <div className=" box w-3/5   p-15 m-4 rounded-3xl shadow-2xl  ">
            <div className="md:flex justify-around items-center gap-5">
                <div>
              <img src={cloudicon} alt="" className="h-75" />
            </div>
            <div className="text-5xl ">
              <h4>Today</h4>
              <h1 className="temp font-bold">{weatherdata.temp}<sup>o</sup>c</h1>
              <h1>{weatherdata.location}</h1>
              <h4></h4>
            </div>
            </div>
            <div className="md:flex justify-around items-center text-2xl m-4">
               <div className="flex items-center gap-2">
                <div>
                <i class="fa-solid fa-water"></i>
                </div>
                <div>
                    <h1>{weatherdata.humidity}</h1>
                    <h1>Humidity</h1>
                </div>
               </div>
               <div className="flex items-center gap-2">
                <div>
                <i class="fa-solid fa-wind"></i>
                </div>
                <div>
                    <h1>{weatherdata.windspeed}km/h</h1>
                    <h1>Wind Speed</h1>
                </div>
               </div>
            </div>
          </div>
      </div>
    </>
  );
}
export default Weather;
