# ゆらり旅（ポートフォリオ用デモサイト）

「週末、ちょっとひと休み。」を合言葉に、地名ではなく「したいこと」と今の気分から、
日本国内の里山・温泉・森・川・高原・ローカル線などの穴場を探して、
紹介・提案から予約デモまで進める旅行サイトの仮公開版です。

- ターゲット：都会で疲れた20〜30代のひとり旅・ふたり旅
- 主軸はリラックス。おしゃれすぎず、英語装飾は原則なし、日本語主役
- 掲載スポットはすべて**架空のモデル**です。実在の宿・事業者ではありません
- 予約画面はデモです。実際の予約・決済は行われず、入力内容が外部に送信されることもありません

## ファイル構成

| ファイル | 役割 |
|---|---|
| `index.html` | 全画面の骨組み（トップの静的セクション、モデルコース本文など） |
| `styles.css` | デザイン全体。色・フォントは冒頭の `:root` 変数に集約 |
| `app.js` | スポットデータ、検索・絞り込み、画面切替、お気に入り、予約デモ |
| `images/` | 写真素材（フリー素材をダウンロードして保存） |

静的サイトなので、GitHub Pages にそのまま置けます。ビルドは不要です。

## サイト構成（6画面）

URLハッシュで画面を切り替えます（`#/`, `#/search`, `#/spot/<id>`, `#/course`, `#/favorites`, `#/booking`）。

1. **トップ** `#/`
   - ヘッダー（ロゴ「ゆらり旅」、旅先を探す／週末モデルコース／お気に入り）
   - ヒーロー：画面いっぱいに近い里山の背景写真＋コピー＋検索パネル
     （PCは写真下部に検索パネルを重ね、スマホは写真直下に配置）
   - 気分・したいこと（大きな写真カード4枚。押すとその条件で検索へ）
   - おすすめの穴場スポット（独自指標の高い順に5件、1件目は横長カード）
   - 週末モデルコース誘導（全面背景写真＋半透明パネル）
   - 季節のおすすめ（春夏秋冬の大きな写真カード。押すと季節条件で検索へ）
   - フッター（デモ表記・写真クレジット）
2. **旅先を探す** `#/search`
   - 大きな背景写真の見出し、検索フォーム、並び替え、結果一覧、結果なし表示と条件リセット
3. **スポット詳細** `#/spot/<id>`
   - 大きな写真を背景にした冒頭、基本情報、できること、独自指標4つ、
     過ごし方の時間軸、選べるプラン、空き状況の目安（今後14日間のモック）、予約導線
4. **週末モデルコース** `#/course`
   - 大きな背景写真の見出し、写真を横に固定した1泊2日の時間軸、近い旅先への導線
5. **お気に入り** `#/favorites`
   - localStorage に保存したスポット一覧と、予約デモの履歴
6. **予約デモ** `#/booking`
   - 4ステップ（日程・人数 → プラン → 入力 → 確認・完了）、合計料金の自動計算、
     入力チェック、デモ用予約番号の発行、localStorage への保存

スマホでは下部固定ナビ（ホーム・旅を探す・コース・お気に入り）を表示し、
予約画面では非表示にします。

## 検索・予約の流れ

### 検索

- 初期表示の条件：今の気分（任意・1つ）、したいこと（複数選択）、日数、予算（1人あたり）
  - したいこと：焚き火・星空・温泉・ハイキング・川遊び・古民家カフェ・農業体験・
    サイクリング・田舎ごはん・何もしない
- 詳細条件（開閉式）：日程、人数、季節、場所タイプ（森・山・水辺・里山）
- 絞り込みは「選んだ条件をすべて満たす」方式です
- 並び替え：おすすめ順（独自指標の合計）・静けさ順・人の少なさ順・料金が安い順
- 日程・人数は絞り込みには使わず、予約デモへ引き継ぎます
  （空き状況は詳細ページのモックカレンダーで確認する設計です）

### 独自指標

静けさ・緑の濃さ・人の少なさ・非日常度（各100点満点）。
カードでは静けさと非日常度の2つだけ、詳細では4つ全部と説明を表示します。
実測値ではなく、編集部によるデモ用のモデル評価である旨を明記しています。

### 予約デモ

1. 日程・人数・日数（過去の日付はエラー）
2. プラン選択（スポットごとに2種）
3. 予約者情報（名前必須、メールアドレス形式チェック。外部送信なし）
4. 確認・完了（デモ用予約番号 `YR-YYYYMMDD-XXXX` を発行）

合計料金 ＝ プラン料金（1人）× 人数 × 泊数換算（日帰り・1泊2日は1、2泊以上は2）。
予約内容は localStorage（キー `yurariReservations`）に保存され、お気に入りページで確認できます。
お気に入りは localStorage（キー `yurariFavorites`）に保存されます。

## デザイン

### 色（`styles.css` の `:root`）

| 変数 | 色 | 用途 |
|---|---|---|
| `--ivory` | 生成り `#F5F3EC` | 背景 |
| `--forest` | 深い緑 `#344C3D` | ボタン・主要見出し |
| `--sage` | やわらかい緑 `#84947B` | 装飾・グラフィック |
| `--deep-sage` | Deep Sage `#586B52` | 補助見出し・ラベル等の文字 |
| `--sand` | 砂色 `#C6B79E` | 境界線・装飾背景（文字には使わない） |
| `--terra` | 素焼き色 `#C98265` | 小さなアクセント面 |
| `--deep-terra` | Deep Terracotta `#9B573F` | アクセント文字・リンク |
| `--ink` | 濃い墨色 `#292D28` | 本文 |

明るい色（砂色・やわらかい緑・素焼き色）は小さい文字に使わず、
文字用には濃い色（深い緑・Deep Sage・Deep Terracotta・濃い墨色）を使っています。

