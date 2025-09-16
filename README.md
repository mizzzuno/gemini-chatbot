# Gemini チャットボットアプリ

Google の Gemini API を使用した React ベースのチャットボットアプリケーションです。

## 特徴

- **Gemini 1.5 Flash モデル**: Google の最新高速生成 AI モデルを使用（自動フォールバック対応）
- **リアルタイムチャット**: スムーズなチャット体験
- **レスポンシブデザイン**: モバイルとデスクトップの両方に対応
- **エラーハンドリング**: 適切なエラーメッセージとリトライ機能
- **美しい UI**: モダンなグラデーションとアニメーション
- **モデル自動選択**: 利用可能なモデルを自動的に選択

## セットアップ手順

### 1. 依存関係のインストール

```bash
npm install
```

### 2. Gemini API キーの設定

1. [Google AI Studio](https://makersuite.google.com/app/apikey) で API キーを取得
2. プロジェクトルートに `.env` ファイルを作成
3. 以下の内容を追加:

```
REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
```

**重要**: `your_actual_api_key_here` を実際の API キーに置き換えてください。

### 3. アプリケーションの起動

```bash
npm start
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 使用方法

1. アプリケーションが起動したら、画面下部のテキストエリアにメッセージを入力
2. Enter キーまたは「送信」ボタンでメッセージを送信
3. Gemini AI が応答を生成して表示されます
4. ヘッダーの「❓」ボタンをクリックして詳細な使い方を確認できます

## AI の能力と制限

### ✅ できること

- **一般的な知識に関する質問**: 科学、歴史、文学など
- **プログラミングサポート**: コードの説明、デバッグ、最適化
- **文章作成・編集**: 要約、校正、翻訳、創作
- **計算・分析**: 数学計算、データ分析、論理的推論
- **学習支援**: 概念説明、問題解決のヒント

### ❌ できないこと（重要な制限）

- **リアルタイム情報検索**: インターネットから最新情報を取得できません
- **最新ニュース**: 2025 年 9 月 16 日以降の出来事は知りません
- **リアルタイムデータ**: 株価、天気、スポーツ結果など
- **外部システム連携**: メール送信、ファイル操作など
- **個人情報アクセス**: あなたの個人データにはアクセスできません

### 💡 効果的な使い方

- 具体的で明確な質問をする
- コードを含む場合は言語を明記する
- 文脈を提供して詳細な回答を得る
- 最新情報が必要な場合は他のツールを併用する

## トラブルシューティング

### "API キーが無効です" エラーが表示される場合

1. **API キーの確認**

   ```bash
   # .env ファイルの内容を確認
   cat .env
   ```

   以下の形式になっているか確認してください：

   ```
   REACT_APP_GEMINI_API_KEY=AIzaSy...（実際のAPIキー）
   ```

2. **API キーの取得と確認**

   - [Google AI Studio](https://makersuite.google.com/app/apikey) にアクセス
   - 新しい API キーを作成または既存のキーを確認
   - API キーが有効で、制限がかかっていないことを確認

3. **開発サーバーの再起動**

   ```bash
   # 既存のサーバーを停止
   Ctrl+C

   # サーバーを再起動
   npm start
   ```

   **重要**: 環境変数を変更した場合は必ずサーバーを再起動してください。

4. **ブラウザの確認**

   - ブラウザの開発者ツール（F12）を開く
   - コンソールタブで詳細なエラー情報を確認
   - 「環境変数の確認」セクションで API キーの状態を確認

5. **API キーの利用制限**
   - Gemini API の無料枠を超過していないか確認
   - Google Cloud Console で利用状況を確認

### その他のよくある問題

#### "models/gemini-pro is not found" エラー

- このアプリは自動的に利用可能なモデルを選択します
- `gemini-1.5-flash`, `gemini-1.5-pro`, `gemini-pro` の順に試行されます
- コンソールで「モデル ○○ を試行中...」のメッセージを確認してください

#### モデルアクセス権限エラー

- Google AI Studio で API キーの権限を確認
- 必要に応じて新しい API キーを生成
- API キーが Gemini API へのアクセス権限を持っていることを確認

#### その他

- **ポート 3000 が使用中**: 他のアプリケーションがポート 3000 を使用している場合、異なるポートが自動的に選択されます
- **ネットワークエラー**: インターネット接続を確認してください
- **古いキャッシュ**: `Ctrl+F5` でハードリフレッシュを試してください

### その他のスクリプト

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
