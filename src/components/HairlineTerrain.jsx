import terrainHtml from '../hairline-terrain.html?raw';

const themedTerrainHtml = terrainHtml.replace(
  '</head>',
  `<style>
    :root {
      color-scheme: dark;
      --ground: #212121;
      --ink: #f3f4f6;
      --muted: #a1a1aa;
      --line: rgba(255, 255, 255, 0.08);
      --hairline-plate: #212121;
      --hairline-hi: #14ffec;
      --hairline-edge: #0d7377;
      --hairline-mid: #a1a1aa;
      --hairline-lo: rgba(255, 255, 255, 0.08);
      --hairline-stroke: 1.1;
    }
    body {
      min-height: 0;
      padding: 0;
      background: #212121;
    }
    main {
      max-width: none;
    }
    .plate {
      border: 0;
      border-radius: 0;
      overflow: visible;
    }
    .controls,
    #means,
    #rules,
    #name,
    #read {
      display: none;
    }
  </style>
  </head>`
);

export default function HairlineTerrain() {
  return (
    <div className="hairline-figure">
      <iframe
        srcDoc={themedTerrainHtml}
        title="Interactive isometric data terrain"
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        loading="eager"
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
  );
}
