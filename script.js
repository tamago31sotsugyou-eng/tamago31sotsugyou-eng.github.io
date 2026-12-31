/* =========================================================
   テーマ設定：本ビラの完成後に色を変えるときはここだけ変更
   ========================================================= */
:root {
  --bg: #0d1014;           /* 背景（暗転・水鏡のような濃紺黒） */
  --surface: #14181f;      /* セクション背景 */
  --ink: #f1f2ee;          /* 本文・見出し文字 */
  --muted: #9ba5b3;        /* 日付・注釈 */
  --line: rgba(241, 242, 238, 0.16);
  --accent: #8fb0c4;       /* 差し色（SNSアイコンの青灰・光球トーン） */
  --accent-strong: #a9c6d8;
  --on-accent: #0d1014;    /* 差し色ボタン上の文字色 */
  --font-sans: "Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif;
  --font-serif: "Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif;
  --font-en: "Barlow Condensed", "Helvetica Neue", Arial, sans-serif;
  --header-h: 64px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.8;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

body.is-locked {
  overflow: hidden;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
}

button {
  font: inherit;
  color: inherit;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

section {
  scroll-margin-top: calc(var(--header-h) + 12px);
}

/* 共通レイアウト */
.container {
  width: min(100% - 2.5rem, 1020px);
  margin-inline: auto;
}

.container-narrow {
  width: min(100% - 2.5rem, 760px);
}

.section {
  padding-block: clamp(4.5rem, 9vw, 7rem);
  border-top: 1px solid var(--line);
}

.section-alt {
  background: var(--surface);
}

.section-head {
  margin-bottom: 2.25rem;
}

.section-en {
  margin: 0 0 0.2rem;
  font-family: var(--font-en);
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: var(--accent);
}

.section-ja {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 3.5vw, 2.2rem);
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.3;
}

.section-desc {
  margin: -1.25rem 0 2rem;
  color: var(--muted);
  font-size: 0.9rem;
}

.sub-head {
  margin: 0 0 1.25rem;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid var(--line);
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--accent);
}

.sub-head-gap {
  margin-top: 3.25rem;
}

/* スクロール表示アニメーション */
.js-ready [data-reveal] {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}

.js-ready [data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* 固定ヘッダー */
.site-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 60;
  height: var(--header-h);
  padding-inline: clamp(1.1rem, 3vw, 2rem);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(13, 16, 20, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}

.brand {
  text-decoration: none;
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
  min-width: 0;
}

.brand-group {
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  color: var(--muted);
  white-space: nowrap;
}

.brand-title {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  white-space: nowrap;
}

.menu-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 0.25rem;
  background: none;
  border: none;
  cursor: pointer;
}

.menu-toggle-label {
  font-family: var(--font-en);
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.18em;
}

.menu-toggle-icon {
  position: relative;
  width: 24px;
  height: 10px;
}

.menu-toggle-icon::before,
.menu-toggle-icon::after {
  content: "";
  position: absolute;
  left: 0;
  width: 100%;
  height: 1.5px;
  background: var(--ink);
  transition: transform 0.28s ease, top 0.28s ease, background 0.28s ease;
}

.menu-toggle-icon::before {
  top: 1px;
}

.menu-toggle-icon::after {
  top: 8px;
}

.menu-toggle[aria-expanded="true"] .menu-toggle-icon::before {
  top: 4px;
  transform: rotate(45deg);
  background: var(--accent);
}

.menu-toggle[aria-expanded="true"] .menu-toggle-icon::after {
  top: 4px;
  transform: rotate(-45deg);
  background: var(--accent);
}

/* 全画面開閉メニュー */
.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(13, 16, 20, 0.97);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: calc(var(--header-h) + 2rem) clamp(1.5rem, 6vw, 4rem) 3rem;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;
}

.menu-overlay.is-open {
  opacity: 1;
  visibility: visible;
}

.menu-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.4rem;
}

