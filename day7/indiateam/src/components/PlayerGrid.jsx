import players from "../data/players";

function PlayerGrid() {
  return (
    <div className="grid">
      {players.map(player => (
        <div className="card" key={player.id}>

          {player.captain }
          {player.viceCaptain }
          <img src={player.image} alt={player.name} />
          <h2>{player.name}</h2>
          <p style={{color:"orange",fontFamily:"impact",fontSize:"15px",}}>Jersey No: {player.number}</p>
          <h4>{player.role}</h4>

        </div>
      ))}
    </div>
  );
}

export default PlayerGrid;
