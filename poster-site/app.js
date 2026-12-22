const albums = [
  { id: 'virgin', title: 'Virgin', artist: 'Lorde', file: 'assets/lorde-virgin.jpg' },
  { id: 'carrie', title: 'Carrie & Lowell · 10th', artist: 'Sufjan Stevens', file: 'assets/carrie-lowell-10.jpg' },
  { id: 'nfr', title: 'Norman Fucking Rockwell!', artist: 'Lana Del Rey', file: 'assets/nfr.jpg' },
  { id: 'lux', title: 'LUX', artist: 'Rosalía', file: 'assets/rosalia-lux.jpg' },
];

const styles = [
  { id: 'radio', name: '午夜收音机', en: 'Midnight Radio', description: 'DEEP GREEN / AFTER HOURS' },
  { id: 'journal', name: '纸上漂流', en: 'Paper Drift', description: 'PAPER / POLAROID / NOTES' },
  { id: 'zine', name: '拒绝定义', en: 'No Label Zine', description: 'ACID GREEN / PINK / COLLAGE' },
  { id: 'split', name: '昼夜之间', en: 'In Between', description: 'ENTP / ENTJ / IN-BETWEEN' },
];

const state = { style: 'radio', scale: 2, tone: 'soft', selected: new Set(albums.map(a => a.id)) };
const imageCache = new Map();

const escapeXml = (text) => String(text).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));

async function loadImages() {
  await Promise.all(albums.map(async album => {
    const response = await fetch(album.file);
    if (!response.ok) throw new Error(`无法读取封面：${album.title}`);
    const blob = await response.blob();
    album.data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }));
}

const selectedAlbums = () => albums.filter(album => state.selected.has(album.id));
const shortCopy = () => state.tone === 'soft' ? 'NO LABEL. JUST LOVE.' : 'ONLY IF I LIKE YOU.';

function cover(album, x, y, size, rotate = 0, extra = '') {
  return `<g transform="rotate(${rotate} ${x + size / 2} ${y + size / 2})" ${extra}>
    <rect x="${x + 5}" y="${y + 8}" width="${size}" height="${size}" fill="#000" opacity=".18"/>
    <image href="${album.data}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice"/>
  </g>`;
}

