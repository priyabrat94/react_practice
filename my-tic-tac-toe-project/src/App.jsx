import PlayerDetails from "./components/PlayerDetails";

function App() {
  return (
    <>
      <h2>currently under development....</h2>
      <div id="game-container">
        <ol id="players">
          <PlayerDetails initialPlayerName="Player 1" symbol="X" />
          <PlayerDetails initialPlayerName="Player 2" symbol="O" />
        </ol>

        <p>Game board</p>
      </div>
      score board
    </>
  );
}

export default App;
