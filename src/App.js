
import './App.css';
import Header from './components/Header';
import Todoitem from './components/Todoitem';
import Todolist from './components/Todolist';

function App() {
  return (
    <div className="App">
      <Header/>
      <Todolist/>
    </div>
  );
}

export default App;
