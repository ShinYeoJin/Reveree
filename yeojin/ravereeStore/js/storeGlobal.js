const koreaTab = document.querySelector("#korea"); // KOREA

// const storeKorea = document.querySelector("#storeKorea");
const globalTab = document.querySelector("#global");
// const storeLists = document.querySelectorAll("#storeLists"); // 글로벌 각 그룹
// const storeBottom = document.querySelector("#storeBottom");

const articleFirst = document.querySelector("#articleFirst");
const articleSecond = document.querySelector("#articleSecond");
const articleThird = document.querySelector("#articleThird");

const data = [
  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store02.jpg",
    title: "Beverly Hills",
    add: "339 N Beverly Dr Beverly Hills CA 90210",
    etc: "+ 424-313-1962 / 7:00 - 20:00",
    closed: "",
  },
  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store03.jpg",
    title: "Santa Monica",
    add: "2800 Wilshire Blvd., Santa Monica CA 90403",
    etc: "+ 424-433-8111 / 7:00 - 20:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store04.jpg",
    title: "Palisades",
    add: "15285 W. Sunset Blvd Pacific Palisades CA 90272",
    etc: "+ 310-561-8898 / 7:00 - 21:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store05.jpg",
    title: "Venice",
    add: "585 Venice Blvd Venice CA 90291",
    etc: "+ 310-362-3062 / 7:00 - 23:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store06.jpg",
    title: "Calabasas",
    add: "26767 Agoura Rd, Calabasas CA 91302",
    etc: "+ 818-857-3366 / Mon~Sat 7:00 - 21:00 / Sun 8:00 - 21:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store07.jpg",
    title: "pasadena",
    add: "475 S Lake Ave Pasadena CA 91101",
    etc: "+ 626-600-5665 / 7:00 - 22:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store08.jpg",
    title: "Culver city",
    add: "9300 Culver Blvd. Suite 101 Culver City CA 90232",
    etc: "+ 310-893-1888 / 7:00 - 21:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store09.jpg",
    title: "Studio City",
    add: "12833 Ventura Blvd. Studio City CA 91604",
    etc: "+ 818-927-0661 / 7:00 - 22:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store10.jpg",
    title: "Silverlake",
    add: "4121 Santa Monica Blvd Los Angeles CA 90029",
    etc: "+ 213-758-7854 / 7:00 - 23:00",
    closed: "",
  },

  {
    type: "global",
    group: "EREWHON",
    img: "../img/global_store11.jpg",
    title: "Grove",
    add: "7660 Beverly Blvd Los Angeles CA 90036",
    etc: "+ 323-937-0777 / 7:00 - 23:00",
    closed: "",
  },

  {
    type: "global",
    group: "GOOP",
    img: "../img/global_store13.jpg",
    title: "Bond Street, NY",
    add: "25 Bond St, New York, NY 10012",
    etc: "+ 917-261-7683 / Mon~Sat 11:00 - 19:00 / Sun 12:00 - 18:00",
    closed: "",
  },

  {
    type: "global",
    group: "GOOP",
    img: "../img/global_store12.jpg",
    title: "Brentwood, LA",
    add: "225 26th Street Suite 37 Santa Monica, CA 90402",
    etc: "+ 310-260-4072 / Mon~Sat 10:00 - 18:00 / Sun 11:00 - 17:00",
    closed: "",
  },

  {
    type: "global",
    group: "GOOP",
    img: "../img/global_store01.jpg",
    title: "Sag Harbor, NY",
    add: "4 Bay St., Sag Harbor",
    etc: "+ 631-808-3930 / Mon~Sat 16:00 - 18:00 / Sun 11:00 - 17:00",
    closed: "",
  },

  {
    type: "global",
    group: "ONLINE",
    img: "../",
    title: "Saks fifth Avenue",
    add: "saksfifthavenue.com",
    etc: "",
    closed: "",
  },
];

// ✅ 페이지 로드 시 자동으로 데이터 뿌리기
document.addEventListener("DOMContentLoaded", () => {
  renderGlobalStores();
});

// ✅ 렌더링 함수
function renderGlobalStores() {
  articleFirst.innerHTML = "";
  articleSecond.innerHTML = "";
  articleThird.innerHTML = "";

  data
    .filter((v) => v.type === "global")
    .forEach((v) => {
      const div = document.createElement("div");
      div.classList.add("store__item"); // 기존 HTML 구조 클래스

      // 이미지
      if (v.img) {
        const pic = document.createElement("picture");
        const img = document.createElement("img");
        img.src = v.img;
        img.alt = v.title;
        pic.appendChild(img);
        div.appendChild(pic);
      }

      // 제목
      const h2 = document.createElement("h2");
      h2.classList.add("store__title"); // 기존 CSS용 클래스
      h2.innerText = v.title;
      div.appendChild(h2);

      // 주소
      const pAdd = document.createElement("p");
      pAdd.classList.add("store__address"); // 기존 CSS용 클래스
      pAdd.innerText = v.add;
      div.appendChild(pAdd);

      // 기타 정보(etc) → 항상 맨 아래
      if (v.etc) {
        const pEtc = document.createElement("p");
        pEtc.classList.add("store__etc"); // 기존 CSS용 클래스
        pEtc.innerText = v.etc;
        div.appendChild(pEtc);
      }

      // 휴무 정보
      if (v.closed) {
        const span = document.createElement("span");
        span.classList.add("store__closed");
        span.innerText = v.closed;
        div.appendChild(span);
      }

      // 그룹별로 추가
      if (v.group === "EREWHON") articleFirst.appendChild(div);
      else if (v.group === "GOOP") articleSecond.appendChild(div);
      else articleThird.appendChild(div);
    });
}

// global.html용

// globalTab.addEventListener("click", () => {
//   // window.location.href = "storeGlobal.html";

//   articleFirst.innerHTML = "";
//   articleSecond.innerHTML = "";
//   articleThird.innerHTML = "";

//   data
//     .filter((v) => v.type === "global")
//     .forEach((v) => {
//       const div = document.createElement("div");
//       const pic = document.createElement("picture");
//       const img = document.createElement("img");
//       img.src = v.img;
//       pic.appendChild(img);
//       div.appendChild(pic);

//       const h2 = document.createElement("h2");
//       h2.innerText = v.title;
//       const p1 = document.createElement("p");
//       p1.innerText = v.add;
//       const p2 = document.createElement("p");
//       p2.innerText = v.etc;
//       const span = document.createElement("span");
//       span.innerText = v.closed;

//       div.appendChild(h2);
//       div.appendChild(p1);
//       div.appendChild(p2);
//       div.appendChild(span);

//       if (v.group === "EREWHON") articleFirst.appendChild(div);
//       else if (v.group === "GOOP") articleSecond.appendChild(div);
//       else articleThird.appendChild(div);
//     });
// });

koreaTab.addEventListener("click", () => {
  window.location.href = "storeKorea.html";
});

globalTab.addEventListener("click", () => {
  window.location.href = "storeGlobal.html";
});
