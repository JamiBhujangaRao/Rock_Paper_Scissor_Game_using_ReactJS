import {RiCloseLine} from 'react-icons/ri'
import Popup from 'reactjs-popup'
import GameContext from '../../context/gameContext'
import GameResultView from '../GameResultView'

import {
  MainContainer,
  ScoreCardContainer,
  ScoreContainer,
  ScoreTitle,
  Gametext,
  Score,
  GameContainer,
  PopupContainer,
  PopUpImg,
  RulesBtn,
  CloseBtn,
  PopupSection,
} from './styledComponents'

const Game = () => (
  <GameContext.Consumer>
    {value => {
      const {score} = value

      return (
        <MainContainer>
          <ScoreCardContainer>
            <Gametext>Rock Paper Scissors</Gametext>
            <ScoreContainer>
              <ScoreTitle>Score</ScoreTitle>
              <Score>{score}</Score>
            </ScoreContainer>
          </ScoreCardContainer>
          <GameContainer>
            <GameResultView />
          </GameContainer>
          <PopupContainer className="popup-container">
            <Popup modal trigger={<RulesBtn type="button">RULES</RulesBtn>}>
              {close => (
                <>
                  <PopupSection>
                    <PopUpImg
                      alt="rules"
                      src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                    />
                    <CloseBtn type="button" onClick={() => close()}>
                      <RiCloseLine />
                    </CloseBtn>
                  </PopupSection>
                </>
              )}
            </Popup>
          </PopupContainer>
        </MainContainer>
      )
    }}
  </GameContext.Consumer>
)

export default Game
