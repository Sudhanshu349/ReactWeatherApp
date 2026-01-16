export default function WeatherCard({ weather }) {
    if (!weather) return null;
  
    const { current, location } = weather;
  
    return (
      <div className="weather fade">
        <div className="main">
          <img src={`https:${current.condition.icon}`} />
          <h1>{current.temp_c}°C</h1>
        </div>
  
        <p>{current.condition.text}</p>
        <p className="city">
          {location.name}, {location.country}
        </p>
  
        <div className="stats">
          <div>
            {current.humidity}%<small>Humidity</small>
          </div>
          <div>
            {current.wind_kph} km/h<small>Wind</small>
          </div>
          <div>
            {current.feelslike_c}°C<small>Feels</small>
          </div>
        </div>
      </div>
    );
  }
  