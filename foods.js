// id|中文|English|aliases|group|kcal|protein|fat|carb|fibre (per 100 g edible, cooked)|unit:grams|default quantity
// Groups: G grains, P protein, D dairy, V vegetables, F fruit, O oils & nuts, X other
const FOODS=`
wrice|白飯|White rice|飯,米飯,白米飯,白米,絲苗,rice,steamed rice|G|140|2.7|.3|30|.4|bowl:200|1bowl
brice|糙米飯|Brown rice|糙米,紅米飯,紅米,red rice|G|138|3|1|29|1.8|bowl:200|1bowl
mrice|雜糧飯|Multigrain rice|五穀飯,五榖飯,十穀飯,五穀米,十穀米,雜糧,multigrain,mixed grain rice|G|140|3.5|1.2|29|2.5|bowl:200|1bowl
quin|藜麥|Quinoa|藜麥飯|G|120|4.4|1.9|21|2.8|bowl:185|.5bowl
congee|白粥|Plain congee|粥,稀飯,congee,porridge|G|65|1.2|.1|15|.2|bowl:250|1bowl
oat|燕麥粥|Oatmeal|燕麥,麥片,麥皮,oats,oat|G|70|2.5|1.5|12|1.7|bowl:250|1bowl
noodle|麵條|Noodles|麵,拉麵,烏冬,烏龍麵,蕎麥麵,noodle,udon,ramen,soba|G|130|4|.6|26|1.2|bowl:200|1bowl
vermi|米粉|Rice noodles|河粉,米線,瀨粉,冬粉,粉絲,vermicelli,rice noodle|G|110|1.6|.2|25|.8|bowl:200|1bowl
pasta|意大利麵|Pasta|意粉,義大利麵,通粉,通心粉,spaghetti,macaroni|G|157|5.8|.9|31|1.8|bowl:180|1bowl
bread|白麵包|White bread|麵包,吐司,方包,多士,土司,bread,toast|G|265|9|3.2|49|2.7|slice:35,pc:60|2slice
wbread|全麥麵包|Wholemeal bread|全麥吐司,全麥土司,全麥包,麥包,wholemeal toast,whole wheat bread,wholewheat bread,brown bread|G|250|12|3.5|43|6.5|slice:35,pc:60|2slice
bun|饅頭|Steamed bun|花卷,mantou,plain bun|G|230|7|1.2|47|1.5|pc:90|1pc
potato|馬鈴薯|Potato|薯仔,土豆,洋芋,薯蓉,mashed potato|G|80|1.9|.1|17|1.8|pc:180,bowl:180|.5pc
swpot|番薯|Sweet potato|地瓜,蕃薯,甘薯,yam|G|115|1.6|.2|27|3|pc:150,bowl:180|1pc
taro|芋頭|Taro|芋頭|G|125|2|.2|28|3|pc:200,bowl:160|.5bowl
corn|玉米|Corn|粟米,玉蜀黍,sweetcorn,corn on the cob|G|96|3.4|1.5|19|2.4|pc:130,bowl:160|1pc
pumpk|南瓜|Pumpkin|金瓜,butternut,squash|G|70|1.7|.2|15|2.5|bowl:200|.5bowl
redb|紅豆|Red beans|綠豆,adzuki bean,red bean,mung bean,kidney bean|G|125|8|.4|23|7|bowl:180,tbsp:15|.25bowl
cereal|早餐穀片|Breakfast cereal|玉米片,穀片,粟米片,cereal,cornflake,granola|G|375|8|4|78|6|bowl:40|1bowl
dumpl|水餃皮|Dumpling wrapper|餃子皮|G|250|7|1|52|1.5|pc:10|10pc
fries|薯條|French fries|炸薯條,fries,chips|G|312|3.4|15|41|3.8|pc:110,plate:150|1pc
chleg|雞腿（連皮）|Chicken leg, skin on|雞腿,雞髀,雞脾,雞腿肉,雞肉,雞,chicken leg,chicken|P|232|26|13.5|0|0|pc:114,slice:20|1pc
chleg2|雞腿（去皮）|Chicken leg, skinless|去皮雞腿,去皮雞髀,skinless chicken leg|P|174|24|8|0|0|pc:95,slice:20|1pc
drum|雞槌|Chicken drumstick|棒腿,棒棒腿,雞下髀,drumstick|P|216|27|11|0|0|pc:55|1pc
thigh|雞扒|Chicken thigh|雞上腿,雞排,雞腿排,chicken steak|P|232|25|14|0|0|pc:90|1pc
breast|雞胸肉|Chicken breast|雞胸,雞柳|P|165|31|3.6|0|0|pc:120,slice:20|1pc
wing|雞翼|Chicken wing|雞翅,雞中翼,雞翅膀|P|290|27|19.5|0|0|pc:34|2pc
duck|鴨肉|Duck|燒鴨,烤鴨,鴨,鵝,燒鵝,roast duck,goose|P|320|19|27|0|0|pc:120,slice:20|80g
beef|牛肉|Beef|牛扒,牛排,牛腱,steak,beef steak|P|217|26|12|0|0|pc:170,slice:20|90g
pork|豬肉（瘦）|Pork, lean|豬肉,瘦肉,豬扒,豬排,里肌,肉絲,肉片,pork,pork chop,meat,肉|P|210|27|10|0|0|pc:110,slice:20|90g
belly|五花肉|Pork belly|三層肉,腩肉,扣肉,燒肉,ribs,排骨,spare rib|P|390|18|35|0|0|slice:25,pc:40|80g
mince|豬絞肉|Minced pork|免治豬肉,絞肉,肉碎,肉餅,ground pork|P|290|24|21|0|0|tbsp:15|80g
charsiu|叉燒|Char siu|蜜汁叉燒,bbq pork,barbecue pork|P|250|24|13|10|0|slice:18|85g
lamb|羊肉|Lamb|羊扒,羊排,mutton|P|258|25|17|0|0|pc:90,slice:20|90g
saus|香腸|Sausage|腸仔,臘腸,熱狗腸,hot dog|P|300|13|27|3|0|pc:45|1pc
ham|火腿|Ham|煙火腿,gammon|P|200|17|13|3|0|slice:28|2slice
fish|魚（白肉）|Fish, white|魚,魚柳,鱸魚,石斑,鯛魚,吳郭魚,鱈魚,蒸魚,cod,seabass,tilapia,fish,fish fillet|P|115|23|2.5|0|0|pc:120,slice:35|100g
salmon|三文魚|Salmon|鮭魚,三文魚扒|P|206|22|12|0|0|pc:120,slice:20|100g
sardine|沙甸魚|Sardines|沙丁魚,罐頭沙甸魚,canned sardine,sardine|P|208|24.6|11.5|0|0|pc:25,can:90|4pc
macke|鯖魚|Mackerel|青花魚,秋刀魚,竹莢魚,saba,herring,希靈魚|P|262|24|18|0|0|pc:100,slice:35|100g
anchov|鯷魚|Anchovies|銀魚,白飯魚,江魚仔,anchovy|P|210|29|9.7|0|0|pc:4,tbsp:15|30g
predf|鯊魚、劍魚|Shark or swordfish|鯊魚,劍魚,旗魚,馬林魚,金目鯛,shark,swordfish,marlin,king mackerel|P|165|23|7.5|0|0|pc:150,slice:20|100g
tuna|吞拿魚|Tuna|鮪魚,金槍魚|P|125|26|2|0|0|pc:100,slice:15,can:110|80g
fball|魚蛋|Fish balls|魚丸,fish ball|P|120|11|3|12|0|pc:20|5pc
shrimp|蝦|Shrimp|蝦仁,大蝦,prawn|P|99|24|.3|.2|0|pc:12|6pc
squid|魷魚|Squid|花枝,墨魚,章魚,octopus,calamari|P|110|20|1.8|3.5|0|pc:150|80g
clam|蜆|Clams|鮑魚,abalone,蛤蜊,蛤蠣,青口,蠔,牡蠣,帶子,mussel,oyster,scallop|P|110|18|2|4.5|0|pc:10|8pc
egg|雞蛋|Egg|蛋,烚蛋,水煮蛋,荷包蛋,煎蛋,滑蛋,茶葉蛋,滷蛋,boiled egg|P|150|13|10.5|1.1|0|pc:50|1pc
eggw|蛋白|Egg white|egg whites|P|52|11|.2|.7|0|pc:33|1pc
tofu|豆腐|Tofu|板豆腐,滑豆腐,嫩豆腐,bean curd|P|80|8.1|4.5|2|.4|pc:80,slice:40,bowl:200|150g
dtofu|豆乾|Firm tofu|豆干,百頁,豆腐乾|P|160|17|9|4|1|pc:35,slice:10|2pc
soy|無糖豆漿|Soy milk, unsweetened|豆漿,豆奶,soy milk,soya milk,soymilk,unsweetened soy milk|P|35|3.3|1.8|1.8|.6|cup:240|1cup
edam|毛豆|Edamame|枝豆,黃豆,soybean|P|125|12|5.5|9|5|bowl:150|.5bowl
milk|全脂牛奶|Whole milk|牛奶,鮮奶,奶,milk,full cream milk|D|62|3.2|3.4|4.8|0|cup:240|1cup
lmilk|低脂奶|Low-fat milk|低脂牛奶,低脂鮮奶,low fat milk,semi-skimmed milk|D|46|3.3|1.4|4.9|0|cup:240|1cup
smilk|脫脂奶|Skimmed milk|脫脂牛奶,skim milk,fat-free milk|D|35|3.4|.1|5|0|cup:240|1cup
yog|原味乳酪|Plain yogurt|乳酪,優格,無糖優格,優酪乳,希臘乳酪,yoghurt,yogurt,greek yogurt|D|63|3.8|3|5|0|cup:210,bowl:210,tbsp:15|.5cup
cheese|芝士|Cheese|起司,乳酪片,芝士片,起士|D|320|19|25|4|0|slice:20,pc:20|1slice
tomato|番茄|Tomato|蕃茄,西紅柿,大番茄,tomatoes|V|18|.9|.2|3.9|1.2|pc:150,bowl:180,slice:20|1pc
ctom|小番茄|Cherry tomatoes|車厘茄,聖女番茄,cherry tomato|F|32|1|.3|7|1.5|pc:15,bowl:150|10pc
choy|青菜|Leafy greens|蔬菜,菜,菜心,白菜,小白菜,芥蘭,油菜,生菜,通菜,空心菜,地瓜葉,青江菜,高麗菜,椰菜,娃娃菜,燙青菜,vegetable,veggie,greens,green vegetable,choy sum,bok choy,cabbage,lettuce,kale|V|22|1.8|.3|3.6|2|bowl:200,plate:200|.5bowl
spin|菠菜|Spinach|莧菜|V|23|2.9|.4|3.6|2.4|bowl:200,plate:200|.5bowl
broc|西蘭花|Broccoli|花椰菜,青花菜,椰菜花,cauliflower|V|33|2.6|.4|6|3|bowl:160,pc:15|.5bowl
carrot|紅蘿蔔|Carrot|胡蘿蔔,甘筍|V|38|.9|.2|8.5|2.9|pc:80,bowl:160|.5bowl
radish|白蘿蔔|White radish|蘿蔔,daikon,radish,turnip|V|18|.6|.1|4|1.5|bowl:180|.5bowl
cuc|青瓜|Cucumber|黃瓜,小黃瓜,翠玉瓜,櫛瓜,節瓜,冬瓜,絲瓜,苦瓜,zucchini,courgette|V|15|.7|.1|3.4|.8|pc:150,bowl:150|.5bowl
eggpl|茄子|Eggplant|矮瓜,aubergine|V|28|.9|.2|6.5|2.6|pc:200,bowl:180|.5bowl
pepper|甜椒|Bell pepper|青椒,彩椒,燈籠椒,capsicum|V|28|1|.3|6.2|2|pc:120,bowl:150|.5bowl
onion|洋蔥|Onion|洋蔥|V|42|1.1|.1|9.8|1.6|pc:150,bowl:160|.5pc
mush|菇類|Mushrooms|冬菇,香菇,蘑菇,金菇,金針菇,杏鮑菇,木耳,mushroom|V|28|2.6|.4|5|2.6|bowl:150,pc:15|.5bowl
bean|四季豆|Green beans|豆角,秋葵,荷蘭豆,green bean,okra|V|32|1.9|.3|7|3|bowl:150|.5bowl
salad|沙律菜|Salad leaves|沙律,沙拉,salad|V|18|1.4|.2|3.2|1.6|bowl:80,plate:120|1bowl
kelp|海帶|Seaweed|紫菜,昆布,kelp,nori|V|20|1.2|.3|4|2.5|bowl:120|.5bowl
apple|蘋果|Apple|apple|F|52|.3|.2|13.8|2.4|pc:150,slice:20|1pc
banana|香蕉|Banana|蕉|F|89|1.1|.3|22.8|2.6|pc:100|1pc
orange|橙|Orange|柳丁,橘子,柑,桔,mandarin,tangerine|F|47|.9|.1|11.8|2.4|pc:130|1pc
guava|番石榴|Guava|芭樂|F|45|.8|.2|10.5|3.3|pc:250,bowl:150|.5pc
kiwi|奇異果|Kiwi|獼猴桃,kiwifruit|F|61|1.1|.5|14.7|3|pc:75|1pc
grape|葡萄|Grapes|提子|F|69|.7|.2|18|.9|pc:7,bowl:130|13pc
berry|莓果|Berries|火龍果,dragon fruit,dragonfruit,車厘子,櫻桃,cherry,cherries,草莓,士多啤梨,藍莓,strawberry,strawberries,blueberry,blueberries,berries|F|40|.7|.3|9.5|2.2|pc:15,bowl:150,cup:150|1bowl
mango|芒果|Mango|mangoes|F|60|.8|.4|15|1.6|pc:220,bowl:150|.5pc
papaya|木瓜|Papaya|木瓜|F|43|.5|.3|10.8|1.7|bowl:150|1bowl
pine|菠蘿|Pineapple|鳳梨|F|50|.5|.1|13|1.4|slice:80,bowl:150|1slice
melon|西瓜|Watermelon|哈密瓜,蜜瓜,melon,cantaloupe|F|32|.6|.2|7.8|.5|slice:200,bowl:150|1bowl
pear|梨|Pear|雪梨,水蜜桃,桃,peach,peaches,plum|F|52|.4|.1|13|2.8|pc:160|1pc
fruit|水果|Mixed fruit|生果,雜果,fruit|F|55|.6|.2|14|2|pc:130,bowl:150|1bowl
oil|烹調油|Cooking oil|油,橄欖油,芥花籽油,麻油,olive oil,oil,sesame oil,vegetable oil|O|884|0|100|0|0|tsp:5,tbsp:14|1tsp
butter|牛油|Butter|奶油,植物牛油,margarine|O|717|.9|81|.1|0|tsp:5,tbsp:14|1tsp
lard|豬油、牛脂|Lard or tallow|豬油,牛脂,牛板油,lard,tallow,beef tallow,雞油|O|900|0|100|0|0|tsp:5,tbsp:13|1tsp
coco|椰子油|Coconut oil|椰油,coconut oil|O|892|0|99|0|0|tsp:5,tbsp:14|1tsp
mayo|沙律醬|Mayonnaise|美乃滋,蛋黃醬,沙拉醬,mayo,salad dressing|O|680|1|75|1|0|tsp:5,tbsp:14|1tbsp
avo|牛油果|Avocado|酪梨|O|160|2|14.7|8.5|6.7|pc:150|.5pc
nuts|堅果|Mixed nuts|果仁,杏仁,腰果,核桃,花生,almond,cashew,walnut,peanut,nut|O|600|20|52|21|8|pc:1.3,tbsp:9,tsp:3|1tbsp
seed|芝麻|Seeds|亞麻籽,奇亞籽,南瓜籽,瓜子,sesame,chia seed,flaxseed,sunflower seed,seed|O|560|19|47|24|14|tbsp:9,tsp:3|1tsp
pbut|花生醬|Peanut butter|芝麻醬,tahini|O|590|24|50|21|6|tbsp:16,tsp:5|1tbsp
juice|果汁|Fruit juice|橙汁,蘋果汁,orange juice,apple juice,juice|X|45|.5|.1|10.8|.2|cup:240|1cup
cola|汽水|Soft drink|可樂,雪碧,coke,cola,soda|X|42|0|0|10.6|0|cup:240,pc:330|1pc
btea|奶茶|Milk tea|港式奶茶,milk tea|X|50|1|1.8|7.5|0|cup:240|1cup
bubble|珍珠奶茶|Bubble tea|波霸奶茶,boba,boba tea,bubble milk tea|X|75|.8|1.8|14|.1|cup:500|1cup
coffee|黑咖啡|Black coffee|咖啡,美式咖啡,齋啡,coffee,americano|X|2|.1|0|0|0|cup:240|1cup
latte|鮮奶咖啡|Latte|拿鐵,cappuccino,flat white|D|45|2.4|2.4|3.6|0|cup:300|1cup
tea|茶|Tea|清茶,綠茶,紅茶,烏龍茶,普洱,green tea|X|1|0|0|.2|0|cup:240|1cup
sugar|糖|Sugar|砂糖,蜜糖,蜂蜜,honey,果醬,jam|X|387|0|0|100|0|tsp:4,tbsp:12|1tsp
cake|蛋糕|Cake|西餅,cheesecake|X|370|5|17|50|.8|pc:90,slice:90|1pc
cookie|餅乾|Biscuits|曲奇,cookie,biscuit,cracker|X|480|6|21|66|2|pc:12|3pc
choc|巧克力|Chocolate|朱古力|X|540|6|31|59|4|pc:10|3pc
ice|雪糕|Ice cream|冰淇淋,icecream|X|207|3.5|11|24|.7|pc:70,cup:130|1pc
crisp|薯片|Potato chips|洋芋片,crisps,potato chip|X|536|7|35|53|4.8|pc:50|1pc
beer|啤酒|Beer|beer|X|43|.5|0|3.6|0|cup:240,pc:330|1pc
wine|紅酒|Wine|白酒,red wine,white wine|X|84|.1|0|2.6|0|cup:150|1cup
soup|清湯|Clear soup|湯,例湯,soup|X|15|1.2|.6|1|.2|bowl:240|1bowl
soupb|濃湯、辣湯底|Rich or spicy broth|濃湯,湯底,broth,curry soup|X|35|1|2.5|2|.2|bowl:300|1bowl
salt|食鹽|Table salt|table salt,salt|X|0|0|0|0|0|tsp:6|.25tsp
soys|豉油|Soy sauce|醬油,生抽,老抽,soy sauce|X|60|8|.1|5.6|.8|tsp:6,tbsp:18|2tsp
oyst|蠔油|Oyster sauce|oyster sauce,海鮮醬,hoisin sauce|X|110|1.5|.2|25|.3|tsp:6,tbsp:18|2tsp
ketch|茄汁|Ketchup|番茄醬,ketchup,tomato sauce|X|105|1.2|.1|26|.5|tsp:5,tbsp:16|1tbsp
schili|甜辣醬|Sweet chilli sauce|辣椒醬,chilli sauce,chili sauce,sweet chilli sauce,sweet chili sauce|X|200|.5|.3|48|1|tsp:6,tbsp:18|1tbsp
gravy|肉汁|Gravy|燒汁,gravy,jus|X|50|2|2|6|.2|tbsp:16|3tbsp
syrup|糖漿|Syrup|楓糖漿,maple syrup,syrup|X|260|0|0|67|0|tsp:7,tbsp:20|1tbsp
sroll|春卷|Spring roll|spring roll,egg roll|G|250|6|13|28|2|pc:45|2pc
instn|即食麵|Instant noodles|公仔麵,泡麵,方便麵,instant noodle|G|190|4|7.5|26|1.2|bowl:220|1bowl
panck|班戟|Pancake|鬆餅,熱香餅,pancake|G|230|6|9|31|1|pc:50|2pc
galet|蕎麥薄餅|Buckwheat crepe|可麗餅,galette,crepe|G|200|7|6|31|3|pc:120|1pc
fchick|炸雞扒|Breaded chicken|炸雞,吉列雞扒,fried chicken,chicken nugget|P|260|18|15|14|.8|pc:130|1pc
tpuff|豆卜|Tofu puffs|油豆腐,豆腐泡,tofu puff|P|270|18|20|5|1|pc:10|5pc
bacon|煙肉|Bacon|培根,bacon|P|400|32|30|1|0|slice:15|2slice
cured|風乾火腿|Cured ham or beef|風乾牛肉,prosciutto,parma ham,bresaola,cured ham|P|200|28|9|.5|0|slice:12|3slice
floss|肉鬆|Meat floss|魚鬆,pork floss|P|400|35|15|30|1|tbsp:6|2tbsp
peas|青豆|Green peas|豌豆,green pea,pea|G|84|5.4|.2|15.6|5.5|bowl:160,tbsp:10|.5bowl
brus|椰菜仔|Brussels sprouts|孢子甘藍,抱子甘藍,brussels sprout,brussel sprout|V|36|2.6|.5|7|2.6|pc:20,bowl:150|5pc
rcab|紅椰菜|Red cabbage|紫椰菜,紫甘藍,red cabbage|V|60|1.4|1.5|11|2.5|bowl:150|.5bowl
mgreen|鹹酸菜|Pickled mustard greens|酸菜,梅菜,榨菜,雪菜,pickled vegetable,pickled mustard green|V|25|1.5|.3|4|2.5|bowl:150|.25bowl
gherk|酸青瓜|Gherkins|gherkin,pickle,漬物,漬薑,pickled ginger|V|14|.5|.2|2.5|1|pc:8,slice:5|3pc
olive|橄欖|Olives|黑橄欖,青橄欖,olive|O|130|.9|13|4|3.3|pc:4|6pc
flour|麵粉|Flour|小麥粉,wheat flour|G|364|10|1|76|2.7|tbsp:8|2tbsp
cream|忌廉|Cream|鮮奶油,淡忌廉,double cream,heavy cream|O|343|2|36|3.8|0|tbsp:15|2tbsp
fsauce|魚露|Fish sauce|fish sauce|X|35|5.1|0|3.6|0|tbsp:18,tsp:6|1tbsp
brisk|牛腩|Beef brisket|牛尾,牛仔骨,牛小排,brisket,oxtail,short rib|P|291|27|20|0|0|slice:25,pc:35|90g
cmilk|椰奶|Coconut milk|椰漿,椰汁,coconut cream|O|197|2|21|2.8|0|bowl:240,tbsp:15|4tbsp
cpaste|咖喱醬|Curry paste|咖喱膽,咖哩塊,curry roux|X|150|3|9|14|4|tbsp:18|1tbsp
pastry|酥皮|Pastry|千層酥皮,批皮,pie crust,puff pastry|G|558|7.4|38|46|1.5|slice:60|60g
chili|參巴辣椒醬|Sambal|叁巴,sambal|X|150|2|11|11|2|tbsp:18|1tbsp
gochu|韓式辣醬|Gochujang|韓國辣椒醬,gochujang|X|190|4.5|1.5|41|4|tbsp:18|1tbsp
lentil|扁豆|Lentils|小扁豆,紅扁豆,lentil|P|116|9|.4|20|7.9|bowl:200,tbsp:13|.5bowl
chick|鷹嘴豆|Chickpeas|雞心豆,chickpea,garbanzo,hummus|P|164|8.9|2.6|27|7.6|bowl:165,tbsp:12|.5bowl
lapch|臘腸|Chinese sausage|臘肉,潤腸,lap cheong|P|480|22|38|12|0|pc:40,slice:5|1pc
tonk|炸肉排|Breaded fried cutlet|吉列豬排,吉列雞扒,breaded cutlet|P|300|19|19|13|.7|pc:130,slice:25|1pc
miso|味噌|Miso|麵豉,大醬,miso paste,doenjang|X|198|13|6|25|5.4|tbsp:17|1tbsp
kimchi|韓式泡菜|Kimchi|泡菜,kimchi|V|15|1.1|.5|2.4|1.6|bowl:150|.5bowl
choriz|西班牙辣肉腸|Chorizo|辣肉腸,chorizo|P|341|19|28|2.6|0|slice:8,pc:60|5slice
bbean|茄汁焗豆|Baked beans|焗豆,茄汁豆,baked bean|P|94|4.8|.4|21|4.1|bowl:220,tbsp:18,can:400|.5bowl
skraut|德國酸椰菜|Sauerkraut|sauerkraut|V|19|.9|.1|4.3|2.9|bowl:140|.5bowl
coconut|椰絲|Coconut, grated|椰肉,椰茸,desiccated coconut|O|660|6.9|65|24|16|tbsp:6|1tbsp
ypud|約克郡布丁|Yorkshire pudding|popover|G|268|11|9.2|35|1.1|pc:30|1pc
lunch|午餐肉|Luncheon meat|餐肉,spam,luncheon meat|P|315|13|27|4.6|0|slice:25|2slice
crab|蟹肉|Crab|螃蟹,蟹,crab meat|P|83|18|.7|0|0|pc:130,tbsp:12|90g
srice|糯米飯|Sticky rice|糯米,glutinous rice|G|150|3|.3|33|.8|bowl:200|1bowl
paneer|印度芝士|Paneer|paneer|P|320|20|26|4|0|pc:15|6pc
dosa|印度米漿餅|Dosa or idli, plain|plain dosa,plain idli|G|210|5.7|4|37|1.8|pc:80|1pc
roastp|烤薯仔|Roast potatoes|薯角,薯餅,roasted potato,potato wedge,hash brown|G|131|2.4|4.9|20|2.1|pc:50|4pc
pretz|鹼水包|Soft pretzel|soft pretzel|G|340|8.1|3.1|70|1.7|pc:90|1pc
eel|鰻魚|Eel|河鰻,eel|P|236|24|15|0|0|slice:45|2slice
rcake|年糕|Rice cakes|韓國年糕,rice cake|G|225|4|.6|50|1|pc:10,bowl:200|1bowl
cmrice|椰香飯|Coconut rice|coconut rice|G|267|3.6|17|27|1.9|bowl:200|1bowl
cmlk|煉奶|Condensed milk|條煉奶,condensed milk|X|321|7.9|8.7|54|0|tbsp:19|1tbsp
naan|印度烤餅|Naan|烤餅,naan|G|291|9.6|5.7|50|2.2|pc:90|1pc
milkp|奶粉|Milk powder|milk powder|D|362|36|.8|52|0|tbsp:8|3tbsp
scone|英式鬆餅|Scone|司康,司康餅|G|382|6.7|18|48|1.2|pc:60|1pc
pate|肝醬|Pâté|鵝肝,鵝肝醬,liver pate|P|319|14|28|1.5|0|tbsp:15|2tbsp
crois|牛角包|Croissant|牛角酥,可頌|G|406|8.2|21|46|2.6|pc:60|1pc
knuck|豬手|Pork knuckle|豬腳,豬蹄,豬肘,pork hock|P|270|24|19|0|0|pc:200|1pc
ccheese|忌廉芝士|Cream cheese|奶油乳酪,cream cheese|O|350|6.2|34|5.5|0|tbsp:15|2tbsp
bamboo|竹筍|Bamboo shoots|筍,筍乾,筍片,筍絲,bamboo shoot,menma|V|19|1.7|.4|3.2|1.4|bowl:130|.5bowl
sprout|芽菜|Bean sprouts|豆芽,大豆芽菜,銀芽,bean sprout,beansprout|V|21|2|.1|4.2|.8|bowl:120|.5bowl
mbeef|免治牛肉|Minced beef|牛絞肉,牛肉碎,minced beef,ground beef,beef mince|P|253|27|15|0|0|tbsp:15|90g
`.trim().split('\n').map(l=>{const a=l.split('|'),us={};a[10].split(',').forEach(x=>{const[u,g]=x.split(':');us[u]=+g});const d=a[11].match(/^([\d.]+)(\w+)$/);
return{id:a[0],zh:a[1],en:a[2],al:a[3].split(','),grp:a[4],per:a.slice(5,10).map(Number),us,dq:+d[1],du:d[2]}});
// Sodium, approximate mg per 100 g. Plain foods are counted without added salt, which is listed as its own item.
const NA={};`bamboo7 flour2 cream21 fsauce7851 brisk65 cmilk13 cpaste2500 pastry253 chili1300 gochu2700 lentil2 chick7 lapch1700 tonk350 miso3728 kimchi498 choriz983 bbean343 skraut661 coconut37 ypud284 lunch1411 crab395 srice5 paneer30 dosa309 roastp156 pretz783 eel65 rcake200 cmrice182 cmlk127 naan465 milkp535 scone446 pate697 crois384 knuck500 ccheese314 sprout10 mbeef80 wrice1 brice4 mrice3 quin7 congee5 oat5 noodle130 vermi20 pasta50 bread480 wbread450 bun300 potato6 swpot30 taro15 corn15 pumpk2 redb5 cereal500 dumpl350 fries210
chleg90 chleg290 drum95 thigh90 breast75 wing85 duck300 beef60 pork60 belly60 mince75 charsiu800 lamb70 saus900 ham1100 fish90 salmon60 sardine400 macke90 anchov800 predf90 tuna250 fball650 shrimp200 squid300 clam300
egg140 eggw165 tofu10 dtofu300 soy40 edam6 milk45 lmilk45 smilk45 yog50 cheese900 tomato5 ctom5 choy40 spin70 broc35 carrot60 radish35 cuc2 eggpl2 pepper4 onion4 mush5 bean3 salad20 kelp400
apple1 banana1 orange1 guava2 kiwi3 grape2 berry1 mango1 papaya8 pine1 melon10 pear1 fruit2 oil0 butter600 lard0 coco0 mayo600 avo7 nuts5 seed15 pbut400 juice2 cola5 btea30 bubble20 coffee2 latte45 tea1 sugar1 cake300 cookie400 choc60 ice80 crisp500 beer4 wine5
soup300 soupb400 salt39300 soys5600 oyst2700 ketch900 schili1200 gravy400 syrup10 sroll450 instn600 panck450 galet400 fchick500 tpuff20 bacon1700 cured1900 floss1600 peas5 brus20 rcab150 mgreen900 gherk900 olive1000`.trim().split(/\s+/).forEach(x=>{const f=FOODS.map(f=>f.id).filter(d=>x.startsWith(d)&&/^\d+$/.test(x.slice(d.length))).sort((a,b)=>a.length-b.length);NA[f.length>1&&x==='chleg290'?'chleg2':f[0]]=+x.slice((x==='chleg290'?'chleg2':f[0]).length)});
// Mixed dishes, split into ingredients: 中文|English|aliases|food:grams for one ordinary portion
const DISHES=`
叉燒飯|Char siu rice|char siu rice,bbq pork rice|wrice:300,charsiu:100,choy:50,oil:5
燒鴨飯|Roast duck rice|燒鵝飯,烤鴨飯|wrice:300,duck:100,choy:50
炒飯|Fried rice|揚州炒飯,蛋炒飯,egg fried rice|wrice:300,egg:50,charsiu:30,choy:30,oil:20
滷肉飯|Braised pork rice|魯肉飯,肉燥飯|wrice:250,belly:60,oil:5
雞肉飯|Chicken rice|海南雞飯,火雞肉飯,hainanese chicken rice|wrice:300,chleg:110,cuc:40,oil:8
牛肉麵|Beef noodle soup|紅燒牛肉麵,牛腩麵,beef noodle|noodle:350,beef:90,choy:60,oil:8
雲吞麵|Wonton noodles|餛飩麵,wonton noodle|noodle:250,shrimp:50,mince:40,dumpl:40,choy:40,oil:5
炒麵|Fried noodles|炒河粉,乾炒牛河,炒米粉,chow mein,fried noodle|noodle:300,pork:50,choy:80,oil:22
番茄炒蛋|Tomato and egg|蕃茄炒蛋,番茄煮蛋,tomato egg,scrambled eggs with tomato|tomato:150,egg:100,oil:8
麻婆豆腐|Mapo tofu|mapo tofu|tofu:200,mince:40,oil:15
宮保雞丁|Kung pao chicken|kung pao chicken|breast:120,pepper:50,nuts:15,oil:12
三明治|Sandwich|三文治,火腿三明治,ham sandwich|bread:70,ham:28,egg:30,choy:20,mayo:8
漢堡|Hamburger|漢堡包,burger,cheeseburger|bread:60,beef:80,cheese:20,choy:20,mayo:8
薄餅|Pizza, 2 slices|披薩,比薩,pizza|bread:130,cheese:55,ham:25,tomato:30,oil:6
壽司|Sushi, 8 pieces|sushi|wrice:180,salmon:60,kelp:5
飯糰|Rice ball|御飯糰,onigiri|wrice:110,tuna:25,kelp:2,mayo:4
蛋餅|Taiwanese egg crepe|egg crepe|bread:55,egg:50,oil:10
皮蛋瘦肉粥|Pork and century egg congee|瘦肉粥,pork congee|congee:350,pork:40,egg:25
羅宋湯|Borscht|borscht|tomato:80,potato:60,choy:60,beef:30,oil:5
`.trim().split('\n').map(l=>{const a=l.split('|');return{zh:a[0],en:a[1],al:a[2].split(','),parts:a[3].split(',').map(p=>p.split(':'))}});
// Dumplings are counted by the piece
DISHES.push({zh:'水餃',en:'Dumplings',al:['餃子','煎餃','dumpling','gyoza'],each:1,dn:10,parts:[['dumpl',10],['mince',7],['choy',7]]});
if(typeof module!=='undefined')module.exports={FOODS,DISHES,NA};
