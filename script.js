const loveButton = document.querySelector("#loveButton");
const loveCount = document.querySelector("#loveCount");
const commentButton = document.querySelector("#commentButton");
const sophiaComment = document.querySelector("#sophiaComment");
const memoryGrid = document.querySelector("#memoryGrid");

const storageKey = "sophia-love-count";
const comments = [
  "なでなでしてもいいよ。たぶん。",
  "玄関まで来たから、ほめて。",
  "この白ふわは天然ものです。",
  "ちょこんとしてるだけで忙しい。",
  "おもちゃはわたしのものです。",
  "机の下から見守っています。",
];

const memoryCaptions = [
  "まんまる瞳、真正面",
  "ふわふわベッドの姫",
  "白ラグに溶ける日",
  "おもちゃ捕獲、どやっ",
  "机下パトロール中",
  "玄関からひょこっ",
  "おうち時間の主役",
  "こちらを見ています",
  "まだ見ています",
  "ふわふわ充電完了",
  "ゆるい午後の顔",
  "安心ポジション",
  "白ふわ大接近",
  "今日も小さな祝日",
  "やさしい視線",
  "ベッドで待機中",
  "眠たげプリンセス",
  "首かしげ気味",
  "見守り係",
  "かわいいが渋滞",
  "おすましショット",
  "ふわっと登場",
  "おでかけ前の顔",
  "小さな存在感",
  "写真慣れしている",
  "目線いただきました",
  "名場面の予感",
  "ぬいぐるみ疑惑",
  "家の中心",
  "スマホの中のソフィア",
  "スクショでも可愛い",
];

function getStoredLove() {
  try {
    return Number(localStorage.getItem(storageKey) || "0");
  } catch {
    return 0;
  }
}

function setStoredLove(value) {
  try {
    localStorage.setItem(storageKey, String(value));
  } catch {
    // Local file previews can run without storage access.
  }
}

function popHeart() {
  const heart = document.createElement("span");
  heart.className = "heart-pop";
  heart.textContent = "♡";
  loveButton.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

function renderMemories() {
  const html = memoryCaptions
    .map((caption, index) => {
      const number = String(index + 1).padStart(2, "0");
      return `
        <figure class="memory-card">
          <img
            src="./assets/sophia-${number}.jpg"
            alt="ソフィアの追加写真 ${number}"
            loading="lazy"
          />
          <figcaption><span>SOPHIA ${number}</span>${caption}</figcaption>
        </figure>
      `;
    })
    .join("");

  memoryGrid.innerHTML = html;
}

let count = getStoredLove();
let commentIndex = 0;
loveCount.textContent = String(count);

loveButton.addEventListener("click", () => {
  count += 1;
  loveCount.textContent = String(count);
  setStoredLove(count);
  popHeart();
});

commentButton.addEventListener("click", () => {
  commentIndex = (commentIndex + 1) % comments.length;
  sophiaComment.textContent = comments[commentIndex];
});

renderMemories();
