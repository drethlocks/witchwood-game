import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Sparkles } from 'lucide-react';
import './style.css';
import mapImage from './assets/witchwood-map.jpg';
import cottageInterior from './assets/cottage-interior.jpg';

const scenes = {
  map: {
    title: 'Witchwood',
    image: mapImage,
    text: 'A moonlit witch town waits in the forest. Click a glowing place to explore.',
    hotspots: [
      { id: 'cottage', label: 'Enter the Cottage', x: 50, y: 43, w: 16, h: 18 },
      { id: 'oldOak', label: 'Old Oak', x: 17, y: 23, w: 17, h: 22 },
      { id: 'herbGarden', label: 'Herb Garden', x: 11, y: 40, w: 17, h: 17 },
      { id: 'well', label: 'The Well', x: 14, y: 63, w: 12, h: 15 },
      { id: 'grave', label: 'Small Grave', x: 61, y: 67, w: 13, h: 17 },
      { id: 'forestPath', label: 'Forest Path', x: 82, y: 45, w: 13, h: 18 },
    ],
  },
  cottage: {
    title: 'Inside the Witch Cottage',
    image: cottageInterior,
    text: 'The cottage smells like old books, candle smoke, and strange herbs. The magic mirror watches quietly.',
    hotspots: [
      { id: 'mirror', label: 'Magic Mirror', x: 46, y: 25, w: 12, h: 18 },
      { id: 'cauldron', label: 'Bubbling Cauldron', x: 35, y: 45, w: 18, h: 20 },
      { id: 'shelves', label: 'Ingredient Shelves', x: 68, y: 18, w: 22, h: 35 },
      { id: 'cat', label: 'Black Cat', x: 64, y: 56, w: 12, h: 10 },
    ],
  },
  oldOak: {
    title: 'The Old Oak',
    image: mapImage,
    text: 'The giant oak creaks even though there is no wind. A tiny golden door glows between its roots.',
    choices: [
      { label: 'Knock on the tiny door', result: 'A sleepy root-sprite whispers: “Bring me moonberries and I will open the hollow.”' },
      { label: 'Listen to the branches', result: 'The leaves rustle your name, then point toward the herb garden.' },
    ],
  },
  herbGarden: {
    title: 'Herb Garden',
    image: mapImage,
    text: 'Silver mint, moonberries, and whisper-thyme grow in crooked rows.',
    choices: [
      { label: 'Pick moonberries', result: 'You collect three moonberries. They glow softly in your pocket.' },
      { label: 'Smell the whisper-thyme', result: 'A tiny voice says: “The mirror knows the first spell.”' },
    ],
  },
  well: {
    title: 'The Well',
    image: mapImage,
    text: 'The well water reflects stars that are not in the sky.',
    choices: [
      { label: 'Make a wish', result: 'A coin splashes below. Somewhere nearby, a lock clicks open.' },
      { label: 'Look deeper', result: 'You see a staircase under the water, leading down into blue darkness.' },
    ],
  },
  grave: {
    title: 'The Small Grave',
    image: mapImage,
    text: 'A little stone grave sits beside the path. Fresh flowers grow around it.',
    choices: [
      { label: 'Read the stone', result: 'The letters rearrange themselves: “Remember the kind spell.”' },
      { label: 'Leave a flower', result: 'A warm lantern appears beside the grave and lights the path home.' },
    ],
  },
  forestPath: {
    title: 'Forest Path',
    image: mapImage,
    text: 'The path twists between black trees. Far away, something sings in the fog.',
    choices: [
      { label: 'Follow the song', result: 'The song moves farther away. You will need a lantern before going deeper.' },
      { label: 'Turn back', result: 'The forest lets you leave… this time.' },
    ],
  },
  mirror: {
    title: 'The Magic Mirror',
    image: cottageInterior,
    text: 'The face in the mirror opens its glowing eyes. “Find three ingredients,” it says, “and I will show the hidden door.”',
  },
  cauldron: {
    title: 'The Cauldron',
    image: cottageInterior,
    text: 'Green bubbles pop and sparkle. The brew is missing moonberries, whisper-thyme, and one brave wish.',
  },
  shelves: {
    title: 'Ingredient Shelves',
    image: cottageInterior,
    text: 'Rows of bottles line the shelves: Dragon Pepper, Cloud Salt, Spider Sugar, and one empty jar labeled “Adventure.”',
  },
  cat: {
    title: 'The Black Cat',
    image: cottageInterior,
    text: 'The cat blinks slowly. You feel certain it understands everything and will explain nothing.',
  },
};

function App() {
  const [sceneId, setSceneId] = useState('map');
  const [message, setMessage] = useState('');
  const scene = scenes[sceneId];

  function go(id) {
    setSceneId(id);
    setMessage('');
  }

  return (
    <main>
      <div className="game">
        <img className="scene" src={scene.image} alt={scene.title} />

        {scene.hotspots?.map((h) => (
          <button
            key={h.id}
            className="hotspot"
            style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%` }}
            onClick={() => go(h.id)}
            title={h.label}
          >
            <span>{h.label}</span>
          </button>
        ))}

        <section className="panel">
          <h1><Sparkles size={22} /> {scene.title}</h1>
          <p>{scene.text}</p>

          {message && <p className="message">{message}</p>}

          <div className="choices">
            {scene.choices?.map((choice) => (
              <button key={choice.label} onClick={() => setMessage(choice.result)}>
                {choice.label}
              </button>
            ))}
          </div>

          <div className="nav">
            {sceneId !== 'map' && <button onClick={() => go('map')}>Back to town</button>}
            {sceneId !== 'cottage' && sceneId !== 'map' && <button onClick={() => go('cottage')}>Go to cottage</button>}
            {sceneId === 'cottage' && <button onClick={() => go('map')}>Step outside</button>}
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