function radioPoster(list) {
  const covers = list.slice(0, 3);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#102c28"/><stop offset="1" stop-color="#071815"/></linearGradient>
      <radialGradient id="glow"><stop stop-color="#b7d5a0" stop-opacity=".3"/><stop offset="1" stop-color="#b7d5a0" stop-opacity="0"/></radialGradient>
      <filter id="shadow"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-opacity=".4"/></filter>
      <pattern id="lines" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#dbe6d0" stroke-opacity=".025"/></pattern>
    </defs>
    <rect width="900" height="1200" fill="url(#bg)"/>
    <circle cx="700" cy="250" r="380" fill="url(#glow)"/>
    <rect width="900" height="1200" fill="url(#lines)"/>
    <g fill="#e9eadf" font-family="Georgia, 'Times New Roman', serif">
      <text x="65" y="72" font-size="15" letter-spacing="5">ELIASYU / MIDNIGHT RADIO</text>
      <text x="65" y="190" font-size="122" letter-spacing="-5">EliasYu</text>
    </g>
    <path d="M65 280H835" stroke="#7d9485" stroke-opacity=".5"/>
    <g font-family="'Helvetica Neue', 'PingFang SC', sans-serif" fill="#dfe7d9">
      <text x="68" y="337" font-size="15" letter-spacing="3">ENTP × ENTJ</text>
      <text x="68" y="374" font-size="19">P ↔ J</text>
      <text x="68" y="419" font-size="17" fill="#aebfae">${shortCopy()}</text>
    </g>
    <g transform="translate(65 525)" filter="url(#shadow)">
      <rect width="440" height="300" fill="#183c34" stroke="#547365"/>
      <circle cx="220" cy="150" r="104" fill="#0a1c19" stroke="#72927e"/>
      <circle cx="220" cy="150" r="37" fill="#c7d5b8"/>
      <circle cx="220" cy="150" r="7" fill="#183c34"/>
      <path d="M76 150H130M310 150H364" stroke="#72927e"/>
      <text x="220" y="262" text-anchor="middle" fill="#9fb59f" font-family="Georgia, serif" font-size="12" letter-spacing="4">SIDE A — BECOMING</text>
    </g>
    <g transform="translate(545 515)">
      ${covers[0] ? cover(covers[0], 0, 0, 255, 6) : ''}
      ${covers[1] ? cover(covers[1], 25, 235, 220, -5) : ''}
      ${covers[2] ? cover(covers[2], 185, 330, 185, 8) : ''}
    </g>
    <g font-family="'Helvetica Neue', 'PingFang SC', sans-serif">
      <text x="65" y="936" fill="#e9eadf" font-size="15" letter-spacing="2">POP / ALT / ROCK / J-POP</text>
      <text x="65" y="978" fill="#9fb59f" font-size="12">Lorde · Sufjan Stevens · Lana Del Rey · Rosalía</text>
    </g>
    <path d="M65 1070H835" stroke="#7d9485" stroke-opacity=".5"/>
    <text x="65" y="1115" fill="#9fb59f" font-family="Georgia, serif" font-size="13" letter-spacing="3">ELIASYU</text>
    <text x="835" y="1115" text-anchor="end" fill="#9fb59f" font-family="Georgia, serif" font-size="12">VOL. 01</text>
  </svg>`;
}

function journalPoster(list) {
  const first = list[0] || albums[1];
  const others = list.slice(1, 3);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200">
    <defs>
      <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".055"/></feComponentTransfer><feBlend in="SourceGraphic" mode="multiply"/></filter>
      <filter id="shadow"><feDropShadow dx="3" dy="10" stdDeviation="8" flood-color="#5d4e37" flood-opacity=".22"/></filter>
      <pattern id="rule" width="900" height="38" patternUnits="userSpaceOnUse"><path d="M0 37.5H900" stroke="#b9c3ba" stroke-opacity=".28"/></pattern>
    </defs>
    <rect width="900" height="1200" fill="#f2eee3"/>
    <rect width="900" height="1200" filter="url(#paper)" opacity=".7"/>
    <rect x="90" y="90" width="720" height="1020" fill="none" stroke="#b9b3a3" stroke-width="1"/>
    <rect x="110" y="110" width="680" height="980" fill="none" stroke="#d3ccbb" stroke-width="1" stroke-dasharray="3 6"/>
    <g font-family="Georgia, 'Songti SC', 'Noto Serif CJK SC', serif" fill="#30362e">
      <text x="145" y="172" font-size="13" letter-spacing="4">PERSONAL NOTES — 001</text>
      <text x="145" y="258" font-size="78" letter-spacing="-3">EliasYu</text>
      <text x="148" y="300" font-size="18" font-style="italic" fill="#727668">music / literature / in-between</text>
    </g>
    <g transform="translate(205 355) rotate(-4 240 270)" filter="url(#shadow)">
      <rect x="-25" y="-25" width="530" height="585" fill="#fffdf6"/>
      <image href="${first.data}" x="0" y="0" width="480" height="480" preserveAspectRatio="xMidYMid slice"/>
      <text x="240" y="530" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-style="italic" fill="#5e6258">${escapeXml(first.artist)} — ${escapeXml(first.title)}</text>
      <rect x="365" y="10" width="90" height="27" fill="#d5c9a7" opacity=".72" transform="rotate(8 410 23)"/>
    </g>
    <g transform="translate(700 570) rotate(8)">
      ${others[0] ? cover(others[0], -5, 0, 145, -7) : ''}
      ${others[1] ? cover(others[1], -45, 155, 125, 4) : ''}
    </g>
    <g font-family="'Songti SC', 'Noto Serif CJK SC', serif" fill="#444b3e">
      <text x="150" y="854" font-size="22">${shortCopy()}</text>
      <text x="150" y="906" font-size="17" fill="#777d6d">ENTP × ENTJ / P ↔ J</text>
      <text x="150" y="950" font-size="13" fill="#777d6d">POP / ALT / ROCK / J-POP</text>
    </g>
    <g transform="translate(690 850) rotate(-11)">
      <circle cx="55" cy="55" r="53" fill="none" stroke="#a95c4d" stroke-width="2"/>
      <circle cx="55" cy="55" r="45" fill="none" stroke="#a95c4d"/>
      <text x="55" y="50" text-anchor="middle" fill="#a95c4d" font-family="'Songti SC', serif" font-size="14">保持</text>
      <text x="55" y="72" text-anchor="middle" fill="#a95c4d" font-family="'Songti SC', serif" font-size="14">流动</text>
    </g>
    <path d="M150 1020H750" stroke="#a9ae9f"/>
    <text x="150" y="1053" font-family="Georgia, serif" font-size="11" letter-spacing="2" fill="#7b806f">POP / ALT / ROCK / J-POP / LITERATURE</text>
  </svg>`;
}

