const { useState, useEffect, useCallback } = React;

// 角色常量
const ROLES = {
  VILLAGER: 'villager',
  WEREWOLF: 'werewolf',
  SEER: 'seer'
};

const ROLE_NAMES = {
  [ROLES.VILLAGER]: '村民',
  [ROLES.WEREWOLF]: '狼人',
  [ROLES.SEER]: '先知'
};

// 难度设置
const DIFFICULTY_SETTINGS = {
  easy: { label: '簡單', minutes: 4 }, // Shortened for testing
  medium: { label: '中等', minutes: 3 }, // Shortened for testing
  hard: { label: '困難', minutes: 2 } // Shortened for testing
};

// 游戏状态
const GAME_STATES = {
  SETUP: 'setup',
  FIRST_ROLE_REVEAL: 'firstRoleReveal',
  HAND_OFF: 'handOff',
  ROLE_REVEAL: 'roleReveal',
  START_GAME: 'startGame',
  COUNTDOWN: 'countdown',
  TIME_UP: 'timeUp'
};

// 角色图标组件 (使用CSS样式代替实际图片)
function RoleIcon({ role }) {
  const iconStyle = {
    width: '64px',
    height: '64px',
    margin: '10px auto',
    display: 'block',
    backgroundColor: role === ROLES.WEREWOLF ? '#ff4444' : role === ROLES.SEER ? '#ffaa00' : '#00ff00',
    border: '2px solid #ffffff',
    borderRadius: '8px',
    position: 'relative',
    imageRendering: 'pixelated'
  };

  const symbolStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: '24px',
    color: '#ffffff',
    fontFamily: 'Press Start 2P, monospace'
  };

  const getSymbol = () => {
    switch(role) {
      case ROLES.WEREWOLF: return '🐺';
      case ROLES.SEER: return '👁';
      case ROLES.VILLAGER: return '👤';
      default: return '❓';
    }
  };

  return React.createElement('div', { className: 'role-icon', style: iconStyle },
    React.createElement('span', { style: symbolStyle }, getSymbol())
  );
}

// 时间到界面组件
function TimeUpScreen({ onRestart, onBackToMenu }) {
  return React.createElement('div', { className: 'game-container' },
    React.createElement('div', { className: 'time-up-screen pixel-text' },
      React.createElement('h1', { className: 'title' }, '請玩家指認狼人/先知'),
      React.createElement('div', { className: 'button-group' },
        React.createElement('button', { 
          className: 'pixel-btn', 
          onClick: onRestart 
        }, '重啓游戲'),
        React.createElement('button', { 
          className: 'pixel-btn', 
          onClick: onBackToMenu 
        }, '回到主界面')
      )
    )
  );
}

// 生成角色分配
function generateRoles(playerCount, werewolfCount, seerCount) {
  const roles = [];
  
  // 添加狼人
  for (let i = 0; i < werewolfCount; i++) {
    roles.push(ROLES.WEREWOLF);
  }
  
  // 添加先知
  for (let i = 0; i < seerCount; i++) {
    roles.push(ROLES.SEER);
  }
  
  // 添加村民
  const villagerCount = playerCount - werewolfCount - seerCount;
  for (let i = 0; i < villagerCount; i++) {
    roles.push(ROLES.VILLAGER);
  }
  
  // 洗牌
  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]];
  }
  
  return roles;
}

