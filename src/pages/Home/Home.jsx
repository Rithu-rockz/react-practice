import Header from "./Header.jsx";
import "./Style.css";
import CoreConcepts from "./CoreConcepts.jsx";
import Examples from "./Examples.jsx";

const Home = () => {
  return (
    <div className="react-core-concepts-container">
      <Header />
      <main>
        <CoreConcepts />
        <Examples />
      </main>
    </div>
  );
};

export default Home;
