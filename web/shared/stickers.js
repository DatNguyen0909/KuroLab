// KuroLab Web Shared — Wire global STICKERS map to ./stickers/<id>/*.svg before loading src/models/themes.js
const PREVIEW_IDS = [
  'jade-dragon', 'fire-phoenix', 'space-astronaut', 'wise-owl', 'moon-witch',
  'fox-chibi', 'sakura-bunny', 'ocean-shark', 'gangster-pawn', 'ice-penguin',
  'ai-robot', 'black-cat', 'noel-snowman', 'tet-lion', 'code-cat',
  'pixel-knight', 'cloud-whale', 'halloween-pumpkin',
  'midautumn-carp', 'valentine-cupid', 'summer-corgi',
  'onsen-capybara', 'matcha-panda', 'saigon-coffee'
];
const STICKERS = {};
PREVIEW_IDS.forEach(id => {
  STICKERS[id] = {
    idle: './stickers/' + id + '/idle.svg',
    action: './stickers/' + id + '/action.svg',
    typing: './stickers/' + id + '/typing.svg',
    thinking: './stickers/' + id + '/thinking.svg',
    done: './stickers/' + id + '/done.svg',
    pet: './stickers/' + id + '/pet.svg'
  };
});
