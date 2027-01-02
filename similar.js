// Dishes that are easily confused, and what to look for. Used on the dish card and in Reference.
// One group per block: "# zh | en", then id | what to look for (zh) | (en)
const SIM=`
# 雞飯 | Chicken rice
hainanesechicken|配蒜蓉辣椒醬、薑蓉和黑醬油|Comes with garlic chilli sauce, ginger and dark soy
khaomangai|配深啡色豆醬，有薑和辣椒，多附一碗清湯|Comes with a brown soybean sauce with ginger and chilli, often a bowl of broth
# 沙嗲和烤肉串 | Satay and grilled skewers
satay|肉塊較小、顏色較深，多配青瓜、洋蔥和飯糰|Small, darker pieces, usually with cucumber, onion and rice cakes
thaisatay|黃薑色，有椰奶香，多配酸甜青瓜和多士|Turmeric yellow with coconut milk, often with sweet-sour cucumber relish and toast
mooping|烤豬肉，甜味，沒有花生醬|Sweet grilled pork, no peanut sauce
# 炒河粉和粿條 | Fried flat noodles
padseeew|有芥蘭和蛋，沒有芽菜|Chinese broccoli and egg, no bean sprouts
padkeemao|有羅勒葉和辣椒，味道辣|Basil leaves and chilli, spicy
sgckt|黑而帶甜，混有黃麵，有蜆肉和臘腸|Dark and sweet, mixed with yellow noodles, cockles and Chinese sausage
charkwayteow|檳城式，顏色較淺，有蝦、芽菜和韭菜|Penang style, lighter in colour, with prawns, bean sprouts and chives
beefchowfun|有牛肉片、芽菜和葱，沒有蛋|Beef slices, bean sprouts and scallion, no egg
radna|河粉上淋滿芡汁|Noodles covered in thick gravy
padthai|幼身河粉，有碎花生和青檸，味道酸甜|Thin flat noodles with crushed peanuts and lime, sweet and sour
# 福建麵 | Hokkien mee
sghokkienmee|顏色淺，黃麵混米粉，有蝦和魷魚，配青檸和參巴醬|Pale, yellow noodles mixed with rice vermicelli, prawns and squid, with lime and sambal
hokkienmee|吉隆坡式，粗麵配濃黑醬油和豬油渣|Kuala Lumpur style, thick noodles in very dark soy with crispy lard
prawnmee|檳城式，是紅色蝦湯麵|Penang style, a noodle soup in red prawn broth
# 喇沙和咖喱湯麵 | Laksa and curry noodle soups
katonglaksa|椰奶湯，米粉剪短，用匙羹吃|Coconut broth with short-cut rice noodles eaten with a spoon
currylaksa|椰奶咖喱湯，麵條較長，有豆腐卜|Coconut curry broth, longer noodles, tofu puffs
asamlaksa|魚湯，味酸，沒有椰奶，熱量較低|Sour fish broth without coconut milk, so fewer calories
khaosoi|蛋麵配椰奶咖喱，面頭有炸脆麵|Egg noodles in coconut curry with crispy noodles on top
tomyumnoodle|酸辣湯，有香茅和菇，沒有豆腐卜|Hot and sour broth with lemongrass and mushrooms, no tofu puffs
# 炒米粉 | Fried rice vermicelli
singaporenoodles|黃色，有咖喱粉。這是港式和英國外賣菜，不是新加坡傳統菜|Yellow from curry powder. A Hong Kong and UK takeaway dish, not a traditional Singapore one
meesiam|橙紅色，味酸，常有湯汁、蛋和豆腐|Orange-red and tangy, often with gravy, egg and tofu
friedbeehoon|淺啡色，只有豉油味，配料少|Light brown, soy sauce only, few toppings
# 蘿蔔糕和 carrot cake | Two kinds of carrot cake
friedcarrotcake|鹹的，白蘿蔔糕切粒炒蛋，可黑可白|Savoury: cubes of white radish cake fried with egg, black or white
carrotcake|甜的，甘筍蛋糕配忌廉芝士|Sweet: carrot sponge with cream cheese icing
turnipcake|港式點心，煎成厚片，不炒蛋|Dim sum: pan-fried slabs, not scrambled with egg
# 煎蠔餅 | Oyster and mussel omelettes
orhluak|蛋多，邊位香脆，配辣椒醬|Mostly egg with crisp edges, with chilli sauce
hoitod|多用青口，脆漿較多，墊芽菜|Often mussels, more crisp batter, on bean sprouts
oysteromelette|台式，有青菜，淋甜紅醬，口感軟糯|Taiwanese, with greens and a sweet red sauce, soft and starchy
# 炒蟹 | Crab dishes
chillicrab|橙紅色的番茄辣醬，醬汁很多|Plenty of orange-red tomato and chilli sauce
blackpeppercrab|深黑色的胡椒醬，較乾身|Dark pepper sauce, fairly dry
currycrab|黃色咖喱蛋汁，有芹菜|Yellow curried egg sauce with Chinese celery
typhoonsheltercr|鋪滿炸蒜，沒有醬汁|Covered in fried garlic, no sauce
# 泰式和馬來咖喱 | Thai and Malaysian curries
thaigreencurry|綠色，有茄子和羅勒|Green, with aubergine and basil
thairedcurry|紅色，汁較稀，有竹筍或甜椒|Red and fairly thin, with bamboo shoots or peppers
panangcurry|紅色而濃稠，汁少，面頭有青檸葉絲|Red, thick and with little sauce, topped with shredded lime leaf
massamancurry|啡色，有薯仔和果仁|Brown, with potato and nuts
yellowcurry|黃色，有薯仔，沒有果仁|Yellow, with potato but no nuts
junglecurry|清湯狀，沒有椰奶，熱量低得多|Watery, no coconut milk, far fewer calories
malaysiancurrych|橙啡色，有薯仔和咖喱葉|Orange-brown, with potato and curry leaves
# 肉骨茶 | Bak kut teh
sgbkt|湯色清，胡椒和蒜味重|Clear broth, strong pepper and garlic
bakkutteh|湯色深，有藥材味，常有豆腐卜和菇|Dark herbal broth, often with tofu puffs and mushrooms
# 炒飯 | Fried rice
thaifriedrice|顏色淺，有番茄，配青瓜和青檸|Pale, with tomato, served with cucumber and lime
pineapplefriedri|有菠蘿和腰果，常帶黃色|Pineapple and cashews, often yellow
nasigoreng|深啡色，味甜辣，常有煎蛋|Dark brown, sweet and spicy, often with a fried egg
# 乾撈麵 | Dry tossed noodles
bakchormee|肉碎、冬菇和醋|Minced pork, mushrooms and vinegar
malaysiandrywont|叉燒、雲吞和菜心|Char siu, wontons and greens
# 泰式湯 | Thai soups
tomyumgoong|酸辣，湯較清或略帶奶色|Hot and sour, clear or slightly creamy
tomkhagai|奶白色，椰奶為主，熱量較高|White and mostly coconut milk, so more calories
# 煎餅 | Flatbreads
roticanai|淨餅，配咖喱汁|Plain, with curry sauce
murtabak|包有肉碎和蛋|Filled with minced meat and egg
bananaroti|甜的，有香蕉和煉奶|Sweet, with banana and condensed milk
# 奶茶 | Milk teas
thaiicedtea|橙色，凍飲，加煉奶|Orange, iced, with condensed milk
tehtarik|啡色，熱飲，有厚泡沫|Brown, hot, with thick froth
hongkongmilktea|啡色，茶味濃，用淡奶，沒有泡沫|Brown and strong, with evaporated milk, no froth
`.trim().split('\n# ').map(b=>{const[a,...r]=b.replace(/^# /,'').split('\n'),[zh,en]=a.split(' | ');return{zh,en,d:r.map(x=>{const[id,z,e]=x.split('|');return{id,zh:z,en:e}})}});
const SIMOF={};for(const g of SIM)for(const d of g.d)SIMOF[d.id]=g;
if(typeof module!=='undefined')module.exports={SIM,SIMOF};
