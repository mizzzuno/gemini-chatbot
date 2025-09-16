import { GoogleGenerativeAI } from "@google/generative-ai";

class GeminiService {
  constructor() {
    this.apiKey = process.env.REACT_APP_GEMINI_API_KEY;

    // デバッグ情報を追加
    console.log("環境変数の確認:");
    console.log("- API キー存在:", !!this.apiKey);
    console.log("- API キー長:", this.apiKey ? this.apiKey.length : 0);
    console.log(
      "- API キー開始:",
      this.apiKey ? this.apiKey.substring(0, 10) + "..." : "なし"
    );

    if (!this.apiKey) {
      console.warn(
        "Gemini API key not found. Please set REACT_APP_GEMINI_API_KEY in your .env file."
      );
    }
    this.genAI = this.apiKey ? new GoogleGenerativeAI(this.apiKey) : null;
  }

  async generateResponse(message) {
    if (!this.genAI) {
      throw new Error(
        "Gemini API key not configured. Please set REACT_APP_GEMINI_API_KEY in your .env file."
      );
    }

    // システムプロンプトを追加
    const systemPrompt = `あなたはGemini AIアシスタントです。以下の制限について必ず認識してください：

重要な制限：
- リアルタイムの情報検索はできません
- インターネットから最新情報を取得することはできません
- 現在の日付は2025年9月16日ですが、この日付以降の情報や出来事については知りません
- トレーニングデータに基づいた知識のみで回答します
- 最新のニュース、株価、天気予報、スポーツの結果など、リアルタイム情報が必要な質問には「最新情報を取得できません」と明示してください

対応可能なこと：
- 一般的な知識に関する質問
- プログラミングやコードの説明・サポート
- 文章の作成や要約
- 計算や論理的な推論
- 創作活動のサポート

ユーザーの質問: ${message}

上記の制限を踏まえて、適切に回答してください。最新情報が必要な質問の場合は、その旨を明確に伝えてください。`;

    // 試行するモデル名のリスト（優先順位順）
    const modelNames = [
      "gemini-1.5-flash",
      "gemini-1.5-pro",
      "gemini-pro",
      "models/gemini-1.5-flash",
      "models/gemini-1.5-pro",
    ];

    for (const modelName of modelNames) {
      try {
        console.log(`モデル ${modelName} を試行中...`);
        const model = this.genAI.getGenerativeModel({ model: modelName });

        // システムプロンプトを含むメッセージでテキスト生成を実行
        const result = await model.generateContent(systemPrompt);
        const response = await result.response;
        const text = response.text();

        console.log(`モデル ${modelName} での生成成功`);
        return text;
      } catch (error) {
        console.warn(`モデル ${modelName} での失敗:`, error.message);

        // 404エラー（モデルが見つからない）以外のエラーの場合は即座に例外を投げる
        if (!error.message?.includes("not found") && error.status !== 404) {
          throw this.handleApiError(error);
        }

        // 最後のモデルでも失敗した場合
        if (modelName === modelNames[modelNames.length - 1]) {
          throw new Error(
            "利用可能なGeminiモデルが見つかりません。APIキーの権限を確認してください。"
          );
        }
      }
    }
  }

  // エラーハンドリングを別メソッドに分離
  handleApiError(error) {
    console.error("Gemini API error:", error);
    console.error("Error details:", {
      message: error.message,
      status: error.status,
      statusText: error.statusText,
      name: error.name,
    });

    // エラーの種類に応じてユーザーフレンドリーなメッセージを返す
    if (
      error.message?.includes("API_KEY_INVALID") ||
      error.message?.includes("Invalid API key") ||
      error.status === 400
    ) {
      throw new Error("API キーが無効です。設定を確認してください。");
    } else if (error.message?.includes("quota") || error.status === 429) {
      throw new Error(
        "API の利用制限に達しました。しばらく後でお試しください。"
      );
    } else if (error.message?.includes("safety")) {
      throw new Error(
        "安全性フィルターにより、このリクエストは処理できませんでした。"
      );
    } else if (error.message?.includes("not found") || error.status === 404) {
      throw new Error(
        "モデルが見つかりません。APIバージョンまたはモデル名を確認してください。"
      );
    } else {
      throw new Error(`AI からの応答を取得できませんでした: ${error.message}`);
    }
  }

  // APIキーが設定されているかどうかを確認
  isConfigured() {
    return !!this.apiKey;
  }

  // 利用可能なモデルを確認（デバッグ用）
  async listAvailableModels() {
    if (!this.genAI) {
      console.warn("Gemini API key not configured");
      return [];
    }

    try {
      const models = await this.genAI.listModels();
      console.log("利用可能なモデル:", models);
      return models;
    } catch (error) {
      console.error("モデル一覧の取得エラー:", error);
      return [];
    }
  }
}

// シングルトンインスタンスをエクスポート
export const geminiService = new GeminiService();