function zinePoster(list) {
  const first = list[0] || albums[0];
  const second = list[1] || albums[3];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200">
    <defs>
      <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#151515" opacity=".14"/></pattern>
      <filter id="shadow"><feDropShadow dx="8" dy="10" stdDeviation="0" flood-opacity=".9"/></filter>
      <clipPath id="circleClip"><circle cx="700" cy="255" r="150"/></clipPath>
    </defs>
    <rect width="900" height="1200" fill="#d9ff43"/>
    <rect width="900" height="1200" fill="url(#dots)"/>
    <path d="M0 380L900 245V420L0 555Z" fill="#ff75ae"/>
    <g font-family="Impact, 'Arial Black', 'Helvetica Neue', sans-serif" fill="#141414">
      <text x="45" y="125" font-size="42" letter-spacing="2">HELLO, I'M</text>
      <text x="38" y="248" font-size="122" letter-spacing="-6">EliasYu</text>
      <text x="48" y="319" font-size="30" font-family="'Songti SC', serif" letter-spacing="7">PERSONAL POSTER</text>
    </g>
    <g transform="translate(570 95) rotate(8)" filter="url(#shadow)">
      <rect x="-16" y="-16" width="332" height="332" fill="#fffdf4"/>
      <image href="${first.data}" width="300" height="300" preserveAspectRatio="xMidYMid slice"/>
      <text x="150" y="336" text-anchor="middle" font-family="Georgia, serif" font-size="14">${escapeXml(first.title)}</text>
    </g>
    <g transform="translate(55 485) rotate(-6)" filter="url(#shadow)">
      <rect width="540" height="360" fill="#171717"/>
      <text x="32" y="82" fill="#d9ff43" font-family="Impact, 'Arial Black', sans-serif" font-size="77" letter-spacing="-2">NO LABEL.</text>
      <text x="32" y="157" fill="#ff75ae" font-family="Impact, 'Arial Black', sans-serif" font-size="77" letter-spacing="-2">JUST LOVE.</text>
      <text x="34" y="215" fill="#f6f5eb" font-family="'Helvetica Neue', sans-serif" font-size="22">${shortCopy()}</text>
      <text x="34" y="256" fill="#b9b9b1" font-family="'Helvetica Neue', sans-serif" font-size="16">ENTP × ENTJ / P ↔ J</text>
      <text x="34" y="316" fill="#d9ff43" font-family="'Helvetica Neue', sans-serif" font-size="13" letter-spacing="2">POP / ALT / ROCK / J-POP</text>
    </g>
    <g transform="translate(640 500) rotate(10)" filter="url(#shadow)">
      <rect x="-15" y="-15" width="245" height="245" fill="#ff75ae"/>
      <image href="${second.data}" width="215" height="215" preserveAspectRatio="xMidYMid slice"/>
      <text x="108" y="252" text-anchor="middle" font-family="Georgia, serif" font-size="12">${escapeXml(second.artist)}</text>
    </g>
    <g transform="translate(90 905) rotate(-3)">
      <rect width="720" height="105" fill="#f8f5e9" stroke="#141414" stroke-width="3"/>
      <text x="360" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="22">POP / ALT / ROCK / J-POP</text>
      <text x="360" y="77" text-anchor="middle" font-family="'Helvetica Neue', sans-serif" font-size="12" letter-spacing="1">Lorde · Sufjan Stevens · Lana Del Rey · Rosalía</text>
    </g>
    <g fill="#141414" font-family="'Helvetica Neue', sans-serif">
      <text x="55" y="1090" font-size="13" letter-spacing="2">Lorde / Sufjan Stevens / Lana Del Rey / Rosalía</text>
      <text x="845" y="1090" text-anchor="end" font-size="13" letter-spacing="2">陈粒 / 王菲</text>
      <text x="55" y="1150" font-size="11">PERSONAL POSTER — NO. 03</text>
      <text x="845" y="1150" text-anchor="end" font-size="11">NOT FOR SALE, JUST FOR ME.</text>
    </g>
  </svg>`;
}

function splitPoster(list) {
  const first = list[0] || albums[3];
  const second = list[1] || albums[2];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200">
    <defs>
      <linearGradient id="orb" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6b8d2"/><stop offset=".5" stop-color="#b6a8ff"/><stop offset="1" stop-color="#9de8dc"/></linearGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="shadow"><feDropShadow dx="0" dy="12" stdDeviation="14" flood-opacity=".3"/></filter>
    </defs>
    <rect width="450" height="1200" fill="#eae8df"/>
    <rect x="450" width="450" height="1200" fill="#171916"/>
    <circle cx="450" cy="540" r="175" fill="url(#orb)" filter="url(#blur)" opacity=".85"/>
    <circle cx="450" cy="540" r="123" fill="url(#orb)"/>
    <path d="M450 0V1200" stroke="#8e9186" stroke-opacity=".35"/>
    <g font-family="Georgia, 'Songti SC', serif">
      <text x="55" y="78" fill="#373b32" font-size="13" letter-spacing="4">A STUDY IN CONTRAST</text>
      <text x="845" y="78" text-anchor="end" fill="#a9afa1" font-size="13" letter-spacing="4">EST. IN-BETWEEN</text>
      <text x="450" y="205" text-anchor="middle" fill="#f0f0e8" font-size="78">EliasYu</text>
      <text x="450" y="250" text-anchor="middle" fill="#afb5a7" font-size="16" font-style="italic">IN-BETWEEN</text>
    </g>
    <g font-family="Impact, 'Arial Black', sans-serif">
      <text x="50" y="405" fill="#252920" font-size="100" letter-spacing="-3">ENTP</text>
      <text x="850" y="405" text-anchor="end" fill="#eff0e7" font-size="100" letter-spacing="-3">ENTJ</text>
      <text x="60" y="445" fill="#74796b" font-family="'Helvetica Neue', sans-serif" font-size="13" letter-spacing="2">P</text>
      <text x="840" y="445" text-anchor="end" fill="#9ba191" font-family="'Helvetica Neue', sans-serif" font-size="13" letter-spacing="2">J</text>
    </g>
    <g transform="translate(85 560)" filter="url(#shadow)">${cover(first, 0, 0, 250, -5)}</g>
    <g transform="translate(565 560)" filter="url(#shadow)">${cover(second, 0, 0, 250, 5)}</g>
    <g font-family="'Songti SC', 'Noto Serif CJK SC', serif">
      <text x="450" y="900" text-anchor="middle" fill="#f0f0e8" font-size="22">${shortCopy()}</text>
      <text x="450" y="945" text-anchor="middle" fill="#b4baaa" font-size="14" letter-spacing="2">POP / ALT / ROCK / J-POP</text>
    </g>
    <g transform="translate(85 1000)">
      <rect width="730" height="1" fill="#777e6e" opacity=".5"/>
      <text x="0" y="39" fill="#b4baaa" font-family="Georgia, serif" font-size="14">Lorde · Sufjan Stevens · Lana Del Rey · Rosalía</text>
      <text x="730" y="39" text-anchor="end" fill="#b4baaa" font-family="'Helvetica Neue', sans-serif" font-size="10" letter-spacing="1">POP / ALT / ROCK / J-POP</text>
      <text x="0" y="78" fill="#7f8876" font-family="Georgia, serif" font-size="11" letter-spacing="2">ELIASYU</text>
      <text x="730" y="78" text-anchor="end" fill="#7f8876" font-family="Georgia, serif" font-size="11">04</text>
    </g>
  </svg>`;
}

