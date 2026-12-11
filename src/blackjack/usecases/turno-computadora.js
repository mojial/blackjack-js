import { pedirCarta, valorCarta, crearCartaHTML } from './';

export const turnoComputadora = (
  puntosMinimos,
  puntosHTML,
  divCartasComputadora,
  deck = [],
  onResult = () => {}
) => {
  if (typeof puntosMinimos !== 'number') throw new Error('Player score is required.');
  if (!puntosHTML || !divCartasComputadora) throw new Error('Dealer elements are required.');

  let puntosComputadora = 0;

  while (puntosComputadora < puntosMinimos && puntosMinimos <= 21) {
    if (!deck.length) break;

    const carta = pedirCarta(deck);
    puntosComputadora += valorCarta(carta);
    puntosHTML.textContent = String(puntosComputadora);
    divCartasComputadora.append(crearCartaHTML(carta));

    if (puntosMinimos > 21) break;
  }

  let result;
  if (puntosMinimos > 21) {
    result = 'You went over 21. Dealer wins.';
  } else if (puntosComputadora > 21) {
    result = 'Dealer went over 21. You win!';
  } else if (puntosComputadora === puntosMinimos) {
    result = 'Push. It is a tie.';
  } else if (puntosComputadora > puntosMinimos) {
    result = 'Dealer wins.';
  } else {
    result = 'You win!';
  }

  onResult(result);
};