.menu-list a {
  display: inline-flex;
  align-items: baseline;
  gap: 1rem;
  padding: 0.2rem 0;
  font-family: var(--font-en);
  font-size: clamp(1.65rem, 5vw, 3rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.15;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.menu-list a span {
  font-size: 0.85rem;
  color: var(--accent);
  letter-spacing: 0.16em;
}

.menu-list a:hover {
  color: var(--accent);
  transform: translateX(6px);
}

.menu-note {
  margin: 2rem 0 0;
  font-size: 0.85rem;
  color: var(--muted);
  letter-spacing: 0.06em;
}

/* ヒーロー */
.hero {
  position: relative;
  min-height: 96svh;
  padding-top: calc(var(--header-h) + 2.5rem);
  padding-bottom: 5rem;
  display: flex;
  align-items: center;
  overflow: hidden;
}

/* 光球と卵塔の縦書きモチーフ */
.hero-orb {
  position: absolute;
  top: 12%;
  right: max(4%, calc(50% - 560px));
  width: clamp(220px, 34vw, 440px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 35%, rgba(169, 198, 216, 0.28) 0%, rgba(143, 176, 196, 0.08) 48%, transparent 72%);
  border: 1px solid rgba(143, 176, 196, 0.18);
  pointer-events: none;
}

.hero-vertical {
  position: absolute;
  top: 50%;
  right: max(8%, calc(50% - 460px));
  transform: translateY(-50%);
  writing-mode: vertical-rl;
  font-family: var(--font-serif);
  font-size: clamp(7rem, 15vw, 13rem);
  font-weight: 700;
  letter-spacing: 0.2em;
  line-height: 1;
  color: rgba(143, 176, 196, 0.12);
  user-select: none;
  pointer-events: none;
}

.hero-inner {
  position: relative;
  z-index: 2;
}

.hero-unit {
  margin: 0 0 1.4rem;
  padding-left: 0.85rem;
  border-left: 2px solid var(--accent);
  font-size: 0.86rem;
  letter-spacing: 0.1em;
  line-height: 1.7;
  color: var(--muted);
}

.hero-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(3.4rem, 11vw, 6.8rem);
  font-weight: 700;
  letter-spacing: 0.22em;
  line-height: 1.05;
}

.hero-en {
  margin: 0.5rem 0 0.35rem;
  font-family: var(--font-en);
  font-size: clamp(1rem, 2.2vw, 1.3rem);
  letter-spacing: 0.38em;
  color: var(--accent);
}

.hero-credit {
  margin: 0 0 2rem;
  font-family: var(--font-serif);
  font-size: 1rem;
  letter-spacing: 0.14em;
  color: var(--ink);
}

.hero-lead {
  margin: 0 0 2rem;
  max-width: 34em;
  font-family: var(--font-serif);
  font-size: clamp(0.98rem, 2vw, 1.15rem);
  line-height: 1.95;
  letter-spacing: 0.08em;
  color: #e4e6e2;
}

.hero-meta {
  margin-bottom: 2.25rem;
  font-size: 0.96rem;
  letter-spacing: 0.06em;
}

.hero-meta p {
  margin: 0.2rem 0;
}

.hero-date {
  font-family: var(--font-en);
  font-size: clamp(1.15rem, 2.8vw, 1.45rem);
  font-weight: 700;
  letter-spacing: 0.08em;
}

.hero-date span {
  font-family: var(--font-sans);
  font-size: 0.85em;
  font-weight: 500;
  margin-inline: 0.1em 0.35em;
}

.hero-venue {
  color: var(--muted);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

/* ボタン */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 50px;
  padding: 0.8rem 1.8rem;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background 0.22s ease, color 0.22s ease, border-color 0.22s ease, transform 0.18s ease;
}

.btn:active {
  transform: translateY(1px);
}

.btn-primary {
  background: var(--accent);
  color: var(--on-accent);
}

.btn-primary:hover {
  background: var(--accent-strong);
}

.btn-ghost {
  background: transparent;
  color: var(--ink);
  border-color: rgba(241, 242, 238, 0.42);
}

.btn-ghost:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.btn-block {
  width: 100%;
}

.scroll-cue {
  position: absolute;
  right: clamp(1rem, 3vw, 2rem);
  bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--muted);
  font-family: var(--font-en);
  font-size: 0.72rem;
  letter-spacing: 0.22em;
}