const renderers = { radio: radioPoster, journal: journalPoster, zine: zinePoster, split: splitPoster };
const renderPoster = () => renderers[state.style](selectedAlbums());

function renderStyleList() {
  document.querySelector('#styleList').innerHTML = styles.map((style, index) => `
    <button class="style-card ${state.style === style.id ? 'active' : ''}" type="button" data-style="${style.id}" aria-pressed="${state.style === style.id}">
      <span class="style-thumb">${renderers[style.id](selectedAlbums())}</span>
      <span><span class="style-name">${style.name}</span><span class="style-en">0${index + 1} · ${style.en}</span></span>
      <span class="style-arrow">↗</span>
    </button>`).join('');
}

function renderAlbumOptions() {
  document.querySelector('#albumOptions').innerHTML = albums.map(album => `
    <label class="album-option ${state.selected.has(album.id) ? 'selected' : ''}">
      <input type="checkbox" value="${album.id}" ${state.selected.has(album.id) ? 'checked' : ''} />
      <img src="${album.data}" alt="" />
      <span class="album-info"><strong>${escapeXml(album.title)}</strong><small>${escapeXml(album.artist)}</small></span>
    </label>`).join('');
}

function render() {
  const index = styles.findIndex(style => style.id === state.style);
  const style = styles[index];
  document.querySelector('#posterStage').innerHTML = renderPoster();
  document.querySelector('#editionLabel').textContent = `EDITION 0${index + 1} / 04`;
  document.querySelector('#posterTitle').textContent = style.name;
  document.querySelector('#posterDescription').textContent = style.description;
  document.querySelectorAll('.style-card').forEach(card => {
    const active = card.dataset.style === state.style;
    card.classList.toggle('active', active);
    card.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.style-thumb svg').forEach((svg, i) => {
    svg.setAttribute('viewBox', '0 0 900 1200');
    svg.setAttribute('aria-hidden', 'true');
  });
  document.querySelectorAll('.album-option').forEach(option => {
    const checked = state.selected.has(option.querySelector('input').value);
    option.classList.toggle('selected', checked);
    option.querySelector('input').checked = checked;
  });
}

