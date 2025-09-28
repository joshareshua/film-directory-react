import logo from './logo.svg';
import './App.css';

const App = () => {
  const isNameShowing = true;
  return (
    <div className="App">
      <h1>Hello {isNameShowing? "Josh": "Random Person"}</h1>
    </div>
  );
}

export default App;
