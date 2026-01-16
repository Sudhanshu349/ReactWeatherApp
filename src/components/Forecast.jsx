export default function Forecast({ forecast }) {
    if (!forecast.length) return null;
  
    return (
      <div className="forecast">
        {forecast.map(day => (
          <div className="day" key={day.date}>
            <p>{day.date}</p>
            <img src={`https:${day.day.condition.icon}`} />
            <p>{day.day.avgtemp_c}°C</p>
          </div>
        ))}
      </div>
    );
  }
  