import {useState} from 'react'
import GameContext from '../../context/gameContext'

import {
  GameSpace,
  ResultSection,
  ChoiceImage,
  SelectionButton,
  ResultContainer,
  EachResult,
  PlayAgainBtn,
  ResultText,
  ResultImage,
  Name,
  EachResultContainer,
  GameContainer,
} from './styledComponents'

const GameResultView = () => {
  const [played, setOption] = useState(false)

  return (
    <GameContext.Consumer>
      {value => {
        const {
          choicesList,
          resultList,
          setResultList,
          setResultText,
          resultText,
          onScoreIncrease,
          onScoreDecrement,
          playAgain,
        } = value

        const getResult = choiceDetails => {
          const {choice, opponet} = choiceDetails
          if (choice === opponet) {
            return 'DRAW'
          }

          const winningMoves = {
            ROCK: 'SCISSORS',
            PAPER: 'ROCK',
            SCISSORS: 'PAPER',
          }
          return winningMoves[choice] === opponet ? 'WON' : 'LOST'
        }

        const onResult = details => {
          const randomNumber = Math.floor(Math.random() * choicesList.length)
          const opponetChoice = choicesList[randomNumber]
          const choiceDetails = {
            choice: details.id,
            opponet: opponetChoice.id,
          }

          const result = getResult(choiceDetails)

          if (result === 'DRAW') {
            setResultText('IT IS DRAW')
          } else if (result === 'WON') {
            setResultText('YOU WON')
            onScoreIncrease()
          } else {
            onScoreDecrement()
            setResultText('YOU LOSE')
          }

          setResultList([details, opponetChoice])
          setOption(true)
        }

        const onPlayAgain = () => {
          playAgain(true)
          setResultList([])
          setOption(false)
        }
        const renderGamePage = () => (
          <GameContainer>
            {choicesList.map(each => (
              <SelectionButton
                key={each.id}
                data-testid={`${each.id.toLowerCase()}Button`}
                onClick={() => onResult(each)}
              >
                <ChoiceImage src={each.imageUrl} alt={each.id} />
              </SelectionButton>
            ))}
          </GameContainer>
        )
        const renderResultPage = () => (
          <ResultContainer>
            <EachResultContainer>
              <EachResult>
                <Name>YOU</Name>
                <ResultImage src={resultList[0].imageUrl} alt="your choice" />
              </EachResult>
              <EachResult>
                <Name>OPPONENT</Name>
                <ResultImage
                  src={resultList[1].imageUrl}
                  alt="opponent choice"
                />
              </EachResult>
            </EachResultContainer>

            <ResultText>{resultText}</ResultText>
            <PlayAgainBtn role="button" onClick={onPlayAgain}>
              PLAY AGAIN
            </PlayAgainBtn>
          </ResultContainer>
        )
        return (
          <ResultSection>
            <GameSpace>
              {played ? renderResultPage() : renderGamePage()}
            </GameSpace>
          </ResultSection>
        )
      }}
    </GameContext.Consumer>
  )
}

export default GameResultView
