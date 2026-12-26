# 每日飲食記錄 / Daily food log

雙語飲食記錄測試版。輸入食物和份量，頁面會分成六大類，並估算熱量、營養和鈉。

A bilingual food diary prototype (Traditional Chinese by default). Type a meal and its portions; the page splits it into six food groups and estimates calories, nutrients and sodium.

## 測試 / Try it

- 不用登入，也不用安裝。No account or installation needed.
- 記錄只存在你的瀏覽器。Records stay in your own browser. See [privacy.html](privacy.html).
- 可拍攝或上傳相片作輸入參考，在台灣、新加坡和英國，可按「AI 分析」估算食物（試用，每人每日 10 張）；按下後相片才會傳送。香港不開放 AI。You can take or choose a photo to look at while you type. In Taiwan, Singapore and the UK you can press Read with AI for an estimate (trial, 10 photos a person a day); the photo is sent only then. AI is off in Hong Kong.
- 數值為估算，並非醫療建議。Figures are estimates, not medical advice.

## Google Drive backup

Optional, and hidden until `config.js` has a Google sign-in client ID. The page can reach only the one file it creates. Never put a client secret in this repository.

## Run and test

No build step. Run `npm start`, or `npm test` for the browser checks (needs Playwright). The checks use made-up data and stand-ins for outside services.
