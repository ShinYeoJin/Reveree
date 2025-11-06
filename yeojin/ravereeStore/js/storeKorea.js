import { koreaBranchData, koreaLinkData, koreaOfflineData, koreaPlaceData } from "./data.js";
import { koreaBranchArticles, koreaPlaceArticles, koreaLinkArticles, koreaOfflineArticles } from "./reference.js";
import { makeLinkHTML, makePlaceHTML, makeBranchHTML, makeOfflineHTML } from "./render.js";

const binding = [
  { data: koreaOfflineData, articles: koreaOfflineArticles, func: makeOfflineHTML },
  { data: koreaBranchData, articles: koreaBranchArticles, func: makeBranchHTML },
  { data: koreaPlaceData, articles: koreaPlaceArticles, func: makePlaceHTML },
  { data: koreaLinkData, articles: koreaLinkArticles, func: makeLinkHTML },
];

binding.forEach((obj) => obj.data.forEach((data) => obj.articles.insertAdjacentHTML("beforeend", obj.func(data))));
