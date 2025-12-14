import {Component} from 'react'
import Popup from 'reactjs-popup'
import {RiCloseLine} from 'react-icons/ri'

import ChoiceItem from '../ChoiceItem'
import GameResultsView from '../GameResultsView'

import {
  GameContainer,
  ScoreCard,
  Heading,
  ScoreText,
  ScoreValue,
  ScoreContainer,
  ButtonsContainer,
  PopupContainer,
  RulesButton,
  RulesImage,
  CloseButton,
} from './styledComponents'

class Game extends Component {
  state = {
    score: 0,
    isPlaying: true,
    myChoice: null,
    opponentChoice: null,
    result: '',
  }

  playAgain = () => {
    this.setState({isPlaying: true})
  }

  generateResult = (myId, opponentId) => {
    if (
      (myId === 'ROCK' && opponentId === 'SCISSORS') ||
      (myId === 'SCISSORS' && opponentId === 'PAPER') ||
      (myId === 'PAPER' && opponentId === 'ROCK')
    ) {
      return 'YOU WON'
    }
    if (myId === opponentId) {
      return 'IT IS DRAW'
    }
    return 'YOU LOSE'
  }

  updateScore = result => {
    if (result === 'YOU WON') {
      this.setState(prev => ({score: prev.score + 1}))
    } else if (result === 'YOU LOSE') {
      this.setState(prev => ({score: prev.score - 1}))
    } else {
      this.setState(prev => ({score: prev.score}))
    }
  }

  onClickChoice = myChoice => {
    const {choicesList} = this.props
    const opponentChoice =
      choicesList[Math.floor(Math.random() * choicesList.length)]

    const result = this.generateResult(myChoice.id, opponentChoice.id)
    this.updateScore(result)
    this.setState({
      result,
      myChoice,
      opponentChoice,
      isPlaying: false,
    })
  }

  renderPlayingView = () => {
    const {choicesList} = this.props
    return (
      <ButtonsContainer>
        {choicesList.map(eachChoice => (
          <ChoiceItem
            key={eachChoice.id}
            details={eachChoice}
            onClickChoice={this.onClickChoice}
          />
        ))}
      </ButtonsContainer>
    )
  }

  render() {
    const {score, isPlaying, myChoice, result, opponentChoice} = this.state

    return (
      <GameContainer>
        <ScoreCard>
          <Heading>
            ROCK <br /> PAPER <br /> SCISSORS
          </Heading>
          <ScoreContainer>
            <ScoreText>Score</ScoreText>
            <ScoreValue>{score}</ScoreValue>
          </ScoreContainer>
        </ScoreCard>
        {isPlaying ? (
          this.renderPlayingView()
        ) : (
          <GameResultsView
            myChoice={myChoice}
            opponentChoice={opponentChoice}
            result={result}
            playAgain={this.playAgain}
          />
        )}
        <Popup
          modal
          trigger={<RulesButton type="button"> Rules</RulesButton>}
          className="popup-content"
        >
          {close => (
            <>
              <PopupContainer>
                <CloseButton type="button" onClick={() => close()}>
                  <RiCloseLine />
                </CloseButton>

                <RulesImage
                  src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
                  alt="rules"
                />
              </PopupContainer>
            </>
          )}
        </Popup>
      </GameContainer>
    )
  }
}

export default Game
