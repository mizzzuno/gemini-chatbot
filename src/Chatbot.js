import React, { useState, useEffect } from "react";
import "./Chatbot.css";
import { geminiService } from "./geminiService";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiKeyStatus, setApiKeyStatus] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    // APIキーの設定状況を確認
    const checkApiKey = () => {
      const isConfigured = geminiService.isConfigured();
      setApiKeyStatus(isConfigured);

      if (!isConfigured) {
        setMessages([
          {
            type: "bot",
            content:
              "⚠️ APIキーが設定されていません。\n\n設定手順：\n1. .envファイルを確認\n2. REACT_APP_GEMINI_API_KEY=your_api_key_here\n3. 開発サーバーを再起動",
          },
        ]);
      } else {
        // APIキーが設定されている場合の初期メッセージ
        setMessages([
          {
            type: "bot",
            content: `こんにちは！Gemini AIアシスタントです。✨

📋 **できること：**
• 一般的な知識に関する質問
• プログラミングやコードのサポート
• 文章の作成・要約・校正
• 計算や論理的な推論
• 創作活動のお手伝い

⚠️ **重要な制限：**
• リアルタイムの情報検索はできません
• 最新のニュース、株価、天気予報などは取得できません
• インターネットに接続して情報を調べることはできません

何でもお気軽にお聞きください！💬`,
          },
        ]);
      }
    };

    checkApiKey();
  }, []);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = { type: "user", content: inputMessage };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await geminiService.generateResponse(inputMessage);
      const botMessage = { type: "bot", content: response };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("エラーが発生しました:", error);
      const errorMessage = { type: "bot", content: error.message };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleHelp = () => {
    setShowHelp(!showHelp);
    if (!showHelp) {
      const helpMessage = {
        type: "bot",
        content: `🔧 **Gemini AI の詳細情報**

**技術的制限：**
• トレーニングデータに基づく知識のみ使用
• 2025年9月16日時点の情報が最新
• リアルタイムWeb検索機能なし
• 外部API連携機能なし

**推奨される質問例：**
✅ "JavaScriptの配列操作について教えて"
✅ "効果的なプレゼンテーションの作り方"
✅ "数学の微分について説明して"
✅ "この文章を要約して"

**避けるべき質問例：**
❌ "今日の天気は？"
❌ "最新のニュースを教えて"
❌ "現在の株価は？"
❌ "今のスポーツの試合結果は？"

最新情報が必要な場合は、Google検索や専用アプリをご利用ください。📱`,
      };
      setMessages((prev) => [...prev, helpMessage]);
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="header-content">
          <h2>Gemini チャットボット</h2>
          <button
            className="help-button"
            onClick={toggleHelp}
            title="使い方・制限事項"
          >
            ❓
          </button>
        </div>
        <div
          className={`api-status ${
            apiKeyStatus ? "configured" : "not-configured"
          }`}
        >
          {apiKeyStatus ? "🟢 API キー設定済み" : "🔴 API キー未設定"}
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            こんにちは！何でもお聞きください。
          </div>
        )}
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.type}`}>
            <div className="message-content">{message.content}</div>
          </div>
        ))}
        {isLoading && (
          <div className="message bot">
            <div className="message-content loading">
              <span className="loading-dots">...</span>
            </div>
          </div>
        )}
      </div>

      <div className="chatbot-input">
        <textarea
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="メッセージを入力してください..."
          rows="2"
          disabled={isLoading}
        />
        <button
          onClick={sendMessage}
          disabled={isLoading || !inputMessage.trim()}
          className="send-button"
        >
          送信
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
