import { useCallback, useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router';

import { Button, Card, Modal, Select, Title } from '../../components';
import {
  user,
  removeUser,
  cardList,
  shuffleCards,
  flipCard,
  lockCards,
  increaseCount,
  isCompleted,
  resetGame,
} from '../../app/gameSlice';
import { getCountryName } from '../../utils';

import { StyledGame, StyledGrid, StyledWrapper, StyledRow } from './Game.styles';

const langOptions = [
  { value: 'tr', text: 'Türkçe' },
  { value: 'en', text: 'English' },
];

export const GamePage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [flippedCards, setFlippedCards] = useState([]);

  const allFlagsMatched = useSelector(isCompleted);
  const userName = useSelector(user);
  const cards = useSelector(cardList);
  const dispatch = useDispatch();

  const hideCardsTimer = useRef(null);

  useEffect(() => {
    dispatch(shuffleCards());

    return () => clearTimeout(hideCardsTimer.current);
  }, [dispatch]);

  const onCardClick = (card) => () => {
    if (card.isLocked || card.isFlipped || flippedCards.length > 1) return;

    dispatch(increaseCount());
    dispatch(flipCard({ ...card, isFlipped: true }));

    // first card of the turn: wait second one
    if (flippedCards.length === 0) {
      setFlippedCards([card]);
      return;
    }

    const firstCard = flippedCards[0];

    if (firstCard.code === card.code) {
      // flags match, so both cards stay face up
      dispatch(lockCards(firstCard, card));
      setFlippedCards([]);
      return;
    }

    // flags are different, show both cards for 1 second, then hide them
    setFlippedCards([firstCard, card]);
    hideCardsTimer.current = setTimeout(() => {
      dispatch(flipCard({ ...firstCard, isFlipped: false, isLocked: false }));
      dispatch(flipCard({ ...card, isFlipped: false, isLocked: false }));
      setFlippedCards([]);
    }, 1000);
  };

  const handleChangeUser = useCallback(() => {
    dispatch(removeUser());
    navigate('/login');
  }, [dispatch, navigate]);

  const handleShuffleCards = useCallback(() => {
    clearTimeout(hideCardsTimer.current);
    dispatch(shuffleCards());
    setFlippedCards([]);
  }, [dispatch]);

  const handleOpenScoreBoard = useCallback(() => {
    dispatch(resetGame());
    navigate('/score-board');
  }, [dispatch, navigate]);

  const handleLangChange = useCallback(
    (event) => {
      i18n.changeLanguage(event.target.value);
    },
    [i18n]
  );

  // resolvedLanguage is empty in i18next's test mode (?lng=cimode).
  const language = i18n.resolvedLanguage ?? 'en';

  // Screen readers read the country name only when the card is face up.
  const getCardLabel = (card) =>
    card.isFlipped ? getCountryName(card.code, language) : t('game.hiddenCard');

  if (!cards) return null;

  return (
    <StyledGame>
      <StyledWrapper inert={allFlagsMatched}>
        <Title size="medium">{t('game.welcome', { user: userName })}</Title>
        <StyledRow>
          <Button onClick={handleChangeUser} size="mini">
            {t('game.changeUser')}
          </Button>
          <Button onClick={handleShuffleCards} size="mini">
            {t('game.shuffleCards')}
          </Button>
          <Button as={Link} to="/score-board" size="mini">
            {t('game.scoreBoard')}
          </Button>
        </StyledRow>
        <StyledRow>
          <Select
            label={t('game.language')}
            options={langOptions}
            onChange={handleLangChange}
            value={language}
          />
        </StyledRow>
        <StyledGrid>
          {cards.map((card) => (
            <Card
              key={card.id}
              onClick={onCardClick(card)}
              label={getCardLabel(card)}
              {...card}
            />
          ))}
        </StyledGrid>
      </StyledWrapper>
      {allFlagsMatched && (
        <Modal
          title={t('game.congratulations')}
          actions={
            <Button variant="positive" onClick={handleOpenScoreBoard}>
              {t('game.goScoreBoard')}
            </Button>
          }
        >
          {t('game.successMessage')}
        </Modal>
      )}
    </StyledGame>
  );
};
