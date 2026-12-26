---
name: 100個最好用的 ChatGPT 指令大全
description: 深墨底、螢光黃綠主色；首頁與數學頁共用同一套視覺
colors:
  paper: "#0d0e14"
  panel: "#151720"
  panel-up: "#1e212d"
  ink: "#f2f1ea"
  ink-soft: "#a9acba"
  rule: "#2b2e3b"
  rule-strong: "#5b5f70"
  lime: "#d4ff3a"
  coral: "#ff6f5e"
  amber: "#ffb84d"
  mint: "#6eeab8"
  light-paper: "#f6f7f0"
  light-panel: "#ffffff"
  light-panel-up: "#e9ecdc"
  light-ink: "#0d0e14"
  light-ink-soft: "#565968"
  light-accent: "#4a6100"
  light-coral: "#b93020"
  light-amber: "#8a5600"
  light-mint: "#08704b"
---

# Design System

適用於首頁（`src/App.tsx`、`src/index.css`、`src/Morph.tsx`）與數學頁（`math/index.html`）。數學頁是獨立單檔，只有深色；首頁預設深色，可切換淺色。

## 顏色

- **lime** 是主色：主要按鈕、選取的分類、主視覺。填色上的文字一律用深墨 `#0d0e14`。
- **accent** 是主色的文字與線條版本。深色模式等於 lime，淺色模式改用深橄欖綠，因為 lime 在淺底上看不清楚。
- **mint** 表示成功與使用者做過的記號（已複製、圈起的編號）；**coral** 表示失敗；**amber** 為輔助色。
- 狀態不可只靠顏色，必須同時有文字或圖示。

## 字體

- 標題：Fraunces，中文用 Noto Serif TC 600。
- 內文：Space Grotesk，中文用系統黑體，避免再載入大型字型。
- 編號、斜線指令、範圍：JetBrains Mono。

## 版面

- 首頁容器最寬 1280px；左右邊距 16／24／32px。
- 760px 以上：標題在左、變形圖形在右。以下：圖形縮小放在標題左側，首屏仍要看得到數行指令。
- 清單在 900px 起兩欄、1240px 起三欄；行高至少 60px。
- 所有可點目標至少 44px；手機搜尋框文字維持 16px，避免 iOS 自動放大。
- 圓角：按鈕、分類與輸入框 8px，面板 10px。清單用細線分隔，不做成卡片。

## 動態

- **主視覺**：12 頂點封閉 Catmull-Rom 曲線、三層殘影、滑鼠視差。捲出畫面即停止計算，並提供暫停鍵。
- **複製回饋**：1.4 秒脈衝，成功 mint、失敗 coral。
- **展開模板**：面板橫向滑入，內文依實際行數逐行露出，最長 0.9 秒。文字一開始就在 DOM 中，複製與報讀不受影響。
- `prefers-reduced-motion` 開啟時停用動畫，主視覺預設暫停。