.scroll-line {
  width: 1px;
  height: 44px;
  background: linear-gradient(to bottom, var(--accent), transparent);
}

/* 流れる帯コピー */
.marquee {
  border-top: 1px solid var(--line);
  padding-block: 0.85rem;
  overflow: hidden;
  background: var(--surface);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 32s linear infinite;
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 1.6rem;
  padding-right: 1.6rem;
  flex-shrink: 0;
  font-family: var(--font-serif);
  font-size: 0.9rem;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.marquee-dot {
  color: var(--accent);
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

/* NEWS */
.news-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line);
}

.news-item {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 0.45rem 1.5rem;
  padding-block: 1.1rem;
  border-bottom: 1px solid var(--line);
  align-items: baseline;
}

.news-date {
  font-family: var(--font-en);
  font-size: 0.95rem;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.news-text {
  margin: 0;
  font-size: 0.95rem;
}

.tag-new {
  display: inline-block;
  margin-right: 0.6rem;
  padding: 0.05rem 0.45rem;
  background: var(--accent);
  color: var(--on-accent);
  font-family: var(--font-en);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  vertical-align: 1px;
}

/* あらすじ・劇団紹介 */
.story-lead {
  margin: 0 0 2rem;
  padding-left: 1.25rem;
  border-left: 2px solid var(--accent);
  font-family: var(--font-serif);
  font-size: clamp(1.1rem, 2.5vw, 1.38rem);
  line-height: 1.9;
  letter-spacing: 0.08em;
}

.story-body {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 0.99rem;
  line-height: 2.05;
  letter-spacing: 0.05em;
  color: #dcdfd9;
}

.about-links {
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.about-links .btn {
  min-height: 46px;
  padding: 0.65rem 1.35rem;
  font-size: 0.88rem;
}

/* フライヤー */
.flyer-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: start;
}

.flyer-card {
  margin: 0;
}

.flyer-btn {
  display: block;
  width: 100%;
  padding: 0;
  background: none;
  border: none;
  text-align: left;
  cursor: default;
}

.flyer-btn[aria-disabled="false"] {
  cursor: zoom-in;
}

.flyer-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 210 / 297;
  border: 1px solid var(--line);
  background: var(--surface);
  overflow: hidden;
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.flyer-frame.is-loaded {
  aspect-ratio: auto;
  background: transparent;
}

.flyer-btn[aria-disabled="false"]:hover .flyer-frame {
  border-color: var(--accent);
  transform: translateY(-3px);
}

.flyer-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.35s ease;
}

.flyer-frame.is-loaded .flyer-img {
  position: relative;
  height: auto;
  opacity: 1;
  pointer-events: auto;
}

/* 本ビラ未配置時の仮ビジュアルカード（SNSアイコンの青灰トーン） */
.flyer-placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: clamp(1.5rem, 4vw, 2.5rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  text-align: center;
  background:
    radial-gradient(circle at 50% 44%, rgba(255, 255, 255, 0.2) 0%, transparent 62%),
    #9eb0c2;
  color: #11151b;
  overflow: hidden;
}

