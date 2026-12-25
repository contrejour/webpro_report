"use strict";
// ===== 基本設定 =====
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== ゲームのガチャ履歴（/gacha） =====
// （これから実装する）

// ===== 食べ物のカロリー計算（/calorie） =====
// （これから実装する）

// ===== 家計簿（/kakeibo） =====
let kakeibo = [
  { id:1, date:"2026-12-22", type:"支出", category:"交通費", item:"電車代", amount:420, memo:"" },
  { id:2, date:"2026-12-23", type:"支出", category:"食費", item:"学食", amount:500, memo:"カレーライス" },
  { id:3, date:"2026-12-24", type:"支出", category:"娯楽", item:"映画", amount:1500, memo:"" },
  { id:4, date:"2026-12-25", type:"収入", category:"給料", item:"シュレディンガーのアルバイト代", amount:50000, memo:"12月分" },
  { id:5, date:"2026-12-25", type:"収入", category:"その他", item:"理想のお小遣い", amount:100000, memo:"" },
  ];

app.get("/kakeibo", (req, res) => {
  res.render('kakeibo', {data: kakeibo} );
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
  const detail = kakeibo [ number ];
  res.render('kakeibo_detail', {id: number, data: detail} );
});


// ===== サーバの起動 =====
app.listen(8080, () => console.log("Example app listening on port 8080!"));
