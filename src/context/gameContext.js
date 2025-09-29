import React from 'react'

const GameContext = React.createContext({
  resultText: '',
  score: 0,
  choicesList: [],
  selectedList: [],
  onScoreIncrease: {},
  onScoreDecrement: {},
  playAgain: {},
})
export default GameContext
