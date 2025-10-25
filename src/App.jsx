import { useEffect, useState } from 'react'
import ListUsers from './components/ListUsers.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import List from './components/List.jsx'

function App() {
  const url='https://jsonplaceholder.typicode.com/users'
  useEffect(() => {
    fetch(url)
      .then(response => response.json())
      .then(data => setUsers(data))
      .catch(error => console.error('Error:', error)) 
  },[])
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [hoobies, setHoobies] = useState(['Reading', 'Traveling', 'Coding',"rhum-cola"]) 

  return (
    <>

      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <div>
        <input type="text" placeholder="Enter your name" value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        <h2>Hello, {name ? name : 'Guest'}!</h2>
      </div>
      {/* <ul>
        {hoobies.map((hoobie) => (
          <li key={hoobie}>{hoobie}</li>
        ))}
      </ul> */}
      <List items={hoobies} title="Hbbies"/>
      <ListUsers />
    </>
  )
}

export default App