import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import HeaderContainer from "./components/HeaderContainer.jsx";

const Home = lazy(() => import("./pages/Home/Home.jsx"));

const TicTacToeGame = lazy(() =>
  import("./pages/TicTacToeGame/TicTacToeGame.jsx")
);

const InvestmentCalculator = lazy(() =>
  import("./pages/InvestmentCalculator/InvestmentCalculator.jsx")
);

const App = () => {
  return (
    <div id="app-container">
      <HeaderContainer />
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/tic-tac-toe-game" element={<TicTacToeGame />}></Route>
          <Route
            path="/investment-calculator"
            element={<InvestmentCalculator />}
          ></Route>
        </Routes>
      </Suspense>
    </div>
  );
};

export default App;
