// 데이터들을 보여줄 형태를 작성한 곳

export const makeOfflineHTML = (obj) => `
    <div class="storeKorea__second__title">
    <picture><img src="${obj.img}" alt="${obj.name}" /></picture>
    <h2>${obj.name}</h2>
    <p>${obj.address}</p>
    <p>${obj.hours}</p>
    <span>${obj.holiday}</span>
  </div>
`;

export const makeBranchHTML = (obj) => `
  <div>
    <picture><img src="${obj.img}" alt="${obj.name}" /></picture>
    <h2>${obj.name}</h2>
    <p>${obj.address}</p>
    <p>${obj.hours}</p>
    <span>${obj.holiday}</span>
  </div>
`;

export const makePlaceHTML = (obj) => `
   <div>
        <h2>${obj.title}</h2>
        <p>${obj.address}</p>
    </div>
`;

export const makeLinkHTML = (obj) => `
    <div class="marginBottom">
        <h2>${obj.company}</h2>
        <a class="marginBottom__link" href="${obj.link}"><p>${obj.url}</p></a>
    </div>
`;
