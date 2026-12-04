const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(express.static(path.join(__dirname, 'public')));


const STAGE_1 = [
  { name: 'Eagle',         emoji: '🦅', cat: ['fly'],          anim: 'fly-up'   },
  { name: 'Butterfly',     emoji: '🦋', cat: ['fly'],          anim: 'fly-up'   },
  { name: 'Airplane',      emoji: '✈️',  cat: ['fly'],          anim: 'fly-up'   },
  { name: 'Honeybee',      emoji: '🐝', cat: ['fly'],          anim: 'fly-up'   },
  { name: 'Rocket',        emoji: '🚀', cat: ['fly'],          anim: 'fly-up'   },
  { name: 'Helicopter',    emoji: '🚁', cat: ['fly'],          anim: 'fly-up'   },
  { name: 'Dog',           emoji: '🐕', cat: ['ground'],       anim: 'run'      },
  { name: 'Car',           emoji: '🚗', cat: ['ground'],       anim: 'run'      },
  { name: 'Horse',         emoji: '🐎', cat: ['ground'],       anim: 'run'      },
  { name: 'Lion',          emoji: '🦁', cat: ['ground'],       anim: 'run'      },
  { name: 'Train',         emoji: '🚆', cat: ['ground'],       anim: 'run'      },
  { name: 'Bicycle',       emoji: '🚲', cat: ['ground'],       anim: 'run'      },
  { name: 'Shark',         emoji: '🦈', cat: ['water'],        anim: 'dive'     },
  { name: 'Whale',         emoji: '🐋', cat: ['water'],        anim: 'dive'     },
  { name: 'Dolphin',       emoji: '🐬', cat: ['water'],        anim: 'dive'     },
  { name: 'Ship',          emoji: '🚢', cat: ['water'],        anim: 'dive'     },
  { name: 'Octopus',       emoji: '🐙', cat: ['water'],        anim: 'dive'     },
  { name: 'Fish',          emoji: '🐟', cat: ['water'],        anim: 'dive'     },
  { name: 'Earthworm',     emoji: '🪱', cat: ['underground'],  anim: 'dive'     },
  { name: 'Subway Train',  emoji: '🚇', cat: ['underground'],  anim: 'dive'     },
  { name: 'Mole',          emoji: '🦫', cat: ['underground'],  anim: 'dive'     },
  { name: 'Scorpion',      emoji: '🦂', cat: ['underground'],  anim: 'dive'     },
  { name: 'Mountain',      emoji: '⛰️', cat: ['stationary'],   anim: 'none'     },
  { name: 'Tree',          emoji: '🌳', cat: ['stationary'],   anim: 'none'     },
  { name: 'House',         emoji: '🏠', cat: ['stationary'],   anim: 'none'     },
  { name: 'Cactus',        emoji: '🌵', cat: ['stationary'],   anim: 'none'     },
  { name: 'Volcano',       emoji: '🌋', cat: ['stationary'],   anim: 'none'     },
  { name: 'Rock',          emoji: '🪨', cat: ['stationary'],   anim: 'none'     },
  { name: 'Tiger',         emoji: '🐅', cat: ['ground'],       anim: 'run'      },
  { name: 'Jellyfish',     emoji: '🪼', cat: ['water'],        anim: 'dive'     },
];