// 设置界面组件
function SetupView({ onConfirm }) {
  const [playerCount, setPlayerCount] = useState(6);
  const [werewolfCount, setWerewolfCount] = useState(1);
  const [seerCount, setSeerCount] = useState(1);
  const [difficulty, setDifficulty] = useState('medium');

  const handleConfirm = useCallback(() => {
    console.log('Setup confirm clicked', { playerCount, werewolfCount, seerCount, difficulty });
    onConfirm({
      playerCount,
      werewolfCount,
      seerCount,
      difficulty
    });
  }, [playerCount, werewolfCount, seerCount, difficulty, onConfirm]);

  return React.createElement('div', { className: 'game-container' },
    React.createElement('h1', { className: 'title pixel-text' }, '狼人真言游戲設置'),
    React.createElement('div', { className: 'setup-form' },
      React.createElement('div', { className: 'form-row' },
        React.createElement('div', { className: 'form-group' },
          React.createElement('label', { className: 'form-label pixel-text' }, '玩家人數'),
          React.createElement('select', {
            className: 'form-select pixel-text',
            value: playerCount,
            onChange: (e) => setPlayerCount(parseInt(e.target.value))
          },
            Array.from({length: 9}, (_, i) => i + 4).map(num =>
              React.createElement('option', { key: num, value: num }, num + '人')
            )
          )
        ),
        React.createElement('div', { className: 'form-group' },
          React.createElement('label', { className: 'form-label pixel-text' }, '狼人人數'),
          React.createElement('select', {
            className: 'form-select pixel-text',
            value: werewolfCount,
            onChange: (e) => setWerewolfCount(parseInt(e.target.value))
          },
            React.createElement('option', { value: 1 }, '1人'),
            React.createElement('option', { value: 2 }, '2人')
          )
        )
      ),
      React.createElement('div', { className: 'form-row' },
        React.createElement('div', { className: 'form-group' },
          React.createElement('label', { className: 'form-label pixel-text' }, '先知人數'),
          React.createElement('select', {
            className: 'form-select pixel-text',
            value: seerCount,
            onChange: (e) => setSeerCount(parseInt(e.target.value))
          },
            React.createElement('option', { value: 1 }, '1人'),
            React.createElement('option', { value: 2 }, '2人')
          )
        ),
        React.createElement('div', { className: 'form-group' },
          React.createElement('label', { className: 'form-label pixel-text' }, '游戲難度'),
          React.createElement('select', {
            className: 'form-select pixel-text',
            value: difficulty,
            onChange: (e) => setDifficulty(e.target.value)
          },
            Object.entries(DIFFICULTY_SETTINGS).map(([key, value]) =>
              React.createElement('option', { key: key, value: key }, 
                value.label + '(' + value.minutes + '分鐘)'
              )
            )
          )
        )
      ),
      React.createElement('button', {
        className: 'pixel-btn pixel-text',
        onClick: handleConfirm,
        type: 'button'
      }, '確認設置')
    )
  );
}

// 第一个角色揭示界面（村长输入真言）
function FirstRoleRevealView({ chiefRole, onConfirm }) {
  const [truthPhrase, setTruthPhrase] = useState('');

  const handleConfirm = useCallback(() => {
    if (truthPhrase.trim()) {
      onConfirm(truthPhrase.trim());
    }
  }, [truthPhrase, onConfirm]);

  return React.createElement('div', { className: 'game-container' },
    React.createElement('h1', { className: 'title pixel-text' }, '請村長輸入真言'),
    React.createElement('div', { className: 'role-display' },
      React.createElement(RoleIcon, { role: chiefRole }),
      React.createElement('div', { className: 'role-name pixel-text' }, 
        '你的身份：' + ROLE_NAMES[chiefRole]
      )
    ),
    React.createElement('div', { className: 'form-group' },
      React.createElement('label', { className: 'form-label pixel-text' }, '請輸入真言'),
      React.createElement('input', {
        type: 'text',
        className: 'form-input pixel-text',
        value: truthPhrase,
        onChange: (e) => setTruthPhrase(e.target.value),
        maxLength: 50,
        placeholder: '輸入游戲真言...'
      })
    ),
    React.createElement('button', {
      className: 'pixel-btn pixel-text',
      onClick: handleConfirm,
      disabled: !truthPhrase.trim()
    }, '確認真言')
  );
}

// 传递设备界面
function HandOffView({ currentPlayer, totalPlayers, onConfirm }) {
  const handleConfirm = useCallback(() => {
    onConfirm();
  }, [onConfirm]);

  return React.createElement('div', { className: 'game-container' },
    React.createElement('h1', { className: 'title pixel-text' }, '請將設備遞交給下一位玩家'),
    React.createElement('div', { className: 'player-info' },
      React.createElement('div', { className: 'player-number pixel-text' },
        '準備查看：第 ' + (currentPlayer + 1) + ' 位玩家 / 共 ' + totalPlayers + ' 位'
      )
    ),
    React.createElement('div', { className: 'text pixel-text' }, '請確保只有該玩家能看到屏幕'),
    React.createElement('button', {
      className: 'pixel-btn pixel-text',
      onClick: handleConfirm
    }, '點擊確認')
  );
}