.flyer-placeholder.placeholder-back {
  background: linear-gradient(160deg, #1b222c 0%, #10141a 100%);
  color: var(--ink);
}

.placeholder-orb {
  position: absolute;
  top: 22%;
  left: 50%;
  transform: translateX(-50%);
  width: 58%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid rgba(17, 21, 27, 0.2);
}

.placeholder-kicker,
.placeholder-status,
.placeholder-foot {
  position: relative;
  z-index: 1;
  margin: 0;
  letter-spacing: 0.2em;
}

.placeholder-kicker {
  font-family: var(--font-en);
  font-size: 0.85rem;
  font-weight: 700;
  opacity: 0.72;
}

.placeholder-title-vertical {
  position: relative;
  z-index: 1;
  margin: 0;
  writing-mode: vertical-rl;
  font-family: var(--font-serif);
  font-size: clamp(3.6rem, 8vw, 5.2rem);
  font-weight: 700;
  letter-spacing: 0.24em;
  line-height: 1;
}

.placeholder-sub {
  position: relative;
  z-index: 1;
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1rem, 2.2vw, 1.3rem);
  line-height: 1.9;
  letter-spacing: 0.1em;
}

.placeholder-bottom {
  position: relative;
  z-index: 1;
}

.placeholder-status {
  font-family: var(--font-en);
  font-size: 0.95rem;
  font-weight: 700;
  opacity: 0.78;
}

.placeholder-foot {
  margin-top: 0.35rem;
  font-size: 0.76rem;
  letter-spacing: 0.12em;
  opacity: 0.72;
}

.flyer-frame.is-loaded .flyer-placeholder {
  display: none;
}

.flyer-caption {
  margin-top: 0.85rem;
  font-size: 0.88rem;
  color: var(--muted);
  letter-spacing: 0.08em;
}

.flyer-caption span {
  font-family: var(--font-en);
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--ink);
  margin-right: 0.25rem;
}

/* 公演概要リスト */
.info-list {
  margin: 0;
  border-top: 1px solid var(--line);
}

.info-row {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 0.6rem 2rem;
  padding-block: 1.35rem;
  border-bottom: 1px solid var(--line);
}

.info-row dt {
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--accent);
}

.info-row dd {
  margin: 0;
  font-size: 0.96rem;
  min-width: 0;
}

.info-row dd p {
  margin: 0;
}

.text-strong {
  font-weight: 700;
  font-size: 1.04rem;
}

.note-sm {
  margin-top: 0.65rem !important;
  font-size: 0.85rem;
  color: var(--muted);
  line-height: 1.7;
}

.text-link {
  color: var(--ink);
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.text-link:hover {
  color: var(--accent);
}

.table-wrap {
  margin-top: 0.9rem;
  overflow-x: auto;
}

.schedule-table {
  width: 100%;
  max-width: 400px;
  border-collapse: collapse;
  font-size: 0.94rem;
}

.schedule-table th,
.schedule-table td {
  padding: 0.6rem 0.8rem;
  border-bottom: 1px solid var(--line);
  text-align: left;
  white-space: nowrap;
}

.schedule-table th {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.price-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.45rem;
}

.price-list li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 1.25rem;
}

.price-label {
  display: inline-block;
  min-width: 3.5rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ink);
}

.bullet-list {
  margin: 0.75rem 0 0;
  padding-left: 1.2rem;
  display: grid;
  gap: 0.3rem;
}

/* キャスト・スタッフ */
.cast-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 2.5rem;
}

.cast-item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding-block: 0.72rem;
  border-bottom: 1px solid var(--line);
}

.cast-role {
  font-size: 0.9rem;
  color: var(--muted);
  letter-spacing: 0.06em;
}

.cast-role rt {
  font-size: 0.62rem;
  letter-spacing: 0.08em;
}

.cast-name {
  font-family: var(--font-serif);
  font-size: 1.02rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  white-space: nowrap;
}

.staff-grid {
  margin: 0;
  border-top: 1px solid var(--line);
}

.staff-row {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 0.4rem 1.5rem;
  padding-block: 0.85rem;
  border-bottom: 1px solid var(--line);
  align-items: baseline;
}

.staff-row dt {
  font-size: 0.86rem;
  color: var(--muted);
  letter-spacing: 0.1em;
}

.staff-row dd {
  margin: 0;
  font-size: 0.95rem;
  letter-spacing: 0.04em;
}