const STAGE_2 = [
  { name: 'Parrot',          emoji: '🦜', cat: ['fly'],          anim: 'fly-up' },
  { name: 'Owl',             emoji: '🦉', cat: ['fly'],          anim: 'fly-up' },
  { name: 'Bat',             emoji: '🦇', cat: ['fly'],          anim: 'fly-up' },
  { name: 'Hot Air Balloon', emoji: '🎈', cat: ['fly'],          anim: 'fly-up' },
  { name: 'Kite',            emoji: '🪁', cat: ['fly'],          anim: 'fly-up' },
  { name: 'Dragonfly',       emoji: '🪲', cat: ['fly'],          anim: 'fly-up' },
  { name: 'Elephant',        emoji: '🐘', cat: ['ground'],       anim: 'run'    },
  { name: 'Motorcycle',      emoji: '🏍️', cat: ['ground'],       anim: 'run'    },
  { name: 'Cheetah',         emoji: '🐆', cat: ['ground'],       anim: 'run'    },
  { name: 'Bus',             emoji: '🚌', cat: ['ground'],       anim: 'run'    },
  { name: 'Giraffe',         emoji: '🦒', cat: ['ground'],       anim: 'run'    },
  { name: 'Kangaroo',        emoji: '🦘', cat: ['ground'],       anim: 'run'    },
  { name: 'Lobster',         emoji: '🦞', cat: ['water'],        anim: 'dive'   },
  { name: 'Seal',            emoji: '🦭', cat: ['water', 'ground'], anim: 'dive' },
  { name: 'Sailboat',        emoji: '⛵', cat: ['water'],        anim: 'dive'   },
  { name: 'Kayak',           emoji: '🛶', cat: ['water'],        anim: 'dive'   },
  { name: 'Narwhal',         emoji: '🐳', cat: ['water'],        anim: 'dive'   },
  { name: 'Pufferfish',      emoji: '🐡', cat: ['water'],        anim: 'dive'   },
  { name: 'Termite',         emoji: '🐛', cat: ['underground'],  anim: 'dive'   },
  { name: 'Tarantula',       emoji: '🕷️', cat: ['underground'],  anim: 'dive'   },
  { name: 'Groundhog',       emoji: '🦫', cat: ['underground'],  anim: 'dive'   },
  { name: 'Badger',          emoji: '🦡', cat: ['underground'],  anim: 'dive'   },
  { name: 'Sunflower',       emoji: '🌻', cat: ['stationary'],   anim: 'none'   },
  { name: 'Temple',          emoji: '🛕', cat: ['stationary'],   anim: 'none'   },
  { name: 'Palm Tree',       emoji: '🌴', cat: ['stationary'],   anim: 'none'   },
  { name: 'Lighthouse',      emoji: '🗼', cat: ['stationary'],   anim: 'none'   },
  { name: 'Statue',          emoji: '🗿', cat: ['stationary'],   anim: 'none'   },
  { name: 'Mushroom',        emoji: '🍄', cat: ['stationary'],   anim: 'none'   },
  { name: 'Bear',            emoji: '🐻', cat: ['ground'],       anim: 'run'    },
  { name: 'Lobster',         emoji: '🦞', cat: ['water'],        anim: 'dive'   },
];

