import styled from 'styled-components'

export const MainContainer = styled.div`
  height: 100vh;
  width: 100vw;
  padding: 20px;
  color: white;
  background-color: #223a5f;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`

export const ScoreCardContainer = styled.div`
  padding: 15px;
  border: 2px solid white;
  border-radius: 10px;
  width: 80%;
  height: 25vh;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`

export const ScoreContainer = styled.div`
  padding: 10px;
  background-color: white;
  font-family: Bree Serif;
  color: #223a5f;
  text-align: center;
  padding: 10px 30px;
  border-radius: 10px;
  margin: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 95%;
`

export const ScoreTitle = styled.p`
  margin: 0;
  color: #223a5f;
  font-size: 20px;
`
export const Score = styled.p`
  margin-top: 05px;
  font-family: Roboto;
  font-weight: bold;
  font-size: 45px;
`
export const Gametext = styled.h1`
  font-family: Bree Serif;
  color: white;
  width: 10%;
  font-weight: 500;
`
export const GameContainer = styled.div`
  height: 50vh;
  width: 100%;
`

export const PopupContainer = styled.div`
  margin-left: auto;
`
export const PopUpImg = styled.img`
  padding: 10px;
  height: 100%;
  width: 100%;
`
export const RulesBtn = styled.button`
  background-color: white;
  font-size: 15px;
  color: #223a5f;
  font-family: Bree Serif;
  padding: 10px 16px;
  border-radius: 05px;
  border: 0;
`
export const CloseBtn = styled.button`
  margin-buttom: auto;
  align-self: flex-start;
  background-color: transparent;
  font-size: 25px;
  border: 0;
`
export const PopupSection = styled.div`
  padding: 20px;
  height: 75vh;
  width: 50vw;
  display: flex;
  flex-direction: row;
  align-items: center;
  background-color: white;
`
