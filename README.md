# webpro_report

Webプログラミングのレポート「基本的なデータ表示のWebアプリ開発」で開発するWebアプリケーションです．
以下の3つのシステムで，データの一覧・詳細表示・追加・削除・変更ができます．

| システム | URL |
|---|---|
| ゲームのガチャ履歴 | http://localhost:8080/gacha |
| 食べ物のカロリー計算 | http://localhost:8080/calorie |
| 家計簿 | http://localhost:8080/kakeibo |

## 準備

初回のみ，必要なライブラリをインストールします．

```bash
npm install
```

## 起動方法

```bash
node app.js
```

起動後，Webブラウザで上の表のURLを開きます．
データはプログラム内の変数に記録しているため，サーバを止めると初期データに戻ります．

## ドキュメント

- 利用者向け仕様書：[家計簿](docs/user_kakeibo.md)
- 管理者向け仕様書：[3つのシステム共通](docs/admin.md)
- 開発者向け仕様書：[ガチャ履歴](docs/dev_gacha.md)，[カロリー計算](docs/dev_calorie.md)，[家計簿](docs/dev_kakeibo.md)
- [report_plan.md](report_plan.md)：開発前に立てた計画（実装に合わせて更新済み）
