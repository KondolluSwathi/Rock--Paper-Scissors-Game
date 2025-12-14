import {Button, ChoiceImage} from './styledComponents'

const ChoiceItem = props => {
  const {details, onClickChoice} = props
  const {id, imageUrl} = details

  const testId = {
    ROCK: 'rockButton',
    PAPER: 'paperButton',
    SCISSORS: 'scissorsButton',
  }

  return (
    <Button
      type="button"
      data-testid={testId[id]}
      onClick={() => onClickChoice(details)}
    >
      <ChoiceImage src={imageUrl} alt={id} />
    </Button>
  )
}

export default ChoiceItem
