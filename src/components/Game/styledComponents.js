import styled from 'styled-components'

export const GameContainer = styled.div`
  background-color: #223a5f;
  min-height: 100vh;
  padding: 20px;
  font-family: 'Bree Serif';
  display: flex;
  flex-direction: column;
  align-items: center;
`

export const ScoreCard = styled.div`
  border: 3px solid #ffffff;
  border-radius: 12px;
  width: 90%;
  max-width: 800px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
  margin-top: 20px;
`

export const Heading = styled.h1`
  font-size: 22px;
  margin: 0;
  color: #ffffff;
  font-family: 'Bree Serif';
`

export const ScoreContainer = styled.div`
  background-color: #ffffff;
  width: 120px;
  height: 100px;
  border-radius: 10px;
  text-align: center;
  padding: 10px;
`
export const ScoreText = styled.p`
  font-size: 18px;
  font-family: 'Bree Serif';
  margin: 0;
  color: #223a5f;
`

export const ScoreValue = styled.p`
  font-size: 36px;
  font-family: 'Roboto';
  margin: 0;
  color: #223a5f;
  font-weight: bold;
`

export const ButtonsContainer = styled.div`
  list-style-type: none;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  paddding: 50px;
  flex-wrap: wrap;
  width: 600px;
`

export const PopupContainer = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: end;
`
export const RulesButton = styled.button`
  background-color: #ffffff;
  color: #223a5f;
  font-family: 'Bree Serif';
  font-size: 20px;
  border-radius: 8px;
  width: 120px;
  height: 45px;
  align-self: flex-end;
  border: none;
  ouline: none;
  cursor: pointer;
`

export const RulesImage = styled.img`
  max-width: 500px;
  width: 100%;
`
export const CloseButton = styled.button`
  background-color: transparent;
  color: #223a5f;
  font-size: 20px;
  border: none;
  ouline: none;
  cursor: pointer;
  self-align: end;
`