async function exportPng() {
  const button = document.querySelector('#exportButton');
  const note = document.querySelector('#exportNote');
  button.disabled = true;
  note.textContent = '正在绘制高清海报…';
  try {
    const svg = document.querySelector('#posterStage svg').cloneNode(true);
    const width = 900 * state.scale;
    const height = 1200 * state.scale;
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    const source = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const image = new Image();
    await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; image.src = url; });
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    URL.revokeObjectURL(url);
    const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!png) throw new Error('PNG 生成失败');
    const link = document.createElement('a');
    const objectUrl = URL.createObjectURL(png);
    link.href = objectUrl;
    link.download = `EliasYu-${styles.find(s => s.id === state.style).en.replaceAll(' ', '-')}-${width}x${height}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    note.textContent = `已导出 ${width} × ${height} px PNG`;
  } catch (error) {
    console.error(error);
    note.textContent = '导出失败，请换一个浏览器再试。';
  } finally {
    button.disabled = false;
  }
}

function bindEvents() {
  document.querySelector('#styleList').addEventListener('click', event => {
    const card = event.target.closest('[data-style]');
    if (!card) return;
    state.style = card.dataset.style;
    render();
  });
  document.querySelector('#scaleControl').addEventListener('click', event => {
    const button = event.target.closest('[data-scale]');
    if (!button) return;
    state.scale = Number(button.dataset.scale);
    document.querySelectorAll('[data-scale]').forEach(item => item.classList.toggle('active', item === button));
    document.querySelector('#scaleHint').textContent = `${900 * state.scale} × ${1200 * state.scale} px · ${state.scale === 1 ? '适合快速保存' : state.scale === 2 ? '适合分享' : '适合打印'}`;
  });
  document.querySelector('#copyTone').addEventListener('change', event => { state.tone = event.target.value; renderStyleList(); render(); });
  document.querySelector('#albumOptions').addEventListener('change', event => {
    const input = event.target.closest('input');
    if (!input) return;
    if (input.checked) state.selected.add(input.value);
    else {
      if (state.selected.size === 1) {
        input.checked = true;
        document.querySelector('#exportNote').textContent = '至少保留一张专辑封面。';
        return;
      }
      state.selected.delete(input.value);
    }
    document.querySelector('#exportNote').textContent = 'PNG 格式 · 在浏览器本地完成';
    renderStyleList();
    render();
  });
  document.querySelector('#exportButton').addEventListener('click', exportPng);
}

await loadImages();
renderStyleList();
renderAlbumOptions();
render();
bindEvents();