### フォント

- 見出し：Shippori Mincho（しっぽり明朝）
- 本文・UI：Noto Sans JP
- Google Fonts から読み込み。英語装飾フォントは使っていません

### 写真の使い方

イメージが掴めるよう、写真を大きく使うことを優先しています。

- ヒーローは画面いっぱいに近い背景写真＋ゆっくりしたズーム演出
- モデルコース誘導・下層ページ見出し・スポット詳細冒頭も全面背景写真
- 気分カード・季節カード・スポットカードの写真も大きく見せ、
  おすすめ1件目と気分1枚目は横長にして変化を付けています
- 文字は薄いグラデーションや半透明パネルで支え、読みやすさを確保
- 演出はフェードインとホバー程度。`prefers-reduced-motion` に対応

## データの持ち方

スポットデータは `app.js` 冒頭の `SPOTS` 配列（9件の架空モデル）に集約しています。
各スポットは次の項目を持ちます。

- `id` / `name` / `area`（地域イメージ）/ `type`（森・山・水辺・里山）
- `catch` / `desc`（紹介文）
- `activities`（できること）/ `moods`（向いている気分）
- `seasons`（おすすめの季節）/ `days`（日数の目安）
- `price`（1人あたり目安料金）/ `image` / `alt`
- `metrics`（静けさ・緑の濃さ・人の少なさ・非日常度）
- `timeline`（過ごし方の時間軸）/ `plans`（プラン2種）

スポットを増やす場合は、`SPOTS` に同じ形のオブジェクトを追加するだけで、
検索・詳細・予約に自動で反映されます。

## 後から個人デザインに差し替える際に触る場所

ユーザーが個人で作るデザインに沿って制作し直す場合は、主に次を触ります。

1. **色**：`styles.css` 冒頭 `:root` の色変数。ここを変えると全体の色味が変わります
2. **フォント**：`index.html` の Google Fonts 読み込みと、`:root` の
   `--font-head` / `--font-body`
3. **レイアウト用クラス**：
   - ヒーロー：`.hero` / `.hero-photo` / `.hero-copy` / `.search-panel-wrap`
   - 検索パネル：`.search-panel` / `.chip`（選択チップ）
   - カード：`.spot-card` / `.mood-card` / `.season-card`
   - 全面背景セクション：`.course-teaser` / `.page-hero` / `.detail-hero`
   - 詳細・予約：`.detail-layout` / `.booking-layout` / `.summary-card`
   - スマホ下部ナビ：`.bottom-nav`（表示切替は `@media (max-width:640px)` 内）
4. **画像**：`images/` のファイルを差し替え、`app.js` の `SPOTS` / `MOOD_CARDS` /
   `SEASON_CARDS` の `image` と、`index.html` の背景写真の `src` を合わせます
5. **文言**：トップの静的文言は `index.html`、スポット紹介文は `app.js` の `SPOTS`

構造（6画面・検索条件・予約ステップ）とデータの形はそのまま使えるよう分けてあるので、
見た目だけの差し替えがしやすい構成にしています。

## 写真の出典

フリー素材（Unsplash / Pexels 由来を中心に）をダウンロードして `images/` に保存しています。
公開前に、各素材の利用条件を改めて確認してください。

| ファイル | 内容 | 出典ページ |
|---|---|---|
| `hero-satoyama.jpg` | 棚田と集落、山並み | https://maxnoragami.github.io/japonia/Miyazaki.html |
| `onsen2.jpg` | 森に囲まれた露天風呂 | https://ameblo.jp/kimagure-buraritabi/entry-12967767419.html |
| `kominka.webp` | 田んぼと山に囲まれた古民家 | https://washinai.com/en/business/local-living/ |
| `river-unsplash.jpg` | 山々に囲まれた清流（Unsplash: ryutoizumi33） | https://blog.japanwondertravel.com/the-most-beautiful-places-in-japan-21161 |
| `stars-unsplash.jpg` | 天の川とテント（Unsplash: Pars Sahin） | https://www.diogenes.ch/leser/blog/2026/12/buchempfehlungen-zu-weihnachten.html |
| `onsen-unsplash.jpg` | 湯気の立つ露天風呂（Unsplash: Kouji Tsuru） | https://ritacoco.com/2026/09/05/650/ |
| `cycling.jpg` | 田んぼ道の自転車 | https://olive-therapy.jimdofree.com/ |
| `farm-unsplash.jpg` | 野菜畑（Unsplash: Amandine L） | https://www.goasia.it/tag/ohara/ |
| `train-pexels.jpg` | 山あいの駅と黄色い列車（Pexels） | https://www.pexels.com/ |
| `snow-unsplash.jpg` | 雪の集落（Unsplash: Hyungman Jeon） | https://www.pointhacks.com.au/guides/japan/weather-by-month/ |
| `cherry.webp` | 桜並木と川 | https://japanroyalservice.com/blog/kawazu-cherry-blossoms-luxury-guide |
| `autumn-pexels.webp` | 紅葉に囲まれた集落（Pexels） | https://www.pexels.com/ |
| `highland.jpg` | 花の咲く高原 | https://www.jeepe.jp/id/articles/mount-hiuchi-2657 |

※ 出典ページのURLは素材取得時に確認したものです。Unsplash / Pexels の素材は
各サービスのライセンス条件に従ってください。それ以外の素材は、公開前に
権利関係の再確認をおすすめします。

## ローカルでの確認方法

```sh
cd yurari-tabi
python3 -m http.server 8000
# ブラウザで http://localhost:8000/ を開く
```

`index.html` を直接開いても動作しますが、フォント読み込みのため
ローカルサーバー経由を推奨します。
