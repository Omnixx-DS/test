import { useState } from 'react';
import './App.css';

function App() {
  const [done, setDone] = useState(false);
  const [done2, setDone2] = useState(false);

  return (
    <div className="App">
      <header className="App-header">
        <h1>начало</h1>
        <p>список дел на реакте</p>

        <div className={done ? 'task-block done' : 'task-block'}>
          <label className="task-label">
            <input
              type="checkbox"
              checked={done}
              onChange={() => setDone(!done)}
            />
            <span className="task-text">Разобраться с блоками в React</span>
          </label>

          <span className="task-badge">
            {done ? 'Сделано' : 'В процессе'}
          </span>




        </div>



        <div className={done2 ? 'task-block done ' : 'task-block'}>
          <label className="task-text">

      <input
        type="checkbox"
        checked={done2}
        onChange={() => setDone2(!done2)}
      />

      <span className="task-text">что то</span>
    </label>


          <span className="task-badge">
            {done2 ? 'Сделано' : 'В процессе'}
          </span>
          
</div>

      </header>
    </div>
  );
}

export default App;