/* チケット・予約枠 */
.ticket-card {
  padding: clamp(1.75rem, 4vw, 2.75rem);
  border: 1px solid var(--line);
  border-top: 3px solid var(--accent);
  background: var(--bg);
}

.ticket-status {
  margin: 0 0 0.75rem;
  font-family: var(--font-serif);
  font-size: clamp(1.1rem, 2.5vw, 1.32rem);
  font-weight: 700;
  letter-spacing: 0.06em;
}

.ticket-copy {
  margin: 0 0 1.75rem;
  font-size: 0.9rem;
  color: var(--muted);
}

/* SNS & お問い合わせ */
.sns-grid {
  display: grid;
  gap: 0.9rem;
}

.sns-card {
  display: grid;
  grid-template-columns: 24px 1fr auto;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 1.25rem;
  border: 1px solid var(--line);
  background: var(--bg);
  text-decoration: none;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.sns-card:hover {
  border-color: var(--accent);
  transform: translateX(4px);
}

.sns-icon {
  width: 22px;
  height: 22px;
  color: var(--ink);
}

.sns-name {
  display: block;
  font-weight: 700;
  font-size: 0.96rem;
  letter-spacing: 0.04em;
}

.sns-handle {
  display: block;
  font-size: 0.84rem;
  color: var(--muted);
}

.sns-arrow {
  color: var(--accent);
  font-size: 1.05rem;
}

.contact-box {
  margin-top: 2.25rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  align-items: baseline;
}

.contact-box p {
  margin: 0;
}

.contact-label {
  font-size: 0.86rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--muted);
}

.share-row {
  margin-top: 2rem;
}

/* フッター */
.site-footer {
  border-top: 1px solid var(--line);
  padding-block: 2.5rem 3rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.25rem;
}

.footer-credit,
.footer-copy {
  margin: 0;
  font-size: 0.83rem;
  color: var(--muted);
  letter-spacing: 0.05em;
}

.page-top {
  font-family: var(--font-en);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-decoration: none;
  color: var(--ink);
}

.page-top:hover {
  color: var(--accent);
}

/* ライトボックス */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 80;
  background: rgba(6, 8, 11, 0.94);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3.5rem 1rem 1.5rem;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.25s ease, visibility 0.25s ease;
}

.lightbox.is-open {
  opacity: 1;
  visibility: visible;
}

.lightbox-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.5rem 0.9rem;
  border: 1px solid rgba(241, 242, 238, 0.45);
  background: rgba(13, 16, 20, 0.85);
  font-family: var(--font-en);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  cursor: pointer;
}

.lightbox-close:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.lightbox-content {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  max-width: 94vw;
  max-height: 86vh;
}

.lightbox-img {
  max-width: 94vw;
  max-height: 78vh;
  width: auto;
  height: auto;
  object-fit: contain;
}

.lightbox-caption {
  font-size: 0.85rem;
  color: var(--muted);
  letter-spacing: 0.08em;
}

/* トースト通知 */
.toast {
  position: fixed;
  left: 50%;
  bottom: 1.5rem;
  z-index: 90;
  padding: 0.65rem 1.2rem;
  background: var(--ink);
  color: var(--bg);
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  transform: translate(-50%, 16px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.toast.is-show {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* モバイル対応 */
@media (max-width: 720px) {
  .brand-group {
    display: none;
  }

  .hero-vertical {
    right: -0.5rem;
    font-size: 6.5rem;
    opacity: 0.7;
  }

  .hero-orb {
    right: -4rem;
    width: 240px;
  }

  .flyer-grid,
  .cast-grid {
    grid-template-columns: 1fr;
  }

  .news-item,
  .info-row,
  .staff-row {
    grid-template-columns: 1fr;
  }

  .hero-actions .btn,
  .about-links .btn {
    width: 100%;
  }

  .scroll-cue {
    display: none;
  }
}

/* 動きを抑える端末設定への配慮 */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .marquee-track {
    animation: none;
  }

  .js-ready [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

