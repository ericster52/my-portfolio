import './App.css'
import otterPic from './assets/otter.jpg'

function App() {

  const yourName = "Eric Truong";

  const currentYear = 2026;

  const favoriteColor = "Green";


  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p> Im learning react in {currentYear}.</p>

      <p>This is my first React component!</p>
      <h2> What I am excited to build:</h2>
      
        <ul>
          <li>An interactive dashboard</li>
          <li>A task manager</li>
          <li>A weather app</li>
          </ul>
          <p> my favorite color is {favoriteColor}</p>
          
      <img 
        className ="profile-image"
        src = {otterPic}
        alt = "otter"
        />

    </div>

  );

}


export default App;
