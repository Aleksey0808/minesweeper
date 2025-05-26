import React, { createContext, useState, useContext } from 'react';

const GameContext = createContext();

const levels = [
  { id: 1, name: 'Level 1', gridSize: { rows: 3, cols: 3 }, diamonds: 7, bombs: 2, size: 110 },
  { id: 2, name: 'Level 2', gridSize: { rows: 4, cols: 4 }, diamonds: 13, bombs: 3, size: 80 },
  { id: 3, name: 'Level 3', gridSize: { rows: 5, cols: 5 }, diamonds: 22, bombs: 3, size: 60 },
  { id: 4, name: 'Level 4', gridSize: { rows: 6, cols: 6 }, diamonds: 32, bombs: 4, size: 50 },
];

export const GameProvider = ({ children }) => {
  const [currentLevel, setCurrentLevel] = useState(levels[0]);
  const [grid, setGrid] = useState([]);
  const [gameState, setGameState] = useState('playing');
  const [openedDiamonds, setOpenedDiamonds] = useState(0);

  const startLevel = (levelId) => {
    console.log('levelId', levelId)
    const level = levels.find((l) => l.id === levelId);
    if (!level) {
      console.error('Level not found:', levelId);
      return;
    }

    setCurrentLevel(level);
    const { gridSize, diamonds, bombs } = level;
    const totalCells = gridSize.rows * gridSize.cols;

    if (diamonds + bombs > totalCells) {
      console.error('Invalid level: too many diamonds or bombs');
      return;
    }

    const cells = Array.from({ length: gridSize.rows }, () =>
      Array(gridSize.cols).fill().map(() => ({ type: 'empty', isOpen: false }))
    );

    let placedBombs = 0;
    while (placedBombs < bombs) {
      const row = Math.floor(Math.random() * gridSize.rows);
      const col = Math.floor(Math.random() * gridSize.cols);
      if (cells[row][col].type === 'empty') {
        cells[row][col].type = 'bomb';
        placedBombs++;
      }
    }

    let placedDiamonds = 0;
    while (placedDiamonds < diamonds) {
      const row = Math.floor(Math.random() * gridSize.rows);
      const col = Math.floor(Math.random() * gridSize.cols);
      if (cells[row][col].type === 'empty') {
        cells[row][col].type = 'diamond';
        placedDiamonds++;
      }
    }

    setGrid(cells);
    setOpenedDiamonds(0);
    setGameState('playing');
  };

  const openCell = (row, col) => {
    if (gameState !== 'playing' || grid[row][col].isOpen) return;

    const newGrid = grid.map((rowArray) =>
      rowArray.map((cell) => ({ ...cell }))
    );
    newGrid[row][col].isOpen = true;

    if (newGrid[row][col].type === 'bomb') {
      setGameState('lost');
      newGrid.forEach((rowCells, r) => {
        rowCells.forEach((cell, c) => {
          if (cell.type === 'bomb') {
            newGrid[r][c].isOpen = true;
          }
        });
      });
      setGrid(newGrid);
      setTimeout(() => startLevel(currentLevel.id), 1000); 
      return;
    }

    if (newGrid[row][col].type === 'diamond') {
      const newOpenedDiamonds = openedDiamonds + 1;
      setOpenedDiamonds(newOpenedDiamonds);
      if (newOpenedDiamonds === currentLevel.diamonds) {
        setGameState('won');
      }
    }

    setGrid(newGrid);
  };

  const restartLevel = () => {
    startLevel(currentLevel.id);
  };

  return (
    <GameContext.Provider
      value={{
        levels,
        currentLevel,
        grid,
        gameState,
        openedDiamonds,
        startLevel,
        openCell,
        restartLevel,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);