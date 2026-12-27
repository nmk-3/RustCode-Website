const japanese = {
  "RustCode — A lightweight code editor built with Rust": "RustCode — Rust製の軽量コードエディター",
  "Edit, run and review code in one window on Windows, macOS and Linux.": "Windows・macOS・Linux対応。コードの編集から実行、Gitの差分確認まで。",
  "Skip to content": "本文へ移動",
  "Main": "メイン",
  "Features": "主な機能",
  "Plugins": "プラグイン",
  "Download": "ダウンロード",
  "Docs": "ドキュメント",
  "日本語": "日本語",
  "A lightweight code editor built with Rust": "Rust製の軽量コードエディター",
  "Open the editor screenshot at full size": "編集画面を原寸で開く",
  "Editing main.rs in RustCode": "RustCodeの日本語画面でmain.rsを編集中",
  "Language packs": "公式言語パック",
  "Plugin guide": "開発ガイド",
  "Download RustCode": "RustCode をダウンロード",
  "Installer": "インストーラー",
  "Portable ZIP": "ポータブル ZIP",
  "macOS 14 or later · Apple Silicon only": "macOS 14 以降 · Apple Silicon 専用",
  "Verify your download and launch RustCode": "ファイルの検証と初回起動について",
  "Compare the SHA-256 hash of your download with the corresponding .sha256 file on the": "ダウンロードしたファイルの SHA-256 を、",
  "release page": "リリースページ",
  ". In Windows PowerShell, use": "の同名の .sha256 ファイルと照合してください。Windows は PowerShell の",
  ". On macOS, use": "、macOS は",
  ". On Linux, use": "、Linux は",
  "to check the hash.": "を使えます。",
  "Windows builds are unsigned and macOS builds are not notarized, so you may see a warning at launch. Linux builds target Ubuntu Desktop 24.04 and Debian 13 with glibc 2.39 or later. See the": "Windows 版は未署名、macOS 版は未公証のため、起動時に警告が出る場合があります。Linux 版は Ubuntu Desktop 24.04 / Debian 13（glibc 2.39 以上）向けです。詳しくは",
  "installation guide": "インストール手順",
  "for details.": "をご覧ください。",
  "All releases": "すべてのリリース",
  "Report an issue": "不具合を報告",
  "Language": "言語",
  "Dark mode": "ダークモード",
  "Documentation": "ドキュメント",
  "Split editing": "分割編集",
  "Keep a function open next to its callers, or preview Markdown alongside the source.": "関数の定義と呼び出し元を左右に並べたり、Markdown の原稿とプレビューを見比べたりできます。",
  "Terminal": "ターミナル",
  "Git": "Git",
  "v0.3.4 · MIT License": "v0.3.4 · MIT ライセンス",
  "x86-64 · tar.xz": "x86-64 · tar.xz",
  "Build your project and run tests alongside your code using PowerShell on Windows or your usual shell on macOS and Linux.": "コードを開いたままビルドやテストを実行できます。Windows では PowerShell、macOS と Linux では普段のシェルを使えます。",
  "Review a diff, stage a file or a single hunk, and commit your changes without leaving the editor.": "差分を見比べ、変更のまとまりごとにステージして、必要な部分だけをコミットできます。",
  "Code completion": "コード補完",
  "Get suggestions as you type, see errors and jump to definitions. These features require a separate language server for the language you use.": "入力中の候補やエラーを確認し、関数の定義に移動できます。利用する言語に対応した言語サーバーを別途インストールしてください。",
  "Extend the editor with custom commands and color themes, or write your own plugin.": "プラグインでコマンドや配色テーマを追加できます。自分でプラグインを作ることもできます。",
  "Nine language packs come with RustCode and can be updated independently of the editor.": "日本語を含む9言語の公式パックを同梱しています。言語パックは本体とは別に更新できます。"
};
const screenLink = document.querySelector('figure > a');
const shot = screenLink.querySelector('img');
const menu = document.querySelector('select');
const theme = document.querySelector('.tools button');
const scheme = document.querySelector('meta[name=color-scheme]');
function save(key,value) {
  try { localStorage.setItem(key,value); } catch {}
}
function setTheme(dark) {
  scheme.content = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
}
setTheme(scheme.content === 'dark');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let changingTheme;
let requestedDark = scheme.content === 'dark';

