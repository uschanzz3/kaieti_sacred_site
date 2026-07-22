# 『輪廻の檻で口づけを』公式風Webサイト

神聖さと神秘性を軸に、中世ヨーロッパ、薔薇、短剣、水鏡をモチーフとして制作したレスポンシブWebサイトです。

パソコン、タブレット、スマートフォンで自動的にレイアウトが変わります。

## 重要：画像について

提供された画像は画像データそのものを加工していません。

サイト上ではCSSの以下の機能だけを使用しています。

- `width` / `height` による表示サイズ変更
- `object-fit: cover` による表示枠への収め方
- `object-position` によるトリミング位置の変更
- CSSの影、透明度、彩度などブラウザ上の表示効果

元画像ファイルはそのまま `assets/images/` にコピーされています。立ち絵以外は、CSSで薔薇・短剣・水鏡を意識した額縁や紋章を重ねています。各画像はサイト内で一度だけ使用しています。

---

## フォルダ構成

```text
kaieti_sacred_site/
├─ index.html
├─ README.md
├─ 編集ガイド.txt
└─ assets/
   ├─ css/
   │  └─ style.css
   ├─ js/
   │  └─ main.js
   └─ images/
      ├─ esteban-standing.png
      ├─ kairos-standing.png
      ├─ key-visual.png
      ├─ kaieti-izea.png
      ├─ kairos-relation.jpg
      └─ esteban-relation.jpg
```

### index.html

画面に表示される文章、見出し、プロフィール、ストーリー、画像の並び順が入っています。

文章の編集は、基本的にこのファイルだけで行えます。

### assets/css/style.css

色、余白、フォント、画像の表示サイズ、トリミング位置、スマホ対応、アニメーションの見た目が入っています。

### assets/js/main.js

読み込み画面、スマホメニュー、スクロール表示、用語の開閉、キャラクター切り替え、水鏡の波紋などが入っています。

---

## 開き方

1. ZIPファイルを展開します。
2. 展開したフォルダ内の `index.html` をダブルクリックします。
3. Chrome、Edge、Safariなどで表示されます。

Google Fontsを使用しているため、インターネット接続中は指定した高級感のあるフォントが表示されます。

オフライン時は、端末の明朝体へ自動的に切り替わります。

---

# 文章を変更する場所

Visual Studio Codeで `index.html` を開き、`Ctrl + F` で `EDIT POINT` を検索してください。

次の項目へすぐ移動できます。

- `EDIT POINT 01`：作品タイトル、キャッチコピー、更新情報
- `EDIT POINT 02`：世界観
- `EDIT POINT 03`：用語
- `EDIT POINT 04`：宗教観
- `EDIT POINT 05`：ストーリー
- `EDIT POINT 06`：キャラクター
- `EDIT POINT 07`：関係性

## 作品タイトル

```html
<h1 class="hero__title reveal">
  <span>輪廻の檻で</span>
  <span>口づけを</span>
</h1>
```

一行目と二行目を変更します。

一行にしたい場合は、次のように書けます。

```html
<h1 class="hero__title reveal">
  <span>新しい作品タイトル</span>
</h1>
```

## キャッチコピー

```html
<p class="hero__copy reveal">
  彼らには忘却の恩寵が与えられた。<br>
  それでも魂は、愛した名を忘れなかった。
</p>
```

`<br>` は改行です。

## 更新情報

```html
<time datetime="2026-07-22">2026.07.22</time>
<span>公式風スペシャルサイトを公開しました</span>
```

見た目の日付だけでなく、`datetime`も `YYYY-MM-DD` 形式で変更してください。

例：

```html
<time datetime="2027-04-08">2027.04.08</time>
```

---

# 世界観カードを追加する方法

一つのカードは次のまとまりです。

```html
<article class="ability-card ability-card--holy reveal">
  ...
</article>
```

`<article>` から `</article>` までコピーして、見出しと本文を変更してください。

使用できる色分け：

```html
ability-card--holy
ability-card--magic
ability-card--human
```

---

# 用語を追加する方法

一つの用語は次のまとまりです。

```html
<article class="accordion__item reveal">
  <button class="accordion__trigger" type="button" aria-expanded="false">
    <span>06</span>
    <b>新しい用語</b>
    <small>ENGLISH NAME</small>
    <i></i>
  </button>
  <div class="accordion__panel" hidden>
    <div>
      <p>ここに説明文を入れます。</p>
    </div>
  </div>
</article>
```

最初から開いた状態にしたい場合：

1. `aria-expanded="false"` を `aria-expanded="true"` に変更
2. `<div class="accordion__panel" hidden>` の `hidden` を削除

---

# ストーリーの章を追加する方法

一章分は次のまとまりです。

```html
<article class="timeline__item reveal">
  <div class="timeline__meta">
    <span>CHAPTER IV</span>
    <b>24 / 28</b>
    <small>章の補足</small>
  </div>
  <div class="timeline__node" aria-hidden="true"><i></i></div>
  <div class="timeline__content">
    <p>章のテーマ</p>
    <h3>章タイトル</h3>
    <p>あらすじを入れます。</p>
  </div>
</article>
```

このまとまりを、タイムライン内の好きな位置へ追加します。

---

# キャラクター文章を変更する方法

カイロスは次のIDです。

```html
id="character-kairos"
```

エステバン：

```html
id="character-esteban"
```

アイゼア：

```html
id="character-izea"
```

