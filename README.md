# 每日飲食記錄 / Daily food log

雙語飲食記錄測試版。輸入食物和份量，頁面會分成六大類，並估算熱量、營養和鈉。

A bilingual food diary prototype (Traditional Chinese by default). Type a meal and its portions; the page splits it into six food groups and estimates calories, nutrients and sodium.

## 測試 / Try it

- 不用登入，也不用安裝。No account or installation needed.
- 記錄只存在你的瀏覽器。Records stay in your own browser. See [privacy.html](privacy.html).
- 可拍攝或上傳相片作輸入參考，相片不會上傳；AI 分析尚未開放。You can take or choose a photo to look at while you type. It is not uploaded; AI photo reading is not available yet.
- 數值為估算，並非醫療建議。Figures are estimates, not medical advice.

## Google Drive backup

Optional, and hidden until `config.js` has a Google sign-in client ID. The page can reach only the one file it creates. Never put a client secret in this repository.

## Run and test

No build step. Run `npm start`, or `npm test` for the browser checks (needs Playwright). The checks use made-up data and stand-ins for outside services.