const STAGE_3 = [
  { name: 'Duck',           emoji: '🦆', cat: ['fly','water','ground'], anim: 'fly-up', hint: 'Can fly, swim and walk!' },
  { name: 'Penguin',        emoji: '🐧', cat: ['ground','water'],       anim: 'run',    hint: "Swims but CAN'T fly!" },
  { name: 'Flying Fish',    emoji: '🐟', cat: ['fly','water'],          anim: 'fly-up', hint: 'Leaps out of water!' },
  { name: 'Ostrich',        emoji: '🦤', cat: ['ground'],               anim: 'run',    hint: "Big bird – CAN'T fly!" },
  { name: 'Swan',           emoji: '🦢', cat: ['fly','water','ground'], anim: 'fly-up', hint: 'Flies, swims and walks!' },
  { name: 'Frog',           emoji: '🐸', cat: ['ground','water'],       anim: 'run',    hint: 'Hops and swims!' },
  { name: 'Crocodile',      emoji: '🐊', cat: ['ground','water'],       anim: 'run',    hint: 'Land and water!' },
  { name: 'Snake',          emoji: '🐍', cat: ['ground','underground'], anim: 'run',    hint: 'Slithers and burrows!' },
  { name: 'Rabbit',         emoji: '🐇', cat: ['ground','underground'], anim: 'run',    hint: 'Hops and digs burrows!' },
  { name: 'Flamingo',       emoji: '🦩', cat: ['fly','ground'],         anim: 'fly-up', hint: 'Stands in water but flies!' },
  { name: 'Cormorant',      emoji: '🐦', cat: ['fly','water'],          anim: 'fly-up', hint: 'Flies and dives for fish!' },
  { name: 'Sea Turtle',     emoji: '🐢', cat: ['water','ground'],       anim: 'dive',   hint: 'Swims and nests on land!' },
  { name: 'Grasshopper',    emoji: '🦗', cat: ['fly','ground'],         anim: 'fly-up', hint: 'Hops AND flies!' },
  { name: 'Fox',            emoji: '🦊', cat: ['ground','underground'], anim: 'run',    hint: 'Digs dens underground!' },
  { name: 'Ladybird',       emoji: '🐞', cat: ['fly'],                  anim: 'fly-up', hint: 'Spots and wings – it flies!' },
  { name: 'Firework',       emoji: '🎆', cat: ['fly'],                  anim: 'fly-up', hint: 'Launched into the sky!' },
  { name: 'Feather',        emoji: '🪶', cat: ['fly'],                  anim: 'fly-up', hint: 'Floats on the wind!' },
  { name: 'Snowflake',      emoji: '❄️', cat: ['fly'],                  anim: 'fly-up', hint: 'Falls from the sky!' },
  { name: 'Lotus',          emoji: '🪷', cat: ['stationary'],           anim: 'none',   hint: 'Water plant – it stays put!' },
  { name: 'Coral',          emoji: '🪸', cat: ['stationary'],           anim: 'none',   hint: 'In the ocean but fixed!' },
  { name: 'Sea Otter',      emoji: '🦦', cat: ['water','ground'],       anim: 'dive',   hint: 'Swims and naps on shore!' },
  { name: 'Locust',         emoji: '🦗', cat: ['fly','ground'],         anim: 'fly-up', hint: 'Swarms fly and march!' },
  { name: 'Water Lily',     emoji: '🌸', cat: ['stationary'],           anim: 'none',   hint: 'Floats but stays rooted!' },
  { name: 'Parachute',      emoji: '🪂', cat: ['fly'],                  anim: 'fly-up'  },
  { name: 'Boomerang',      emoji: '🪃', cat: ['fly'],                  anim: 'fly-up'  },
  { name: 'Millipede',      emoji: '🪲', cat: ['underground'],          anim: 'dive'    },
  { name: 'Puffin',         emoji: '🐧', cat: ['fly','water'],          anim: 'fly-up', hint: 'Looks like penguin but flies!' },
  { name: 'Cockroach',      emoji: '🪳', cat: ['fly','ground'],         anim: 'run',    hint: 'Some cockroaches fly!' },
  { name: 'Meteor',         emoji: '☄️', cat: ['fly'],                  anim: 'fly-up', hint: 'Streaks through the sky!' },
  { name: 'Dandelion Seed', emoji: '🌼', cat: ['fly'],                  anim: 'fly-up', hint: 'Floats in the breeze!' },
];