// 角色揭示界面  
function RoleRevealView({ playerRole, truthPhrase, currentPlayer, onConfirm }) {
  const showTruth = playerRole === ROLES.WEREWOLF || playerRole === ROLES.SEER;
  
  const handleConfirm = useCallback(() => {
    onConfirm();
  }, [onConfirm]);

  return React.createElement('div', { className: 'game-container' },
    React.createElement('h1', { className: 'title pixel-text' }, '你的身份'),
    React.createElement('div', { className: 'player-info' },
      React.createElement('div', { className: 'player-number pixel-text' }, 
        '玩家 ' + (currentPlayer + 1)
      )
    ),
    React.createElement('div', { className: 'role-display role-' + playerRole },
      React.createElement(RoleIcon, { role: playerRole }),
      React.createElement('div', { className: 'role-name pixel-text' }, ROLE_NAMES[playerRole]),
      showTruth ? React.createElement('div', { className: 'truth-display' },
        React.createElement('strong', { className: 'pixel-text' }, '真言：'),
        React.createElement('span', { className: 'pixel-text' }, truthPhrase)
      ) : null
    ),
    React.createElement('div', { className: 'text pixel-text' }, '請記住你的身份，然後點擊確認'),
    React.createElement('button', {
      className: 'pixel-btn pixel-text',
      onClick: handleConfirm
    }, '確認')
  );
}

// 开始游戏界面
function StartGameView({ onStart }) {
  const handleStart = useCallback(() => {
    onStart();
  }, [onStart]);

  return React.createElement('div', { className: 'game-container' },
    React.createElement('h1', { className: 'title pixel-text' }, '準備開始遊戲'),
    React.createElement('div', { className: 'subtitle pixel-text' }, '點擊按鈕開始遊戲'),
    React.createElement('div', { className: 'text pixel-text' }, '遊戲即將開始，倒計時將會啟動'),
    React.createElement('button', {
      className: 'pixel-btn pixel-text',
      onClick: handleStart
    }, '開始遊戲')
  );
}

// 倒计时界面
function CountdownView({ totalMinutes, onComplete, onEarlyEnd }) {
  const [timeLeft, setTimeLeft] = useState(totalMinutes * 60);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, onComplete]);

  const handleEarlyEnd = useCallback(() => {
    onEarlyEnd();
  }, [onEarlyEnd]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  let timerClass = 'countdown-timer';
  if (timeLeft <= 60) {
    timerClass += ' danger';
  } else if (timeLeft <= 120) {
    timerClass += ' warning';
  }

  return React.createElement('div', { className: 'game-container' },
    React.createElement('div', { className: 'countdown-display' },
      React.createElement('h1', { className: 'title pixel-text' }, '游戲進行中'),
      React.createElement('div', { className: 'countdown-label pixel-text' }, '剩余時間'),
      React.createElement('div', { className: timerClass },
        React.createElement('span', { className: 'timer-digit' }, 
          minutes.toString().padStart(2, '0')
        ),
        React.createElement('span', { className: 'timer-digit' }, ':'),
        React.createElement('span', { className: 'timer-digit' }, 
          seconds.toString().padStart(2, '0')
        )
      ),
      React.createElement('div', { className: 'text pixel-text' }, '請開始討論和投票'),
      React.createElement('button', {
        className: 'pixel-btn pixel-text',
        onClick: handleEarlyEnd
      }, '提前結束')
    )
  );
}

