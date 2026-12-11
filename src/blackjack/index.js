import { crearDeck, pedirCarta, valorCarta, turnoComputadora, crearCartaHTML } from './usecases';

let deck = [];
const tipos = ['C', 'D', 'H', 'S'];
const especiales = ['A', 'J', 'Q', 'K'];

let puntosJugador = 0;

const btnPedir = document.querySelector('#btnPedir');
const btnDetener = document.querySelector('#btnDetener');
const btnNuevo = document.querySelector('#btnNuevo');
const divCartasJugador = document.querySelector('#jugador-cartas');
const divCartasComputadora = document.querySelector('#computadora-cartas');
const puntosHTML = [
  document.querySelector('#player-score'),
  document.querySelector('#dealer-score')
];
const gameStatus = document.querySelector('#game-status');

const setGameOver = (message) => {
  gameStatus.textContent = message;
  btnPedir.disabled = true;
  btnDetener.disabled = true;
};

const playDealerTurn = () => {
  turnoComputadora(
    puntosJugador,
    puntosHTML[1],
    divCartasComputadora,
    deck,
    (result) => setGameOver(result)
  );
};

deck = crearDeck(tipos, especiales);

btnPedir.addEventListener('click', () => {
  if (!deck.length || btnPedir.disabled) return;

  const carta = pedirCarta(deck);
  puntosJugador += valorCarta(carta);
  puntosHTML[0].textContent = puntosJugador;
  divCartasJugador.append(crearCartaHTML(carta));

  if (puntosJugador > 21) {
    gameStatus.textContent = 'You went over 21. Dealer turn.';
    playDealerTurn();
  } else if (puntosJugador === 21) {
    gameStatus.textContent = '21! Dealer turn.';
    playDealerTurn();
  }
});

btnDetener.addEventListener('click', () => {
  if (btnDetener.disabled) return;
  playDealerTurn();
});

btnNuevo.addEventListener('click', () => {
  deck = crearDeck(tipos, especiales);
  puntosJugador = 0;

  puntosHTML[0].textContent = '0';
  puntosHTML[1].textContent = '0';
  divCartasComputadora.replaceChildren();
  divCartasJugador.replaceChildren();

  btnPedir.disabled = false;
  btnDetener.disabled = false;
  gameStatus.textContent = 'Your turn. Hit or stand.';
});