プロフィールは次の形式です。

```html
<dl class="profile">
  <div><dt>年齢</dt><dd>20歳</dd></div>
  <div><dt>身長</dt><dd>180cm</dd></div>
</dl>
```

項目を増やす場合：

```html
<div><dt>項目名</dt><dd>内容</dd></div>
```

をコピーします。

---

# 画像を変更する方法

画像は `assets/images/` に入っています。

## 立ち絵

カイロス：

```html
<img src="assets/images/kairos-standing.png" ...>
```

エステバン：

```html
<img src="assets/images/esteban-standing.png" ...>
```

同じファイル名で画像を上書きすると、HTMLを書き換えずに交換できます。

## 関係性の二枚組画像

「同じ時間を過ごすことが、二人にとっての愛の証明。」では、次の二枚を一度ずつ使用しています。

```html
assets/images/kairos-relation.jpg
assets/images/esteban-relation.jpg
```

画像はCSSでアーチ型の額縁へ収めています。元画像データ自体は変更していません。

推奨：

- 背景透過PNG
- 全身立ち絵
- 縦長
- キャラクターの周囲に透明余白があるもの

## キャラクター紹介内の立ち絵サイズ

`assets/css/style.css` で次を検索します。

```css
.character-panel__visual img
```

現在は次の指定です。

```css
height: 100%;
```

少し小さくする例：

```css
height: 90%;
```

大きく見せる例：

```css
height: 108%;
```

## トリミング位置

通常の一枚絵は次のように調整します。

```css
object-position: 50% 30%;
```

- 最初の数字：左右位置
- 二番目の数字：上下位置

上部を見せたい例：

```css
object-position: 50% 10%;
```

下部を見せたい例：

```css
object-position: 50% 80%;
```

---

# 色を変更する方法

`style.css` の最初に全体の色をまとめています。

```css
:root {
  --night: #071018;
  --ivory: #f6f1e8;
  --gold: #b89a62;
  --blue: #5f8fa8;
  --red: #7d2333;
}
```

- `--night`：紺黒の背景
- `--ivory`：紙、白い背景
- `--gold`：額縁、装飾
- `--blue`：水、エステバン、聖力
- `--red`：薔薇、カイロス、魔力

---

# フォント

使用フォント：

- `Cinzel`：英字の見出し、番号、公式サイト風ラベル
- `Cormorant Garamond`：英語タイトル、数字、装飾的な文章
- `Noto Serif JP`：日本語本文と見出し

CSSでは次の変数です。

```css
--font-serif
--font-display
--font-roman
```

---

# アニメーションの説明

## 読み込み画面

`main.js`：

```javascript
window.setTimeout(() => {
  preloader?.classList.add("is-hidden");
}, 1200);
```

`1200` は1.2秒です。

## スクロール表示

HTMLで `reveal` が付いた要素が、画面内に入ると表示されます。

```html
class="reveal"
```

## 薔薇の花弁

JavaScriptで自動生成しています。

```javascript
const count = window.innerWidth < 600 ? 9 : 18;
```

数を減らす場合は `9` と `18` を小さくします。

## 水鏡の波紋

用語欄の丸い水鏡をクリックすると、波紋が広がります。

## キャラクタータブ

KAIROS、ESTEBAN、IZEAを押すと人物紹介が切り替わります。

左右矢印キーでも切り替えできます。

## アイゼアの紋章

アイゼア紹介では人物画像を使わず、HTML内のSVGとCSSアニメーションで水の精霊王を表しています。
元画像は使用していないため、色や線の太さは `style.css` の `.izea-sigil` から調整できます。

---

# 世界観PVへ動画を入れる方法

現在は説明用の仮画面です。

`index.html` で次を検索します。

```html
<div class="trailer-placeholder">
```

YouTubeを埋め込む例：

```html
<div class="video-wrapper">
  <iframe
    src="https://www.youtube.com/embed/動画ID"
    title="世界観PV"
    allowfullscreen>
  </iframe>
</div>
```

CSSへ追加：

```css
.video-wrapper {
  position: relative;
  aspect-ratio: 16 / 9;
}

.video-wrapper iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
```

MP4ファイルを使う例：

```html
<video controls playsinline poster="assets/images/key-visual.png">
  <source src="assets/video/trailer.mp4" type="video/mp4">
</video>
```

---

# スマートフォン対応

次の画面幅でレイアウトが切り替わります。

```css
@media (max-width: 850px)
```

タブレット・スマートフォン向けです。

```css
@media (max-width: 540px)
```

小型スマートフォン向けです。

主な変更：

- ナビゲーションをハンバーガーメニューへ変更
- メインビジュアルを上下構成へ変更
- 三列カードを一列へ変更
- キャラクター紹介を上下へ変更
- ストーリー年表を縦線形式へ変更
- 関係性の二枚組画像をスマートフォン向け比率へ変更

---

# 公開前の確認

- 作者名とコピーライトを変更したか
- 誤字脱字がないか
- スマホ実機で読めるか
- 画像の掲載許可や利用条件に問題がないか
- SNSリンクを追加する場合、URLが正しいか
- 仮の更新日を変更したか

---

# 参照内容

指定されたLit.Linkページは外部からの直接取得が制限される場合があるため、検索結果で確認できた作品名・人物名と、会話内で共有された詳細設定をもとに文章を再構成しています。

公開前に、元のLit.Link本文と照合し、語句や年齢表記を最終確認してください。