const STAGE_4 = [
  { name: 'Dragon',          emoji: '🐉', cat: ['fly'],                   anim: 'fly-up', hint: 'Mythical flying beast!' },
  { name: 'Moth',            emoji: '🦋', cat: ['fly'],                   anim: 'fly-up'  },
  { name: 'Wasp',            emoji: '🐝', cat: ['fly'],                   anim: 'fly-up'  },
  { name: 'Vulture',         emoji: '🦅', cat: ['fly'],                   anim: 'fly-up'  },
  { name: 'Condor',          emoji: '🦅', cat: ['fly'],                   anim: 'fly-up'  },
  { name: 'Rhinoceros',      emoji: '🦏', cat: ['ground'],                anim: 'run'     },
  { name: 'Hippopotamus',    emoji: '🦛', cat: ['ground','water'],        anim: 'run',    hint: 'Wallows in rivers!' },
  { name: 'Wolf',            emoji: '🐺', cat: ['ground'],                anim: 'run'     },
  { name: 'Gorilla',         emoji: '🦍', cat: ['ground'],                anim: 'run'     },
  { name: 'Race Car',        emoji: '🏎️', cat: ['ground'],                anim: 'run'     },
  { name: 'Tractor',         emoji: '🚜', cat: ['ground'],                anim: 'run'     },
  { name: 'Ambulance',       emoji: '🚑', cat: ['ground'],                anim: 'run'     },
  { name: 'Walrus',          emoji: '🦭', cat: ['water','ground'],        anim: 'dive',   hint: 'Sea and shore!' },
  { name: 'Orca',            emoji: '🐳', cat: ['water'],                 anim: 'dive'    },
  { name: 'Seahorse',        emoji: '🐠', cat: ['water'],                 anim: 'dive'    },
  { name: 'Stingray',        emoji: '💫', cat: ['water'],                 anim: 'dive'    },
  { name: 'Prairie Dog',     emoji: '🐿️', cat: ['ground','underground'],  anim: 'run',    hint: 'Burrows underground colonies!' },
  { name: 'Naked Mole Rat',  emoji: '🐀', cat: ['underground'],           anim: 'dive'    },
  { name: 'Mine Cart',       emoji: '🛒', cat: ['underground'],           anim: 'dive',   hint: 'Runs in mine tunnels!' },
  { name: 'Drilling Rig',    emoji: '⚙️', cat: ['underground'],           anim: 'dive',   hint: 'Bores deep underground!' },
  { name: 'Potato',          emoji: '🥔', cat: ['underground'],           anim: 'dive',   hint: 'Grows underground!' },
  { name: 'Carrot',          emoji: '🥕', cat: ['underground'],           anim: 'dive',   hint: 'Root vegetable!' },
  { name: 'Bamboo',          emoji: '🎋', cat: ['stationary'],            anim: 'none'    },
  { name: 'Traffic Light',   emoji: '🚦', cat: ['stationary'],            anim: 'none'    },
  { name: 'Flagpole',        emoji: '🚩', cat: ['stationary'],            anim: 'none'    },
  { name: 'Satellite Dish',  emoji: '📡', cat: ['stationary'],            anim: 'none'    },
  { name: 'Flower Pot',      emoji: '🪴', cat: ['stationary'],            anim: 'none'    },
  { name: 'Well',            emoji: '🪣', cat: ['stationary'],            anim: 'none'    },
  { name: 'Flying Squirrel', emoji: '🐿️', cat: ['fly','ground'],          anim: 'fly-up', hint: 'Glides between trees!' },
  { name: 'Soap Bubble',     emoji: '🫧', cat: ['fly'],                   anim: 'fly-up', hint: 'Floats through the air!' },
];

