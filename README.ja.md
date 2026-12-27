# Yokocho（名前の横丁）

名前を入れると、夜の横丁に灯りがともり、看板も提灯ものれんも全部その名前になります。

**[横丁を開く](https://nishida-s-08.github.io/yokocho/?lang=ja)**（無料・登録なし・ブラウザで開くだけ）　[English](README.md)

![細い路地の店に手前から順に灯りがともり、突き当たりの店まで歩いていく。看板は全部「エマ」](docs/alley.webp)

- 英語の名前はカタカナに変わります。よくある名前と名字は約1,000個の表から、ほかは読み方の規則で変換します。看板に出る文字は自分で直せます
- スクロールか上下のドラッグで、突き当たりまで歩けます
- 画像と14秒の動画で保存できます。横長か縦長かは画面の向きに合わせます
- リンクの名前は `#` の後ろに入るので、サーバーには送られません

## 作り方

three.js を使い、ブラウザの中でその場で描いています。

- 路地は箱の一覧でできていて（`src/world.js`）、そこに小物が約120個立っています。波板のひさし、配管、メーター、ビールケース、瓶は `props.mjs` で形から作りました。室外機、植木、ガスボンベ、腰かけ、袋は [Poly Haven](https://polyhaven.com) のモデルを軽くした物です
- アスファルト、しっくい、木、れんが、さびの質感も Poly Haven の素材で、`pack.py` で3MBにまとめました（最初は縦横半分の0.8MB版で開き、スマホ以外はあとから3MB版に替わります）。木の角の丸みと擦れはシェーダーで足しています
- `bake.mjs` が、壁・床・小物の約25万か所に、8組の灯りからどれだけ光が届くかを、影と2回の照り返しまで含めて計算します。組ごとに分けて持っているので、店を1軒ずつともすと、向かいの壁の照り返しも一緒に変わります。計算は Node だけで約1分です
- 看板の縦書きは、伸ばし棒を回し、小さい「ッ」や「ャ」をずらし、枠いっぱいに文字を伸ばしています
- 濡れた地面は、路地を上下逆にもう一度描いて、アスファルトの粗さと水たまりに合わせてぼかしています

## ほかの作品

- [Seaside Local](https://github.com/nishida-s-08/seaside-local)：海沿いのローカル線に1駅ぶん乗る集中タイマー
- [Night Stall](https://github.com/nishida-s-08/night-stall/blob/main/README.ja.md)：やることを終えるたびに屋台に灯りがつくリスト（画面は英語）

Claude Code で書きました。コードは MIT です。モデルと質感は [Poly Haven](https://polyhaven.com)（CC0）の物です。[three.js](https://threejs.org)（MIT）と、文字を減らした Potta One・Yuji Boku・Dela Gothic One・Sacramento（Yk Script に改名）を SIL Open Font License で同梱しています（[FONTS-OFL.txt](FONTS-OFL.txt)）。

公開しているページでは、訪問数を [GoatCounter](https://www.goatcounter.com/) で数えています。送るのはページの場所と題名、どのサイトから来たか、画面の幅だけで、Cookie は使いません。ご自分で置いたページは数えません。
