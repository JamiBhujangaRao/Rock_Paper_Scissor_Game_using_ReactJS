import './App.css'
import {useState} from 'react'
import Game from './components/Game'
import GameContext from './context/gameContext'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

const App = () => {
  const [score, setScore] = useState(0)
  const [resultText, setResultText] = useState('')
  const [resultList, setResultList] = useState([])

  const playAgain = () => {
    setResultList([])
  }

  const onScoreIncrease = () => {
    setScore(prevScore => prevScore + 1)
  }

  const onScoreDecrement = () => {
    setScore(prevScore => prevScore - 1)
  }

  return (
    <GameContext.Provider
      value={{
        score,
        resultText,
        choicesList,
        resultList,
        setResultText,
        setResultList,
        playAgain,
        onScoreIncrease,
        onScoreDecrement,
      }}
    >
      <div>
        <Game />
      </div>
    </GameContext.Provider>
  )
}

export default App