const STAGE_5 = [
  { name: 'Pegasus (Myth)',      emoji: '🦄', cat: ['fly'],                   anim: 'fly-up', hint: 'Winged horse from mythology!' },
  { name: 'Phoenix (Myth)',      emoji: '🔥', cat: ['fly'],                   anim: 'fly-up', hint: 'Rises from fire and flies!' },
  { name: 'Garuda (Myth)',       emoji: '🦅', cat: ['fly'],                   anim: 'fly-up', hint: 'Divine eagle of Hindu myth!' },
  { name: 'Cicada',              emoji: '🦗', cat: ['fly','underground'],     anim: 'fly-up', hint: 'Nymph underground, adult flies!' },
  { name: 'Sandfish Skink',      emoji: '🦎', cat: ['underground'],           anim: 'dive',   hint: '"Swims" through desert sand!' },
  { name: 'Caecilian',           emoji: '🪱', cat: ['underground'],           anim: 'dive',   hint: 'Legless amphibian in soil!' },
  { name: 'Barnacle',            emoji: '🦀', cat: ['stationary'],            anim: 'none',   hint: 'Glued to rocks forever!' },
  { name: 'Sea Anemone',         emoji: '🌺', cat: ['stationary'],            anim: 'none',   hint: 'In ocean but never moves!' },
  { name: 'Kelp',                emoji: '🌿', cat: ['stationary'],            anim: 'none',   hint: 'Underwater plant, rooted!' },
  { name: 'Capybara',            emoji: '🦫', cat: ['ground','water'],        anim: 'run',    hint: 'World\'s largest rodent – swims!' },
  { name: 'Platypus',            emoji: '🦆', cat: ['water','ground'],        anim: 'dive',   hint: 'Swims and walks on land!' },
  { name: 'Electric Eel',        emoji: '🐍', cat: ['water'],                 anim: 'dive',   hint: 'Lives in water despite name!' },
  { name: 'Axolotl',             emoji: '🐸', cat: ['water'],                 anim: 'dive',   hint: 'Forever aquatic salamander!' },
  { name: 'Tunnel Boring Machine', emoji: '⚙️', cat: ['underground'],         anim: 'dive'    },
  { name: 'ROV',                 emoji: '🤖', cat: ['water'],                 anim: 'dive',   hint: 'Underwater robot explorer!' },
  { name: 'Amphibious Vehicle',  emoji: '🚗', cat: ['ground','water'],        anim: 'run',    hint: 'Drives AND floats!' },
  { name: 'Hovercraft',          emoji: '🛸', cat: ['water','ground'],        anim: 'dive',   hint: 'Floats over water and land!' },
  { name: 'Seaplane',            emoji: '✈️', cat: ['fly','water'],           anim: 'fly-up', hint: 'Flies and lands on water!' },
  { name: 'Onion',               emoji: '🧅', cat: ['underground'],           anim: 'dive',   hint: 'Bulb grows underground!' },
  { name: 'Sand Dune',           emoji: '🏜️', cat: ['stationary'],            anim: 'none',   hint: 'Shaped by wind, stays put!' },
  { name: 'Glacier',             emoji: '🧊', cat: ['stationary'],            anim: 'none',   hint: 'Moves inches per year!' },
  { name: 'Venus Flytrap',       emoji: '🌿', cat: ['stationary'],            anim: 'none',   hint: 'Snaps but stays rooted!' },
  { name: 'Wombat',              emoji: '🦡', cat: ['underground','ground'],  anim: 'dive',   hint: 'Powerful burrower!' },
  { name: 'Echidna',             emoji: '🦔', cat: ['underground','ground'],  anim: 'dive',   hint: 'Digs to escape danger!' },
  { name: 'Paper Airplane',      emoji: '🛩️', cat: ['fly'],                   anim: 'fly-up'  },
  { name: 'Kiwi Bird',           emoji: '🥝', cat: ['ground'],                anim: 'run',    hint: 'Flightless bird from NZ!' },
  { name: 'Cassowary',           emoji: '🦤', cat: ['ground'],                anim: 'run',    hint: "World's most dangerous bird – can't fly!" },
  { name: 'Manatee',             emoji: '🐋', cat: ['water'],                 anim: 'dive',   hint: 'Gentle ocean giant!' },
  { name: 'Dung Beetle',         emoji: '🪲', cat: ['ground'],                anim: 'run',    hint: 'Rolls dung on the ground!' },
  { name: 'UFO',                 emoji: '🛸', cat: ['fly'],                   anim: 'fly-up', hint: 'If it exists, it flies!' },
];

const ALL_STAGES = [STAGE_1, STAGE_2, STAGE_3, STAGE_4, STAGE_5];
const STAGE_LABELS = [
  '🟢 Stage 1 – Easy',
  '🟡 Stage 2 – Medium',
  '🟠 Stage 3 – Tricky',
  '🔴 Stage 4 – Hard',
  '⚡ Stage 5 – Lightning',
];

const DEFAULT_TIMER_MS = 2000;

function isCorrect(direction, item) {
  if (direction === 'up')                            return item.anim === 'fly-up';
  if (direction === 'left' || direction === 'right') return item.anim === 'run';
  if (direction === 'down')                          return item.anim === 'dive';
  return false;
}

function dirExitAnim(direction) {
  if (direction === 'up')                            return 'fly';
  if (direction === 'left' || direction === 'right') return 'run';
  return 'dive';
}