theme.addEventListener('click', () => {
  requestedDark = !requestedDark;
  save('rc-theme', requestedDark ? 'dark' : 'light');
  const apply = () => setTheme(requestedDark);
  if (changingTheme || reduceMotion.matches || !document.startViewTransition) {
    changingTheme?.skipTransition();
    apply();
    return;
  }

  // Use the control center for mouse, touch and keyboard activation.
  const box = theme.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.ceil(Math.hypot(
    Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)
  )) + 2;
  const root = document.documentElement;
  root.style.setProperty('--theme-origin', x + 'px ' + y + 'px');
  root.style.setProperty('--theme-radius', radius + 'px');
  try {
    const transition = document.startViewTransition(apply);
    changingTheme = transition;
    transition.ready.catch(() => {}); // Skips are expected on resize or repeat clicks.
    transition.finished.then(() => { changingTheme = undefined; });
  } catch {
    apply();
  }
});

// Some engines send clicks on the transition snapshot to the root.
document.documentElement.addEventListener('click', event => {
  if (!changingTheme || event.target !== document.documentElement) return;
  const rect = theme.getBoundingClientRect();
  if (event.clientX >= rect.left && event.clientX <= rect.right &&
      event.clientY >= rect.top && event.clientY <= rect.bottom) theme.click();
});

const updates = [];
const description = document.querySelector('meta[name="description"]');
const englishDescription = description.content;
updates.push(ja => { description.content = ja ? description.dataset.ja : englishDescription; });
function register(text, apply) {
  if (!Object.hasOwn(japanese,text.trim())) return;
  updates.push(ja => apply(ja ? japanese[text.trim()] : text));
}
const walker = document.createTreeWalker(document,NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  register(node.data, text => { node.data = text; });
}
for (const element of document.querySelectorAll('[alt],[aria-label],[data-alt],meta[content]')) {
  for (const key of ['alt','aria-label','data-alt','content']) {
    if (element.hasAttribute(key)) register(element.getAttribute(key),text=>element.setAttribute(key,text));
  }
}
function setLanguage(code) {
  const ja = code === 'ja';
  menu.value = document.documentElement.lang = ja ? 'ja' : 'en';
  updates.forEach(update => update(ja));
  for (const link of document.querySelectorAll('a[href*="/README"],a[href*="/PLUGINS"]')) {
    link.href = link.href.replace(/(README|PLUGINS)(\.ja)?\.md$/,ja ? '$1.ja.md' : '$1.md');
  }
  screenLink.href = shot.src = ja ? '02-editor.png' : 'editor-en.png';
}
menu.addEventListener('change', () => {
  setLanguage(menu.value);
  save('rc-language',menu.value);
});
let initial = 'en';
try { initial = localStorage.getItem('rc-language') || initial; } catch {}
setLanguage(initial);
theme.hidden = menu.parentElement.hidden = false;


const header = document.querySelector('header');
let headerHeight = header.offsetHeight;
new ResizeObserver(() => {
  headerHeight = header.offsetHeight;
  document.documentElement.style.setProperty('--header-height',headerHeight+'px');
}).observe(header);

// Ignore small changes of direction and elastic overscroll at either end.
let pivot = Math.max(0, scrollY);
function updateHeader() {
  const y = Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
  header.classList.toggle('raised',y>1);
  if (y <= headerHeight || y < pivot-6 || header.matches(':has(:focus-visible)') ||
      (CSS.supports('selector(:open)') && menu.matches(':open'))) {
    header.classList.remove('away');
    pivot = y;
  } else if (y > pivot+12) {
    header.classList.add('away');
    pivot = y;
  } else if (header.classList.contains('away')) {
    pivot = Math.max(pivot,y);
  } else {
    pivot = Math.min(pivot,y);
  }
}
header.addEventListener('focusin', () => header.classList.remove('away'));
window.addEventListener('scroll',updateHeader,{passive:true});
window.addEventListener('pageshow',updateHeader);
updateHeader();

// The spotlight updates only when a fine pointer moves over the page.
const dots = document.querySelector('.page-dots');
const interactiveDots = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let dotFrame = 0;
let dotPointer = null;

function hideDots() {
  if (dotFrame) cancelAnimationFrame(dotFrame);
  dotFrame = 0;
  dotPointer = null;
  dots.classList.remove('is-active');
}

window.addEventListener('pointermove', event => {
  if (!interactiveDots.matches || event.pointerType !== 'mouse') { hideDots(); return; }
  dotPointer = [event.clientX, event.clientY];
  if (dotFrame) return;
  dotFrame = requestAnimationFrame(() => {
    dotFrame = 0;
    if (!dotPointer) return;
    const rect = dots.getBoundingClientRect();
    const x = dotPointer[0] - rect.left;
    const y = dotPointer[1] - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) { hideDots(); return; }
    dots.style.setProperty('--grid-x', x + 'px');
    dots.style.setProperty('--grid-y', y + 'px');
    dots.classList.add('is-active');
  });
}, { passive: true });
document.documentElement.addEventListener('pointerleave', hideDots);
window.addEventListener('blur', hideDots);
interactiveDots.addEventListener('change', hideDots);