// 主应用组件
function App() {
  const [gameState, setGameState] = useState(GAME_STATES.SETUP);
  const [gameConfig, setGameConfig] = useState(null);
  const [playerRoles, setPlayerRoles] = useState([]);
  const [truthPhrase, setTruthPhrase] = useState('');
  const [currentPlayer, setCurrentPlayer] = useState(0);

  const handleSetupConfirm = useCallback((config) => {
    console.log('HandleSetupConfirm called with:', config);
    try {
      const roles = generateRoles(config.playerCount, config.werewolfCount, config.seerCount);
      setGameConfig(config);
      setPlayerRoles(roles);
      setGameState(GAME_STATES.FIRST_ROLE_REVEAL);
      console.log('State updated to FIRST_ROLE_REVEAL');
    } catch (error) {
      console.error('Error in handleSetupConfirm:', error);
    }
  }, []);

  const handleTruthConfirm = useCallback((phrase) => {
    setTruthPhrase(phrase);
    setCurrentPlayer(1);
    setGameState(GAME_STATES.HAND_OFF);
  }, []);

  const handleHandOffConfirm = useCallback(() => {
    setGameState(GAME_STATES.ROLE_REVEAL);
  }, []);

  const handleRoleRevealConfirm = useCallback(() => {
    if (currentPlayer + 1 >= gameConfig.playerCount) {
      setGameState(GAME_STATES.START_GAME);
    } else {
      setCurrentPlayer(prev => prev + 1);
      setGameState(GAME_STATES.HAND_OFF);
    }
  }, [currentPlayer, gameConfig]);

  const handleGameStart = useCallback(() => {
    setGameState(GAME_STATES.COUNTDOWN);
  }, []);

  const handleCountdownComplete = useCallback(() => {
    setGameState(GAME_STATES.TIME_UP);
  }, []);

  const handleEarlyEnd = useCallback(() => {
    setGameState(GAME_STATES.TIME_UP);
  }, []);

  const handleRestart = useCallback(() => {
    // 重新生成角色分配
    const newRoles = generateRoles(gameConfig.playerCount, gameConfig.werewolfCount, gameConfig.seerCount);
    setPlayerRoles(newRoles);
    
    // 重置玩家索引和游戏状态
    setCurrentPlayer(0);
    setGameState(GAME_STATES.FIRST_ROLE_REVEAL);
  }, [gameConfig]);

  const handleBackToMenu = useCallback(() => {
    setGameState(GAME_STATES.SETUP);
    setGameConfig(null);
    setPlayerRoles([]);
    setTruthPhrase('');
    setCurrentPlayer(0);
  }, []);

  console.log('Current game state:', gameState);

  // 渲染当前状态
  switch (gameState) {
    case GAME_STATES.SETUP:
      return React.createElement(SetupView, { onConfirm: handleSetupConfirm });
      
    case GAME_STATES.FIRST_ROLE_REVEAL:
      return React.createElement(FirstRoleRevealView, {
        chiefRole: playerRoles[0],
        onConfirm: handleTruthConfirm
      });
      
    case GAME_STATES.HAND_OFF:
      return React.createElement(HandOffView, {
        currentPlayer: currentPlayer,
        totalPlayers: gameConfig.playerCount,
        onConfirm: handleHandOffConfirm
      });
      
    case GAME_STATES.ROLE_REVEAL:
      return React.createElement(RoleRevealView, {
        playerRole: playerRoles[currentPlayer],
        truthPhrase: truthPhrase,
        currentPlayer: currentPlayer,
        onConfirm: handleRoleRevealConfirm
      });
      
    case GAME_STATES.START_GAME:
      return React.createElement(StartGameView, { onStart: handleGameStart });
      
    case GAME_STATES.COUNTDOWN:
      return React.createElement(CountdownView, {
        totalMinutes: DIFFICULTY_SETTINGS[gameConfig.difficulty].minutes,
        onComplete: handleCountdownComplete,
        onEarlyEnd: handleEarlyEnd
      });

    case GAME_STATES.TIME_UP:
      return React.createElement(TimeUpScreen, {
        onRestart: handleRestart,
        onBackToMenu: handleBackToMenu
      });
      
    default:
      return React.createElement(SetupView, { onConfirm: handleSetupConfirm });
  }
}

// 渲染应用
ReactDOM.render(React.createElement(App), document.getElementById('root'));