"use strict";
// ===== 基本設定 =====
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// 配列 list に number 番目のデータがあるかを調べる
function hasData( list, number ) {
  return Object.keys( list ).includes( number );
}

// ===== ゲームのガチャ履歴（/gacha） =====
let gacha = [
  { id:1, date:"2026-12-20", game:"ドラゴンの冒険", banner:"通常ガチャ", result:"見習い剣士", rarity:"★3", cost:300 },
  { id:2, date:"2026-12-21", game:"ドラゴンの冒険", banner:"期間限定ガチャ", result:"炎の魔導士", rarity:"★5", cost:300 },
  { id:3, date:"2026-12-23", game:"星空パズル", banner:"通常ガチャ", result:"月のうさぎ", rarity:"★4", cost:250 },
  { id:4, date:"2026-12-24", game:"星空パズル", banner:"クリスマスガチャ", result:"雪の妖精", rarity:"★5", cost:250 },
  { id:5, date:"2026-12-25", game:"ドラゴンの冒険", banner:"クリスマスガチャ", result:"木の盾", rarity:"★3", cost:300 },
];

app.get("/gacha", (req, res) => {
  res.render('gacha', {data: gacha} );
});

app.get("/gacha/create", (req, res) => {
  res.redirect('/public/gacha_new.html');
});

let nextGachaId = 6;

app.post("/gacha", (req, res) => {
  const id = nextGachaId;
  nextGachaId += 1;
  const date = req.body.date;
  const game = req.body.game;
  const banner = req.body.banner;
  const result = req.body.result;
  const rarity = req.body.rarity;
  const cost = Number( req.body.cost );
  gacha.push( { id: id, date: date, game: game, banner: banner, result: result, rarity: rarity, cost: cost } );
  res.redirect('/gacha');
});

app.get("/gacha/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( gacha, number ) ) {
    res.status(404).render('not_found', {url: '/gacha'} );
    return;
  }
  const detail = gacha[ number ];
  res.render('gacha_detail', {id: number, data: detail} );
});

app.get("/gacha/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( gacha, number ) ) {
    res.status(404).render('not_found', {url: '/gacha'} );
    return;
  }
  gacha.splice( number, 1 );
  res.redirect('/gacha');
});

app.get("/gacha/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( gacha, number ) ) {
    res.status(404).render('not_found', {url: '/gacha'} );
    return;
  }
  const detail = gacha[ number ];
  res.render('gacha_edit', {id: number, data: detail} );
});

app.post("/gacha/update/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( gacha, number ) ) {
    res.status(404).render('not_found', {url: '/gacha'} );
    return;
  }
  gacha[ number ].date = req.body.date;
  gacha[ number ].game = req.body.game;
  gacha[ number ].banner = req.body.banner;
  gacha[ number ].result = req.body.result;
  gacha[ number ].rarity = req.body.rarity;
  gacha[ number ].cost = Number( req.body.cost );
  res.redirect('/gacha');
});

// ===== 食べ物のカロリー計算（/calorie） =====
let calorie = [
  { id:1, date:"2026-12-23", meal:"朝食", food:"トースト", amount:2, kcal:320 },
  { id:2, date:"2026-12-23", meal:"昼食", food:"カレーライス", amount:1, kcal:750 },
  { id:3, date:"2026-12-24", meal:"夕食", food:"ラーメン", amount:1, kcal:600 },
  { id:4, date:"2026-12-24", meal:"間食", food:"ショートケーキ", amount:1, kcal:350 },
  { id:5, date:"2026-12-25", meal:"昼食", food:"おにぎり", amount:2, kcal:360 },
];

app.get("/calorie", (req, res) => {
  let total = 0;
  for( let row of calorie ) {
    total += row.kcal;
  }
  res.render('calorie', {data: calorie, total: total} );
});

app.get("/calorie/create", (req, res) => {
  res.redirect('/public/calorie_new.html');
});

let nextCalorieId = 6;

app.post("/calorie", (req, res) => {
  const id = nextCalorieId;
  nextCalorieId += 1;
  const date = req.body.date;
  const meal = req.body.meal;
  const food = req.body.food;
  const amount = Number( req.body.amount );
  const kcal = Number( req.body.kcal );
  calorie.push( { id: id, date: date, meal: meal, food: food, amount: amount, kcal: kcal } );
  res.redirect('/calorie');
});