function itemCorrectDir(item) {
  if (item.anim === 'fly-up') return 'up';
  if (item.anim === 'run')    return 'lr';
  if (item.anim === 'dive')   return 'dn';
  return 'st';
}

function correctAnswerText(item) {
  if (item.anim === 'fly-up') return '↑ It flies! Swipe UP';
  if (item.anim === 'run')    return '↔ It runs! Swipe ←→';
  if (item.anim === 'dive')   return '↓ Water/under! Swipe DOWN';
  return '✋ It\'s still! Hold!';
}

const rooms = {};

function genCode() {
  let code;
  do { code = Math.floor(1000 + Math.random() * 9000).toString(); }
  while (rooms[code]);
  return code;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Score players who didn't swipe when time is up
function scoreNonSwipers(room) {
  if (room.currentIdx < 0 || room.currentIdx >= room.items.length) return;
  const item = room.items[room.currentIdx];
  Object.values(room.players).forEach(p => {
    if (!p.swiped) {
      if (item.anim === 'none') {
        // Stationary — holding is the correct answer
        p.score++;
        io.to(p.id).emit('result', { correct: true, reason: '✅ Smart hold! +1', exitAnim: 'hold', correctDir: 'st' });
      } else {
        p.score--;
        io.to(p.id).emit('result', { correct: false, reason: '⏱️ Too slow! −1', exitAnim: 'miss', correctDir: itemCorrectDir(item) });
      }
    }
  });
  io.to(room.code).emit('players', Object.values(room.players));
}

io.on('connection', (socket) => {

  socket.on('createRoom', ({ playerName, solo, timerMs }) => {
    const code = genCode();
    rooms[code] = {
      code,
      host: socket.id,
      players: {},
      solo: !!solo,
      state: 'lobby',
      stageIdx: 0,
      items: [],
      currentIdx: -1,
      timer: null,
      timerMs: (typeof timerMs === 'number' && timerMs >= 0) ? timerMs : DEFAULT_TIMER_MS,
    };
    joinRoom(socket, code, playerName);
  });

  socket.on('joinRoom', ({ roomCode, playerName }) => {
    const room = rooms[roomCode];
    if (!room)                  return socket.emit('err', 'Room not found!');
    if (room.state !== 'lobby') return socket.emit('err', 'Game already started!');
    joinRoom(socket, roomCode, playerName);
  });

  function joinRoom(sock, code, playerName) {
    sock.join(code);
    sock.roomCode = code;
    const room = rooms[code];
    room.players[sock.id] = { id: sock.id, name: (playerName || 'Player').trim().slice(0, 14), score: 0, swiped: false };
    sock.emit('joined', { code, isHost: room.host === sock.id, solo: room.solo, timerMs: room.timerMs });
    io.to(code).emit('players', Object.values(room.players));
  }

  // Host sets the timer (lobby only)
  socket.on('setTimer', (ms) => {
    const room = rooms[socket.roomCode];
    if (!room || room.host !== socket.id || room.state !== 'lobby') return;
    room.timerMs = ms;
    io.to(room.code).emit('timerSet', ms);
  });

  socket.on('startGame', () => {
    const room = rooms[socket.roomCode];
    if (!room || room.host !== socket.id) return;
    Object.values(room.players).forEach(p => { p.score = 0; p.swiped = false; });
    beginStage(room, 0);
  });

  function beginStage(room, idx) {
    room.state = 'intro';
    room.stageIdx = idx;
    room.items = shuffle(ALL_STAGES[idx]);
    room.currentIdx = -1;
    io.to(room.code).emit('stageIntro', {
      stage: idx + 1,
      label: STAGE_LABELS[idx],
      total: room.items.length,
      duration: room.timerMs,
      players: Object.values(room.players),
    });
    room.timer = setTimeout(() => { room.state = 'playing'; nextCard(room); }, 3000);
  }

  function nextCard(room) {
    room.currentIdx++;
    if (room.currentIdx >= room.items.length) {
      if (room.stageIdx < ALL_STAGES.length - 1) {
        beginStage(room, room.stageIdx + 1);
      } else {
        room.state = 'over';
        io.to(room.code).emit('gameOver', Object.values(room.players));
      }
      return;
    }

    Object.values(room.players).forEach(p => { p.swiped = false; });
    const item = room.items[room.currentIdx];
    const dur  = room.timerMs;

    io.to(room.code).emit('card', {
      index: room.currentIdx + 1,
      total: room.items.length,
      stage: room.stageIdx + 1,
      duration: dur,
      item: { name: item.name, emoji: item.emoji, hint: item.hint || null, anim: item.anim },
    });

    if (dur > 0) {
      room.timer = setTimeout(() => {
        scoreNonSwipers(room);
        nextCard(room);
      }, dur);
    }
    // dur === 0 → host must call advanceCard manually
  }

  socket.on('swipe', (direction) => {
    const room = rooms[socket.roomCode];
    if (!room || room.state !== 'playing' || room.currentIdx < 0) return;
    const player = room.players[socket.id];
    if (!player || player.swiped) return;
    player.swiped = true;

    const item = room.items[room.currentIdx];
    if (isCorrect(direction, item)) {
      player.score++;
      socket.emit('result', { correct: true, reason: '🎉 +1 Correct!', exitAnim: dirExitAnim(direction), correctDir: itemCorrectDir(item) });
    } else {
      player.score--;
      socket.emit('result', { correct: false, reason: correctAnswerText(item), exitAnim: 'wrong', hint: item.hint, correctDir: itemCorrectDir(item) });
    }
    io.to(room.code).emit('players', Object.values(room.players));

    // Solo: auto-advance after animation (~650 ms)
    if (room.solo) {
      clearTimeout(room.timer);
      room.timer = setTimeout(() => nextCard(room), 650);
    }
  });

  // Host manually advances card (unlimited-timer mode)
  socket.on('advanceCard', () => {
    const room = rooms[socket.roomCode];
    if (!room || room.host !== socket.id || room.state !== 'playing') return;
    clearTimeout(room.timer);
    scoreNonSwipers(room);
    setTimeout(() => nextCard(room), 400);
  });

  socket.on('pause', () => {
    const room = rooms[socket.roomCode];
    if (!room || room.host !== socket.id || room.state !== 'playing') return;
    clearTimeout(room.timer);
    room.timer = null;
    room.state = 'paused';
    io.to(room.code).emit('paused');
  });

  socket.on('resume', () => {
    const room = rooms[socket.roomCode];
    if (!room || room.host !== socket.id || room.state !== 'paused') return;
    room.state = 'playing';

    // Re-emit current card with a fresh timer (fair re-start)
    Object.values(room.players).forEach(p => { p.swiped = false; });
    const item = room.items[room.currentIdx];
    const dur  = room.timerMs;

    io.to(room.code).emit('resumed');
    io.to(room.code).emit('card', {
      index: room.currentIdx + 1,
      total: room.items.length,
      stage: room.stageIdx + 1,
      duration: dur,
      item: { name: item.name, emoji: item.emoji, hint: item.hint || null, anim: item.anim },
    });

    if (dur > 0) {
      room.timer = setTimeout(() => {
        scoreNonSwipers(room);
        nextCard(room);
      }, dur);
    }
  });

  socket.on('restartGame', () => {
    const room = rooms[socket.roomCode];
    if (!room || room.host !== socket.id) return;
    clearTimeout(room.timer);
    Object.values(room.players).forEach(p => { p.score = 0; p.swiped = false; });
    beginStage(room, 0);
  });

  socket.on('disconnect', () => {
    const code = socket.roomCode;
    if (!code || !rooms[code]) return;
    delete rooms[code].players[socket.id];
    const remaining = Object.values(rooms[code].players);
    if (remaining.length === 0) {
      clearTimeout(rooms[code].timer);
      delete rooms[code];
      return;
    }
    if (rooms[code].host === socket.id) {
      rooms[code].host = remaining[0].id;
      io.to(remaining[0].id).emit('promoted');
    }
    io.to(code).emit('players', remaining);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Chidiya Udd running on :${PORT}`));
