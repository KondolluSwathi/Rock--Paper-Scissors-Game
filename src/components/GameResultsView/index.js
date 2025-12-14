import {
  ResultContainer,
  ButtonContainer,
  ChoiceButton,
  ChoiceImage,
  ResultText,
  Heading,
  PlayAgainButton,
} from './styledComponents'

const GameResultsView = props => {
  const {myChoice, opponentChoice, playAgain, result} = props

  return (
    <ResultContainer>
      <ButtonContainer>
        <ChoiceButton>
          <Heading>YOU</Heading>
          <ChoiceImage src={myChoice.imageUrl} alt="your choice" />
        </ChoiceButton>
        <ChoiceButton>
          <Heading>OPPONENT</Heading>
          <ChoiceImage src={opponentChoice.imageUrl} alt="opponent choice" />
        </ChoiceButton>
      </ButtonContainer>
      <ResultText>{result}</ResultText>
      <PlayAgainButton onClick={playAgain}>Play Again</PlayAgainButton>
    </ResultContainer>
  )
}

export default GameResultsView
