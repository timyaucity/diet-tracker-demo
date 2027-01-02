# 每日飲食記錄 / Daily food log

雙語飲食記錄測試版。輸入食物和份量，頁面會分成六大類，並估算熱量、營養和鈉。

A bilingual food diary prototype (Traditional Chinese by default). Type a meal and its portions; the page splits it into six food groups and estimates calories, nutrients and sodium.

## 測試 / Try it

- 不用登入，也不用安裝。No account or installation needed.
- 記錄只存在你的瀏覽器。Records stay in your own browser. See [privacy.html](privacy.html).
- 可拍攝或上傳相片作輸入參考，在台灣、新加坡和英國，可按「AI 分析」估算食物（試用，每人每日 10 張）；按下後相片才會傳送。香港不開放 AI。You can take or choose a photo to look at while you type. In Taiwan, Singapore and the UK you can press Read with AI for an estimate (trial, 10 photos a person a day); the photo is sent only then. AI is off in Hong Kong.
- 一餐可拍多張相片，每張成為一道菜；也可輸入漏了的食物、更正認錯的食物。A meal can have several photos, one dish each. Add missed foods or correct wrong ones.
- 世界食譜庫：421 道菜、22 類菜系，有家常和餐廳份量、材料及食譜連結。相片分析後會對照食譜，提示漏了的油和鹽；香港也可使用。World recipe library: 421 dishes, 22 cuisine groups, home and restaurant portions, ingredients and recipe links. After a photo is read, it points out oil and salt that may be missing. It also works in Hong Kong. Weights are estimates.
- 每日營養素：鈉、飽和脂肪、糖的上限，以及蛋白質、纖維、鉀、鈣、鐵、維他命 C 的目標。Daily limits for sodium, saturated fat and sugar; goals for protein, fibre, potassium, calcium, iron and vitamin C.
- 數值為估算，並非醫療建議。Figures are estimates, not medical advice.

## Google Drive backup

Optional. The page can reach only the one file it creates. Never put a client secret in this repository.

## Run and test

No build step. Run `npm start`, or `npm test` for the browser checks (needs Playwright). The checks use made-up data and stand-ins for outside services.
