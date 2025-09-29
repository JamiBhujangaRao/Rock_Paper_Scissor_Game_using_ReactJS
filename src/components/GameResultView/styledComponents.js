import styled from 'styled-components'

export const GameSpace = styled.div`
  display: flex;
  justify-content: center;
  height: 100%;
  width: 100%;
`
export const ResultSection = styled.div`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  aign-items: center;
  justify-content: center;
`
export const GameContainer = styled.div`
  width: 50%;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
`
export const ChoiceImage = styled.img`
  height: 150px;
`
export const SelectionButton = styled.button`
margin 50px;
background-color:transparent;
border-radius:50px;
border:0;
`
export const ResultContainer = styled.div`
  display: flex;
  height: 100%;
  width: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`
export const EachResult = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
`
export const PlayAgainBtn = styled.button`
  background-color: white;
  font-size: 15px;
  color: #223a5f;
  font-family: Bree Serif;
  padding: 10px 30px;
  border-radius: 12px;
  border: 0;
`
export const ResultText = styled.p`
  font-size: 25px;
  color: white;
  font-family: Roboto;
  font-weight: 500;
`
export const ResultImage = styled.img`
  height: 150px;
`
export const Name = styled.p`
  font-weight: bold;
  color: white;
`
export const EachResultContainer = styled.div`
  width: 80%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-evenly;
`