app.get("/calorie/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( calorie, number ) ) {
    res.status(404).render('not_found', {url: '/calorie'} );
    return;
  }
  const detail = calorie[ number ];
  res.render('calorie_detail', {id: number, data: detail} );
});

app.get("/calorie/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( calorie, number ) ) {
    res.status(404).render('not_found', {url: '/calorie'} );
    return;
  }
  calorie.splice( number, 1 );
  res.redirect('/calorie');
});

app.get("/calorie/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( calorie, number ) ) {
    res.status(404).render('not_found', {url: '/calorie'} );
    return;
  }
  const detail = calorie[ number ];
  res.render('calorie_edit', {id: number, data: detail} );
});

app.post("/calorie/update/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( calorie, number ) ) {
    res.status(404).render('not_found', {url: '/calorie'} );
    return;
  }
  calorie[ number ].date = req.body.date;
  calorie[ number ].meal = req.body.meal;
  calorie[ number ].food = req.body.food;
  calorie[ number ].amount = Number( req.body.amount );
  calorie[ number ].kcal = Number( req.body.kcal );
  res.redirect('/calorie');
});

// ===== 家計簿（/kakeibo） =====
let kakeibo = [
  { id:1, date:"2026-12-22", type:"支出", category:"交通費", item:"電車代", amount:420, memo:"" },
  { id:2, date:"2026-12-23", type:"支出", category:"食費", item:"学食", amount:500, memo:"カレーライス" },
  { id:3, date:"2026-12-24", type:"支出", category:"娯楽", item:"映画", amount:1500, memo:"" },
  { id:4, date:"2026-12-25", type:"収入", category:"給料", item:"シュレディンガーのアルバイト代", amount:50000, memo:"12月分" },
  { id:5, date:"2026-12-25", type:"収入", category:"その他", item:"理想のお小遣い", amount:100000, memo:"" },
  ];

app.get("/kakeibo", (req, res) => {
  let income = 0;
  let expense = 0;
  for( let row of kakeibo ) {
    if( row.type === "収入" ) {
      income += row.amount;
    } else {
      expense += row.amount;
    }
  }
  res.render('kakeibo', {data: kakeibo, income: income, expense: expense, balance: income - expense} );
});

app.get("/kakeibo/create", (req, res) => {
  res.redirect('/public/kakeibo_new.html');
});

let nextId = 6;

app.post("/kakeibo", (req, res) => {
  const id = nextId;
  nextId += 1;
  const date = req.body.date;
  const type = req.body.type;
  const category = req.body.category;
  const item = req.body.item;
  const amount = Number( req.body.amount );
  const memo = req.body.memo;
  kakeibo.push( { id: id, date: date, type: type, category: category, item: item, amount: amount, memo: memo } );
  res.redirect('/kakeibo');
});

app.get("/kakeibo/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( kakeibo, number ) ) {
    res.status(404).render('not_found', {url: '/kakeibo'} );
    return;
  }
  const detail = kakeibo [ number ];
  res.render('kakeibo_detail', {id: number, data: detail} );
});

app.get("/kakeibo/delete/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( kakeibo, number ) ) {
    res.status(404).render('not_found', {url: '/kakeibo'} );
    return;
  }
  kakeibo.splice( number, 1 );
  res.redirect('/kakeibo');
});

app.get("/kakeibo/edit/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( kakeibo, number ) ) {
    res.status(404).render('not_found', {url: '/kakeibo'} );
    return;
  }
  const detail = kakeibo[ number ];
  res.render('kakeibo_edit', {id: number, data: detail} );
});

app.post("/kakeibo/update/:number", (req, res) => {
  const number = req.params.number;
  if( !hasData( kakeibo, number ) ) {
    res.status(404).render('not_found', {url: '/kakeibo'} );
    return;
  }
  kakeibo[ number ].date = req.body.date;
  kakeibo[ number ].type = req.body.type;
  kakeibo[ number ].category = req.body.category;
  kakeibo[ number ].item = req.body.item;
  kakeibo[ number ].amount = Number( req.body.amount );
  kakeibo[ number ].memo = req.body.memo;
  res.redirect('/kakeibo');
});


// ===== サーバの起動 =====
app.listen(8080, () => console.log("Example app listening on port 8080!"));
