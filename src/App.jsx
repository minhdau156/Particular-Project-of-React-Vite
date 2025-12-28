import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff')

  const colors = ['#ff0000', 'white', 'green', 'yellow', 'pink', 'blue', 'aqua', 'purple', 'orange', 'black', 'gray']

  const handleColorChange = (color) => {
    setBackgroundColor(color);
  }


  return (
    <div className="App" style={{ backgroundColor: backgroundColor }}>
      <h1>Color Picker</h1>
      <div className='color-palette'>
        {colors.map((color, index) => (
          <div
            key={index}
            className='color-box'
            style={{ backgroundColor: color }}
            onClick={() => { handleColorChange(color) }}> </div>
        ))}

      </div>

      <div className='custom-color-picker'>
        <input type="color" value={backgroundColor} onChange={(e) => { handleColorChange(e.target.value) }} />
      </div>

    </div>
  );

}

export default App;
