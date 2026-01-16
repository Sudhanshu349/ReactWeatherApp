export default function History({ history, onSelect }) {
    if (!history.length) return null;
  
    return (
      <div className="history">
        <p className="history-title">Recent searches</p>
  
        <div className="history-list">
          {history.map(city => (
            <button
              key={city}
              className="history-chip"
              onClick={() => onSelect(city)}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    );
  }
  