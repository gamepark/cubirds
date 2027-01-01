/** The English texts: the default of the translations "tuto.<name>" */
export const tutorialTexts = {
  welcome: 'Welcome to the <strong>CuBirds</strong> tutorial!\nThe birds got mixed up on the fences. Help them gather to fly back to their nest!',
  goal: 'To win, be the first to gather in your collection:\n- <strong>7 different species</strong>,\n- or <strong>2 species of at least 3 birds</strong> each.',
  collection: 'You already have a first bird: a <strong>Robin</strong> <robin/>.\nTo add others, you must gather birds of the same species in your hand.',
  lay: 'On your turn, you must <strong>lay all the birds of a species</strong> from your hand, at the <strong>left</strong> or <strong>right</strong> end of a row.',
  take: 'If there is already a bird of this species in the row, you <strong>take all the surrounded birds</strong>: the ones that are between the two.',
  'lay.parrots':
    'Lay your 2 <strong>Parrots</strong> <parrot/> on the <strong>left</strong> of the first row: they will surround the <strong>Toucan</strong> <toucan/>.',
  flock: 'You now have 3 <strong>Toucans</strong>: enough to complete a <strong>flock</strong>!',
  'flock.numbers':
    'The two numbers at the top of the card tell how many birds must be gathered. For the Toucan, <strong>3/4</strong>:\n- with 3 Toucans, it is a <strong>small flock</strong>: 1 bird joins your collection;\n- with 4 Toucans, it is a <strong>big flock</strong>: 2 birds join your collection.',
  'flock.toucans': 'Complete the <strong>flock</strong> of Toucans.',
  end: 'One more Toucan in your collection! The other birds of the flock are discarded.\nYou can only complete <strong>one flock per turn</strong>. End your turn.',
  opponent: 'It is your opponent’s turn. They lay their Robins and take the Magpie that is surrounded.',
  'lay.magpie':
    'Your turn! This time, lay your <strong>Magpie</strong> <magpie/> on the <strong>right</strong> of the fourth row.\nThere is no other Magpie in this row: you will take nothing.',
  draw: 'When you take <strong>no bird</strong>, you may <strong>draw 2 cards</strong>.\nDraw!',
  'flock.owls': '2 <strong>Owls</strong> <owl/>! You now have 4 of them: enough for a <strong>big flock</strong>.\nComplete the flock of Owls.',
  'end.owls': 'Your collection now has 3 species, with 2 Owls.\nEnd your turn.',
  'opponent.row': 'Look at the third row: your opponent is about to lay their Reed warblers there.',
  refill:
    'Only Reed warblers are left in the row. In this case, it is <strong>completed from the draw pile</strong>, card by card, until it has <strong>2 species</strong>.',
  'lay.duck': 'You only have one card left. Lay your <strong>Duck</strong> <duck/> on the <strong>right</strong> of the first row.',
  decline:
    'You took nothing: you could draw 2 cards. But your hand is empty, and you have something better to do!\nAs soon as a player has <strong>no card left in hand</strong>, the <strong>round stops</strong> and the other players discard their whole hand.\nChoose <strong>not to draw</strong>.',
  round: 'A new round begins: each player receives 8 cards. The rows and the collections stay in place.\nYou ended the round, so you play first.',
  help: 'Did you know? You can <strong>click on a card</strong> to display its help, and on the collection of a player to see it in detail.',
  free: 'Your turn to play! You need 4 more species to have 7, or one more Owl and a second species of 3 birds. Good luck!'
}

export type TutorialTextName = keyof typeof tutorialTexts
