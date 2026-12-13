(function(){'use strict';
const ART={"egg_cashTower":{"f":"egg_cashTower.webp","w":375,"h":1148,"src":"props/easter/cash-tower-cut.png","base":0.9983,"v":"16b85576"},"egg_cashPile":{"f":"egg_cashPile.webp","w":520,"h":465,"src":"props/easter/cash-pile-cut.png","base":0.8767,"v":"d26e47db"},"egg_cashPallet":{"f":"egg_cashPallet.webp","w":620,"h":653,"src":"props/easter/cash-pallet-cut.png","base":0.9955,"v":"0746d05e"},"egg_cashDuffel":{"f":"egg_cashDuffel.webp","w":520,"h":471,"src":"props/easter/cash-duffel-cut.png","base":0.9939,"v":"2ece26fb"},"egg_cashDuffelB":{"f":"egg_cashDuffelB.webp","w":520,"h":386,"src":"props/easter/cash-duffel-b-cut.png","base":0.9932,"v":"73836c34"},"egg_safe":{"f":"egg_safe.webp","w":482,"h":588,"src":"props/easter/safe-cut.png","base":0.9966,"v":"846b7c81"},"egg_champagne":{"f":"egg_champagne.webp","w":272,"h":861,"src":"props/easter/champagne-cut.png","base":0.9977,"v":"f5897625"},"egg_goldStack":{"f":"egg_goldStack.webp","w":520,"h":418,"src":"props/easter/gold-stack-cut.png","base":0.9987,"v":"aa318d09"},"bg":{"f":"bg.webp","w":2200,"h":1228,"src":"bg/office-C1.png","v":"aa39826f","a":"bg.avif","av":"21126e14"},"frame":{"f":"frame.webp","w":1500,"h":1223,"src":"frame/frame-C1-cut.png","topStep":3,"top":[0,135,131,127,123,68,63,60,57,55,52,50,48,45,43,40,38,35,33,30,28,25,23,21,19,17,14,12,9,7,5,3,2,1,3,5,8,10,12,15,17,19,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,25,27,30,33,36,39,41,44,46,48,50,53,56,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,70,72,72,72,72,71,70,70,69,69,68,68,68,67,67,67,67,66,66,65,65,65,64,64,63,63,63,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,58,52,49,47,45,43,40,37,34,31,29,29,29,29,29,29,29,29,29,29,29,29,29,29,30,33,38,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,40,35,31,29,28,28,28,28,28,28,28,28,28,28,28,28,29,29,31,34,37,40,43,45,48,50,52,62,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,68,69,69,69,69,69,68,67,66,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,55,52,49,47,44,42,40,37,35,33,31,28,26,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,22,21,19,17,14,12,10,8,6,3,2,1,3,5,8,11,14,16,19,21,23,25,28,30,33,35,38,40,42,45,47,49,51,54,56,58,61,65,123,126,130,133,138],"v":"eb2b6990"},"hudArrow":{"f":"hudArrow.webp","w":328,"h":327,"src":"hud/hud-C1-cut.png","x":0,"y":0,"cw":326,"of":[1600,327],"v":"4a4872f3"},"hudPanelL":{"f":"hudPanelL.webp","w":116,"h":327,"src":"hud/hud-C1-cut.png","x":326,"y":0,"cw":114,"of":[1600,327],"v":"4cace55f"},"hudPanelM":{"f":"hudPanelM.webp","w":622,"h":327,"src":"hud/hud-C1-cut.png","x":440,"y":0,"cw":620,"of":[1600,327],"v":"53f64ce8"},"hudPanelR":{"f":"hudPanelR.webp","w":114,"h":327,"src":"hud/hud-C1-cut.png","x":1060,"y":0,"cw":112,"of":[1600,327],"v":"4470457a"},"hudSpin":{"f":"hudSpin.webp","w":323,"h":327,"src":"hud/hud-C1-cut.png","x":1172,"y":0,"cw":428,"of":[1600,327],"v":"0dc3cc94"},"ledge":{"f":"ledge.webp","w":328,"h":327,"src":"hud/hud-C1-cut.png","of":[1600,327],"top":[0.0238,0.1424],"v":"11d449c0"},"hudAuto":{"f":"hudAuto.webp","w":117,"h":115,"src":"hud/hud-C1-cut.png","x":1483,"y":57,"cw":117,"of":[1600,327],"v":"a838c818"},"hudTurbo":{"f":"hudTurbo.webp","w":125,"h":115,"src":"hud/hud-C1-cut.png","x":1463,"y":169,"cw":125,"of":[1600,327],"v":"0599c1e9"},"logo":{"f":"logo.webp","w":800,"h":407,"src":"logo/logo-C-raster-cut.png","v":"9955b864"},"man":{"f":"man.webp","w":1500,"h":1212,"src":"hero/man-A-cut.png","v":"bafe9229"},"sym0":{"f":"sym0.webp","w":360,"h":337,"src":"symbols/yacht-cut.png","name":"YACHT","v":"e93fc442"},"sym1":{"f":"sym1.webp","w":360,"h":466,"src":"symbols/briefcase-cut.png","name":"BRIEFCASE","v":"6d841500"},"sym2":{"f":"sym2.webp","w":360,"h":591,"src":"symbols/gold-watch-cut.png","name":"GOLD WATCH","v":"5836e385"},"sym3":{"f":"sym3.webp","w":360,"h":353,"src":"symbols/cigar-box-cut.png","name":"CIGAR BOX","v":"8b84bc86"},"sym4":{"f":"sym4.webp","w":360,"h":396,"src":"symbols/gold-pen-cut.png","name":"GOLD PEN","v":"6d040085"},"sym5":{"f":"sym5.webp","w":360,"h":287,"src":"symbols/cufflinks-cut.png","name":"CUFFLINKS","v":"50030dd1"},"sym6":{"f":"sym6.webp","w":360,"h":299,"src":"symbols/business-card-cut.png","name":"BUSINESS CARD","v":"1872fcba"},"sym7":{"f":"sym7.webp","w":360,"h":393,"src":"symbols/espresso-cup-cut.png","name":"ESPRESSO","v":"4581da35"},"sym8":{"f":"sym8.webp","w":360,"h":443,"src":"symbols/whisky-neat-cut.png","name":"WHISKY","v":"2b92717b"},"sym9":{"f":"sym9.webp","w":360,"h":604,"src":"symbols/ph-button-cut.png","name":"PENTHOUSE BUTTON","v":"c46b3b5f"},"sym10":{"f":"sym10.webp","w":360,"h":348,"src":"symbols/contract-cut.png","name":"CONTRACT","v":"43a9ff0d"},"wild_glass_back":{"f":"wild_glass_back.webp","w":360,"h":440,"src":"layers/whisky-painted/glass_back.png","layer":"wild","v":"470b7422"},"wild_whisky_body":{"f":"wild_whisky_body.webp","w":360,"h":440,"src":"layers/whisky-painted/whisky_body.png","layer":"wild","v":"debf8878"},"wild_whisky_surface":{"f":"wild_whisky_surface.webp","w":360,"h":440,"src":"layers/whisky-painted/whisky_surface.png","layer":"wild","v":"7009719b"},"wild_ice_1":{"f":"wild_ice_1.webp","w":360,"h":440,"src":"layers/whisky-painted/ice_1.png","layer":"wild","v":"562b66a0"},"wild_ice_2":{"f":"wild_ice_2.webp","w":360,"h":440,"src":"layers/whisky-painted/ice_2.png","layer":"wild","v":"4a0c9ebf"},"wild_ice_3":{"f":"wild_ice_3.webp","w":360,"h":440,"src":"layers/whisky-painted/ice_3.png","layer":"wild","v":"a09c9d0a"},"wild_whisky_front":{"f":"wild_whisky_front.webp","w":360,"h":440,"src":"layers/whisky-painted/whisky_front.png","layer":"wild","v":"297ff802"},"wild_glass_front":{"f":"wild_glass_front.webp","w":360,"h":440,"src":"layers/whisky-painted/glass_front.png","layer":"wild","v":"bf083f50"},"form_empty":{"f":"form_empty.webp","w":384,"h":342,"src":"forms/form-empty.png","num":[0.1709,0.1908,0.6592,0.5713],"obj":[0.001,0.0735,0.999,0.864],"pan":[0.126,0.1283,0.749,0.6963],"ink":"gold","v":"c558edb0"},"form_paper":{"f":"form_paper.webp","w":384,"h":342,"src":"forms/form-paper.png","num":[0.1924,0.2785,0.6143,0.3958],"obj":[0,0.0746,0.9941,0.8651],"pan":[0.1504,0.2346,0.6982,0.4836],"ink":"ink","v":"f09a7c23"},"form_bronze":{"f":"form_bronze.webp","w":384,"h":342,"src":"forms/form-bronze.png","num":[0.2354,0.2588,0.5313,0.4353],"obj":[0.002,0.0735,0.9961,0.8586],"pan":[0.1992,0.2105,0.6035,0.5318],"ink":"gold","v":"7c82985f"},"form_gold":{"f":"form_gold.webp","w":384,"h":342,"src":"forms/form-gold.png","num":[0.2539,0.3224,0.4922,0.3344],"obj":[0.001,0.1129,0.9971,0.8246],"pan":[0.2207,0.2851,0.5586,0.409],"ink":"gold","v":"9fea68b0"},"form_diamond":{"f":"form_diamond.webp","w":384,"h":342,"src":"forms/form-diamond.png","num":[0.2246,0.3059,0.5498,0.3586],"obj":[0.0068,0.1184,0.9863,0.773],"pan":[0.1875,0.2664,0.624,0.4375],"ink":"gold","v":"2410013f"},"letters_gold":{"f":"letters_gold.webp","w":1099,"h":948,"src":"lettering/glyphs","letters":{"cap":1,"cw":1.404,"ch":1.4091,"base":1.1717,"pad":0.0303,"cols":7,"rows":6,"space":0.298,"g":{"0":[0,0.8333,0.8232,-0.0051],"1":[1,0.5455,0.8232,0.1364],"2":[2,0.7576,0.8232,0.0303],"3":[3,0.7828,0.8232,0.0202],"4":[4,0.8636,0.8232,-0.0202],"5":[5,0.7828,0.8232,0.0202],"6":[6,0.7929,0.8232,0.0152],"7":[7,0.7626,0.8232,0.0303],"8":[8,0.803,0.8232,0.0101],"9":[9,0.7929,0.8232,0.0152],"A":[10,1.0303,1.101,0.0354],"B":[11,0.8939,0.9646,0.0354],"C":[12,0.8889,0.9596,0.0354],"D":[13,0.9646,1.0354,0.0354],"E":[14,0.8586,0.9293,0.0354],"F":[15,0.8232,0.8939,0.0354],"G":[16,0.9949,1.0657,0.0354],"H":[17,1.0152,1.0859,0.0354],"I":[18,0.4747,0.5455,0.0354],"J":[19,0.697,0.7677,0.0354],"K":[20,0.9848,1.0556,0.0354],"L":[21,0.8232,0.8939,0.0354],"M":[22,1.1717,1.2424,0.0354],"N":[23,0.9798,1.0505,0.0354],"O":[24,0.9747,1.0455,0.0354],"P":[25,0.8535,0.9242,0.0354],"Q":[26,1.0101,1.0808,0.0354],"R":[27,0.9697,1.0404,0.0354],"S":[28,0.7626,0.8333,0.0354],"T":[29,0.8939,0.9646,0.0354],"U":[30,0.9798,1.0505,0.0354],"V":[31,1.0202,1.0909,0.0354],"W":[32,1.3434,1.4141,0.0354],"X":[33,0.9899,1.0606,0.0354],"Y":[34,0.9798,1.0505,0.0354],"Z":[35,0.8232,0.8939,0.0354],"x":[36,0.6313,0.702,0.0354],"$":[37,0.7626,0.8333,0.0354],",":[38,0.2929,0.3636,0.0354],".":[39,0.2929,0.3636,0.0354],"%":[40,1.0404,1.1111,0.0354]},"kern":{"$1":-0.1869,"$2":-0.0606,"$3":-0.0354,"$4":0.0253,"$5":-0.0455,"$6":-0.0152,"$7":-0.0909,"$9":-0.0758,",0":-0.0505,",1":-0.1212,",2":-0.0253,",3":-0.0152,",5":-0.0202,",6":-0.0657,",7":-0.1212,",8":-0.0152,",9":-0.0606,".0":-0.0455,".1":-0.1212,".2":-0.0253,".3":-0.0152,".5":-0.0202,".6":-0.0606,".7":-0.1212,".8":-0.0152,".9":-0.0606,"x1":-0.1768,"x2":-0.0758,"x3":-0.0404,"x4":0.0202,"x5":-0.0505,"x6":-0.0303,"x7":-0.0303,"x9":-0.0152,"%1":-0.1869,"%2":-0.0455,"%3":-0.0303,"%4":0.0253,"%5":-0.0354,"%6":-0.0253,"%7":-0.202,"%9":-0.0758,"K0":-0.1111,"K1":-0.1616,"K2":-0.0253,"K3":-0.0152,"K4":-0.1313,"K5":-0.0202,"K6":-0.1212,"K7":-0.1263,"K8":-0.0556,"K9":-0.0606,"M0":-0.0909,"M1":-0.1465,"M2":-0.0303,"M3":-0.0202,"M4":-0.0758,"M5":-0.0253,"M6":-0.1111,"M7":-0.0758,"M8":-0.0556,"M9":-0.0657,"0,":-0.0404,"0.":-0.0455,"0K":-0.0859,"0M":-0.096,"1$":-0.1364,"1,":-0.1212,"1.":-0.1212,"1x":-0.2222,"1%":-0.2222,"1K":-0.1364,"1M":-0.1364,"2$":-0.0404,"2,":-0.0556,"2.":-0.0556,"2x":-0.0404,"2%":-0.0556,"2K":-0.0707,"2M":-0.0707,"3$":-0.0202,"3,":-0.0253,"3.":-0.0253,"3x":-0.0202,"3%":-0.0556,"3K":-0.0657,"3M":-0.0657,"4,":-0.0303,"4.":-0.0303,"4%":-0.0354,"4K":-0.0556,"4M":-0.0556,"5$":-0.0253,"5,":-0.0303,"5.":-0.0303,"5x":-0.0202,"5%":-0.0808,"5K":-0.0505,"5M":-0.0707,"6$":-0.0202,"6,":-0.0253,"6.":-0.0303,"6x":-0.0152,"6%":-0.0657,"6K":-0.0556,"6M":-0.0758,"7$":-0.0505,"7,":-0.1212,"7.":-0.1212,"7x":-0.0808,"7%":-0.0303,"7K":-0.0253,"7M":-0.0455,"8%":-0.0505,"8K":-0.0556,"8M":-0.0606,"9$":-0.0253,"9,":-0.0657,"9.":-0.0707,"9x":-0.0253,"9%":-0.0202,"9K":-0.1061,"9M":-0.1162,"$,":-0.0455,"$.":-0.0455,"$x":-0.0354,"$%":-0.0909,"$K":-0.0859,"$M":-0.096,",$":-0.0303,",.":-0.0303,",x":-0.0657,",%":-0.1212,",K":-0.0303,",M":-0.0303,".$":-0.0303,".,":-0.0303,".x":-0.0657,".%":-0.1212,".K":-0.0303,".M":-0.0303,"x$":-0.0455,"x,":-0.0606,"x.":-0.0606,"x%":-0.0354,"xK":-0.1313,"xM":-0.1364,"%$":-0.0354,"%,":-0.0354,"%.":-0.0354,"%x":-0.0354,"%K":-0.0606,"%M":-0.0657,"K$":-0.0303,"K,":-0.0303,"K.":-0.0303,"Kx":-0.197,"K%":-0.1212,"KM":0.0152,"M$":-0.0354,"M,":-0.0354,"M.":-0.0354,"Mx":-0.1364,"M%":-0.0707,"AA":0.0152,"AB":0.0152,"AC":-0.1212,"AG":-0.1212,"AH":0.0152,"AI":0.0152,"AJ":0.0152,"AK":0.0152,"AL":0.0152,"AM":0.0152,"AN":0.0152,"AO":-0.1212,"AP":0.0152,"AQ":-0.1263,"AS":0.0152,"AT":-0.1919,"AU":-0.1515,"AV":-0.2222,"AW":-0.2222,"AX":0.0152,"AY":-0.2222,"AZ":0.0152,"BA":-0.0404,"BB":-0.0404,"BD":-0.0404,"BE":-0.0404,"BF":-0.0404,"BH":-0.0354,"BI":-0.0404,"BK":-0.0354,"BL":-0.0354,"BM":-0.0404,"BN":-0.0404,"BP":-0.0354,"BR":-0.0404,"BT":-0.0354,"BU":-0.0758,"BV":-0.0707,"BW":-0.0707,"BX":-0.0354,"BY":-0.0707,"BZ":-0.0303,"CT":-0.0253,"CU":-0.0202,"CV":-0.0202,"CW":-0.0202,"CY":-0.0202,"DA":-0.1414,"DB":-0.0859,"DD":-0.0859,"DE":-0.0808,"DF":-0.0859,"DH":-0.0859,"DI":-0.0859,"DJ":-0.0556,"DK":-0.0859,"DL":-0.0808,"DM":-0.096,"DN":-0.101,"DP":-0.0859,"DR":-0.0859,"DU":-0.0859,"DV":-0.1313,"DW":-0.1263,"DX":-0.1364,"DY":-0.1263,"DZ":-0.0253,"EA":-0.0152,"EB":-0.0152,"ED":-0.0152,"EE":-0.0152,"EF":-0.0152,"EI":-0.0152,"EM":-0.0152,"EN":-0.0152,"ER":-0.0152,"ET":-0.0404,"EU":-0.0556,"EV":-0.0556,"EW":-0.0556,"EY":-0.0556,"FA":-0.2222,"FB":-0.0152,"FE":-0.0152,"FJ":-0.1869,"FM":-0.0303,"FN":-0.0202,"FR":-0.0152,"FX":-0.0354,"GA":-0.0758,"GB":-0.0758,"GC":0.0152,"GD":-0.0808,"GE":-0.0758,"GF":-0.0808,"GG":0.0152,"GH":-0.0707,"GI":-0.0758,"GJ":-0.0657,"GK":-0.0758,"GL":-0.0707,"GM":-0.0758,"GN":-0.0758,"GO":0.0152,"GP":-0.0707,"GQ":0.0152,"GR":-0.0758,"GT":-0.1212,"GU":-0.0808,"GV":-0.1162,"GW":-0.1162,"GX":-0.0707,"GY":-0.1162,"GZ":-0.0758,"HA":0.0152,"HB":0.0152,"HC":-0.0808,"HD":0.0152,"HE":0.0152,"HF":0.0152,"HG":-0.0808,"HH":0.0152,"HI":0.0152,"HJ":0.0152,"HK":0.0152,"HL":0.0152,"HM":0.0152,"HN":0.0152,"HO":-0.0808,"HP":0.0152,"HQ":-0.0808,"HR":0.0152,"HS":0.0152,"HU":0.0152,"HV":0.0152,"HW":0.0152,"HX":0.0152,"HY":0.0152,"HZ":0.0152,"IC":-0.0808,"IG":-0.0808,"IO":-0.0808,"IQ":-0.0808,"JA":-0.1414,"JB":0.0152,"JC":-0.0808,"JD":0.0152,"JE":0.0152,"JF":0.0152,"JG":-0.0808,"JH":0.0152,"JI":0.0152,"JJ":-0.1162,"JK":0.0152,"JL":0.0152,"JO":-0.0808,"JP":0.0152,"JQ":-0.0808,"JR":0.0152,"JS":-0.0455,"JU":0.0152,"JV":0.0152,"JW":0.0152,"JY":0.0152,"JZ":-0.0303,"KA":0.0152,"KB":0.0152,"KC":-0.1263,"KG":-0.1263,"KH":0.0152,"KI":0.0152,"KJ":0.0152,"KK":0.0152,"KL":0.0152,"KN":0.0152,"KO":-0.1212,"KP":0.0152,"KQ":-0.1263,"KS":0.0152,"KT":-0.0657,"KU":-0.0455,"KV":-0.0455,"KW":-0.0455,"KX":0.0152,"KY":-0.0455,"KZ":0.0152,"LA":-0.0202,"LB":-0.0202,"LD":-0.0202,"LE":-0.0202,"LF":-0.0202,"LH":-0.0152,"LI":-0.0152,"LJ":-0.0152,"LK":-0.0152,"LL":-0.0152,"LM":-0.0152,"LN":-0.0152,"LP":-0.0152,"LR":-0.0202,"LT":-0.2222,"LU":-0.0808,"LV":-0.2222,"LW":-0.2222,"LX":-0.0152,"LY":-0.2222,"LZ":-0.0152,"MC":-0.0859,"MG":-0.0859,"MO":-0.0859,"MQ":-0.0859,"MT":-0.0202,"NA":-0.096,"NB":0.0152,"NC":-0.0909,"ND":0.0152,"NE":0.0152,"NF":0.0152,"NG":-0.0909,"NH":0.0152,"NI":0.0152,"NJ":-0.0909,"NK":0.0152,"NL":0.0152,"NO":-0.0909,"NP":0.0152,"NQ":-0.0909,"NR":0.0152,"NS":-0.0455,"NU":0.0152,"NV":0.0152,"NW":0.0152,"NY":0.0152,"NZ":-0.0303,"OA":-0.1313,"OB":-0.0859,"OD":-0.0859,"OE":-0.0808,"OF":-0.0859,"OH":-0.0859,"OI":-0.0859,"OJ":-0.0556,"OK":-0.0859,"OL":-0.0808,"OM":-0.096,"ON":-0.101,"OP":-0.0859,"OR":-0.0859,"OU":-0.0859,"OV":-0.1313,"OW":-0.1263,"OX":-0.1263,"OY":-0.1263,"OZ":-0.0253,"PA":-0.2222,"PB":-0.0404,"PD":-0.0404,"PE":-0.0354,"PF":-0.0404,"PH":-0.0404,"PI":-0.0404,"PJ":-0.2222,"PK":-0.0354,"PL":-0.0354,"PM":-0.0556,"PN":-0.0505,"PP":-0.0354,"PR":-0.0404,"PU":-0.0404,"PV":-0.0404,"PW":-0.0354,"PX":-0.0606,"PY":-0.0354,"QC":-0.0253,"QG":-0.0253,"QO":-0.0253,"QQ":-0.0253,"QT":-0.0354,"QU":-0.1212,"QV":-0.1616,"QW":-0.1566,"QY":-0.1566,"RA":0.0152,"RB":0.0152,"RC":-0.1212,"RG":-0.1212,"RH":0.0152,"RI":0.0152,"RJ":0.0152,"RK":0.0152,"RL":0.0152,"RM":0.0152,"RN":0.0152,"RO":-0.1162,"RP":0.0152,"RQ":-0.1212,"RS":0.0152,"RT":-0.1111,"RU":-0.1515,"RV":-0.1515,"RW":-0.1515,"RX":0.0152,"RY":-0.1515,"RZ":0.0152,"SA":-0.0505,"SB":-0.0354,"SD":-0.0354,"SE":-0.0354,"SF":-0.0354,"SH":-0.0354,"SI":-0.0354,"SJ":-0.0202,"SK":-0.0354,"SL":-0.0354,"SM":-0.0505,"SN":-0.0455,"SP":-0.0354,"SR":-0.0354,"ST":-0.0505,"SU":-0.0354,"SV":-0.0354,"SW":-0.0354,"SX":-0.0455,"SY":-0.0354,"SZ":-0.0404,"TA":-0.1919,"TJ":-0.1919,"TM":-0.0303,"TN":-0.0202,"TX":-0.0354,"TZ":-0.0152,"UA":-0.1616,"UB":0.0152,"UC":-0.0909,"UD":0.0152,"UE":0.0152,"UF":0.0152,"UG":-0.0909,"UH":0.0152,"UI":0.0152,"UJ":-0.1313,"UK":0.0152,"UL":0.0152,"UO":-0.0909,"UP":0.0152,"UQ":-0.0909,"UR":0.0152,"US":-0.0455,"UU":0.0152,"UV":0.0152,"UW":0.0152,"UY":0.0152,"UZ":-0.0303,"VA":-0.2222,"VB":0.0152,"VC":-0.1313,"VD":0.0152,"VE":0.0152,"VF":0.0152,"VG":-0.1313,"VH":0.0152,"VI":0.0152,"VJ":-0.2121,"VK":0.0152,"VL":0.0152,"VO":-0.1212,"VP":0.0152,"VQ":-0.1263,"VR":0.0152,"VS":-0.0505,"VU":0.0152,"VV":0.0152,"VW":0.0152,"VY":0.0152,"VZ":-0.0303,"WA":-0.2222,"WC":-0.1313,"WG":-0.1313,"WJ":-0.2172,"WO":-0.1212,"WQ":-0.1263,"WS":-0.0505,"WX":-0.0152,"WZ":-0.0354,"XA":0.0152,"XB":0.0152,"XC":-0.1212,"XG":-0.1212,"XH":0.0152,"XI":0.0152,"XJ":0.0152,"XK":0.0152,"XL":0.0152,"XM":0.0152,"XN":0.0152,"XO":-0.1162,"XP":0.0152,"XQ":-0.1212,"XS":0.0152,"XT":-0.0303,"XX":0.0152,"XZ":0.0152,"YA":-0.2222,"YB":0.0152,"YC":-0.1263,"YD":0.0152,"YE":0.0152,"YF":0.0152,"YG":-0.1263,"YH":0.0152,"YI":0.0152,"YJ":-0.2121,"YK":0.0152,"YL":0.0152,"YO":-0.1162,"YP":0.0152,"YQ":-0.1212,"YR":0.0152,"YS":-0.0455,"YU":0.0152,"YV":0.0152,"YW":0.0152,"YY":0.0152,"YZ":-0.0303,"ZA":-0.0152,"ZM":-0.0152,"ZN":-0.0152,"ZT":-0.0253,"ZX":-0.0152,"ZZ":-0.0152}},"v":"a6825b0b"},"letters_ink":{"f":"letters_ink.webp","w":630,"h":540,"src":"lettering/glyphs-ink","v":"f82654eb"},"bgBonus1":{"f":"bgBonus1.webp","w":2200,"h":1228,"src":"bg/bonus/on-the-rocks.png","opaque":true,"v":"eee7145b","a":"bgBonus1.avif","av":"ea5a1d56"},"bgBonus2":{"f":"bgBonus2.webp","w":2200,"h":1228,"src":"bg/bonus/hostile-takeover.png","opaque":true,"v":"7d6455e3","a":"bgBonus2.avif","av":"ab7329ef"},"bgBonus3":{"f":"bgBonus3.webp","w":2200,"h":1228,"src":"bg/bonus/compound-interest.png","opaque":true,"v":"4345d12e","a":"bgBonus3.avif","av":"18e5ea7f"},"part_yacht_yacht":{"f":"part_yacht_yacht.webp","w":360,"h":338,"src":"layers/yacht/yacht.png","part":"yacht","box":[0,0,1,1],"piv":[0.5,0.7994],"v":"5f74f997"},"part_yacht_wake":{"f":"part_yacht_wake.webp","w":315,"h":141,"src":"layers/yacht/wake.png","part":"yacht","box":[0.0319,0.7427,0.8754,0.4175],"piv":[0.5347,0.6163],"v":"262ec27a"},"part_yacht_flag":{"f":"part_yacht_flag.webp","w":109,"h":82,"src":"layers/yacht/flag.png","part":"yacht","box":[0.6535,-0.1375,0.3024,0.2411],"piv":[0.0653,1],"v":"ff458618"},"parts_yacht":{"f":"part_yacht_yacht.webp","w":360,"h":338,"src":"layers/yacht","sym":0,"order":["yacht","wake","flag"],"squash":1,"v":"5f74f997"},"part_watch_watch":{"f":"part_watch_watch.webp","w":360,"h":585,"src":"layers/watch/watch.png","part":"watch","box":[0,0,1,1],"piv":[0.414,0.4512],"v":"01d9d48d"},"part_watch_hand_hour":{"f":"part_watch_hand_hour.webp","w":31,"h":84,"src":"layers/watch/hand_hour.png","part":"watch","box":[0.3737,0.3355,0.086,0.1438],"piv":[0.4688,0.8046],"v":"7eeb011d"},"part_watch_hand_minute":{"f":"part_watch_hand_minute.webp","w":26,"h":139,"src":"layers/watch/hand_minute.png","part":"watch","box":[0.379,0.2777,0.0726,0.238],"piv":[0.4815,0.7292],"v":"1028fcd9"},"parts_watch":{"f":"part_watch_watch.webp","w":360,"h":585,"src":"layers/watch","sym":2,"order":["watch","hand_hour","hand_minute"],"squash":0.918,"v":"01d9d48d"},"hudBuy":{"f":"hudBuy.webp","w":326,"h":327,"src":"ui/buy-tile.png","x":0,"y":0,"cw":326,"of":[1600,327],"words":[0.5568,0.5105],"box":[0.2396,0.2649,0.6342,0.4912],"v":"c19efd76"},"deckDesk":{"f":"deckDesk.webp","w":1268,"h":248,"src":"ui/deck-desktop.png","bal":[0.0284,0.129,0.3912,0.4153],"bet":[0.4235,0.129,0.2319,0.4153],"win":[0.6593,0.129,0.3123,0.4153],"menu":[0.03,0.5645,0.2303,0.2742],"minus":[0.2666,0.5645,0.2303,0.2742],"plus":[0.5032,0.5645,0.2303,0.2742],"sound":[0.7397,0.5645,0.2303,0.2742],"v":"e6128512"},"deckPhone":{"f":"deckPhone.webp","w":900,"h":200,"src":"ui/deck-phone.png","menu":[0.0311,0.12,0.1389,0.36],"bal":[0.1756,0.11,0.6489,0.38],"sound":[0.83,0.12,0.1389,0.36],"bet":[0.0311,0.51,0.4111,0.38],"win":[0.4478,0.51,0.5211,0.38],"v":"05fb73a8"},"iconMenu":{"f":"iconMenu.webp","w":96,"h":96,"src":"ui/icon-menu.png","v":"90fd4705"},"iconMinus":{"f":"iconMinus.webp","w":96,"h":96,"src":"ui/icon-minus.png","v":"b5756cfe"},"iconPlus":{"f":"iconPlus.webp","w":96,"h":96,"src":"ui/icon-plus.png","v":"308cd1ef"},"iconSound":{"f":"iconSound.webp","w":96,"h":96,"src":"ui/icon-sound.png","v":"8e8b995f"},"iconMuted":{"f":"iconMuted.webp","w":96,"h":96,"src":"ui/icon-sound-muted.png","v":"4035daf8"},"chairGround":{"f":"chairGround.webp","w":1140,"h":433,"src":"props/chair-ground.png","box":[-0.001,0.7643,1.0757,0.5062],"v":"fa4ffa16"}};
const RIG={"man":{"of":[2010,1627],"crop":[8,8,2003,1620],"sets":{"x1":{"f":"man_1x","w":534,"h":432,"ox":267,"heels":[[-236.636,171.81],[-181.389,163.314]],"kb":675},"x2":{"f":"man_2x","w":1067,"h":864,"ox":533.5,"heels":[[-472.773,343.62],[-362.279,326.628]],"kb":857}},"anims":["idle_sleep","idle_twitch","win_tiny","win_small","win_big","win_huge","bonus_trigger","bonus_end","buy_react","brick_react","idle_finger_tap","idle_head_tilt","max_win_wake","max_win_hold","max_win_sleep"]}};
const GAME={"name":"The 1 Percent","studio":"Hooligans Studios","hash":"952ca9cf1a866748","ver":"4c","R":5,"H":4,"cap":33333,"cfg":{"pay":[[0.5,2.5,15],[0.4,2,10],[0.3,1.5,7],[0.3,0.8,5],[0.1,0.4,1.5],[0.1,0.3,1.2],[0.05,0.25,0.8],[0.05,0.2,0.6]],"wild5":15,"weights":[9,10,11,12,13,14,15,16],"ladder":[1,2,3,4,5,10,15,20,25,50,75,100,250],"tiers":{"S":{"v":[1,2,3],"w":[40,35,25]},"M":{"v":[4,5,10,15,20],"w":[28,27,25,12,8]},"L":{"v":[25,50,75,100,250],"w":[45,28,14,9,4]}},"prices":{"TIP":3,"BULL":50,"ROCKS":100,"BLIND":150,"TAKEOVER":250,"COMPOUND":500,"BAILOUT":1000},"lines":[[1,1,1,1,1],[2,2,2,2,2],[0,0,0,0,0],[3,3,3,3,3],[0,1,2,1,0],[3,2,1,2,3],[1,0,0,0,1],[2,3,3,3,2],[1,2,3,2,1],[2,1,0,1,2],[0,1,1,1,0],[3,2,2,2,3],[1,1,0,1,1],[2,2,3,2,2],[0,0,1,0,0],[3,3,2,3,3],[1,1,2,1,1],[2,2,1,2,2],[0,1,0,1,0],[3,2,3,2,3],[1,0,1,0,1],[2,3,2,3,2],[1,2,1,2,1],[2,1,2,1,2],[1,2,2,2,1]],"modes":["BASE","TIP","BULL","ROCKS","BLIND","TAKEOVER","COMPOUND","BAILOUT"]},"cal":{"cap":3333300,"base":{"st":-2,"wildW":1.50398,"scat":[0.008242764312072102,0.0009090909090909091,0.0007491348778468884],"scatLow":[70,23,7],"eventP":5e-8,"tick":{"p":0.125,"st":-2,"boost":0.25,"symW":[10,11,12,12,13,14,14,14],"multW":[1.77321,2.77321,25.46408,5.99999,48.90712,2.90717,6.33904,1.63608,2.51723,0.76716,0.55644,0.35929],"keep":true,"pin":0.75}},"tip":{"scat":[0.01621749652734468,0.005166271515184335,0.004257257598496624]},"bull":{"st":0.35,"wildW":2,"tick":{"st":0.35,"boost":8,"symW":[12,12,12,12,13,13,13,13],"multW":[32.41584,23.32108,14.88685,12.22631,8.67892,3.45262,2.33946,1.22631,0.81499,0.3575,0.17921,0.10092]}},"rocks":{"nat":{"spins":10,"st":0.2,"tossP":0.1,"tossK":[80,20],"tierW":[78,16,6],"ice":3,"maxG":12,"pRet":0.015,"retSpins":5,"maxRet":3,"open":{"p":1,"n":1,"tierW":[78,16,6]}},"buy":{"spins":10,"st":-0.31144,"tossP":0.15,"tossK":[80,20],"tierW":[55,35,10],"ice":3,"maxG":12,"pRet":0.005,"retSpins":5,"maxRet":3,"open":null,"alt":{"p":0.28035,"set":{"open":{"p":1,"n":2,"tierW":[30,60,10]},"tossP":0.75,"tierW":[62,32,6],"pRet":0.02,"floor":100}}},"blind":{"spins":10,"st":-0.31144,"tossP":0.15,"tossK":[80,20],"tierW":[55,35,10],"ice":3,"maxG":12,"pRet":0.005,"retSpins":5,"maxRet":3,"open":null,"alt":{"p":0.28035,"set":{"open":{"p":1,"n":2,"tierW":[30,60,10]},"tossP":0.75,"tierW":[62,32,6],"pRet":0.02,"floor":150}}}},"takeover":{"spins":8,"st":0.45,"wildW":1,"contractW":[69,27,4],"maxStrike":7,"pRet":0.03,"retSpins":5,"maxRet":3,"openP":0,"openN":1,"gold":{"v":[2,3,4,5,10,25,50,100],"w":[47.86102,24,13.03475,7.54054,4.28185,1.91853,0.8834,0.47992],"maxG":20}},"compound":{"std":{"start":5,"lives":3,"pLand":0.05,"amtV":[0.2,0.5,1,2,5],"amtW":[48.17348,30,15.79149,4.66972,1.3653],"startRung":0},"bailout":{"start":5,"lives":3,"pLand":0.04,"amtV":[2,3,5,10,15],"amtW":[33.20679,28.03447,20.71728,12.11039,5.93107],"startRung":8},"nat":{"start":5,"lives":3,"pLand":0.034,"amtV":[0.2,0.5,1,2,5],"amtW":[48.17348,30,15.79149,4.66972,1.3653],"startRung":0}},"blind":{"rocks":0.80316,"takeover":0.15684,"compound":0.04},"bailout":{"max":0.005,"top":0.133},"takeoverBuy":{"spins":8,"st":0.45,"wildW":6,"contractW":[82,16,2],"maxStrike":7,"pRet":0.03,"retSpins":5,"maxRet":3,"openP":0,"openN":1,"gold":{"v":[2,3,4,5,10,25,50,100],"w":[47.86102,24,13.03475,7.54054,4.28185,1.91853,0.8834,0.47992],"maxG":20},"alt":{"p":0.28317,"set":{"contractW":[70,26,4],"floor":250}}}},"maxOdds":{"at":"2026-12-05T23:06:02.768Z","hash":"952ca9cf1a866748","rocksNat":{"caps":0,"n":70000000,"p":0,"lo":0,"hi":2.8571428571428572e-8,"notSeen":true},"rocksBuy":{"caps":54,"n":300000020,"p":1.799999880000008e-7,"lo":1.319899922421169e-7,"hi":2.3467664998010696e-7},"rocksBlind":{"caps":28,"n":120000008,"p":2.3333331777777882e-7,"lo":1.4690544737819353e-7,"hi":3.364278537329197e-7},"takeoverNat":{"caps":15055,"n":50000000,"p":0.0003011,"lo":0.00029629020632459147,"hi":0.00030594979367540856},"takeoverBuy":{"caps":55302,"n":360000024,"p":0.00015361665642555625,"lo":0.00015233632041499086,"hi":0.00015490254799130682},"compoundNat":{"caps":2176,"n":70000000,"p":0.00003108571428571429,"lo":0.000029779581061268936,"hi":0.00003242041893873106},"compoundBuy":{"caps":342257,"n":420000028,"p":0.0008148975647211147,"lo":0.0008121674372707791,"hi":0.0008176324540758948},"bailoutTop":{"caps":7838,"n":60000004,"p":0.00013063332462444504,"lo":0.00012774126380667394,"hi":0.00013355871877332722},"bullCapM":[0,0,0,0,0,0,0,0,0,0,0.00000394,0.00222686],"spin":3.470146506507513e-7,"tip":0.0000017379041621743433,"bull":0.0000022544077605592244,"rocks":1.799999880000008e-7,"takeover":0.00015361665642555625,"compound":0.0008148975647211147,"blind":0.00005687654297013523,"bailout":0.0050173742321750515,"spinRoads":{"rocks":0,"takeover":2.7372725904090906e-7,"compound":2.328739160984221e-8,"wake":5e-8}},"modes":[{"name":"BASE","label":"Spin","cost":1,"rtp":0.975,"maxWin":33333,"maxOneIn":2881723,"hitOneIn":5.55},{"name":"TIP","label":"Insider Tip","cost":3,"rtp":0.975,"maxWin":33333,"maxOneIn":575406,"hitOneIn":5.19},{"name":"BULL","label":"Bull Run","cost":50,"rtp":0.975,"maxWin":33333,"maxOneIn":443576,"hitOneIn":1.08},{"name":"ROCKS","label":"On The Rocks","cost":100,"rtp":0.975,"maxWin":33333,"maxOneIn":5555556,"hitOneIn":1.03},{"name":"BLIND","label":"Blind Trust","cost":150,"rtp":0.975,"maxWin":33333,"maxOneIn":17582,"hitOneIn":1.02},{"name":"TAKEOVER","label":"Hostile Takeover","cost":250,"rtp":0.975,"maxWin":33333,"maxOneIn":6510,"hitOneIn":1},{"name":"COMPOUND","label":"Compound Interest","cost":500,"rtp":0.975,"maxWin":33333,"maxOneIn":1227,"hitOneIn":1},{"name":"BAILOUT","label":"Bank Bailout","cost":1000,"rtp":0.975,"maxWin":33333,"maxOneIn":199,"hitOneIn":7.23}]};
const AUDIO={"pad":0.25,"cues":{"musicBase":{"f":"musicBase","bus":"music","loop":57.797982},"musicBonus":{"f":"musicBonus","bus":"music","loop":28.798571},"musicCompound":{"f":"musicCompound","bus":"music","loop":51.205102},"spin":{"bus":"sfx","gain":0.5,"f":"spin"},"reelStop":{"bus":"sfx","gain":0.7,"f":"reelStop"},"scatter1":{"bus":"sfx","gain":0.9,"f":"scatter1"},"scatter2":{"bus":"sfx","gain":0.9,"f":"scatter2"},"scatter3":{"bus":"sfx","gain":1,"f":"scatter3"},"tickerStop":{"bus":"sfx","gain":0.9,"f":"tickerStop"},"tickerBig":{"bus":"sfx","gain":0.9,"duck":2,"f":"tickerBig"},"bonusTrigger":{"bus":"sfx","gain":1,"duck":4,"f":"bonusTrigger"},"tier1":{"bus":"sfx","gain":0.9,"rate":1,"duck":3.2,"f":"tier1"},"tier2":{"bus":"sfx","gain":0.92,"rate":1.122,"duck":3,"f":"tier1"},"tier3":{"bus":"sfx","gain":0.95,"rate":1.26,"duck":2.8,"f":"tier1"},"tier4":{"bus":"sfx","gain":1,"rate":1.498,"duck":2.4,"f":"tier1"},"tier5":{"bus":"sfx","gain":1,"duck":3.6,"f":"tier5"},"maxWin":{"bus":"sfx","gain":1,"duck":8.3,"f":"maxWin"},"iceMelt":{"bus":"sfx","gain":0.8,"f":"iceMelt"},"lastIce":{"bus":"sfx","gain":0.9,"duck":1,"f":"lastIce"},"bailout":{"bus":"sfx","gain":1,"duck":2.2,"f":"bailout"},"click":{"bus":"sfx","gain":0.35,"f":"click"},"brick":{"bus":"sfx","gain":0.8,"f":"brick"},"riser":{"bus":"sfx","gain":0.5,"synth":"riser"},"heart":{"bus":"sfx","gain":0.7,"synth":"heart"},"lineWin":{"bus":"sfx","gain":0.45,"synth":"pluck"},"count":{"bus":"sfx","gain":0.18,"synth":"tick"},"countEnd":{"bus":"sfx","gain":0.5,"synth":"bell"},"stamp":{"bus":"sfx","gain":0.8,"synth":"thud"},"glassLand":{"bus":"sfx","gain":0.6,"synth":"clink"},"glassCall":{"bus":"sfx","gain":0.5,"synth":"bell"},"contract":{"bus":"sfx","gain":0.9,"synth":"thud"},"strike":{"bus":"sfx","gain":0.6,"synth":"scratch"},"chequeLand":{"bus":"sfx","gain":0.6,"synth":"paper"},"rung":{"bus":"sfx","gain":0.4,"synth":"rung"},"lifeLost":{"bus":"sfx","gain":0.6,"synth":"drop"},"nearMiss":{"bus":"sfx","gain":0.45,"synth":"drop"},"whoosh":{"bus":"sfx","gain":0.5,"synth":"whoosh"},"envelope":{"bus":"sfx","gain":0.8,"synth":"paper"},"vault":{"bus":"sfx","gain":0.8,"synth":"vault"},"formTease":{"bus":"sfx","gain":0.38,"synth":"rung"}},"v":"ab30e723"};
const STAKE_BUILD=false;
const ENGINE=(function(){const module={exports:{}},__dirname='',require=()=>({join:()=>'',readFileSync:()=>'{}'});
// The 1 Percent (Hooligans Studios): the engine. 5x4, 25 lines, no tumble. Rules in plain words: internal notes.
// One file plays every mode through playRound(), so the simulator, the solver, the export and the live game cannot drift apart.
// Money inside this file is in hundredths of the base bet. Recording (rec) only reads state, it never draws a random number.
// Stateless: a round starts from nothing and leaves nothing behind.
'use strict';

const R = 5, H = 4, CELLS = 20;
const NSYM = 8, WILD = 8, SCAT = 9, CONTRACT = 10;
// symbol 0 is the dearest, symbol 7 the cheapest (Hostile Takeover strikes from 7 upward)
const NAMES = ['Private Jet', 'Briefcase', 'Gold Watch', 'Cigar Box', 'Gold Pen', 'Cufflinks', 'Business Card', 'Espresso Cup', 'Whisky', 'PH Button', 'Contract'];
// the only multiplier values the game may show (1 = plain)
const LADDER = [1, 2, 3, 4, 5, 10, 15, 20, 25, 50, 75, 100, 250];
const MODES = ['BASE', 'TIP', 'BULL', 'ROCKS', 'BLIND', 'TAKEOVER', 'COMPOUND', 'BAILOUT'];
const LABELS = { BASE: 'Spin', TIP: 'Insider Tip', BULL: 'Bull Run', ROCKS: 'On The Rocks', BLIND: 'Blind Trust', TAKEOVER: 'Hostile Takeover', COMPOUND: 'Compound Interest', BAILOUT: 'Bank Bailout' };
const BONUS_NAMES = { 1: 'On The Rocks', 2: 'Hostile Takeover', 3: 'Compound Interest' };
const TIERK = ['S', 'M', 'L'];

// sfc32 with every word kept as a 32-bit integer (fast), seeded from one number
function makeRng(seed) {
  let a = seed | 0, b = Math.imul(seed, 0x9E3779B1) | 0, c = (seed ^ 0x6C078965) | 0, d = 1;
  const f = () => {
    const t = (((a + b) | 0) + d) | 0; d = (d + 1) | 0; a = b ^ (b >>> 9); b = (c + (c << 3)) | 0; c = (c << 21) | (c >>> 11); c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
  for (let i = 0; i < 20; i++) f();
  return f;
}
const cdfOf = w => { let s = 0; for (const x of w) s += x; let a = 0; const c = Float64Array.from(w, x => (a += x / s)); let L = c.length - 1; while (L > 0 && !(w[L] > 0)) L--; for (let i = L; i < c.length; i++) c[i] = 1; return c; };   // the last symbol with any weight closes the table
function pickC(rng, cdf) { const u = rng(); let i = 0; while (u >= cdf[i]) i++; return i; }

// cfg + cal -> the fast shape the engine reads. cal keeps its own shape (see one-percent-v1.json); nothing here is random.
function prepare(cfg, cal) {
  const P = { cap: cal.cap, lines: cfg.lines, payI: cfg.pay.map(r => r.map(v => Math.round(v * 100))), wild5: Math.round(cfg.wild5 * 100), tiers: {}, cal };
  for (const k of TIERK) P.tiers[k] = { v: cfg.tiers[k].v, c: cdfOf(cfg.tiers[k].w) };
  // a reel-draw table: the 8 pay symbols (some may be struck or boosted) plus the reel wild
  const reel = (w, wildW, boostSym, boost, left) => cdfOf(w.map((x, s) => (left != null && s >= left ? 0 : x) * (s === boostSym ? boost : 1)).concat([wildW || 0]));
  const tick = (T, w, wildW) => ({ p: T.p, st: T.st, keep: !!T.keep, pinP: T.pin || 0, cut: T.reels ? T.reels * H : 0, symC: cdfOf(T.symW), multC: cdfOf(T.multW), cdf: [0, 1, 2, 3, 4, 5, 6, 7].map(s => reel(w, wildW, s, T.boost)) });
  const B = cal.base, sc = B.scat, low = B.scatLow, lowSum = low[0] + low[1] + low[2];
  const scatC = (m, own) => { const p3 = own ? own[0] : sc[0] * m, p4 = own ? own[1] : sc[1] * m, p5 = own ? own[2] : sc[2] * m; return { p: [0, 0, 0, p3, p4, p5], hi: [p5, p5 + p4, p5 + p4 + p3], lowC: cdfOf(low), lowP: low.map(x => x / lowSum * (1 - p3 - p4 - p5)) }; };
  P.base = { st: B.st, cdf: reel(cfg.weights, B.wildW), tick: tick(B.tick, cfg.weights, B.wildW), scat: scatC(1), eventP: B.eventP };
  // Opt-in, math v4 (tip.scat): Insider Tip has its own odds for 3 / 4 / 5 PH buttons (its own bonus mix). Without it, the base odds times tip.mul.
  P.tip = Object.assign({}, P.base, { scat: cal.tip.scat ? scatC(1, cal.tip.scat) : scatC(cal.tip.mul) });
  const bl = U => ({ st: U.st, cdf: reel(cfg.weights, U.wildW), tick: tick(Object.assign({ p: 1 }, U.tick), cfg.weights, U.wildW), scat: null, eventP: 0 });
  const U = cal.bull; P.bull = bl(U);
  if (U.alt) { P.bull.altP = U.alt.p; P.bull.altT = bl(Object.assign({}, U, U.alt.set, { tick: Object.assign({}, U.tick, U.alt.set.tick, { multW: U.tick.multW }) })); }   // a hot Bull Run board: other reels, same multiplier table
  // Opt-in, math v2: alt = { p, set }. A round with alt draws once at its start; with chance p it plays the settings in set on top of its own
  // (a bought round that opens rich), else its own. Without alt nothing is drawn and the round plays as in math v1.
  const alt = (T, mk) => { const o = mk(T); if (T.alt) { o.altP = T.alt.p; o.altT = mk(Object.assign({}, T, T.alt.set, { alt: null })); } return o; };
  const rk = T => Object.assign({}, T, { cdf: reel(cfg.weights, 0), tossKC: cdfOf(T.tossK), tierC: cdfOf(T.tierW), openC: T.open ? cdfOf(T.open.tierW) : null });
  P.rocks = { nat: alt(cal.rocks.nat, rk), buy: alt(cal.rocks.buy, rk) }; P.rocks.blind = cal.rocks.blind ? alt(cal.rocks.blind, rk) : P.rocks.buy;   // rocks.blind (opt-in): On The Rocks inside Blind Trust
  const tk = T => Object.assign({}, T, { goldC: T.gold ? cdfOf(T.gold.w) : null, cdfs: [0, 1, 2, 3, 4, 5, 6, 7].map(k => reel(cfg.weights, T.wildW, -1, 1, NSYM - k)), contractC: cdfOf(T.contractW) });
  P.takeover = alt(cal.takeover, tk); P.takeoverBuy = cal.takeoverBuy ? alt(cal.takeoverBuy, tk) : P.takeover;   // takeoverBuy (opt-in): the bought round's own settings
  const ci = T => Object.assign({}, T, { amtC: cdfOf(T.amtW), amtI: T.amtV.map(v => Math.round(v * 100)) });
  P.compound = { std: ci(cal.compound.std), bailout: ci(cal.compound.bailout) };
  if (cal.compound.nat) P.compound.nat = ci(cal.compound.nat);   // opt-in, math v4: the spun-in Compound Interest has its own settings
  P.blind = cal.blind; P.bailout = cal.bailout;
  return P;
}

class Game {
  constructor(P, seed, rngFn) {
    this.P = P;
    this.rng = rngFn || makeRng(seed);
    this.sym = new Int8Array(CELLS);
    this.gl = new Int16Array(CELLS);   // whisky glass on the cell: 0 none, 1 plain, else its multiplier
    this.ice = new Int8Array(CELLS);   // ice cubes left
    this.ng = 0;
    this.tickSym = -1; this.tickMult = 1; this.tickPay = 0; this.tickPin = -1;
    this.stat = null;                  // optional counters for the simulator (never read by the game)
  }
  clear() { this.gl.fill(0); this.ice.fill(0); this.ng = 0; this.tickSym = -1; this.tickMult = 1; this.tickPin = -1; }
  // stack > 0: a cell copies the same row on the previous reel; stack < 0: a symbol that already shows on the previous reel is redrawn once
  // Opt-in, math v2 (math v1 never reaches these paths, so it plays as before):
  //   keep (tick.keep): that one symbol is never redrawn, so the Ticker's named symbol runs free while the rest stay stingy
  //   stack below -1: after the sure first redraw, a symbol that still repeats is redrawn a second time with chance (-stack - 1)
  //   cdf2 + cut (tick.reels): cells from index cut on draw from cdf2 (the Ticker's symbol runs hot on the first reels only)
  fill(cdf0, stack, keep, cdf2, cut) {
    const rng = this.rng, sym = this.sym;
    for (let i = 0; i < CELLS; i++) {
      const cdf = cdf2 && i >= cut ? cdf2 : cdf0;
      let s;
      if (i >= H && stack > 0 && rng() < stack) s = sym[i - H];
      else {
        s = pickC(rng, cdf);
        if (i >= H && stack < 0 && s !== keep) { const b = i - (i % H) - H; if ((s === sym[b] || s === sym[b + 1] || s === sym[b + 2] || s === sym[b + 3]) && rng() < -stack) { s = pickC(rng, cdf); if (stack < -1 && s !== keep && (s === sym[b] || s === sym[b + 1] || s === sym[b + 2] || s === sym[b + 3]) && rng() < -stack - 1) s = pickC(rng, cdf); } }
      }
      sym[i] = s;
    }
  }
  // k PH buttons on k different reels, one random row each. noGlass: only on cells without a glass. false if they do not fit
  placeScat(k, noGlass) {
    const rng = this.rng, reels = [];
    for (let r = 0; r < R; r++) { if (!noGlass) { reels.push(r); continue; } for (let h = 0; h < H; h++) if (!this.gl[r * H + h]) { reels.push(r); break; } }
    if (reels.length < k) return false;
    for (let i = 0; i < k; i++) {
      const j = i + ((rng() * (reels.length - i)) | 0), r = reels[j]; reels[j] = reels[i]; reels[i] = r;
      let h = (rng() * H) | 0;
      if (noGlass) while (this.gl[r * H + h]) h = (h + 1) % H;
      this.sym[r * H + h] = SCAT;
    }
    return true;
  }
  // Opt-in, math v3 (tick.pin): the Ticker pins its symbol on the first three reels of one random line, so the stop pays.
  // A line with a PH button on those three cells is passed over for the next line. Returns the line, or -1.
  pinLine(s) {
    const lines = this.P.lines, sym = this.sym, n = lines.length, from = (this.rng() * n) | 0;
    for (let k = 0; k < n; k++) { const li = (from + k) % n, L = lines[li];
      if (sym[L[0]] >= SCAT || sym[H + L[1]] >= SCAT || sym[2 * H + L[2]] >= SCAT) continue;
      sym[L[0]] = s; sym[H + L[1]] = s; sym[2 * H + L[2]] = s; return li; }
    return -1;
  }
  // a random cell with no glass, or -1
  freeCell() {
    const n = CELLS - this.ng; if (n <= 0) return -1;
    let j = (this.rng() * n) | 0;
    for (let i = 0; i < CELLS; i++) if (!this.gl[i] && j-- === 0) return i;
    return -1;
  }
  landGlass(tierC, iceN, log) {
    const i = this.freeCell(); if (i < 0) return;
    const t = pickC(this.rng, tierC), T = this.P.tiers[TIERK[t]];
    this.gl[i] = T.v[pickC(this.rng, T.c)]; this.ice[i] = iceN; this.ng++;
    if (log) log.push({ reel: (i / H) | 0, row: i % H, tier: TIERK[t], value: this.gl[i] });
  }
  // line pays in hundredths. PH buttons and contracts break a line. Whisky (reel wild or glass) stands in for any pay symbol.
  // Glasses on a winning line add their multipliers together (a plain glass adds nothing). The Ticker multiplies every win of its symbol.
  // A run of 3+ wilds from reel 1 can also pay as Private Jets (5 wilds pay the wild line); the line pays whichever is more.
  evalLines(out) {
    const P = this.P, payI = P.payI, lines = P.lines, sym = this.sym, gl = this.gl, ts = this.tickSym, tm = this.tickMult;
    let tot = 0, tp = 0;
    for (let li = 0; li < lines.length; li++) {
      const L = lines[li];
      let s = -1, len = 0, msum = 0, wrun = 0, wsum = 0;
      for (let r = 0; r < R; r++) {
        const i = r * H + L[r], g = gl[i];
        if (g > 0) { len++; if (g > 1) msum += g; if (s < 0) { wrun++; wsum = msum; } continue; }
        const x = sym[i];
        if (x === WILD) { len++; if (s < 0) wrun++; continue; }
        if (x >= SCAT) break;
        if (s < 0) { s = x; len++; continue; }
        if (x === s) len++; else break;
      }
      let best = 0, bs = -1, bn = 0, bm = 1, bt = false;
      if (s >= 0 && len >= 3) { let m = msum > 0 ? msum : 1; if (s === ts) { m *= tm; bt = true; } best = payI[s][len - 3] * m; bs = s; bn = len; bm = m; }
      if (wrun >= 3) {
        let m = wsum > 0 ? wsum : 1, p, sy, t = false;
        if (wrun === 5) { p = P.wild5; sy = WILD; } else { p = payI[0][wrun - 3]; sy = 0; if (ts === 0) { m *= tm; t = true; } }
        if (p * m > best) { best = p * m; bs = sy; bn = wrun; bm = m; bt = t; }
      }
      if (best > 0) { tot += best; if (bt) tp += best; if (out) out.push({ line: li, symbol: bs, count: bn, mult: bm, pay: best, cells: L.slice(0, bn).map((h, r) => [r, h]) }); }
    }
    this.tickPay = tp;
    return tot;
  }
}

// ---- recording: what the client animates. Amounts are hundredths. ----
function gridOf(g) { const out = []; for (let r = 0; r < R; r++) { const col = []; for (let h = 0; h < H; h++) col.push(g.sym[r * H + h]); out.push(col); } return out; }
function glassesOf(g) { const out = []; for (let i = 0; i < CELLS; i++) if (g.gl[i]) out.push({ reel: (i / H) | 0, row: i % H, value: g.gl[i], ice: g.ice[i] }); return out; }
function spinRec(g, kind, extra) {
  const lines = []; g.evalLines(lines);
  const o = { kind, grid: gridOf(g), lines, rawPay: lines.reduce((a, l) => a + l.pay, 0) };
  if (g.tickSym >= 0) { o.ticker = { symbol: g.tickSym, mult: g.tickMult }; if (g.tickPin >= 0) o.ticker.pin = g.tickPin; }
  return Object.assign(o, extra);
}

// ---- base spin: the Ticker, the reels, the PH buttons ----
// B = P.base / P.tip / P.bull. force: {scat: 'low' | 3 | 4 | 5} fixes the PH button count, {tick: 'none' | value} fixes the Ticker
// (the exact strata of the checker and the export). Without force every draw is the game's own.
function baseSpin(g, P, B, force) {
  g.clear();
  if (B.altT && g.rng() < B.altP) B = B.altT;
  let ts = -1, tm = 1;
  const ft = force ? force.tick : undefined;   // export strata only: 'none' = no stop, a ladder value = a stop on that multiplier
  if (ft !== undefined) { if (ft !== 'none') { ts = pickC(g.rng, B.tick.symC); tm = ft; } }
  else if (g.rng() < B.tick.p) { ts = pickC(g.rng, B.tick.symC); tm = LADDER[1 + pickC(g.rng, B.tick.multC)]; }
  g.fill(ts >= 0 ? B.tick.cdf[ts] : B.cdf, ts >= 0 ? B.tick.st : B.st, ts >= 0 && B.tick.keep ? ts : -1, ts >= 0 && B.tick.cut ? B.cdf : null, B.tick.cut);
  g.tickSym = ts; g.tickMult = tm;
  let k = 0;
  if (B.scat) {
    const fs = force && force.scat;
    if (fs === 'low') k = pickC(g.rng, B.scat.lowC);
    else if (fs) k = fs;
    else { const u = g.rng(), hi = B.scat.hi; k = u < hi[0] ? 5 : u < hi[1] ? 4 : u < hi[2] ? 3 : pickC(g.rng, B.scat.lowC); }
    if (k) g.placeScat(k, false);
  }
  if (ts >= 0 && B.tick.pinP && g.rng() < B.tick.pinP) g.tickPin = g.pinLine(ts);
  const pay = Math.min(g.evalLines(null), P.cap);
  return { pay, tier: k >= 5 ? 3 : k === 4 ? 2 : k === 3 ? 1 : 0, tick: g.tickPay, stop: ts >= 0, tm };
}

// the max win board: the executive wakes. A full board of Private Jets and the Ticker stops on JET x250. Pays the cap.
function maxBoard(g, P) {
  g.clear(); g.sym.fill(0); g.tickSym = 0; g.tickMult = 250;
  if (g.evalLines(null) < P.cap) throw new Error('maxBoard: the max board does not reach the cap');
}
// a board that pays exactly 0 with k PH buttons showing (no Ticker stop). run: the buttons fill reels 1..k in order (the Bank Bailout miss)
function deadBoard(g, P, k, run) {
  for (let tries = 0; tries < 2000; tries++) {
    g.clear(); g.fill(P.base.cdf, P.base.st);
    if (run) for (let r = 0; r < k; r++) g.sym[r * H + ((g.rng() * H) | 0)] = SCAT; else g.placeScat(k, false);
    if (g.evalLines(null) === 0) return;
  }
  throw new Error('deadBoard: no zero-paying board found');
}

// ---- bonus 1, On The Rocks: sticky multiplier glasses with 3 ice cubes, one melts per spin, cleared at 0 ----
// Each free spin: reels fill, the opener lands (spin 1 of a round that drew one), the throw lands, 3 PH buttons may land (retrigger:
// +retSpins and every glass back to full ice), wins pay, then every glass loses one cube and a glass with none left is cleared.
function rocks(g, P, T, start, rec) {
  g.clear();
  const rng = g.rng, S = g.stat, T0 = T;
  if (T.altT && rng() < T.altP) T = T.altT;
  const rich = T0.altT ? T !== T0 : undefined; if (rich && S) S.rRich++;
  const opened = T.open && rng() < T.open.p;
  // Opt-in, math v2: floor (x bet). A round with a floor does not run out of spins while it has paid less: one more spin is added at a time.
  const floorI = T.floor ? Math.round(T.floor * 100) : 0;
  let tot = start, spins = T.spins, ret = 0;
  for (let s = 0; s < spins || (floorI && tot < floorI && s < 2000); s++) {
    const extra = s >= spins ? true : undefined; if (extra) { spins = s + 1; if (S) S.rExtra++; }
    g.fill(T.cdf, T.st);
    const carried = rec ? glassesOf(g) : null, landed = rec ? [] : null;
    if (s === 0 && opened) for (let k = 0; k < T.open.n; k++) g.landGlass(T.openC, T.ice, landed);
    if (rng() < T.tossP) { const k = 1 + pickC(rng, T.tossKC); for (let j = 0; j < k && g.ng < T.maxG; j++) g.landGlass(T.tierC, T.ice, landed); }
    let retrig = false;
    if (ret < T.maxRet && rng() < T.pRet && g.placeScat(3, true)) {
      retrig = true; ret++; spins += T.retSpins;
      for (let i = 0; i < CELLS; i++) if (g.gl[i]) g.ice[i] = T.ice;
    }
    const pay = g.evalLines(null), before = Math.min(tot, P.cap);
    tot += pay;
    if (S) { S.rSpins++; S.rLive += g.ng; if (g.ng > S.rMax) S.rMax = g.ng; if (retrig) S.rRet++; }
    if (rec) rec.push(spinRec(g, 'rocks', { rich, extra, spin: s + 1, of: spins, carried, landed, glasses: glassesOf(g), retrigger: retrig, pay: Math.min(tot, P.cap) - before, total: Math.min(tot, P.cap) }));
    if (tot >= P.cap) return P.cap;
    for (let i = 0; i < CELLS; i++) if (g.gl[i] && --g.ice[i] <= 0) { g.gl[i] = 0; g.ice[i] = 0; g.ng--; }
  }
  return Math.min(tot, P.cap);
}

// ---- bonus 2, Hostile Takeover: every contract that lands strikes the cheapest symbol left off the reels for the rest of the bonus ----
// Each free spin: reels fill from the symbols still in the game, 3 PH buttons may land (retrigger), 0 to 2 contracts land,
// each strikes the cheapest symbol left, every struck symbol and every contract on the board is replaced from the smaller set, wins pay.
// Opt-in (takeover.gold, math v2): a contract that lands with nothing left to strike is a sealed deal. It turns into a whisky glass with a
// ladder multiplier that stays on its cell for the rest of the bonus (no ice). Glasses on a winning line add, as in On The Rocks.
// Without takeover.gold the function plays exactly as in math v1 (same draws, same records).
function takeover(g, P, T, start, rec) {
  g.clear();
  const rng = g.rng, S = g.stat, T0 = T;
  if (T.altT && rng() < T.altP) T = T.altT;
  const gold = T.gold || null, rich = T0.altT ? T !== T0 : undefined; if (rich && S) S.tRich++;
  let struck = T.openP && rng() < T.openP ? T.openN : 0;
  const opened = struck;
  const floorI = T.floor ? Math.round(T.floor * 100) : 0;   // opt-in, as in On The Rocks: no running out of spins under the floor
  let tot = start, spins = T.spins, ret = 0;
  for (let s = 0; s < spins || (floorI && tot < floorI && s < 2000); s++) {
    const extra = s >= spins ? true : undefined; if (extra) { spins = s + 1; if (S) S.tExtra++; }
    g.fill(T.cdfs[struck], T.st);
    let retrig = false;
    if (ret < T.maxRet && rng() < T.pRet && (gold ? g.placeScat(3, true) : (g.placeScat(3, false), true))) { retrig = true; ret++; spins += T.retSpins; }
    const drawn = struck < T.maxStrike || gold ? pickC(rng, T.contractC) : 0;
    let c = Math.min(drawn, T.maxStrike - struck), landedGrid = null;
    const struckNow = [], deals = gold && rec ? [] : null;
    if (c) {
      for (let j = 0, guard = 0; j < c && guard < 400; guard++) { const i = (rng() * CELLS) | 0; if (g.sym[i] >= SCAT) continue; g.sym[i] = CONTRACT; j++; }
      if (rec) landedGrid = gridOf(g);
      for (let j = 0; j < c; j++) struckNow.push(NSYM - 1 - struck - j);
      struck += c;
      const left = NSYM - struck, cdf = T.cdfs[struck];
      for (let i = 0; i < CELLS; i++) { const x = g.sym[i]; if (x === CONTRACT || (x < NSYM && x >= left)) g.sym[i] = pickC(rng, cdf); }
    }
    if (gold) for (let j = c; j < drawn && g.ng < gold.maxG; j++) {   // sealed deals: nothing left to strike
      let i = g.freeCell(); for (let guard = 0; g.sym[i] === SCAT && guard < 60; guard++) i = g.freeCell();
      if (g.sym[i] === SCAT) break;
      g.gl[i] = gold.v[pickC(rng, T.goldC)]; g.ng++; if (S) S.tDeals++;
      if (deals) deals.push({ reel: (i / H) | 0, row: i % H, value: g.gl[i] });
    }
    const pay = g.evalLines(null), before = Math.min(tot, P.cap);
    tot += pay;
    if (S) { S.tSpins++; if (retrig) S.tRet++; }
    if (rec) rec.push(spinRec(g, 'takeover', Object.assign({ rich, extra, spin: s + 1, of: spins, opened: s === 0 ? opened : undefined, contracts: c, landedGrid, struckNow, struck, left: NSYM - struck, retrigger: retrig, pay: Math.min(tot, P.cap) - before, total: Math.min(tot, P.cap) }, gold ? { deals, glasses: glassesOf(g) } : null)));
    if (tot >= P.cap) { if (S) S.tStruck[struck]++; return P.cap; }
  }
  if (S) S.tStruck[struck]++;
  return Math.min(tot, P.cap);
}

// ---- bonus 3, Compound Interest: hold and respin, 3 lives ----
// The 5 PH buttons turn into the first 5 cheques. A cheque is a cash amount (x bet) and a multiplier that starts plain.
// Each respin: every empty cell may land a new cheque; every cheque that was already on the board steps one rung up the ladder
// (plain, x2, x3 ... x250, where it stays). A new cheque puts the lives back to full, a respin with none costs one life.
// Out of lives: every cheque pays amount x multiplier. A full board pays the max win.
function compound(g, P, T, start, rec) {
  const rng = g.rng, S = g.stat, amt = new Int32Array(CELLS), rung = new Int8Array(CELLS);
  let n = 0;
  const put = (i, r0) => { amt[i] = T.amtI[pickC(rng, T.amtC)]; rung[i] = r0 || 0; n++; };   // amounts in hundredths of the bet
  const free = () => { let j = (rng() * (CELLS - n)) | 0; for (let i = 0; i < CELLS; i++) if (!amt[i] && j-- === 0) return i; return -1; };
  const r0 = T.startRung || 0;                           // the opening cheques of a richer round start further up the ladder
  for (let i = 0; i < CELLS; i++) if (g.sym[i] === SCAT) put(i, r0);
  while (n < T.start) put(free(), r0);                     // a round with no trigger board on screen starts from random cells
  if (T.openP && rng() < T.openP) for (let k = 0; k < T.openN; k++) put(free());
  const cheques = () => { const o = []; for (let i = 0; i < CELLS; i++) if (amt[i]) o.push({ reel: (i / H) | 0, row: i % H, amount: amt[i], mult: LADDER[rung[i]] }); return o; };
  const sum = () => { let t = 0; for (let i = 0; i < CELLS; i++) if (amt[i]) t += amt[i] * LADDER[rung[i]]; return Math.min(t + start, P.cap); };
  if (rec) rec.push({ kind: 'compoundStart', lives: T.lives, cheques: cheques(), total: sum() });
  let lives = T.lives, respin = 0;
  while (lives > 0) {
    respin++;
    const landed = rec ? [] : null; let k = 0;
    for (let i = 0; i < CELLS; i++) {
      if (amt[i]) { if (rung[i] < LADDER.length - 1) rung[i]++; continue; }
      if (rng() < T.pLand) { put(i); rung[i] = -1; k++; }   // -1: landed this respin, does not step up until the next one
    }
    for (let i = 0; i < CELLS; i++) if (rung[i] < 0) { rung[i] = 0; if (landed) landed.push({ reel: (i / H) | 0, row: i % H, amount: amt[i] }); }
    lives = k ? T.lives : lives - 1;
    const full = n >= CELLS;
    if (rec) rec.push({ kind: 'compound', respin, landed, lives, cheques: cheques(), full, total: full ? P.cap : sum() });
    if (full) { if (S) { S.cRounds++; S.cRespins += respin; S.cCheques += n; S.cFull++; } return P.cap; }
  }
  if (S) { S.cRounds++; S.cRespins += respin; S.cCheques += n; }
  return sum();
}

// ---- one whole round ----
// rec = null simulates (fast); rec = [] records every step for the client and the books.
// force (checker and export only): {event: true} | {scat: 'low' | 3 | 4 | 5, tick: 'none' | value} for BASE, TIP and BULL, {branch: name} for BLIND and BAILOUT.
// Returns x (hundredths, capped), branch, trig (bonus 0-3), base (pay of the base spin), tick (the part of it the Ticker multiplied), stop.
function playRound(g, P, mode, rec, force) {
  const rng = g.rng;
  if (mode === 'BASE' || mode === 'TIP' || mode === 'BULL') {
    const B = mode === 'BASE' ? P.base : mode === 'TIP' ? P.tip : P.bull;
    if (force ? force.event : (B.eventP && rng() < B.eventP)) {
      maxBoard(g, P); if (rec) rec.push(spinRec(g, 'max', { event: 'WAKE', pay: P.cap, total: P.cap }));
      return { x: P.cap, branch: 'wake', trig: 0, base: 0, tick: 0, stop: true, event: true };
    }
    const r = baseSpin(g, P, B, force);
    if (rec) rec.push(spinRec(g, r.tier ? 'trigger' : 'base', Object.assign({ pay: r.pay, total: r.pay }, r.tier ? { tier: r.tier } : {})));
    if (!r.tier) return { x: r.pay, branch: 'spin', trig: 0, base: r.pay, tick: r.tick, stop: r.stop, tm: r.tm };
    const x = r.tier === 1 ? rocks(g, P, P.rocks.nat, r.pay, rec) : r.tier === 2 ? takeover(g, P, P.takeover, r.pay, rec) : compound(g, P, P.compound.nat || P.compound.std, r.pay, rec);
    return { x, branch: 'bonus', trig: r.tier, base: r.pay, tick: r.tick, stop: r.stop, tm: r.tm };
  }
  const bought = (t, T) => {
    deadBoard(g, P, t + 2, false); if (rec) rec.push(spinRec(g, 'trigger', { tier: t, pay: 0, total: 0 }));
    return t === 1 ? rocks(g, P, T || P.rocks.buy, 0, rec) : t === 2 ? takeover(g, P, T || P.takeoverBuy, 0, rec) : compound(g, P, T || P.compound.std, 0, rec);
  };
  if (mode === 'ROCKS') return { x: bought(1), branch: 'bonus', trig: 1, base: 0, tick: 0 };
  if (mode === 'TAKEOVER') return { x: bought(2), branch: 'bonus', trig: 2, base: 0, tick: 0 };
  if (mode === 'COMPOUND') return { x: bought(3), branch: 'bonus', trig: 3, base: 0, tick: 0 };
  if (mode === 'BLIND') {
    const M = P.blind, fb = force && force.branch, u = fb ? 0 : rng();
    const t = fb ? { rocks: 1, takeover: 2, compound: 3 }[fb] : u < M.compound ? 3 : u < M.compound + M.takeover ? 2 : 1;
    return { x: bought(t, t === 1 ? P.rocks.blind : undefined), branch: ['', 'rocks', 'takeover', 'compound'][t], trig: t, base: 0, tick: 0 };
  }
  if (mode === 'BAILOUT') {
    const M = P.bailout, fb = force && force.branch, u = fb ? 0 : rng();
    const b = fb || (u < M.max ? 'max' : u < M.max + M.top ? 'top' : 'bait');
    if (b === 'max') { maxBoard(g, P); if (rec) rec.push(spinRec(g, 'max', { event: 'WAKE', pay: P.cap, total: P.cap })); return { x: P.cap, branch: 'max', trig: 0, base: 0, tick: 0 }; }
    if (b === 'top') return { x: bought(3, P.compound.bailout), branch: 'top', trig: 3, base: 0, tick: 0 };
    deadBoard(g, P, 2, true); if (rec) rec.push(spinRec(g, 'bait', { pay: 0, total: 0 }));
    return { x: 0, branch: 'bait', trig: 0, base: 0, tick: 0 };
  }
  throw new Error('unknown mode ' + mode);
}

const newStat = () => ({ rSpins: 0, rLive: 0, rMax: 0, rRet: 0, tSpins: 0, tRet: 0, tStruck: new Float64Array(NSYM), tDeals: 0, rExtra: 0, tExtra: 0, rRich: 0, tRich: 0, cRounds: 0, cRespins: 0, cCheques: 0, cFull: 0 });
const priceOf = (cfg, mode) => mode === 'BASE' ? 1 : cfg.prices[mode];

// The math the play-money casino plays: the locked file next to this one (math v4c, hash 952ca9cf1a866748, approved 2026-12-05).
// The retired v3 math (hash 52c75ef027264191) is kept beside it as onepct-math-v3.json; test/onepct-digest.js pins the replay of both.
const MATH_FILE = require('path').join(__dirname, 'onepct-math.json');
const loadMath = () => JSON.parse(require('fs').readFileSync(MATH_FILE, 'utf8'));

module.exports = { MATH_FILE, loadMath, Game, prepare, makeRng, pickC, cdfOf, playRound, baseSpin, rocks, takeover, compound, maxBoard, deadBoard, spinRec, newStat, priceOf,
  NAMES, LADDER, MODES, LABELS, BONUS_NAMES, TIERK, R, H, CELLS, NSYM, WILD, SCAT, CONTRACT };

return module.exports;})();
// ---- 00-config.js
// The 1 Percent: the game shell. Phase A of Stage 5: every round type is played from recorded books (Stake Engine RGS, or the
// engine in the page as a stand-in server in the local build). Layout numbers below are the approved Gate 4 screen: do not change them.
const Q = new URLSearchParams(location.search), QS = Q;
const API = 1e6;                                                         // RGS money units per 1.00
const LOCAL_PAGE = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const FAST = LOCAL_PAGE && Q.has('fast');                                // tests only: no pauses, no reel animation
const TIMED = () => FAST || (navigator.webdriver && !Q.has('taps'));     // automated browsers never wait for a tap (?taps=1 makes them wait)
const R = GAME.R, H = GAME.H, WILD = 8, SCAT = 9, CONTRACT = 10, CAP_H = Math.round(GAME.cap * 100);
const LADDER = GAME.cfg.ladder;
const BONUS_NAMES = { 1: 'On The Rocks', 2: 'Hostile Takeover', 3: 'Compound Interest' };
const MODE = Object.fromEntries(GAME.modes.map(m => [m.name, m]));
const BUY_ORDER = ['TIP', 'BULL', 'ROCKS', 'BLIND', 'TAKEOVER', 'COMPOUND', 'BAILOUT'];
const ARMABLE = new Set(['TIP']);                                        // stays on, spin after spin, until switched off. Every other mode is one buy
const AUTO_COUNTS = [10, 25, 50, 100];
const SPEED_KEY = 'onepct.speed', SOUND_KEY = 'onepct.sound';
const CFG = {
  // the local play build only (the engine in the page stands in for the server): bet levels and opening balance, in RGS units
  bets: [20, 40, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000].map(c => c * API / 100),
  startBet: API, startBalance: 100000 * API,   // demo build: opens at 100,000
  // timing per speed (ms): first reel stop, gap between reels, hold on a win, time per line when lines are shown in turn,
  // how long a timed card stays, pause between autoplay rounds, one beat of a bonus (a glass landing, a strike, a respin).
  // Reel feel: per = one symbol of travel, wind = the wind-up, bounce = the landing, antic = the extra run of an anticipation reel,
  // tick = how long the Ticker takes to slow and stamp before the first reel may stop. Turbo and super turbo shorten all of it.
  // Phase K retune (Oz: "the spins run at like 5000% speed, there's no anticipation"). Normal: five reels rest in about 2.2 s, one
  // by one (was 1.46 s: first 700, step 190). Turbo: about 0.95 s (was 0.65 s). Super turbo: about 0.45 s and every reel still lands by
  // itself (was 0.17 s, all five at once: step 0). The win hold and the bonus beat are a little longer at every speed. Anticipation:
  // as long as before on normal (1500) and turbo (700) but each further reel adds 30% (was 22%), none on super turbo (antic 0: was 300).
  SPEED: [
    { name: 'normal', first: 1000, step: 300, hold: 1350, each: 620, card: 2600, gap: 300, beat: 480, per: 52, wind: 110, bounce: 170, antic: 1500, tick: 900 },
    { name: 'turbo', first: 450, step: 110, hold: 700, each: 0, card: 1200, gap: 140, beat: 240, per: 44, wind: 60, bounce: 110, antic: 700, tick: 420 },
    { name: 'super turbo', first: 250, step: 45, hold: 380, each: 0, card: 700, gap: 50, beat: 120, per: 40, wind: 0, bounce: 80, antic: 0, tick: 170 }
  ],
  // the five win tiers: a win of this many times the bet and up, and its name. The max win is its own moment on top of these.
  TIERS: [[10, 'Comfortable'], [50, 'Wealthy'], [250, 'Filthy Rich'], [1000, 'Old Money'], [5000, 'The 1 Percent']],
  // how swingy each bought mode is, 1 to 5, for the bonus menu (set by hand from the export report: hit rate and top of the pay table)
  VOL: { TIP: 3, BULL: 3, ROCKS: 3, BLIND: 4, TAKEOVER: 4, COMPOUND: 5, BAILOUT: 5 },
  // The frame art: where the reel well and the top plaque sit inside it (fractions of the frame picture).
  WELL: { x0: 0.102, x1: 0.897, y0: 0.142, y1: 0.866 },
  PLAQUE: { x0: 0.368, x1: 0.632, y0: 0.056, y1: 0.108 },
  COMPACT_BELOW: 0.5,   // group scale under this (phones, small windows): readouts drop their labels and go to two rows so no value is under 11 px on screen
  TINY_BELOW: 0.31,     // under this (a phone held upright): no labels, text held at 11.6 px on screen. Upright: one row of three values. Wide (a popout window): a two-row strip
  // ONE GROUP. Logo, board, control cluster, footrest and man live in one set of art coordinates and get one scale and one anchor.
  // Nothing in here changes with the window. The window only picks the arrangement (wide or tall) and the scale of the whole group.
  GROUP: {
    // THE CONTROL CLUSTER is built from its cut parts to the frame's exact outer width, centred under the frame.
    hud: { h: 165, tuck: 12 },                     // its height, and how far its top edge sits behind the frame's bottom rail
    // parts of the cluster picture, in its own pixels (see art.json `of`): the dark inset the readouts use, and the gold spin icon
    INSET: { x0: 384, x1: 1117, y0: 0.29, y1: 0.73 },
    SPIN_ICON: { x0: 1243, x1: 1400, y0: 0.245, y1: 0.765 },
    // THE LEDGE. A blank wing of the control bar's own stone that grows out of its right end, past the frame's right edge.
    // It has the bar's height and sits in the bar's box, so it shares the bar's top and bottom lines. Its top edge is where his heels rest.
    LEDGE: { out: 100, heelIn: -22, sink: 1 },    // Phase G: heelIn is negative, so his left shoe lies over the frame's right post (never over a reel cell). sink: how far his soles go into the ledge's top outline, so no air shows under them at any size               // how far it reaches past the frame, and how far in from the frame's edge his left heel sits
    // THE MAN IS PINNED TO THE LEDGE. Heel points are fractions of the man picture (the lowest point of each shoe).
    // His left heel goes `heelIn` past the frame's edge, his right heel goes on the ledge's top edge. His chair then sets the floor line.
    HEEL: { left: { x: 0.0507, y: 0.6040 }, right: { x: 0.1513, y: 0.6229 } },
    // ONE LINE SWITCH: 'man40' (default: he is 40% of the height at 16:9) or 'bigboard' (the board at its largest, he is a little smaller)
    variant: 'man40',
    /* Phase H 4: frameY 16, was 40. The whole group stands 24 group px higher, so 24 px more floor shows under his chair (its painted shadow and mirror are there). */
    variants: { man40: { frameW: 1026, frameY: 16, manW: 570 }, bigboard: { frameW: 1058, frameY: 32, manW: 516 } },
    fit: { w: 1920, h: 1080, chair: null, chairMin: 600 },   /* Phase G: chair null. The board is back at its old size and the chair runs off the right edge at 16:9. */   /* chairMin: a window under this many px on its short side (a phone, a popout) keeps the old box: there every px of board counts and the Ticker plate needs the room */   /* chair (Phase F 7): the fitted box grows by the same amount on both sides until his chair is whole plus this much air, so the frame stays centred and nothing in the group moves. 16:9 and squarer windows show everything about 8% smaller for it; wider windows do not change. null = the old box, chair cut by the window's edge. */                     // wide windows: this box is fitted in the window, the frame is centred in it
    logo: { x: 36, y: 56, w: 380 },                // Phase G: the side buttons are gone, the plate takes their room                // wide: left of the board. Tall: centred above the board
    // TALL WINDOWS (a phone held upright): a second arrangement of the same group. The board takes the full width, the bar sits under it,
    // no ledge. The man sits above the board, behind it: his heels rest on the frame's top rail left of the Ticker plaque (his body is to
    // the right of his heels, so this is the side that lets him be big), his chair goes down behind the top right corner. Logo top left.
    // heelFrom / heelTo: where on the frame (fractions of its width) the left heel may sit: the shoulder of the top left corner block.
    port: { frameW: 1030, pad: 14, manW: 1040, lift: 1.5, heelFrom: 0.125, heelTo: 0.166, logo: { x: 20, y: 16, w: 330 }, band: { minPx: 84, top: 30, pad: 10, maxW: .86 }, up: 0.35, sideMin: 150, bonusPx: 118, low: 0.2, lowMax: 14 },   // Phase L: lowMax 14, was 40 (the floor under the row of keys was empty)   // Phase E: bonusPx = window px the bonus readouts take under the row of buttons. low, lowMax: the share of the spare height (and its cap, px) left under the buttons; the rest is sky above him   // sideMin: art pixels kept free under the bar for the side buttons; only a window squarer than about 9:14 feels it
    LOOT_ABOVE: 2.2,                               // the easter egg shows only on windows wider than this (a landscape phone is about 2.17)
    // THE EASTER EGG: his loot on the office floor, only where a very wide window shows office left and right of the fit box.
    // x is art pixels outward from the box edge (left side) or from his chair (right side), h is the piece's height in man heights,
    // dy lifts its base off his floor line (minus = further back). Set by hand, back to front. Same every load.
    LOOT: {
      left: [
        { k: 'cashTower', x: 185, h: 1.0, dy: -62 }, { k: 'cashPallet', x: 395, h: 0.80, dy: -44 }, { k: 'cashTower', x: 742, h: 1.0, dy: -58 },
        { k: 'safe', x: 610, h: 0.42, dy: -6 }, { k: 'goldStack', x: 28, h: 0.42, dy: 4 }, { k: 'cashPile', x: 300, h: 0.46, dy: 12 }, { k: 'cashDuffelB', x: 800, h: 0.36, dy: 10 }
      ],
      right: [
        { k: 'cashPallet', x: 330, h: 0.80, dy: -46 }, { k: 'cashTower', x: 668, h: 1.0, dy: -60 },
        { k: 'champagne', x: 26, h: 0.44, dy: -8 }, { k: 'cashDuffel', x: 108, h: 0.42, dy: 8 }, { k: 'cashPile', x: 560, h: 0.46, dy: 12 }
      ]
    },
    // (Phase H 4: the chair's shadow and floor mirror are a painted picture now, placed by its own box in art-extra.json: chairGround)
    BG_FLOOR: 0.90,                                // the office picture: its floor starts at this height. Chair and footrest stand below it
    font: { ro: 28, lab: 14, roCompact: 34, tick: 28, bolt: 30, buy: 27 },
    // PHASE G 4. THE BAR IS THE WHOLE UI. The stone panel in the middle is a deck: balance, bet and win on three plates, and the keys for
    // the menu, bet down, bet up and sound. A tap on the bet plate opens the list of bets. padX: how far the deck reaches past the old
    // dark inset on each side (source px); roomy / small: its top and bottom in the bar. Small windows (group scale under COMPACT_BELOW):
    // menu, balance, sound on the first row, bet and win on the second; bet down and up are in the bet list there.
    PANEL: { padX: 26, roomy: [.155, .845], small: [.085, .915] },
    // PHASE H 1. The buy key is the painted blank stone. line: the font size of its two words as a share of the word box's height;
    // room: how much of the box's width a word may take; minCap: under this many px of capital height on screen the dark plate stays.
    BUYKEY: { line: .40, room: .96, minCap: 10 },
    // PHASE H 2. The painted deck between the buy key and the spin key. fill: its width as a share of the gap between the two keys;
    // maxH: never taller than this share of the bar; cy: its middle, as a share of the bar's height.
    DECK: { roomy: { fill: .984, maxH: .8, cy: .5 }, small: { fill: .96, maxH: .86, cy: .5 } },
    // PHASE L. THE KEY ROW (63-layout.js): the keys that stand outside the bar on a phone or a small popout, as stone tiles TAP px square.
    // gap: px between two tiles (wide). under: px between the bar and the row (tall). edge: px kept free at the window's left edge (wide).
    // line: the row's middle against the bar's middle, as a share of the bar's height (wide). padX, padY: how far the picture of the
    // balance well reaches past the well's box in the deck art (shares of the deck), so its gold edge is in the patch.
    // cue: the share of the bet well's width its arrow tab takes at the right end (phones).
    KIT: { gap: 6, under: 7, edge: 6, line: .02, padX: .006, padY: .03, cue: .2, seat: 1.5, hang: 6 },
    // PHASE E, phones. TAP: every button is at least this many px to touch. TICK_PX: the Ticker tape's text is never smaller than this on
    // screen (TAPE_EM: the tape's size as a share of the Ticker's font). TILE_PX: autoplay and speed are drawn at least this big on a small
    // wide window, up to TILE_MAX times their size in the art; TILE_TOP: their top edge in the bar (art units) when they are drawn bigger.
    TAP: 44, TICK_PX: 14, TAPE_EM: .8, TILE_PX: 34, TILE_MAX: 1, TILE_TOP: 26, TILE_OUT: 34, ICON_PX: 30, /* Phase F. TILE_OUT: on a wide window where the bar's own tiles would be drawn under this many px, autoplay and speed stand under the side buttons instead, TAP px high. ICON_PX: the symbols of a bonus's list are never smaller than this on screen */   /* TILE_MAX 1: a bigger tile would pass the bar's right end (the bar is exactly as wide as the frame). The touch area is 44 px all the same. */
    // PHASE A. The side column: three plain buttons (bonus menu, info, sound) and the bonus readouts. Wide: in the free office left
    // of the board, under the logo. Tall: in the free office under the control bar. It never touches the board, the bar, the ledge or the man.
    side: { x: 40, gap: 16, bottom: 1046, font: 30, minPx: 11.5, twoPx: 130, narrowPx: 100 }   // twoPx: the column width (screen px) from which MENU and SOUND stand side by side on a small window; narrowPx: under it the buttons lose their side padding and letter spacing so the labels fit
  }
};

// ---- 05-stake.js
// Stake Engine side: launch params, currency display, social wording. From the Time's Up front end (SOURCES.json), game info baked by build.js.
// Stake launches the game as .../index.html?sessionID&rgs_url&lang&currency&device&social (replay: replay=true&game&version&mode&event).
const STAKE = (() => {
  const host = '';   // demo build: always the engine in the page, never a remote RGS
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?(\/|$)/.test(host);
  const base = !host ? '' : /^https?:\/\//.test(host) ? host.replace(/\/+$/, '') : `${local ? 'http' : 'https'}://${host.replace(/\/+$/, '')}`;
  const replay = Q.get('replay') === 'true';
  const social = Q.get('social') === 'true';
  return {
    base, sid: Q.get('sessionID') || '', lang: Q.get('lang') || 'en', device: Q.get('device') || '',
    currency: (Q.get('currency') || (replay ? (social ? 'XSC' : 'USD') : 'USD')).toUpperCase(),
    social, replay, flags: {},
  };
})();
const STAKE_COPYRIGHT = "The 1 Percent&trade; and &copy; 2026 Hooligans Studios. All rights reserved.";

// Stake Engine's currency table (stake-engine.com/docs/reference/currencies). [symbol, decimals, symbol after]
const CUR = {USD:['$',2],CAD:['CA$',2],JPY:['¥',0],EUR:['€',2],RUB:['₽',2],CNY:['CN¥',2],PHP:['₱',2],INR:['₹',2],IDR:['Rp',0],KRW:['₩',0],BRL:['R$',2],MXN:['MX$',2],
  DKK:['KR',2,1],PLN:['zł',2,1],VND:['₫',0,1],TRY:['₺',2],CLP:['CLP',0,1],ARS:['ARS',2,1],PEN:['S/',2],NGN:['₦',2],SAR:['SAR',2,1],ILS:['ILS',2,1],AED:['AED',2,1],TWD:['NT$',2],
  NOK:['kr',2],KWD:['KD',2],JOD:['JD',2],CRC:['₡',2],TND:['TND',2,1],SGD:['SG$',2],MYR:['RM',2],OMR:['OMR',2,1],QAR:['QAR',2,1],BHD:['BD',2],
  XGC:['GC',2,1],XSC:['SC',2,1],XEC:['SC',2,1],
  BTC:['BTC',6,1],USDT:['USDT',2,1],
  EGP:['EGP',2,1],NZD:['NZ$',2],BOB:['Bs',2],GHS:['GH₵',2],KES:['KSh',2],MAD:['MAD',2,1],BAM:['KM',2],ISK:['kr',0,1],TZS:['TSh',2],UGX:['USh',0],XOF:['CFA',0,1]};
// Amounts are shown exactly as the RGS has them: a small bet can need more decimals than the currency's own (0.05x of 0.10
// is 0.005), down to the RGS unit itself (API units per 1, so 6 decimals). No Intl currency style: plain digits plus our code.
const STAKE_MAXD = Math.round(Math.log10(API));
// The balance is shown at the currency's own decimals, rounded down, never at 5 or 6 places. Wins and prices stay exact.
function stakeBalance(units) { const m = CUR[STAKE.currency] || [STAKE.currency, 2, 1], q = 10 ** (STAKE_MAXD - Math.min(m[1], STAKE_MAXD)); return stakeMoney(Math.floor(units / q) * q); }
// rolling: a count-up's in-between amount, shown at the currency's own decimals so the digits do not flicker to 6 places
function stakeMoney(units, rolling) {
  const v = units / API, m = CUR[STAKE.currency] || [STAKE.currency, 2, 1];
  let d = m[1]; while (!rolling && d < Math.max(m[1], STAKE_MAXD) && Math.round(Math.abs(units)) % 10 ** (STAKE_MAXD - d) !== 0) d++;   // integer test: no float drift on big balances
  const s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }), sign = v < 0 ? '-' : '';
  return m[2] ? `${sign}${s} ${m[0]}` : `${sign}${m[0]}${s}`;
}
// every amount the player reads: the session currency at its own decimals, rounded (a 0.10 bet must not show 47.282), but a win under the
// currency's smallest unit shows exact, never 0.00
const fmtMoney = units => { const m = CUR[STAKE.currency] || [0, 2], q = 10 ** (STAKE_MAXD - Math.min(m[1], STAKE_MAXD)); return units && Math.abs(units) < q ? stakeMoney(Math.round(units)) : stakeMoney(Math.round(units), true); };

// Social casino (stake.us): Engine's restricted phrases and their replacements, longest first.
const SOCIAL = [["be awarded to player's accounts","appear in player's accounts"],['at the cost of','for'],['place your bets','come and play'],['bonus buy','bonus'],['buy bonus','get bonus'],
  ['win feature','play feature'],['total bet','total play'],['loss limit','stop limit'],['loss streak','miss streak'],['pay table','win table'],['paytable','win table'],['paylines','lines'],['payline','line'],
  ['payouts','wins'],['payout','win'],['pays out','won'],['paid out','win'],['pay out','win'],['cost of','can be played for'],['betting','playing'],['bets','plays'],['bet','play'],['buys','plays'],['buy','play'],
  ['bought','instantly triggered'],['purchase','play'],['wager','play'],['gamble','play'],['stake','play amount'],['cash','coins'],['money','coins'],['credit','coins'],['currency','token'],['deposit','get coins'],
  ['withdraw','redeem'],['profit','net gain'],['payer','winner'],['pays','wins'],['paid','won'],['pay','win'],['rebet','respin'],['fund','balance']];
const SOCIAL_RE = SOCIAL.map(([a, b]) => [new RegExp(`\\b${a.replace(/ /g, '\\s+')}\\b`, 'gi'), b]);
const keepCase = (src, rep) => src === src.toUpperCase() ? rep.toUpperCase() : src[0] === src[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep;
function socialText(s) { let out = s; for (const [re, rep] of SOCIAL_RE) out = out.replace(re, m => keepCase(m, rep)); return out; }
function socialize(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { if (n.parentNode && /SCRIPT|STYLE/.test(n.parentNode.nodeName)) continue; const t = socialText(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  if (root.querySelectorAll) [root, ...root.querySelectorAll('[aria-label],[title]')].forEach(e => ['aria-label', 'title'].forEach(a => { const v = e.getAttribute && e.getAttribute(a); if (v) { const t = socialText(v); if (t !== v) e.setAttribute(a, t); } }));
}
let socialOn = false;
function startSocial() {
  if (socialOn) return; socialOn = true; document.documentElement.classList.add('stake-social');
  socialize(document.body); document.title = socialText(document.title);
  new MutationObserver(ms => { for (const m of ms) {
    if (m.type === 'characterData') { const t = socialText(m.target.nodeValue); if (t !== m.target.nodeValue) m.target.nodeValue = t; }
    else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = socialText(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
    else m.addedNodes.forEach(n => { if (n.nodeType === 3) { const t = socialText(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; } else if (n.nodeType === 1) socialize(n); });
  } }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title'] });
}

// ---- 10-util.js
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private window: keep going without it */ } },
};
// ART is src/assets/art.json, written by tools/import-art.py from art-manifest.json. The game never names a picture file itself.
// A picture with an AVIF twin (ART[k].a, found by build.js) is asked for as AVIF once the browser has shown it can read one; else the WebP.
let AVIF_OK = false;
const avifProbe = () => new Promise(res => { const i = new Image(), t = setTimeout(() => res(false), 300); i.onload = () => { clearTimeout(t); res(i.width === 16); }; i.onerror = () => { clearTimeout(t); res(false); };
  i.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAD5bWV0YQAAAAAAAAAvaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAFBpY3R1cmVIYW5kbGVyAAAAAA5waXRtAAAAAAABAAAAHmlsb2MAAAAARAAAAQABAAAAAQAAASEAAAATAAAAKGlpbmYAAAAAAAEAAAAaaW5mZQIAAAAAAQAAYXYwMUNvbG9yAAAAAGppcHJwAAAAS2lwY28AAAAUaXNwZQAAAAAAAAAQAAAAEAAAABBwaXhpAAAAAAMICAgAAAAMYXYxQ4EADAAAAAATY29scm5jbHgAAgACAAIAAAAAF2lwbWEAAAAAAAAAAQABBAECgwQAAAAbbWRhdAoGGAz/2wCAMgkcgAAAWAAAQAU='; });
const artUrl = k => { const a = ART[k]; return 'assets/' + (AVIF_OK && a.a ? a.a + '?v=' + a.av : a.f + '?v=' + a.v); };
const symName = s => ART['sym' + s].name;
const fmtX = x => (+x).toLocaleString('en-US', { minimumFractionDigits: (+x >= 100 || Number.isInteger(+x)) ? 0 : 2, maximumFractionDigits: +x >= 100 ? 0 : 2 }) + 'x';   // 33,333x and 36.05x
const fmtPlain = n => (+n).toLocaleString('en-US', { maximumFractionDigits: 2 });
const multText = v => (v == null || +v <= 1 ? '' : 'x' + v);   // a plain glass or cheque shows no multiplier

// One clock for every pause. A skip (Spin or Space while a spin plays; a tap on the reels with a mouse) shortens the pauses already
// running; FAST drops them. Phase K: a skip is for the step on screen only. The director clears slam at every new beat (a bonus spin,
// its feature beats, its win, a card), so one tap can never run a whole bonus short. guard: until this time a skip is ignored (set
// when a card closes and when a bonus triggers, so the tap that closed the card cannot also slam what comes next).
// ff: a resumed round is being set up to where it was, nothing shows.
const Time = { slam: false, pause: false, ff: false, guard: 0 };
const beatStart = ms => { Time.slam = false; if (ms) Time.guard = performance.now() + ms; };
async function wait(ms) {
  if (FAST || Time.ff) return;
  while (LOCAL_PAGE && Time.pause) await sleep(40);   // screenshots only (local pages): the round holds still
  let left = ms; while (left > 0) { const r = Time.slam ? 8 : 1, step = Math.max(1, Math.min(left / r, 30)); await sleep(step); left -= step * r; }
}
// a wait the player ends with a tap (the card itself, the board, Spin or Space). timed: it also ends by itself after ms
let tapResolve = null;
function tapped() { if (tapResolve) tapResolve(); }
function holdOrTap(ms, timed) {
  if (FAST) return Promise.resolve();
  const armed = performance.now() + 350;   // the tap that skipped the reels must not close the card too
  return new Promise(r => { const t = timed ? setTimeout(done, ms) : 0; function done() { clearTimeout(t); tapResolve = null; r(); } tapResolve = () => { if (performance.now() >= armed) done(); }; });
}

const TRACE = [];
function trace(ev, data) { TRACE.push({ ev, data, t: Math.round(performance.now()) }); if (TRACE.length > 4000) TRACE.splice(0, 1000); }

let toastT = 0;
function toast(msg, ms = 3200, sticky = false) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); trace('toast', msg); clearTimeout(toastT); if (!sticky) toastT = setTimeout(() => t.classList.remove('on'), ms); }
function toastClear() { clearTimeout(toastT); $('toast').classList.remove('on'); }

// ---- 20-api.js
// Server client. Talks to Stake's RGS at ?rgs_url with ?sessionID, nothing else. From the Time's Up front end (SOURCES.json).
// The local play build has one more server: the engine in the page (21-local.js), used only when the address has no rgs_url.
class ApiError extends Error { constructor(code, status, message) { super(message || code); this.code = code; this.status = status; } }

const CALL_TIMEOUT_MS = 20000;
async function rawCall(path, body) {
  if (!STAKE.base) throw new ApiError('ERR_LAUNCH', 0, 'no rgs_url');
  const signal = AbortSignal.timeout ? AbortSignal.timeout(CALL_TIMEOUT_MS) : undefined;
  let res;
  try {
    res = await fetch(STAKE.base + path, Object.assign({ signal }, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}));
  } catch (e) { throw new ApiError('ERR_NET', 0, e && e.name === 'TimeoutError' ? 'timeout' : 'network'); }
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || j.error) throw new ApiError((j && (j.code || j.error)) || 'ERR_HTTP', res.status, j && j.message);
  return j;
}
const apiCall = rawCall;

// The books carry events = [{index: 0, type: 'onePercentRound', mode, branch, bonus, steps}, {index: 1, type: 'finalWin', amount}].
// The director plays the round event; the closing event is the book's own total in hundredths of the bet.
function roundEvents(s) {
  const evs = Array.isArray(s) ? s : s && Array.isArray(s.events) ? s.events : null; if (!evs) return { ev: null, fin: null };
  return { ev: evs.find(x => x && Array.isArray(x.steps)) || null, fin: evs.find(x => x && x.type === 'finalWin') || null };
}
// One round shape for play, resume and replay: amount is the base bet, payout the win in RGS units.
function normRound(r, mode, amount) {
  if (!r) return r;
  const { ev, fin } = roundEvents(r.state), amt = +r.amount || amount || 0;
  const pm = r.payoutMultiplier != null ? +r.payoutMultiplier : fin ? fin.amount / 100 : 0;
  return Object.assign({}, r, { ev, finalH: fin ? +fin.amount : null, mode: r.mode || (ev && ev.mode) || mode, amount: amt,
    payout: r.payout != null ? +r.payout : Math.round(pm * amt), betID: r.betID != null ? r.betID : '' });
}
function needSession() { if (!STAKE.sid) throw new ApiError('ERR_LAUNCH', 0, 'no sessionID'); }

const RemoteServer = {
  auth: async () => { needSession(); const a = await apiCall('/wallet/authenticate', { sessionID: STAKE.sid, language: STAKE.lang }); if (a.round) a.round = normRound(a.round); return a; },
  play: async (mode, amount) => { needSession(); const d = await apiCall('/wallet/play', { sessionID: STAKE.sid, amount, mode }); d.round = normRound(d.round, mode, amount); return d; },
  endRound: () => apiCall('/wallet/end-round', { sessionID: STAKE.sid }),
  balance: () => apiCall('/wallet/balance', { sessionID: STAKE.sid }),
  // where the open round has got to, so a reload picks it up there (authenticate hands it back as round.event)
  event: ev => apiCall('/bet/event', { sessionID: STAKE.sid, event: String(ev) }),
  replay: (game, version, mode, event) => apiCall(`/bet/replay/${encodeURIComponent(game)}/${encodeURIComponent(version)}/${encodeURIComponent(mode)}/${encodeURIComponent(event)}`),
};
let Server = RemoteServer;

const ERR_TEXT = {
  ERR_IPB: 'Not enough balance for this bet.',
  ERR_IS: 'Your session has ended. Reload the game to continue.',
  ERR_ATE: 'Your session has expired. Reload the game to continue.',
  ERR_GLE: 'You have reached a play limit set for your account.',
  ERR_LOC: 'This game is not available in your location.',
  ERR_VAL: 'That request was not accepted. Reload the game and try again.',
  ERR_MAINTENANCE: 'The game server is under maintenance. Please try again soon.',
  ERR_GEN: 'Something went wrong on the server. Reload the game to finish any open round.',
  ERR_NET: 'Connection problem. Check your connection and reload the game to finish any open round.',
  ERR_HTTP: 'The server sent something unexpected. Reload the game to finish any open round.',
  ERR_LAUNCH: 'Open this game from the game lobby: its address needs a session and a game server.',
};
// a replay has no session and no open round: one plain message for anything that stops it loading
function errText(e) { if (STAKE.replay) return e.code === 'ERR_NET' ? 'Connection problem. Check your connection and try again.' : 'This replay could not be loaded. Check the link and try again.'; return ERR_TEXT[e.code] || ERR_TEXT.ERR_GEN; }

// ---- 21-local.js
// LOCAL PLAY BUILD ONLY (never in the Stake build): the engine in the page stands in for the server when the address has no rgs_url.
// It answers in the Stake shapes, so the same director plays a live engine round and a recorded book. Play money, kept in memory.
// ?seed=n fixes the rounds, ?force=win|ticker|bonus (first spin) walks the seeds until the engine itself gives that kind of round.
CUR.FUN = ['', 2];
const LocalRGS = (() => {
  const E = ENGINE, P = E.prepare(GAME.cfg, GAME.cal), W = { balance: CFG.startBalance, round: null, betID: 0, n: 0 };
  const seedBase = Q.has('seed') ? (+Q.get('seed') >>> 0) : crypto.getRandomValues(new Uint32Array(1))[0];
  let seedAt = 0;
  const make = (mode, seed) => { const rec = []; const res = E.playRound(new E.Game(P, seed), P, mode, rec); return { rec, res, seed }; };
  const WANT = { win: o => !o.res.trig && o.rec[0].lines.length > 0 && !o.rec[0].ticker, ticker: o => !o.res.trig && o.rec[0].ticker && o.rec[0].lines.length > 0, bonus: o => o.res.trig > 0 };
  function next(mode) {
    const want = W.n === 0 && mode === 'BASE' && WANT[Q.get('force')];
    for (;;) { const o = make(mode, (seedBase + Math.imul(seedAt++, 2654435761)) >>> 0); if (!want || want(o)) return o; }
  }
  const bal = () => ({ amount: W.balance, currency: 'FUN' });
  const wrap = (o, mode, amount) => ({ betID: ++W.betID, amount, payout: Math.round(o.res.x * amount / 100), payoutMultiplier: o.res.x / 100, costMultiplier: MODE[mode].cost, active: o.res.x > 0, mode, seed: o.seed,
    state: [{ index: 0, type: 'onePercentRound', mode, branch: o.res.branch, bonus: o.res.trig, steps: o.rec }, { index: 1, type: 'finalWin', amount: o.res.x }] });
  return {
    // an opening board from the engine that pays nothing
    openingGrid() { for (let k = 1; ; k++) { const o = make('BASE', (seedBase ^ Math.imul(k, 0x5bd1e995)) >>> 0); if (!o.res.trig && !o.rec[0].lines.length && !o.rec[0].ticker) return o.rec[0].grid; } },
    auth: async () => ({ balance: bal(), config: { gameID: 'the-1-percent-local', minBet: CFG.bets[0], maxBet: CFG.bets[CFG.bets.length - 1], stepBet: CFG.bets[0], defaultBetLevel: CFG.startBet, betLevels: CFG.bets.slice(), jurisdiction: {} }, round: null }),
    play: async (mode, amount) => {
      if (!MODE[mode] || !CFG.bets.includes(amount) || (W.round && W.round.active)) throw new ApiError('ERR_VAL', 400);
      const cost = Math.round(amount * MODE[mode].cost); if (W.balance < cost) throw new ApiError('ERR_IPB', 400);
      W.balance -= cost; W.round = wrap(next(mode), mode, amount); W.n++;
      return { balance: bal(), round: normRound(W.round, mode, amount) };
    },
    endRound: async () => { if (!W.round || !W.round.active) throw new ApiError('ERR_VAL', 400); W.balance += W.round.payout; W.round.active = false; return { balance: bal() }; },
    balance: async () => ({ balance: bal() }),
    event: async ev => ({ event: String(ev) }),
    replay: async () => { throw new ApiError('ERR_VAL', 404); },
  };
})();
if (!STAKE.base && !STAKE.replay) { Server = LocalRGS; STAKE.local = true; STAKE.openingGrid = LocalRGS.openingGrid; STAKE.sid = 'local'; STAKE.currency = 'FUN'; }

// ---- 30-audio.js
// Sound. AUDIO is src/assets/audio.json, written by tools/build-audio.js from audio-manifest.json: the game never names a sound file
// itself, so any cue is swapped by editing one line of the manifest. Files are plain same-folder fetches (no blobs), fetched after
// the board is up and decoded at once on an offline context (no autoplay rule applies to it), so the first tap already has its sound.
// Where there is no offline context they are decoded when the first tap starts audio. Shape from the Time's Up front end (SOURCES.json).
// One Sound switch for everything, plus a music volume and an effects volume. A cue with no file is made in code (the synths below).
// Every fallback writes a trace line: audioLoadFailed, audioDecodeFailed, audioNoContext, audioSynthFor.
const MUSIC_VOL_KEY = 'onepct.musicvol', SFX_VOL_KEY = 'onepct.sfxvol';
const AUDIO_EXT = (() => { try { return document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"') === 'probably' ? 'ogg' : 'mp3'; } catch (e) { return 'mp3'; } })();
const Sfx = {
  ctx: null, raw: {}, buf: {}, failed: [], musicVol: .7, sfxVol: .8, bed: null, bedName: null, wantBed: null, duckT: 0, started: false,
  init() {
    const m = parseFloat(store.get(MUSIC_VOL_KEY)), s = parseFloat(store.get(SFX_VOL_KEY)); if (m >= 0 && m <= 1) this.musicVol = m; if (s >= 0 && s <= 1) this.sfxVol = s;
    const go = () => { removeEventListener('pointerdown', go, true); removeEventListener('keydown', go, true); this.unlock(); };
    addEventListener('pointerdown', go, true); addEventListener('keydown', go, true);
    // a hidden tab is silent: the music stops with it and comes back with it
    document.addEventListener('visibilitychange', () => { const c = this.ctx; if (!c) return; try { const p = document.hidden ? c.suspend() : c.resume(); if (p && p.catch) p.catch(() => 0); } catch (e) { /* closed */ } });
  },
  files() { const f = {}; for (const k in AUDIO.cues) if (AUDIO.cues[k].f) f[AUDIO.cues[k].f] = 1; return Object.keys(f); },
  // fetched after the first paint so the board never waits for sound
  // Two waves (Olly, Phase D): the effects and the base bed first, the bonus beds (the big files no first spin needs) after them,
  // so a phone line is free sooner. A bed that is wanted before its file is here starts the moment it lands (see decode).
  load() {
    const all = this.files(), late = all.filter(n => /^music/.test(n) && n !== AUDIO.cues.musicBase.f), first = all.filter(n => !late.includes(n)); let left = all.length;
    const wave = names => Promise.all(names.map(n => fetch(`assets/audio/${n}.${AUDIO_EXT}?v=${AUDIO.v}`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
      .then(ab => { this.raw[n] = ab; return this.decode(n); })
      .catch(e => { this.failed.push(n); trace('audioLoadFailed', n + ': ' + String(e && e.message || e).slice(0, 80)); })
      .then(() => { if (!--left) trace('audioLoaded', this.report()); })));
    return wave(first).then(() => wave(late));
  },
  decode(n) {
    const ab = this.raw[n]; if (!ab || this.buf[n]) return Promise.resolve();
    if (!this.ctx && this.dec === undefined) { const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext; try { this.dec = OC ? new OC(1, 1, 44100) : null; } catch (e) { this.dec = null; } if (!this.dec) trace('audioDecodeWaitsForTap'); }
    const c = this.ctx || this.dec; if (!c) return Promise.resolve(); delete this.raw[n];
    return new Promise((ok, no) => { const p = c.decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); })
      .then(b => { this.buf[n] = b; if (this.wantBed && AUDIO.cues[this.wantBed].f === n) this.music(this.wantBed); })
      .catch(e => { this.failed.push(n); trace('audioDecodeFailed', n + ': ' + String(e && e.message || e).slice(0, 80)); });
  },
  unlock() {
    if (this.ctx) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { trace('audioNoContext'); return; }
    try { this.ctx = new AC(); } catch (e) { trace('audioNoContext', String(e)); return; }
    const c = this.ctx; this.master = c.createGain(); this.master.connect(c.destination);
    this.musicBus = c.createGain(); this.duckBus = c.createGain(); this.musicBus.connect(this.duckBus); this.duckBus.connect(this.master);
    this.sfxBus = c.createGain(); this.sfxBus.connect(this.master); this.levels();
    if (c.state === 'suspended' && c.resume) c.resume().catch(() => 0);
    for (const n of Object.keys(this.raw)) this.decode(n);
    this.started = true; trace('audioStart', { ext: AUDIO_EXT, rate: c.sampleRate }); if (this.wantBed) this.music(this.wantBed);
  },
  levels() { if (!this.ctx) return; const t = this.ctx.currentTime; this.master.gain.setTargetAtTime(S.sound ? .9 : 0, t, .02); this.musicBus.gain.setTargetAtTime(this.musicVol * .8, t, .05); this.sfxBus.gain.setTargetAtTime(this.sfxVol, t, .02); },
  setMusic(v) { this.musicVol = v; store.set(MUSIC_VOL_KEY, String(v)); this.levels(); },
  setSfx(v) { this.sfxVol = v; store.set(SFX_VOL_KEY, String(v)); this.levels(); },
  report() { const n = this.files().length; return { ext: AUDIO_EXT, files: n, fetched: n - this.failed.length - 0, decoded: Object.keys(this.buf).length, failed: this.failed.slice(), context: this.ctx ? this.ctx.state : 'none', bed: this.bedName }; },
  // the music dips under a sting, then comes back
  duck(sec) { if (!this.ctx) return; const t = this.ctx.currentTime, g = this.duckBus.gain; g.cancelScheduledValues(t); g.setTargetAtTime(.22, t, .04); g.setTargetAtTime(1, t + sec, .25); },
  // one effect. opt: rate, gain, note (synth pitch step), dur (riser length). Returns a stop function.
  play(name, opt) {
    const cue = AUDIO.cues[name]; if (!cue) { trace('audioNoCue', name); return () => 0; }
    if (!this.ctx || !S.sound || FAST || Time.ff || document.hidden) return () => 0;
    opt = opt || {}; const c = this.ctx, t = c.currentTime, g = c.createGain(); g.gain.value = (cue.gain == null ? 1 : cue.gain) * (opt.gain == null ? 1 : opt.gain); g.connect(this.sfxBus);
    if (cue.duck) this.duck(cue.duck);
    const b = cue.f && this.buf[cue.f];
    if (b) { const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = (cue.rate || 1) * (opt.rate || 1); s.connect(g); s.start(t); return () => { try { g.gain.setTargetAtTime(0, c.currentTime, .03); s.stop(c.currentTime + .15); } catch (e) { /* ended */ } }; }
    if (cue.f && !this.noted) { this.noted = {}; } if (cue.f && !this.noted[name]) { this.noted[name] = 1; trace('audioSynthFor', name); }
    return Synth[cue.synth || 'tick'](c, g, t, opt) || (() => 0);
  },
  // the bed: 'musicBase', 'musicBonus', 'musicCompound' or null. Cross-fades, loops between the pad marks of the file.
  music(name) {
    this.wantBed = name; if (!this.ctx) return; if (name === this.bedName && this.bed) return;
    const c = this.ctx, t = c.currentTime;
    if (this.bed) { const o = this.bed; o.g.gain.setTargetAtTime(0, t, .18); try { o.s.stop(t + 1); } catch (e) { /* ended */ } this.bed = null; this.bedName = null; }
    if (!name) return; const cue = AUDIO.cues[name], b = cue && this.buf[cue.f]; if (!b) return;   // not in yet: decode() calls back
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = AUDIO.pad; s.loopEnd = AUDIO.pad + cue.loop;
    g.gain.value = 0; g.gain.setTargetAtTime(1, t + .1, .25); s.connect(g); g.connect(this.musicBus); s.start(t, AUDIO.pad);
    this.bed = { s, g }; this.bedName = name; trace('music', name);
  },
};
// Sounds made in code, in F like the beds. Stand-ins until a take is put in the manifest.
const F3 = 174.61, SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];
const hz = st => F3 * Math.pow(2, st / 12);
function tone(c, out, t, type, f0, f1, dur, vol, at) { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + (at || .004)); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .03); return o; }
let noiseBuf = null;
function noise(c, out, t, dur, vol, type, f0, f1, q) { if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noiseBuf; s.loop = true; f.type = type; f.Q.value = q || 1; f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.02, dur * .3)); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + .03); return s; }
const Synth = {
  tick(c, o, t) { tone(c, o, t, 'square', 1400, 1400, .03, .5); },
  pluck(c, o, t, p) { const f = hz(12 + SCALE[(p.note || 0) % SCALE.length]); tone(c, o, t, 'triangle', f, f, .28, .9); tone(c, o, t, 'sine', f * 2, f * 2, .12, .3); },
  rung(c, o, t, p) { const f = hz(12 + SCALE[Math.min(SCALE.length - 1, p.note || 0)]); tone(c, o, t, 'triangle', f, f, .22, .9); tone(c, o, t, 'sine', f * 3, f * 3, .08, .2); },
  bell(c, o, t, p) { const f = hz(24 + SCALE[(p.note || 0) % SCALE.length]); tone(c, o, t, 'sine', f, f, .7, .7); tone(c, o, t, 'sine', f * 2.76, f * 2.76, .4, .25); tone(c, o, t, 'sine', f * 5.4, f * 5.4, .2, .1); },
  thud(c, o, t) { tone(c, o, t, 'sine', 120, 38, .26, 1, .002); noise(c, o, t, .12, .6, 'lowpass', 900, 200); },
  clink(c, o, t) { for (const [f, v] of [[2100, .5], [3370, .35], [5230, .2]]) tone(c, o, t, 'sine', f, f * .995, .3, v, .002); },
  scratch(c, o, t) { noise(c, o, t, .22, .8, 'bandpass', 2600, 700, 2.5); },
  paper(c, o, t) { noise(c, o, t, .09, .8, 'highpass', 2500, 4500); noise(c, o, t + .05, .07, .5, 'highpass', 3500, 2000); },
  drop(c, o, t) { tone(c, o, t, 'triangle', hz(15), hz(15), .22, .8); tone(c, o, t + .16, 'triangle', hz(12), hz(10), .5, .8); },
  whoosh(c, o, t) { noise(c, o, t, .5, .7, 'bandpass', 300, 3200, 1.2); },
  heart(c, o, t) { tone(c, o, t, 'sine', 70, 42, .16, 1, .003); tone(c, o, t + .2, 'sine', 62, 38, .2, .8, .003); },
  vault(c, o, t) { tone(c, o, t, 'sine', 90, 30, .7, 1, .003); noise(c, o, t, .5, .5, 'lowpass', 500, 120); for (const f of [412, 688, 1034, 1571]) tone(c, o, t + .05, 'sine', f, f * .99, .9, .14, .002); },
  // rises for p.dur seconds with a pulse under it; the returned function cuts it
  riser(c, o, t, p) { const d = p.dur || 2, os = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    os.type = 'sawtooth'; os.frequency.setValueAtTime(hz(0), t); os.frequency.exponentialRampToValueAtTime(hz(12 + (p.note || 0)), t + d); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3200, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5, t + d); lfo.frequency.setValueAtTime(4, t); lfo.frequency.linearRampToValueAtTime(11, t + d); lg.gain.value = .25; lfo.connect(lg); lg.connect(g.gain);
    os.connect(f); f.connect(g); g.connect(o); os.start(t); lfo.start(t); os.stop(t + d + .5); lfo.stop(t + d + .5);
    return () => { const n = c.currentTime; try { g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .03); os.stop(n + .2); lfo.stop(n + .2); } catch (e) { /* ended */ } }; },
};

// ---- 40-assets.js
function warmArt() { for (const k of Object.keys(ART)) if (/^egg_|^form_|^logo$|^wild_|^letters_|^bgBonus/.test(k)) { const im = new Image(); im.decoding = 'async'; im.src = artUrl(k); if (im.decode) im.decode().catch(() => 0); (warmArt.keep = warmArt.keep || []).push(im); } }
// The first screen waits only for what it shows (Olly, Phase D). The loot pictures show at rest only in a window wider than 16:9,
// so anywhere else they are left to warmArt, which fetches them once the board is up; a picture asked for sooner just loads then.
function loadArt(onStep) {
  const wide = innerWidth / innerHeight > 16 / 9, keys = Object.keys(ART).filter(k => !/^form_|^letters_|^bgBonus|^parts_|^hudArrow$|^hudPanel[LR]$/.test(k) /* the old arrow key and the two ends of the old stone panel: not shown since the painted bar */ && (wide || !/^egg_/.test(k))); let done = 0;
  return Promise.all(keys.map(k => new Promise((res, rej) => { const im = new Image(); im.onload = () => { if (onStep) onStep(++done / keys.length); res(); }; im.onerror = () => rej(new Error('art missing: ' + k)); im.src = artUrl(k); })))
    .then(() => document.fonts && document.fonts.load ? document.fonts.load('20px OnePct').catch(() => 0) : 0);
}

// ---- 60-board.js
// The board: 5 reels x 4 rows of borderless symbols on the navy well.
// Phase B, reel feel: every reel winds up against its travel, runs, and lands with one bounce, one after another. A reel that can
// still complete a bonus (two PH buttons in, or every reel so far in Bank Bailout) runs longer and slower with its own light and
// sound: the anticipation. A skip lands everything at once. On top of the reels in a bonus: whisky glasses with real ice cubes,
// cheques on the hold board, the contract strike of Hostile Takeover. All of it is drawn from Board's own state, so a resize redraws it.
const Board = { reels: [], cw: 0, ch: 0, grid: null, cells: [], anims: [], timers: [], glasses: new Map(), cheques: new Map(), hold: false, rest: [true, true, true, true, true] };
// The whisky wild is drawn from its layers (art.json wild_*, one canvas): still glass, whisky that moves, three ice cubes as their own
// pieces, the whisky tint over the sunk part of a cube, the glass highlights on top. n = cubes showing (0 to 3), melt = how many go now
// (the top one first: it cracks, shrinks and drops into the whisky, the surface ripples). One cube left sits in the middle.
const WG = ['glass_back', 'whisky_body', 'whisky_surface', 'ice_1', 'ice_2', 'ice_3', 'whisky_front', 'glass_front'];
const glassHtml = (n, melt, cls) => `<span class="wg pic n${n}${melt ? ' melting' : ''}${cls ? ' ' + cls : ''}">${WG.map(k => { const i = k.startsWith('ice_') ? +k[4] : 0; if (i > n + (melt || 0)) return '';
  return `<img alt="" draggable="false" class="${i ? 'cube c' + i + (i > n ? ' melt' : '') : k.replace('_', '-')}" src="${artUrl('wild_' + k)}">`; }).join('')}</span>`;
// A top symbol in parts (art-extra.json parts_*: the yacht, the watch). The first part is the symbol's own picture; the others are placed on it by
// their boxes and turn about their pivots. It takes the room a flat symbol takes: 84% of the cell wide, 86% high.
const PARTS = {}; let partsRead = false;
const partsHtml = s => { if (!partsRead) { partsRead = true; for (const k of Object.keys(ART)) if (/^parts_/.test(k)) PARTS[ART[k].sym] = k.slice(6); } const k = PARTS[s]; if (!k) return '';
  const P = ART['parts_' + k], w = Math.min(Board.cw * .84, Board.ch * .86 * P.w / P.h), h = w * P.h / P.w;
  return `<span class="pt pic pt-${k}" style="width:${w.toFixed(2)}px;height:${h.toFixed(2)}px;--sq:${P.squash}">` + P.order.map(p => { const a = ART[`part_${k}_${p}`], b = a.box;
    return `<img alt="" draggable="false" class="p-${p}" src="${artUrl(`part_${k}_${p}`)}" style="left:${(b[0] * 100).toFixed(2)}%;top:${(b[1] * 100).toFixed(2)}%;width:${(b[2] * 100).toFixed(2)}%;height:${(b[3] * 100).toFixed(2)}%;transform-origin:${(a.piv[0] * 100).toFixed(2)}% ${(a.piv[1] * 100).toFixed(2)}%">`; }).join('') + '</span>'; };
Board.symEl = s => { const d = el('div', 'sym'); d.style.height = Board.ch + 'px'; d.dataset.s = s; const parts = s === WILD ? '' : partsHtml(s); if (s === WILD) d.innerHTML = glassHtml(0); else if (parts) d.innerHTML = parts; else { const im = el('img', 'pic', d); im.src = artUrl('sym' + s); im.alt = ''; im.draggable = false; } return d; };
Board.build = function (wellW, wellH) {
  Board.cw = wellW / R; Board.ch = wellH / H;
  const reels = $('reels'), cells = $('cells'); reels.innerHTML = ''; cells.innerHTML = ''; Board.reels = []; Board.cells = [];
  for (let r = 0; r < R; r++) {
    const reel = el('div', 'reel', reels); reel.style.left = r * Board.cw + 'px'; reel.style.width = Board.cw + 'px';
    const strip = el('div', 'strip', reel); strip.style.top = -Board.ch + 'px';
    Board.reels.push({ reel, strip });
    for (let h = 0; h < H; h++) { const c = el('div', 'cell', cells); c.dataset.reel = r; c.dataset.row = h; c.style.cssText = `left:${r * Board.cw}px;top:${h * Board.ch}px;width:${Board.cw}px;height:${Board.ch}px`; Board.cells.push(c); }
  }
  if (Board.grid) Board.show(Board.grid);
  Board.drawFx(); SymFx.resize(wellW, wellH);
};
// strip = one spare symbol above the window, then the 4 that show
Board.show = function (grid) {
  Board.grid = grid;
  for (let r = 0; r < R; r++) { const st = Board.reels[r].strip; st.innerHTML = ''; st.style.transform = ''; st.appendChild(Board.symEl(Board.rnd())); for (let h = 0; h < H; h++) st.appendChild(Board.symEl(grid[r][h])); Board.rest[r] = true; }
};
Board.rnd = () => (Math.random() * 8) | 0;
Board.at = (r, h) => Board.reels[r].strip.children[h + 1];
// one reel: o.dur in all, of which o.slow at the end is the anticipation tail (slower travel). The strip holds, top to bottom:
// a spare, the new column, the run of random symbols, the old column, one more spare for the wind-up to show.
Board.spinReel = function (r, col, o, sp) {
  const { reel, strip } = Board.reels[r], old = Board.grid[r], ch = Board.ch;
  const wind = Math.min(sp.wind, o.dur * .2), bounce = Math.min(sp.bounce, o.dur * .25), run = Math.max(60, o.dur - wind - bounce - o.slow);
  const k = Math.max(5, Math.round(run / sp.per)), ka = o.slow ? Math.max(3, Math.round(o.slow / (sp.per * 2.4))) : 0, n = k + ka;
  strip.innerHTML = ''; strip.appendChild(Board.symEl(Board.rnd()));
  for (let h = 0; h < H; h++) strip.appendChild(Board.symEl(col[h]));
  for (let i = 0; i < n; i++) strip.appendChild(Board.symEl(Board.rnd()));
  for (let h = 0; h < H; h++) strip.appendChild(Board.symEl(old[h]));
  strip.appendChild(Board.symEl(Board.rnd()));
  reel.classList.add('spin'); Board.rest[r] = false;
  const y0 = -(n + H) * ch, T = o.dur, y = v => `translateY(${v}px)`;
  const kf = [{ transform: y(y0), offset: 0, easing: 'cubic-bezier(.3,0,.5,1)' }, { transform: y(y0 - ch * .16), offset: wind / T, easing: 'cubic-bezier(.5,0,.9,.6)' }];
  if (ka) kf.push({ transform: y(-ka * ch), offset: (wind + run) / T, easing: 'cubic-bezier(.1,.4,.5,1)' });
  kf.push({ transform: y(ch * .13), offset: (T - bounce) / T, easing: 'cubic-bezier(.3,0,.4,1)' }, { transform: y(0), offset: 1 });
  if (!ka) kf[1].easing = 'cubic-bezier(.45,.05,.75,.95)';
  const a = strip.animate(kf, { duration: T, fill: 'both' });
  Board.anims.push(a);
  if (o.slow && o.onSlow) Board.timers.push(setTimeout(() => { if (!Time.slam) { reel.classList.add('antic'); $('well').classList.add('tension'); o.onSlow(r); } }, wind + run));
  return a.finished.catch(() => 0).then(() => {
    while (strip.children.length > H + 1) strip.removeChild(strip.lastChild); a.cancel(); reel.classList.remove('spin', 'antic'); Board.rest[r] = true;
    for (let h = 0; h < H; h++) if (col[h] === SCAT || col[h] === CONTRACT) Board.at(r, h).classList.add('landed');
  });
};
// opt: hold (ms every reel waits before the first may stop: the Ticker's own beat), scat ('three' = a third PH button can still
// land, 'every' = every reel so far has one, as Bank Bailout needs), onStop(r, buttonsSoFar, slammed), onSlow(r, nth)
Board.spin = function (grid, sp, opt) {
  opt = opt || {}; Board.stopTimers(); $('well').classList.remove('tension');
  if (FAST || Time.slam || Time.ff) { Board.show(grid); return Promise.resolve(); }
  Board.anims = []; const jobs = []; let t = sp.first + (opt.hold || 0), scat = 0, nth = 0;
  for (let r = 0; r < R; r++) {
    const can = opt.scat === 'three' ? scat >= 2 : opt.scat === 'every' ? (r >= 2 && scat === r) : false, slow = can && sp.antic ? sp.antic * (1 + .3 * nth) : 0;
    if (slow) { t += slow; nth++; }
    const n = nth, before = scat; scat += grid[r].filter(v => v === SCAT).length; const after = scat;
    jobs.push(Board.spinReel(r, grid[r], { dur: t, slow, onSlow: opt.onSlow ? rr => opt.onSlow(rr, n) : null }, sp).then(() => { if (opt.onStop) opt.onStop(r, before, after, Time.slam); }));
    t += sp.step;
  }
  return Promise.all(jobs).then(() => { Board.grid = grid; Board.anims = []; Board.stopTimers(); $('well').classList.remove('tension'); });
};
Board.stopTimers = function () { for (const t of Board.timers) clearTimeout(t); Board.timers = []; };
// a skip: every reel still moving lands now
Board.slam = function () { Board.stopTimers(); for (const a of Board.anims) { try { a.finish(); } catch (e) { /* already done */ } } };
// Hostile Takeover: the struck symbols and the contracts are replaced where they stand
Board.swap = function (grid) {
  for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (Board.grid[r][h] !== grid[r][h]) { const e = Board.symEl(grid[r][h]); e.classList.add('swapin'); e.style.animationDelay = (r * 40 + h * 25) + 'ms'; Board.reels[r].strip.replaceChild(e, Board.at(r, h)); }
  Board.grid = grid;
};
// put a class on every cell that shows symbol s, restarting its animation. Returns the cells [[reel, row], ...]
Board.mark = function (s, cls, stagger) {
  const hit = []; for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (Board.grid[r][h] === s) { const e = Board.at(r, h); e.classList.remove(cls); void e.offsetWidth; e.style.animationDelay = stagger ? hit.length * stagger + 'ms' : ''; e.classList.add(cls); hit.push([r, h]); }
  return hit;
};
Board.pulse = s => Board.mark(s, 'pulse').length;
Board.unmark = cls => document.querySelectorAll('#reels .sym.' + cls).forEach(e => e.classList.remove(cls));
Board.count = s => Board.grid.flat().filter(v => v === s).length;
Board.shake = function (cls) { const w = $('board'); w.classList.remove('shake', 'shakebig'); void w.offsetWidth; w.classList.add(cls || 'shake'); };

// ---- what sits on top of the reels in a bonus ----
const cellKey = (r, h) => r * H + h;
Board.setGlasses = function (list) {   // list: [{reel, row, value, ice}] from the book. ice undefined = a sealed deal (no ice, it stays)
  // the same glasses as are on the board already: nothing is redrawn, so a cube that is still dropping keeps dropping into the next spin
  if (list.length === Board.glasses.size && list.every(g => { const o = Board.glasses.get(cellKey(g.reel, g.row)); return o && o.value === g.value && o.ice === g.ice; })) return;
  const old = Board.glasses; Board.glasses = new Map(); Board.ghosts = [];
  for (const g of list) { const k = cellKey(g.reel, g.row), o = old.get(k); Board.glasses.set(k, { reel: g.reel, row: g.row, value: g.value, ice: g.ice, fresh: !o, melt: o && o.ice != null && g.ice != null && g.ice < o.ice ? o.ice - g.ice : 0, topped: !!o && g.ice > o.ice }); }
  for (const [k, o] of old) if (!Board.glasses.has(k)) Board.ghosts.push(o);
  Board.drawFx();
};
Board.setCheques = function (list, landed) {   // list: [{reel, row, amount, mult}], amount in hundredths of the bet. landed: the new ones came in on their own reels, so they do not pop in again
  const old = Board.cheques; Board.cheques = new Map(); let i = 0;
  for (const c of list) { const k = cellKey(c.reel, c.row), o = old.get(k); Board.cheques.set(k, { reel: c.reel, row: c.row, amount: c.amount, mult: c.mult, fresh: !o && !landed, up: !!o && o.mult !== c.mult, was: o ? o.mult : 0, i: i++ }); }
  Board.drawFx();
};
Board.resetFx = function () { if (Board.clearForms) Board.clearForms(); Board.glasses = new Map(); Board.cheques = new Map(); Board.ghosts = []; Board.hold = false; Board.drawFx(); $('lamts').innerHTML = ''; Board.banner(null); };
Board.money = h => String(h);   // set by the director for the round on screen: hundredths of the bet to money
const iceHtml = (n, melt, cap) => `<i class="cubes">${[0, 1, 2].slice(0, cap || 3).map(i => `<u class="${i < n ? 'on' : i < n + melt ? 'melt' : ''}"></u>`).join('')}</i>`;
Board.drawFx = function () {
  const fx = $('fx'); if (!fx) return; fx.innerHTML = ''; const cw = Board.cw, ch = Board.ch;
  $('well').style.setProperty('--fmin', 11.5 / (Layout.s || 1) + 'px'); $('well').classList.toggle('hold', Board.hold); $('well').classList.toggle('pips', ch * .86 * (Layout.s || 1) < 64);   // the pip row is the backup read: only where a glass is under 64 px on screen
  const at = (e, r, h) => { e.style.cssText = `left:${r * cw}px;top:${h * ch}px;width:${cw}px;height:${ch}px;font-size:${ch * .2}px`; e.dataset.reel = r; e.dataset.row = h; return e; };
  if (Board.hold) for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) {
    const c = Board.cheques.get(cellKey(r, h)); if (!c) { at(el('div', 'slot', fx), r, h).innerHTML = formHtml('empty', '', 0); continue; }
    // Phase E: a cheque is a form (64-forms.js). Its tier comes from the book's numbers for it. `promo`: this step lifted it a tier
    const tier = formTier(c), promo = c.up && formTier({ amount: c.amount, mult: c.was }) !== tier;
    const e = at(el('div', 'chq t-' + tier + (c.fresh ? ' in' : '') + (c.up ? ' up' : '') + (promo ? ' promo' : ''), fx), r, h); // the climb runs across the board as a wave, 55 ms a cheque, but the whole wave is over in 0.3 s however many there are:
    // with the 0.34 s swell every cheque is back at its own size 0.64 s after the step, so a full board never lags behind the next beat
    e.style.setProperty('--d', (c.up ? Math.round(c.i * Math.min(55, 300 / Math.max(1, Board.cheques.size - 1))) : 0) + 'ms');
    // ONE big number: what the form pays now. The multiplier is a stamp on its corner (the old one fades as the new one is stamped)
    e.innerHTML = formHtml(tier, Board.money(c.amount * c.mult), c.mult, c.up ? c.was : 0);
    e.dataset.amount = c.amount; e.dataset.mult = c.mult; e.dataset.tier = tier; e.dataset.pays = Board.money(c.amount * c.mult);
  }
  for (const g of (Board.ghosts || [])) { const e = at(el('div', 'gl gone', fx), g.reel, g.row); e.innerHTML = glassHtml(0, 1) + iceHtml(0, 1); }
  Board.ghosts = [];
  for (const g of Board.glasses.values()) {
    const sealed = g.ice == null, e = at(el('div', 'gl' + (g.fresh ? ' in' : '') + (sealed ? ' sealed' : '') + (g.ice === 1 ? ' last' : '') + (g.topped ? ' topped' : ''), fx), g.reel, g.row);
    e.innerHTML = glassHtml(sealed ? 0 : g.ice, g.melt, g.topped || g.fresh ? 'filled' : '') + `${sealed ? '<i class="seal"></i>' : iceHtml(g.ice, g.melt)}${g.value > 1 ? `<b class="gx">x${g.value}</b>` : ''}`;
    e.dataset.value = g.value; if (g.ice != null) e.dataset.ice = g.ice;
    g.fresh = false; g.melt = 0; g.topped = false;
  }
  for (const c of Board.cheques.values()) { c.fresh = false; c.up = false; }
};
Board.fxAt = (r, h) => document.querySelector(`#fx > .gl:not(.gone)[data-reel="${r}"][data-row="${h}"]`);
// a word across the well for a beat (retrigger, sealed deal, a life lost). null clears it
Board.banner = function (text, cls) { const b = $('banner'); if (!b) return; b.className = ''; b.textContent = ''; if (text == null) { b.hidden = true; return; } b.hidden = false; b.textContent = text; void b.offsetWidth; b.className = 'on ' + (cls || ''); };
// a glass adding its multiplier to a line: its own badge beats. Nothing new is drawn, so nothing can land on a neighbour
Board.callGlass = function (r, h) { const g = Board.fxAt(r, h), b = g && g.querySelector('.gx'); if (!b) return; b.classList.remove('call'); void b.offsetWidth; b.classList.add('call'); };

// a win: an animated line through the winners, the winners move, the rest dim toward navy. Never a box, never a halo.
Board.clearWins = function () { $('well').classList.remove('haswin', 'loud'); $('lines').innerHTML = ''; $('lamts').innerHTML = ''; document.querySelectorAll('.sym.win, .gl.win').forEach(e => e.classList.remove('win', 'again')); };
Board.drawLine = function (L, label) {
  const NS = 'http://www.w3.org/2000/svg', g = document.createElementNS(NS, 'g'), cw = Board.cw, ch = Board.ch;
  const pts = L.cells.map(([r, h]) => [(r + .5) * cw, (h + .5) * ch]);
  const a = pts[0], b = pts[pts.length - 1]; pts.unshift([a[0] - cw * .42, a[1]]); pts.push([b[0] + cw * .42, b[1]]);
  for (const [cls, w] of [['l-ink', .085], ['l-gold', .052], ['l-core', .016]]) { const p = document.createElementNS(NS, 'polyline'); p.setAttribute('points', pts.map(q => q.join(',')).join(' ')); p.setAttribute('pathLength', '1'); p.setAttribute('class', cls); p.setAttribute('stroke-width', ch * w); g.appendChild(p); }
  $('lines').appendChild(g);
  if (label) {   // the line's own amount, on a small plate. It sits on a seam of the line's own cells (between two rows, or on the well's
    // edge), kept inside the well left and right. A glass has things near its edges (its multiplier badge, its ice pips, a seal): the
    // plate tries the seam under the last cell first, then every other seam and corner of the line's cells, from the last cell back,
    // and takes the first place where it lies on none of them. If there is no such place it takes the one where it covers least.
    const e = el('div', 'lamt', $('lamts')); e.textContent = label; e.style.fontSize = Math.max(ch * .2, 11.5 / (Layout.s || 1)) + 'px'; Paint.now(e);
    const w = e.offsetWidth + 8, hh = e.offsetHeight + 8, keep = [];   // 8: its 2 px border and 2 px ink edge, both sides
    for (const g of document.querySelectorAll('#fx > .gl:not(.gone)')) for (const q of g.querySelectorAll('.gx, .cubes, .seal')) { if (!q.offsetWidth) continue; const dx = q.classList.contains('cubes') ? -q.offsetWidth / 2 : 0; keep.push([g.offsetLeft + q.offsetLeft + dx, g.offsetTop + q.offsetTop, q.offsetWidth, q.offsetHeight]); }
    const cover = (x, y) => keep.reduce((a, k) => a + Math.max(0, Math.min(x + w / 2, k[0] + k[2]) - Math.max(x - w / 2, k[0])) * Math.max(0, Math.min(y + hh / 2, k[1] + k[3]) - Math.max(y - hh / 2, k[1])), 0);
    let best = null;
    for (let i = L.cells.length - 1; i >= 0 && !(best && best[2] === 0); i--) { const [r, h] = L.cells[i];
      for (const [fx, fy] of [[.5, 1], [.5, 0], [0, 1], [1, 1], [0, 0], [1, 0]]) { const x = Math.max(w / 2, Math.min(R * cw - w / 2, (r + fx) * cw)), y = Math.max(hh / 2, Math.min(H * ch - hh / 2, (h + fy) * ch)) /* Phase E: never over the frame, top or bottom */, c = cover(x, y); if (!best || c < best[2]) best = [x, y, c]; if (c === 0) break; } }
    e.style.left = best[0] + 'px'; e.style.top = best[1] + 'px';
  }
};
Board.winCell = function (r, h, again, loud) { const g = Board.fxAt(r, h), e = g || Board.at(r, h); if (!e.classList.contains('win') || again) SymFx.win(r, h, g ? WILD : Board.grid[r][h], loud); e.classList.remove('win'); void e.offsetWidth; e.classList.add('win'); };
Board.markWin = function (lines, loud) {
  Board.clearWins(); $('well').classList.add('haswin'); $('well').classList.toggle('loud', !!loud); const seen = new Set();
  for (const L of lines) { Board.drawLine(L); for (const [r, h] of L.cells) if (!seen.has(cellKey(r, h))) { seen.add(cellKey(r, h)); Board.winCell(r, h, true, loud); } }
};
Board.oneLine = function (L, label, loud) {
  $('lines').innerHTML = ''; $('lamts').innerHTML = ''; document.querySelectorAll('.sym.win, .gl.win').forEach(e => e.classList.remove('win', 'again'));
  $('well').classList.add('haswin'); $('well').classList.toggle('loud', !!loud); void $('well').offsetWidth; Board.drawLine(L, label); for (const [r, h] of L.cells) Board.winCell(r, h, true, loud);
};

// ---- 61-symfx.js
// Symbol accents, drawn in code on one canvas over the well, from the single symbol pictures (direction approved on the briefcase
// test, candidates/motion-briefcase.html): no halo behind a symbol, the light stays on the object, gold flecks with an ink edge.
// Idle: each symbol type has its own small thing or sits still (a glint on the watch, steam off the cup, the cufflinks twinkle,
// light breathes inside the briefcase, a highlight slides on the whisky, the yacht bobs in CSS). Cheap on purpose: a full board
// idling draws a few dozen small shapes a frame. Win: each type has its own accent (the pen signs, the watch hand sweeps, the seal
// rings, the cup puffs, the whisky splashes) plus flecks: few on a calm win, many on a loud one (10x the bet and up).
// Anchors are fractions of each picture (measured on the cut art).
const SYM_AT = {
  0: { p: [.55, .8] }, 1: { p: [.45, .42], g: [.1, .25] }, 2: { p: [.42, .44], g: [.63, .27] }, 3: { p: [.5, .56], g: [.72, .75] }, 4: { p: [.08, .93] },
  5: { p: [.2, .36], g: [.62, .72] }, 6: { p: [.42, .37] }, 7: { p: [.5, .22] }, 8: { p: [.5, .6], g: [.3, .22] }, 9: { p: [.5, .55] }, 10: { p: [.62, .82] },
};
const SymFx = { cv: null, c: null, w: 0, h: 0, ss: 1, fx: [], on: true, star: null, cost: [], last: 0 };
SymFx.resize = function (w, h) {
  const cv = this.cv = $('symfx'); if (!cv) return; this.w = w; this.h = h;
  this.ss = Math.max(.4, Math.min(2, (Layout.s || 1) * Math.min(2, window.devicePixelRatio || 1)));
  cv.width = Math.round(w * this.ss); cv.height = Math.round(h * this.ss); cv.style.width = w + 'px'; cv.style.height = h + 'px'; this.c = cv.getContext('2d');
  if (!this.star) { const s = this.star = document.createElement('canvas'); s.width = s.height = 96; const c = s.getContext('2d'); c.translate(48, 48);
    for (const r of [0, Math.PI / 2]) { c.save(); c.rotate(r); const g = c.createRadialGradient(0, 0, 0, 0, 0, 46); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(.3, 'rgba(255,236,150,.6)'); g.addColorStop(1, 'rgba(255,236,150,0)'); c.fillStyle = g; c.scale(1, .09); c.beginPath(); c.arc(0, 0, 46, 0, 7); c.fill(); c.restore(); }
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 12); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); }
  if (!this.run) { this.run = true; requestAnimationFrame(t => this.tick(t)); }
};
// where a picture sits in its cell (the same rule as the CSS: 84% of the width, 86% of the height, whole)
SymFx.box = function (r, h, s) { const a = ART['sym' + s], cw = Board.cw, ch = Board.ch, k = Math.min(cw * .84 / a.w, ch * .86 / a.h), bw = a.w * k, bh = a.h * k; return { x: (r + .5) * cw - bw / 2, y: (h + .5) * ch - bh / 2, w: bw, h: bh, cx: (r + .5) * cw, cy: (h + .5) * ch }; };
SymFx.win = function (r, h, s, loud) { if (FAST) return; this.fx.push({ k: 'win', r, h, s, loud: !!loud, t0: performance.now(), seed: (r * 7 + h * 13 + s * 31 + (this.fx.length * 17)) | 0 }); if (this.fx.length > 60) this.fx.splice(0, this.fx.length - 60); };
// a burst of flecks from a point in the well (a stamp, a glass landing, a cheque climbing). n pieces, col: 'gold' | 'ice' | 'red'
SymFx.burst = function (x, y, n, col, speed) { if (FAST) return; this.fx.push({ k: 'burst', x, y, n, col: col || 'gold', speed: speed || 1, t0: performance.now(), seed: (x * 3 + y * 5 + n) | 0 }); };
SymFx.cell = (r, h) => [(r + .5) * Board.cw, (h + .5) * Board.ch];
SymFx.clear = function () { this.fx = []; };
const sfRng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const FLECK = { gold: ['#F2A93B', '#FFE9A6'], ice: ['#BFE0FF', '#FFFFFF'], red: ['#D7263D', '#FF8A96'], amber: ['#E08A1E', '#FFD27A'] };
SymFx.flecks = function (c, x0, y0, t, n, seed, U, col, speed) {
  const r = sfRng(seed), C = FLECK[col || 'gold'];
  for (let i = 0; i < n; i++) {
    const te = r() * .16, vx = (r() - .5) * 5.2 * U * speed, vy = -(2.6 + r() * 3.4) * U * speed, life = .55 + r() * .35, size = (.06 + r() * .07) * U, spin = (r() - .5) * 14, rot0 = r() * 6.28, age = t - te;
    if (age <= 0 || age >= life) continue;
    const x = x0 + vx * age, y = y0 + vy * age + .5 * 11 * U * age * age, a = Math.min(1, (life - age) / .2) * Math.min(1, age / .04);
    c.save(); c.translate(x, y); c.rotate(rot0 + spin * age); c.globalAlpha = a; c.scale(1, .55 + .45 * Math.abs(Math.cos(spin * age * 1.3)));
    if (col === 'ice') { c.fillStyle = '#05060f'; c.fillRect(-size / 2 - 1.5, -size / 2 - 1.5, size + 3, size + 3); c.fillStyle = C[0]; c.fillRect(-size / 2, -size / 2, size, size); c.fillStyle = C[1]; c.fillRect(-size / 2, -size / 2, size * .45, size * .45); }
    else { const q = size * .56; c.fillStyle = '#05060f'; c.beginPath(); c.arc(0, 0, q + 1.5, 0, 6.2832); c.fill(); c.fillStyle = C[0]; c.beginPath(); c.arc(0, 0, q, 0, 6.2832); c.fill(); c.fillStyle = C[1]; c.beginPath(); c.arc(-q * .3, -q * .3, q * .36, 0, 6.2832); c.fill(); }   /* Phase F: a coin, not a square */
    c.restore();
  }
};
SymFx.glint = function (c, x, y, k, size) { if (k <= 0 || k >= 1) return; const g = Math.sin(Math.PI * k), sz = size * g; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = g; c.translate(x, y); c.rotate(k * .7); c.drawImage(this.star, -sz / 2, -sz / 2, sz, sz); c.restore(); };
SymFx.steam = function (c, x, y, t, U, amt) {
  c.save(); c.lineCap = 'round'; c.strokeStyle = '#F3F1EA';
  for (let i = 0; i < 2 + (amt > 1 ? 2 : 0); i++) { const ph = (t * .32 + i * .37) % 1, rise = ph * U * (.5 + .35 * amt), sway = Math.sin((t * 1.3 + i * 2.1)) * U * .09 * ph, x0 = x + (i - .5 - (amt > 1 ? 1 : 0)) * U * .14;
    c.globalAlpha = .34 * amt * Math.sin(Math.PI * ph); c.lineWidth = U * (.035 + .03 * ph); c.beginPath(); c.moveTo(x0 + sway, y - rise); c.quadraticCurveTo(x0 - sway * 1.5, y - rise - U * .11, x0 + sway * .5, y - rise - U * .22); c.stroke(); }
  c.restore();
};
// what one resting cell does when nothing is happening. ph is the cell's own offset so no two cells move together
SymFx.idle = function (c, s, B, t, ph, U) {
  const A = SYM_AT[s]; if (!A) return; const px = B.x + A.p[0] * B.w, py = B.y + A.p[1] * B.h, gx = A.g ? B.x + A.g[0] * B.w : px, gy = A.g ? B.y + A.g[1] * B.h : py;
  if (s === 1) { const k = .12 + .1 * Math.sin(t * 1.9 + ph * 6); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = k; const g = c.createRadialGradient(px, py, 0, px, py, U * .2); g.addColorStop(0, 'rgba(255,240,180,1)'); g.addColorStop(1, 'rgba(255,205,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(px, py, U * .2, 0, 7); c.fill(); c.restore(); }
  else if (s === 2) this.glint(c, gx, gy, ((t + ph * 5.5) % 5.5) / .6, U * .5);
  else if (s === 7) this.steam(c, px, py, t + ph * 3, U, 1);
  else if (s === 8) { const u = ((t + ph * 6.4) % 6.4) / 1.1; if (u < 1) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .5 * Math.sin(Math.PI * u); c.fillStyle = '#FFE9A6'; c.beginPath(); c.ellipse(B.x + (.25 + .5 * u) * B.w, py - B.h * .08, U * .07, U * .018, 0, 0, 7); c.fill(); c.restore(); } }
  else if (s === 9) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .16 + .14 * Math.sin(t * 2.6 + ph * 6); c.strokeStyle = '#B58CFF'; c.lineWidth = U * .035; c.beginPath(); c.ellipse(px, py, B.w * .25, B.h * .1, 0, 0, 7); c.stroke(); c.restore(); }
};
// one symbol's own win accent. t = seconds since the win showed (it runs about 1.2 s)
SymFx.accent = function (c, f, t, U) {
  const B = this.box(f.r, f.h, f.s), A = SYM_AT[f.s] || { p: [.5, .5] }, px = B.x + A.p[0] * B.w, py = B.y + A.p[1] * B.h, gx = A.g ? B.x + A.g[0] * B.w : px, gy = A.g ? B.y + A.g[1] * B.h : py, n = f.loud ? 22 : 6, sp = f.loud ? 1.2 : .8, s = f.s, big = f.loud ? 1.35 : 1;
  const flare = (x, y, rad, a) => { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, 'rgba(255,244,190,1)'); g.addColorStop(.5, 'rgba(255,205,90,.6)'); g.addColorStop(1, 'rgba(242,169,59,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); c.restore(); };
  const env = t < .3 ? t / .3 : Math.max(0, 1 - (t - .3) / .8);
  if (s === 0) { this.flecks(c, px, py, t, n, f.seed, U, 'ice', sp * .8); this.glint(c, B.x + B.w * .6, B.y + B.h * .08, t / .5, U * .4 * big); }
  else if (s === 1) { flare(px, py, U * .26 * big, .8 * env); this.flecks(c, px, py, t, n + 3, f.seed, U, 'gold', sp); this.glint(c, gx, gy, (t - .2) / .5, U * .5); }
  else if (s === 2) { c.save(); c.translate(px, py); c.rotate(-1.57 + Math.min(1, t / .9) * 6.283); c.strokeStyle = '#05060f'; c.lineWidth = U * .022; c.lineCap = 'round'; c.globalAlpha = Math.min(1, (1.15 - t) / .2); c.beginPath(); c.moveTo(0, 0); c.lineTo(B.w * .2, 0); c.stroke(); c.restore(); this.glint(c, gx, gy, t / .45, U * .6 * big); this.glint(c, px - B.w * .2, py + B.h * .25, (t - .35) / .45, U * .45); this.flecks(c, px, py, t, n, f.seed, U, 'gold', sp); }
  else if (s === 3) { this.glint(c, gx, gy, t / .5, U * .45 * big); this.flecks(c, px, py, t, n + 4, f.seed, U, 'gold', sp * .7); }
  else if (s === 4) { const k = Math.min(1, t / .7), a = Math.min(1, (1.2 - t) / .25); c.save(); c.globalAlpha = Math.max(0, a); c.lineCap = 'round'; c.lineJoin = 'round';
    for (const [col, w] of [['#05060f', .05], ['#F2A93B', .026]]) { c.strokeStyle = col; c.lineWidth = U * w; c.beginPath(); const N = 28; for (let i = 0; i <= N * k; i++) { const u = i / N, x = px + u * B.w * .78, y = py - B.h * .02 + Math.sin(u * 15) * U * .06 * (1 - u * .5) - u * U * .05; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore(); this.flecks(c, px + B.w * .4, py, t - .3, f.loud ? 14 : 3, f.seed, U, 'gold', sp); }
  else if (s === 5) { this.glint(c, px, py, t / .45, U * .6 * big); this.glint(c, gx, gy, (t - .25) / .45, U * .6 * big); this.flecks(c, B.cx, B.cy, t, n, f.seed, U, 'ice', sp); }
  else if (s === 6) { for (const d of [0, .22]) { const k = (t - d) / .55; if (k > 0 && k < 1) { c.save(); c.globalAlpha = 1 - k; c.strokeStyle = '#D7263D'; c.lineWidth = U * .04 * (1 - k * .6); c.beginPath(); c.arc(px, py, U * (.1 + .3 * k) * big, 0, 7); c.stroke(); c.restore(); } } this.flecks(c, px, py, t, n, f.seed, U, 'red', sp * .8); }
  else if (s === 7) { this.steam(c, px, py, t * 2.2 + f.seed, U, 2 * env + .4); this.flecks(c, B.cx, B.cy, t, n, f.seed, U, 'gold', sp); }
  else if (s === WILD) { this.flecks(c, px, py - B.h * .1, t, n + 2, f.seed, U, 'amber', sp); this.glint(c, gx, gy, t / .5, U * .5 * big); }
  else this.flecks(c, B.cx, B.cy, t, n, f.seed, U, 'gold', sp);
};
SymFx.tick = function (now) {
  requestAnimationFrame(t => this.tick(t));
  const c = this.c; if (!c || document.hidden) return; const t0 = performance.now(), T = now / 1000, U = Board.ch;
  c.setTransform(this.ss, 0, 0, this.ss, 0, 0); c.clearRect(0, 0, this.w, this.h);
  if (this.on && Board.grid && !Board.hold && !FAST) for (let r = 0; r < R; r++) { if (!Board.rest[r]) continue; for (let h = 0; h < H; h++) {
    const gl = Board.glasses.get(r * H + h), s = gl ? WILD : Board.grid[r][h]; if (s === 0 || s === 3 || s === 4 || s === 5 || s === 6 || s === 8 || s === 10) continue;   // these idle in CSS (yacht, whisky) or sit still
    this.idle(c, s, this.box(r, h, s), T, ((r * 5 + h * 3) % 11) / 11, U); } }
  for (let i = this.fx.length - 1; i >= 0; i--) { const f = this.fx[i], t = (now - f.t0) / 1000; if (t > 1.3) { this.fx.splice(i, 1); continue; }
    if (f.k === 'win') this.accent(c, f, t, U); else this.flecks(c, f.x, f.y, t, f.n, f.seed, U, f.col, f.speed); }
  if (now - this.last < 100) this.cost.push(performance.now() - t0); this.last = now; if (this.cost.length > 600) this.cost.splice(0, 300);
};

// ---- 62-mascot.js
// THE MAN. One module draws him, and the game talks to it with one call: setMascotState(name).
// States: idle, win_small, win_big, win_huge, bonus_trigger, buy_react, brick_react, max_win. Nothing else in the game touches him.
// Phase F (rig pass 3): he reacts in his sleep. win_small from 5x through tier 2, win_big on tier 3, win_huge from tier 4 (short of the
// max win), bonus_trigger on three Penthouse buttons, buy_react when a buy is confirmed, brick_react when a bought round pays under its
// price. At rest one of three small moves (idle_twitch, idle_finger_tap, idle_head_tilt) comes at random, and sometimes right after a
// spin that paid nothing. His eyes are shut in all of them: they open only in the three max win clips.
// Phase C: he is a Rigby2D rig, played by Rigby's own PixiJS runtime (the two vendor files AFTERHOURS ships) on ONE small canvas
// inside #man. Layout still places #man and #manFeet exactly as Gate 4 approved; the canvas is laid over the still picture's box by
// the box the still was cut by (RIG.man.crop), so the rig's rest pose is the still, pixel for pixel, and his heels are where they were.
// His legs, shoes, chair and both heel bones hang on the rig's root and have no keys: nothing in here scales or moves the skeleton
// during play. Tall layout: the copy of his shoes in front of the board (#manFeet) stays the still picture: the shoes never move.
// The still picture is what shows when the rig cannot run: no WebGL, a failed load, reduced motion, or ?rig=0.
// State map: idle = idle_sleep, with idle_twitch at random every 12 to 25 s. win_small, win_big, bonus_trigger = that clip once, then
// back to idle_sleep with a blend. max_win = max_win_wake, then max_win_hold until the next state; leaving it always goes through
// max_win_sleep (his eyes are open only in those three clips).
// Phase M (rig pass 5): bigger moves. win_tiny on a paying spin under 5x (the old small move), win_small from 5x through tier 2,
// win_big on tier 3, win_huge on tier 4 and up and on any one spin that pays 100x and up, bonus_end when a bonus total is banked.
// A bigger move is never cut by a smaller one (RANK). A move that is still playing when the next spin starts plays on over it;
// a move that replaces another blends in over MIX seconds, so nothing pops. At normal speed autoplay and hold-to-spin wait for
// a move to end (Mascot.left); in turbo and super turbo nobody waits for him.
const Mascot = { state: 'idle', states: ['idle', 'win_tiny', 'win_small', 'win_big', 'win_huge', 'bonus_trigger', 'bonus_end', 'buy_react', 'brick_react', 'max_win'], back: 0, rig: null, why: 'loading', head: 0, twitch: 0, busyUntil: 0, rank: 0, awake: false };
const MASCOT = { HEAD: 0.05 /* Phase M: the canvas's air above him. In win_big his hair rises 39 art px, 2 px short of the old 0.03 on a laptop */, AIR: 0.03 /* what the tall layout keeps free above him for the logo band, as before */, FPS: 30, X2_ABOVE: 434, SMALL: 600, MIX: 0.18, TWITCH: [9000, 18000], IDLES: ['idle_twitch', 'idle_finger_tap', 'idle_head_tilt'], WAIT_MAX: 3500,
  RANK: { idle: 0, win_tiny: 1, buy_react: 2, win_small: 2, brick_react: 3, bonus_trigger: 3, bonus_end: 3, win_big: 4, win_huge: 5, max_win: 6 },
  // how long each state is held before it goes back to idle by itself: never shorter than its clip (lengths are read from the rig file)
  HOLD: { win_tiny: 1300, win_small: 1800, win_big: 4000, win_huge: 4600, bonus_trigger: 5000, bonus_end: 3000, buy_react: 1500, brick_react: 3200 } };
// ms left of a reaction that is playing now (0 at rest, during his small idle moves, and while he is awake in a max win)
Mascot.left = function () { const r = Mascot.rig; if (!r || Mascot.awake || !Mascot.rank || r.paused || r.frozen) return 0; return Math.max(0, Math.min(MASCOT.WAIT_MAX, Mascot.busyUntil - performance.now())); };
Mascot.init = function () {
  $('manBase').src = artUrl('man'); $('manShoes').src = artUrl('man'); document.documentElement.style.setProperty('--man-pic', `url(${artUrl('man')})`); Mascot.set('idle');
  const still = why => { Mascot.why = why; trace('mascotStill', why); };
  if (!RIG.man) return still('no rig in this build');
  if (Q.get('rig') === '0') return still('switched off');
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return still('reduced motion');
  Mascot.mount().catch(e => { Mascot.unmount(); still('rig failed: ' + (e && e.message || e)); });
  document.addEventListener('visibilitychange', () => Mascot.pause(document.hidden));
};
// the two player files, loaded once, only when the rig is wanted
Mascot.runtime = function () {
  if (!Mascot._rt) Mascot._rt = (async () => {
    if (!window.PIXI) await new Promise((ok, bad) => { const s = el('script'); s.src = 'assets/vendor/pixi-8.23.0.min.js'; s.onload = ok; s.onerror = () => bad(new Error('player not loaded')); document.head.appendChild(s); });
    if (window.PIXI.Assets && window.PIXI.Assets.setPreferences) window.PIXI.Assets.setPreferences({ preferWorkers: false });   /* no worker from a blob address: the atlas loads in the page */
    const m = await import('./assets/vendor/rigby2d-pixi-0.6.1.js');
    return Object.assign({ PIXI: window.PIXI }, m.rigbyPixi(window.PIXI));
  })();
  return Mascot._rt;
};
// rigby2d-pixi 0.6.1 can draw stale triangles after a face swap (PixiJS 8 re-packs a batched mesh only when its counts change).
// After every update: hash each mesh's indices and, when they changed, mark the render group for a rebuild. From AFTERHOURS js/rig.js.
function guardIndices(sk) {
  const up = sk.update;
  sk.update = function (dt) {
    const r = up.call(this, dt);
    for (const m of this._view.children) {
      const ix = m.geometry && m.geometry.indices; if (!ix) continue;
      let h = ix.length | 0; for (let i = 0; i < ix.length; i++) h = (Math.imul(h, 31) + ix[i]) | 0;
      if (m.__ix !== undefined && m.__ix !== h) { const g = m.parentRenderGroup || m.renderGroup; if (g) g.structureDidChange = true; }
      m.__ix = h;
    }
    return r;
  };
  return sk;
}
// which atlas: a small screen always takes the 1x set (432 high). A large one takes the 2x set (864 high) as soon as he is drawn taller than the 1x art
Mascot.small = () => Math.min(innerWidth, innerHeight) < MASCOT.SMALL;   /* a phone: the 1x atlas, and a canvas of at most 1.5 device pixels a pixel */
Mascot.dpr = () => Math.min(window.devicePixelRatio || 1, Mascot.small() ? 1.5 : 2);
Mascot.wantSet = function () { if (Mascot.small()) return 'x1'; const R0 = RIG.man, dpr = Mascot.dpr(), box = $('man').getBoundingClientRect(), px = box.height * R0.of[1] / (R0.crop[3] - R0.crop[1]) * dpr; return px > MASCOT.X2_ABOVE ? 'x2' : 'x1'; };
Mascot.mount = async function () {
  const { PIXI, loadRigby, RigbySkeleton } = await Mascot.runtime(), key = Mascot.wantSet(), set = RIG.man.sets[key];
  const canvas = el('canvas'); canvas.id = 'manRig'; canvas.setAttribute('aria-hidden', 'true');
  const app = new PIXI.Application();
  await app.init({ canvas, backgroundAlpha: 0, antialias: true, width: 8, height: 8, preference: 'webgl', resolution: 1, autoDensity: false, autoStart: false, sharedTicker: false });
  const data = await loadRigby('assets/rig/' + set.f + '.json', 'assets/rig/' + set.f + '.atlas');
  const sk = guardIndices(new RigbySkeleton(data, { animation: 'idle_sleep', loop: true, autoUpdate: false }));
  app.stage.addChild(sk);
  if (Mascot.rig) Mascot.unmount();
  const durs = {}; for (const a of data.skeleton.animations) durs[a.name] = a.duration;
  Mascot.rig = { app, sk, canvas, key, set, durs, k: 1, last: 0, raf: 0, paused: false, frozen: false, anim: 'idle_sleep', frames: 0, cost: 0 };
  $('man').appendChild(canvas); Mascot.fit();
  // warm: one hidden draw of every clip, so the atlas is on the card and every mesh has its buffers before the first win
  for (const a of data.skeleton.animations) for (const t of [0, a.duration * .5]) { sk.play(a.name, false, 0); sk.update(t); app.render(); }
  sk.play('idle_sleep', true, 0); sk.update(0); app.render();
  $('man').classList.add('rigged'); Mascot.why = ''; trace('mascotRig', key);
  Mascot.awake = false; Mascot.rank = 0; Mascot.busyUntil = 0; Mascot.show(Mascot.state, true); Mascot.loop(); Mascot.nextTwitch();
};
Mascot.unmount = function () {
  const r = Mascot.rig; if (!r) { const c = $('manRig'); if (c) c.remove(); $('man').classList.remove('rigged'); return; }
  cancelAnimationFrame(r.raf); clearTimeout(Mascot.twitch); try { r.app.destroy(false, { children: true }); } catch (e) { /* already gone */ } r.canvas.remove(); Mascot.rig = null; $('man').classList.remove('rigged');
};
// The canvas: the still's uncut source canvas laid over #man's box, plus headroom above it (his hair rises a little in the max win clips).
// Called by Layout after it has placed #man. It sizes the canvas only: #man itself is never touched here.
Mascot.geom = function () {
  const R0 = RIG.man, M = $('man'), mw = parseFloat(M.style.width) || 0, u = mw / (R0.crop[2] - R0.crop[0]), head = R0.of[1] * u * MASCOT.HEAD;
  return { u, head, left: -R0.crop[0] * u, top: -R0.crop[1] * u - head, w: R0.of[0] * u, h: R0.of[1] * u + head };
};
Mascot.fit = function () {
  if (!RIG.man) return; const g = Mascot.geom(); Mascot.head = g.head; Mascot.air = g.head * MASCOT.AIR / MASCOT.HEAD; const r = Mascot.rig; if (!r || !g.u) return;
  if (Mascot.wantSet() !== r.key && !Mascot._swap) { Mascot._swap = true; Mascot.mount().catch(() => 0).then(() => { Mascot._swap = false; }); }
  const dpr = Mascot.dpr(), s = (Layout.s || 1) * dpr, pw = Math.max(8, Math.round(g.w * s)), ph = Math.max(8, Math.round(g.h * s));
  r.canvas.style.cssText = `left:${g.left}px;top:${g.top}px;width:${g.w}px;height:${g.h}px`;
  if (r.pw !== pw || r.ph !== ph) { r.app.renderer.resize(pw, ph); r.pw = pw; r.ph = ph; }
  r.k = pw / r.set.w; r.sk.scale.set(r.k); r.sk.position.set(r.set.ox * r.k, ph);   // the rig's origin is the bottom centre of its canvas
  r.sk.update(0); r.app.render();
};
// his own clock: 30 frames a second (the clips are keyed at 30), nothing while the tab is hidden or a test has frozen him
Mascot.loop = function () {
  const r = Mascot.rig; if (!r) return;
  const tick = now => {
    if (Mascot.rig !== r) return; r.raf = requestAnimationFrame(tick);
    if (r.paused || r.frozen) { r.last = now; return; }
    if (now - r.last < 1000 / MASCOT.FPS - 2) return;
    const dt = Math.min(.1, (now - (r.last || now)) / 1000), t0 = performance.now(); r.last = now;
    try { r.sk.update(dt); r.app.render(); } catch (e) { Mascot.unmount(); Mascot.why = 'rig failed: ' + (e && e.message || e); trace('mascotStill', Mascot.why); return; }
    r.frames++; r.cost += performance.now() - t0;
  };
  r.raf = requestAnimationFrame(tick);
};
Mascot.pause = function (on) { const r = Mascot.rig; if (!r) return; r.paused = !!on; r.last = 0; if (on) clearTimeout(Mascot.twitch); else Mascot.nextTwitch(); };
Mascot.nextTwitch = function () {
  clearTimeout(Mascot.twitch); const r = Mascot.rig; if (!r) return;
  Mascot.twitch = setTimeout(() => { Mascot.fidget(1); Mascot.nextTwitch(); },
    MASCOT.TWITCH[0] + Math.random() * (MASCOT.TWITCH[1] - MASCOT.TWITCH[0]));
};
// one of his small moves at rest, with chance p (1 = now). Only while he sleeps and nothing else is playing. Display only.
Mascot.fidget = function (p) { const q = Mascot.rig; if (!q || q.paused || q.frozen || Mascot.awake || Mascot.state !== 'idle' || performance.now() <= Mascot.busyUntil || Math.random() >= p) return false;
  const have = MASCOT.IDLES.filter(n => q.durs[n]), n = have[Math.floor(Math.random() * have.length)]; if (!n) return false;
  q.sk.play(n, false, MASCOT.MIX); q.sk.queue('idle_sleep', true, MASCOT.MIX); q.anim = n; Mascot.rank = 0; Mascot.busyUntil = performance.now() + q.durs[n] * 1000; trace('mascotClip', n); return true; };
// play the state's clip. force: also when the state did not change (a second win replays the nod)
Mascot.show = function (name, force) {
  const r = Mascot.rig; if (!r) return; const sk = r.sk, now = performance.now(), M = MASCOT.MIX, clip = c => { r.anim = c; trace('mascotClip', c); };
  if (name === 'max_win') { if (Mascot.awake) return; Mascot.awake = true; sk.play('max_win_wake', false, M); sk.queue('max_win_hold', true, 0); clip('max_win_wake'); Mascot.rank = MASCOT.RANK.max_win; Mascot.busyUntil = Infinity; return; }
  if (Mascot.awake) {   // he is awake: every way out goes through max_win_sleep, then the clip that was asked for
    Mascot.awake = false; sk.play('max_win_sleep', false, M); clip('max_win_sleep'); let t = r.durs.max_win_sleep;
    if (name !== 'idle') { sk.queue(name, false, 0); t += r.durs[name]; }
    sk.queue('idle_sleep', true, name === 'idle' ? 0 : M); Mascot.rank = MASCOT.RANK[name]; Mascot.busyUntil = now + t * 1000; return;
  }
  if (name === 'idle') { if (now >= Mascot.busyUntil) { if (r.anim !== 'idle_sleep' && force) { sk.play('idle_sleep', true, M); clip('idle_sleep'); } Mascot.rank = 0; } return; }   // a clip that is playing finishes by itself
  if (now < Mascot.busyUntil && MASCOT.RANK[name] < Mascot.rank) {   // a bigger move is never cut short by a smaller one
    // bonus_end is the one move that waits its turn: it plays when the bigger move ends, if the game has not moved on by then
    if (name === 'bonus_end') { clearTimeout(Mascot.later); Mascot.later = setTimeout(() => { if (Mascot.state === 'bonus_end') Mascot.show('bonus_end'); }, Mascot.busyUntil - now + 30); }
    return; }
  if (now < Mascot.busyUntil && r.anim === name && !force) return;   // the same move is not started again while it plays (a win and its tier card both ask for it)
  if (!r.durs[name]) { const alt = { win_huge: 'win_big', win_tiny: 'win_small', buy_react: 'win_small', brick_react: 'idle_twitch' }[name]; if (!alt || !r.durs[alt]) return; trace('mascotFallback', name + ' as ' + alt); name = alt; }
  sk.play(name, false, M); sk.queue('idle_sleep', true, M); clip(name); Mascot.rank = MASCOT.RANK[name]; Mascot.busyUntil = now + r.durs[name] * 1000;
};
// hold: ms after which the state goes back to idle by itself (0 = stays until the next call)
Mascot.set = function (name, hold) {
  if (!Mascot.states.includes(name)) { trace('mascotUnknown', name); return; }
  const r0 = Mascot.rig; if (hold && r0 && r0.durs[name]) hold = Math.max(hold, r0.durs[name] * 1000 + 100);   // a hold always covers its clip
  clearTimeout(Mascot.back); if (hold) Mascot.back = setTimeout(() => Mascot.set('idle'), hold);
  const same = name === Mascot.state && $('man').dataset.state === name;
  if (!same) { Mascot.state = name; $('man').dataset.state = name; trace('mascot', name); }
  if (!same || name !== 'idle') Mascot.show(name);
};
function setMascotState(name, hold) { Mascot.set(name, hold); }
// ---- for the checks ----
// where the rig's two heel bones are right now, in window pixels (read from the skeleton, not from the plan)
Mascot.heels = function () {
  const r = Mascot.rig; if (!r) return null; const b = r.canvas.getBoundingClientRect(), o = {};
  return ['heel_a', 'heel_b'].map(n => { const t = r.sk.boneTransform(n, o); return t ? { x: b.left + (r.sk.position.x + t.x * r.k) / r.pw * b.width, y: b.top + (r.sk.position.y + t.y * r.k) / r.ph * b.height } : null; });
};
// freeze him on one frame of one clip (seconds), or let him go again
Mascot.seek = function (anim, t) { const r = Mascot.rig; if (!r) return false; r.frozen = true; r.sk.play(anim, false, 0); r.sk.update(t); r.app.render(); r.anim = anim; return true; };
// for the checks: play one clip of the file now, in the running player, at its own speed, then back to sleep (max_win_hold: 2 s of the loop)
Mascot.demo = function (n) { const r = Mascot.rig; if (!r || !r.durs[n]) return 0; r.frozen = false; const loop = n === 'max_win_hold'; r.sk.play(n, loop, 0); if (!loop) r.sk.queue('idle_sleep', true, 0); r.anim = n; r.last = 0; Mascot.rank = 9; Mascot.busyUntil = performance.now() + r.durs[n] * 1000; return r.durs[n]; };
Mascot.resume = function () { const r = Mascot.rig; if (!r) return; r.frozen = false; Mascot.awake = false; Mascot.busyUntil = 0; Mascot.rank = 0; r.sk.play('idle_sleep', true, 0); r.anim = 'idle_sleep'; r.last = 0; };
Mascot.info = function () {
  const r = Mascot.rig, c = r ? r.canvas.getBoundingClientRect() : null;
  return { state: Mascot.state, rig: !!r, settled: !!r || Mascot.why !== 'loading', why: Mascot.why, set: r ? r.key : null, anim: r ? r.anim : null, awake: Mascot.awake, paused: r ? r.paused : null, clips: r ? r.durs : null,
    canvas: c ? { x: c.left, y: c.top, w: c.width, h: c.height, pw: r.pw, ph: r.ph } : null, heels: Mascot.heels(), frames: r ? r.frames : 0, ms: r && r.frames ? r.cost / r.frames : 0 };
};

// ---- 63-layout.js
// ONE group in art coordinates, ONE scale, ONE anchor. The window only picks the scale (and, when it is taller than wide, a tighter fit box).
// The frame is centred. The control bar is built from its cut parts to the frame's exact width right under it.
// A blank ledge of the same stone grows out of the bar's right end. The man sits right of the board with his heels on the ledge's top edge.
const Layout = { s: 1, port: false, geo: null };
if (LOCAL_PAGE && Q.get('variant') && CFG.GROUP.variants[Q.get('variant')]) CFG.GROUP.variant = Q.get('variant');   // comparison shots
// everything in art coordinates
// the tall arrangement: board full width, man above it with his heels on the frame's top rail
Layout.planPort = function () {
  const G = CFG.GROUP, A = G.port, k = G.hud.h / ART.ledge.of[1], T = ART.frame.top, step = ART.frame.topStep;
  const F = { w: A.frameW, h: Math.round(A.frameW * ART.frame.h / ART.frame.w), x: A.pad }, fs = F.w / ART.frame.w;
  const top = x => { const i = Math.max(0, Math.min(T.length - 1.001, x / fs / step)), i0 = Math.floor(i); return (T[i0] + (T[i0 + 1] - T[i0]) * (i - i0)) * fs; };   // the frame's top outline at x (from its left edge)
  const mw = A.manW, mh = mw * ART.man.h / ART.man.w, sep = (G.HEEL.right.x - G.HEEL.left.x) * mw, drop = (G.HEEL.right.y - G.HEEL.left.y) * mh;
  // his left heel is higher than his right: find the spot on the corner block's shoulder that is that much higher than the rail under the right heel
  let xl = A.heelFrom * F.w, best = 1e9; for (let x = A.heelFrom * F.w; x <= A.heelTo * F.w; x += 0.25) { const d = Math.abs(top(x + sep) - top(x) - drop); if (d < best) { best = d; xl = x; } }
  const man = { x: F.x + xl - G.HEEL.left.x * mw, y: A.pad, w: mw, h: mh }; F.y = man.y + G.HEEL.right.y * mh + A.lift - top(xl + sep);   // 4.6: the heels sit on the outline, not in it (the same lift at every size: Phase E tried a smaller lift on tablets, it passes the heel check at 768x1024 and breaks the one-group check, so it is not in)
  const hud = { x: F.x, y: F.y + F.h - G.hud.tuck, w: F.w, h: G.hud.h };
  const lg = { x: A.logo.x, y: A.logo.y, w: A.logo.w, h: A.logo.w * ART.logo.h / ART.logo.w };
  return { fit: { x0: 0, y0: 0, x1: F.w + 2 * A.pad, y1: hud.y + hud.h + 2 * A.pad }, frame: F, hud, ledge: { x: 0, y: 0, w: 0, h: 0 }, man, logo: lg, floorY: null, k };
};
Layout.plan = function (port, small) {
  if (port) return Layout.planPort();
  const G = CFG.GROUP, V = G.variants[G.variant], k = G.hud.h / ART.ledge.of[1];
  const F = { w: V.frameW, h: Math.round(V.frameW * ART.frame.h / ART.frame.w), y: V.frameY }; F.x = Math.round((G.fit.w - F.w) / 2);
  const hud = { x: F.x, y: F.y + F.h - G.hud.tuck, w: F.w, h: G.hud.h }, FR = F.x + F.w;
  // the ledge: the bar's height, in the bar's box, reaching `out` past the frame. Its left part sits behind the bar's right end.
  const ledge = { w: ART.ledge.w * k, h: ART.ledge.h * k, y: hud.y }; ledge.x = FR + G.LEDGE.out - ledge.w;
  const topAt = x => ledge.y + (ART.ledge.top[0] + ART.ledge.top[1] * (x - ledge.x) / ledge.w) * ledge.h;
  // the man: left heel `heelIn` past the frame's edge, right heel on the ledge's top edge. Nothing else places him.
  const mw = V.manW, mh = mw * ART.man.h / ART.man.w, mx = FR + G.LEDGE.heelIn - G.HEEL.left.x * mw, my = topAt(mx + G.HEEL.right.x * mw) - G.HEEL.right.y * mh + G.LEDGE.sink;   // Phase G: the soles go `sink` into the ledge's top outline: contact, no air (the check measures it in a screenshot)
  const man = { x: mx, y: my, w: mw, h: mh }, floorY = my + mh;
  const lg = { w: G.logo.w, h: G.logo.w * ART.logo.h / ART.logo.w, x: G.logo.x, y: G.logo.y };
  // the chair whole (Phase F 7): the box grows by `over` on both sides. The logo and the side column keep their distance to the box's left edge.
  const over = G.fit.chair == null || small ? 0 : Math.max(0, Math.ceil(mx + mw + G.fit.chair - G.fit.w)); lg.x -= over;
  const fit = { x0: -over, y0: 0, x1: G.fit.w + over, y1: G.fit.h };
  return { fit, frame: F, hud, ledge, man, logo: lg, floorY, k, topAt, over };
};
// the window's safe area (a phone's notch and round corners), px. Read from CSS env() through a probe that is never shown.
Layout.safe = function () { let p = Layout._safe; if (!p) { p = Layout._safe = el('i', '', document.body); p.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; }
  const c = getComputedStyle(p); return { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 }; };
Layout.apply = function () {
  const vw = innerWidth, vh = innerHeight, G = CFG.GROUP, port = vw / vh < 1, L = Layout.plan(port, Math.min(vw, vh) < G.fit.chairMin), fit = L.fit, fw = fit.x1 - fit.x0, fh = fit.y1 - fit.y0;
  // tall: room is kept under the bar for the row of buttons (Phase D: a 3:4 tablet cut them off; Phase E: the row is 44 px high on screen)
  const TAP = G.TAP, s0 = vw / fw, rowU = port ? TAP / s0 + G.side.gap * 2 + 10 / s0 : 0, s = Math.min(s0, vh / (fh + (port ? Math.max(G.port.sideMin, rowU) : 0))), tx = (vw - fw * s) / 2 - fit.x0 * s;
  // tall (Phase E): the group stands low, so the Spin button is under the thumb. Under the bar there is the row of buttons and, while a
  // bonus plays, its readouts: the group then stands higher by their height. That move happens under a full-screen moment.
  // Phase L: the row of keys under the bar is there only where autoplay and speed do not fit the bar (phones). A tablet keeps no empty row.
  const under = port ? (ART.hudAuto.h * L.k * s >= G.TILE_OUT ? 10 : TAP + G.KIT.under * 2 + 10) + (Bonus.t ? G.port.bonusPx : 0) : 0, free = vh - fh * s - under;
  let ty = (port ? Math.max(0, free - Math.min(G.port.lowMax, Math.max(0, free) * G.port.low)) : (vh - fh * s) * 0.5) - fit.y0 * s;
  // THE OFFICE: it fills the window, bottom aligned. The group's floor line must be on the office floor: if the window is taller than the
  // group, the group slides down a little to stand on it, and only if that is not enough the office is made bigger.
  const bar = ART.bg.w / ART.bg.h; let bh = Math.max(vh, vw / bar); const band = 1 - G.BG_FLOOR;
  let need = port ? 0 : (vh - bh * band) - (ty + L.floorY * s);   // tall: his chair is behind the board, there is no floor line to meet
  if (need > 0) { const slide = Math.min(need, Math.max(0, vh - (ty + fit.y1 * s))); ty += slide; need -= slide; if (need > 0.5) bh = (vh - (ty + L.floorY * s)) / band; }
  ty = Math.round(ty);
  const bg = $('bg').style; bg.backgroundSize = `${Math.ceil(bh * bar)}px ${Math.ceil(bh)}px`; bg.backgroundPosition = `${Math.round((vw - bh * bar) / 2)}px ${Math.round(vh - bh)}px`;
  Room.place(Math.round((vw - bh * bar) / 2), Math.round(vh - bh), Math.ceil(bh * bar), Math.ceil(bh));
  { const b2 = $('bgBonus'); if (b2) { b2.style.backgroundSize = bg.backgroundSize; b2.style.backgroundPosition = bg.backgroundPosition; } }   // the bonus room lies exactly on the office
  Layout.s = s; Layout.port = port; document.body.dataset.layout = port ? 'port' : 'land';
  const st = $('stage').style; st.width = G.fit.w + 'px'; st.height = G.fit.h + 'px'; st.transform = `translate(${tx}px,${ty}px) scale(${s})`;
  const box = (e, x, y, w, h) => { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; };
  const F = L.frame; box($('board'), F.x, F.y, F.w, F.h);
  const W = CFG.WELL, wx = Math.round(F.w * W.x0), wy = Math.round(F.h * W.y0), ww = Math.round(F.w * (W.x1 - W.x0)), wh = Math.round(F.h * (W.y1 - W.y0));
  box($('well'), wx, wy, ww, wh); Board.build(ww, wh);
  $('lines').setAttribute('viewBox', `0 0 ${ww} ${wh}`);
  // THE TICKER PLAQUE. Its text is the base game's volatility on screen, so the tape is never under TICK_PX on screen (Phase E: it was 8 px
  // on a phone). Where the frame's own plaque is too low for that, the Ticker's navy plate grows over it: taller, and wider on the free
  // top rail of a wide window. It stays between the frame's top edge and the reel well.
  { const P = CFG.PLAQUE, ph0 = F.h * (P.y1 - P.y0), pw0 = F.w * (P.x1 - P.x0), tf = Math.max(G.font.tick, G.TICK_PX / G.TAPE_EM / s), ph = Math.max(ph0, tf * 1.34), grown = ph > ph0 * 1.02;
    const pw = grown && !port ? Math.min(F.w * .56, Math.max(pw0, tf * 9.5)) : pw0, cx = F.w * (P.x0 + P.x1) / 2, wellTop = F.h * CFG.WELL.y0;
    let py = F.h * (P.y0 + P.y1) / 2 - ph / 2; if (py + ph > wellTop - 4) py = wellTop - 4 - ph; if (py < 2) py = 2;
    box($('plaque'), cx - pw / 2, py, pw, ph); $('plaque').classList.toggle('grown', grown); $('ticker').style.fontSize = tf + 'px'; Layout.tick = { px: tf * G.TAPE_EM * s, grown }; }
  // (the full-screen moments, #card, are sized by the window in CSS: they are not part of the group)
  // THE CONTROL BAR, from its parts. k = art pixel to group unit. Left parts hang from the left end, right parts from the right end,
  // the panel's middle slice stretches to fill what is left. The total is exactly the frame's outer width.
  const H = L.hud, k = L.k, srcW = ART.hudArrow.of[0]; box($('hud'), H.x, H.y, H.w, H.h);
  const fromL = a => a.x * k, fromR = a => H.w - (srcW - a.x) * k, part = (e, a, x) => box(e, x, a.y * k, a.w * k, a.h * k);
  // Phase L: THE KEY ROW. Where the bar's own autoplay and speed tiles would be drawn under TILE_OUT px (phones, small popouts) they
  // leave the bar, and the spin key moves to the bar's right end, into the room they had: no blank stone is left beside it.
  // (A very small wide popout, 400x225, has no room left of the bar for two tiles: there the keys stay where they were, 44 px to touch.)
  const small = s < CFG.COMPACT_BELOW, kit = ART.hudAuto.h * k * s < G.TILE_OUT && (port || 2 * (G.TAP + G.KIT.gap) <= H.x * s + tx - G.KIT.edge), spinX = fromR(ART.hudSpin) + (kit && port ? (srcW - ART.hudSpin.x - ART.hudSpin.w) * k : 0);
  part($('bBuy'), ART.hudBuy, fromL(ART.hudBuy)); part($('bSpin'), ART.hudSpin, spinX);
  // AUTOPLAY AND SPEED (Phase E, phones). They are loose tiles of the bar. On a small wide window they are drawn bigger, growing over the
  // blank ledge to their right and a little under the bar, never over its top edge (his heels are there). On a tall window they leave
  // the bar and stand at the right end of the row of buttons under it, TAP px square. Their touch area is TAP px in every case (CSS).
  const A = ART.hudAuto, T = ART.hudTurbo, tap = TAP / s, hudE = $('hud'); hudE.style.setProperty('--tap', tap + 'px'); document.documentElement.style.setProperty('--tap', tap + 'px');
  if (!kit) { const f = Math.max(1, Math.min(G.TILE_MAX, G.TILE_PX / (A.h * k * s))), y0 = f > 1 ? Math.min(A.y * k, G.TILE_TOP) : A.y * k, h = A.h * k * f;
    box($('bAuto'), fromR(A), y0, A.w * k * f, h); box($('bTurbo'), fromR(T), f > 1 ? y0 + h * .98 : T.y * k, T.w * k * f, T.h * k * f); Layout.tiles = { f }; }
  hudE.classList.toggle('tiles-out', kit); hudE.classList.toggle('kit', kit && small);
  // Phase H 2: THE PAINTED DECK (art round 6) stands between the buy key and the spin key, in place of the three stone panel slices
  // and the CSS deck. One picture for roomy windows (three wells over four key seats), one for small ones (menu, balance, sound over
  // bet, win). Each readout and key is laid on its well or seat by the box the art gives (shares of the deck).
  const DK = small ? ART.deckPhone : ART.deckDesk, DC = small ? G.DECK.small : G.DECK.roomy, panelBox = {};
  { const g0 = fromL(ART.hudBuy) + ART.hudBuy.w * k, g1 = spinX, asp = DK.w / DK.h; let dw = (g1 - g0) * DC.fill, dh = dw / asp; if (dh > H.h * DC.maxH) { dh = H.h * DC.maxH; dw = dh * asp; }
    panelBox.x = (g0 + g1) / 2 - dw / 2; panelBox.y = H.h * DC.cy - dh / 2; panelBox.w = dw; panelBox.h = dh;
    box($('panel'), panelBox.x, panelBox.y, dw, dh); if ($('iDeck').dataset.k !== DK.f) { $('iDeck').dataset.k = DK.f; $('iDeck').src = artUrl(small ? 'deckPhone' : 'deckDesk'); }
    for (const [id, key] of [['roBal', 'bal'], ['roBet', 'bet'], ['roWin', 'win'], ['bInfo', 'menu'], ['bBet', 'minus'], ['bBetUp', 'plus'], ['bSound', 'sound']]) { const b = DK[key], e = $(id), st = e.style; e.classList.remove('tile'); if (!b) continue; st.left = b[0] * 100 + '%'; st.top = b[1] * 100 + '%'; st.width = b[2] * 100 + '%'; st.height = b[3] * 100 + '%'; } }
  // Phase L, THE KEY ROW. Out of the bar, every key is a stone tile TAP px square, drawn that big, and the tiles stand in one row.
  // On a phone (the small deck) the menu and sound keys leave the deck's two small seats (32 by 18 px on screen) and join the row, and
  // the deck's first row becomes one long balance well (the seats are painted over by the balance well itself, stretched: #deckFix).
  // Tall: the row runs under the bar from end to end, with bet down and bet up in it. Wide: it stands on the bar's own line, left of
  // the buy key; where the window has no room for four in a line, two rows of two with the lower row on the bar's line.
  Layout.betCue = small && !STAKE.replay ? DK.bet[2] * panelBox.w * G.KIT.cue : 0; $('roBet').style.paddingRight = Layout.betCue ? Layout.betCue + 'px' : '';   // the bet well's arrow tab (CSS): the value keeps clear of it (UI.fit)
  { const fix = $('deckFix'), kitS = kit && small; fix.hidden = !kitS;
    if (kitS) { const m = DK.menu, b = DK.bal, so = DK.sound, px = G.KIT.padX, py = G.KIT.padY, x0 = m[0] - px, x1 = so[0] + so[2] + px, cw = b[2] + 2 * px, ch = b[3] + 2 * py, st = fix.style;
      st.left = x0 * 100 + '%'; st.top = (b[1] - py) * 100 + '%'; st.width = (x1 - x0) * 100 + '%'; st.height = ch * 100 + '%'; st.backgroundImage = `url(${artUrl('deckPhone')})`;
      st.backgroundSize = `${100 / cw}% ${100 / ch}%`; st.backgroundPosition = `${(b[0] - px) / (1 - cw) * 100}% ${(b[1] - py) / (1 - ch) * 100}%`;
      const rb = $('roBal').style; rb.left = (x0 + px) * 100 + '%'; rb.width = (x1 - x0 - 2 * px) * 100 + '%'; }
    if (kit) { const keys = (small ? (port ? ['bInfo', 'bSound', 'bBet', 'bBetUp', 'bAuto', 'bTurbo'] : ['bInfo', 'bSound', 'bAuto', 'bTurbo']) : ['bAuto', 'bTurbo']).filter(id => !$(id).hidden && !(STAKE.replay && /^(bAuto|bBet|bBetUp)$/.test(id))), n = keys.length, g = G.KIT.gap / s, pos = [];
      let top = 0, rowH = 0;
      if (port) { const y = H.h + G.KIT.under / s; top = y; rowH = G.KIT.under / s + tap; for (let i = 0; i < n; i++) pos.push([n > 2 ? i * (H.w - tap) / (n - 1) : H.w - (n - i) * tap - (n - 1 - i) * g, y]); }
      else { // THE FOOTREST STONE IS THE SPEED KEY. The blank stone beside Spin (his shoes rest on its top edge) read as a broken button.
        // Where its face has room for a whole key under his soles, the speed key sits on it. The other keys stand left of the buy key.
        const LG = L.ledge, fx0 = spinX + ART.hudSpin.w * k, fx1 = LG.x + LG.w - H.x, fy = L.topAt ? Math.max(L.topAt(H.x + fx0), L.topAt(LG.x + LG.w)) - H.y : 0, seat = (G.KIT.seat + 2 + 5.5 * s) / s /* clear of his soles: they may lie a few px over the stone's top edge */, hang = G.KIT.hang / s /* the key may reach this far under the bar, like the two keys on a laptop */,
          onLedge = keys.includes('bTurbo') && !!L.topAt && fx1 - fx0 >= tap + G.KIT.seat / s && H.h + hang - fy - seat >= tap, row = onLedge ? keys.filter(id => id !== 'bTurbo') : keys;
        const SA = Layout.safe(), edge = (Math.max(G.KIT.edge, SA.l) - tx) / s - H.x, one = -(row.length * (tap + g)) >= edge, yLine = (H.h - tap) / 2 + G.KIT.line * H.h, onLine = one ? row : row.filter(id => id === 'bAuto' || id === 'bTurbo'), corner = row.filter(id => !onLine.includes(id));
        // no room for all of them in a line: autoplay and speed stay on the bar's line, menu and sound stand in the window's top right corner
        for (const id of keys) { const i = onLine.indexOf(id), j = corner.indexOf(id); if (onLedge && id === 'bTurbo') { pos.push([fx0 + (fx1 - fx0 - tap) / 2, fy + seat + Math.max(0, (H.h - fy - seat - tap) / 2)]); continue; }
          pos.push(i >= 0 ? [-(onLine.length - i) * (tap + g), yLine] : [(vw - Math.max(G.KIT.edge, SA.r) - tx) / s - H.x - (corner.length - j) * tap - (corner.length - 1 - j) * g, (Math.max(G.KIT.edge, SA.t) - ty) / s - H.y]); }
        top = yLine; }
      keys.forEach((id, i) => { const e = $(id), inPanel = e.parentNode.id === 'panel'; box(e, pos[i][0] - (inPanel ? panelBox.x : 0), pos[i][1] - (inPanel ? panelBox.y : 0), tap, tap); e.classList.toggle('tile', inPanel); });
      Layout.tiles = { out: true, top, rowH, n, f: tap / (A.h * k) }; } }
  const SI = G.SPIN_ICON; box($('spinIcon'), spinX + (SI.x0 - ART.hudSpin.x) * k, SI.y0 * H.h, (SI.x1 - SI.x0) * k, (SI.y1 - SI.y0) * H.h);
  $('panel').classList.toggle('small', small); $('panel').classList.toggle('inl', small); Layout.small = small;   /* small: each label beside its value where both fit (UI.fit) */ Layout.roFont = small ? Math.max(G.font.roCompact, Math.ceil(12 / s)) /* never under 12 px on screen */ : G.font.ro;
  $('hud').style.setProperty('--bolt', Math.max(G.font.bolt, 15 / s) + 'px');   // Phase K: a speed bolt is never under 15 px wide (18 px high) on screen: on a phone it was 11 by 13
  Layout.labPx = Math.max(G.font.lab, 11.2 / s) * s;
  document.querySelectorAll('#panel .lab').forEach(e => e.style.fontSize = Math.max(G.font.lab, 11.2 / s) + 'px');
  const M = L.man, LD = L.ledge; for (const id of ['man', 'manFeet']) box($(id), M.x, M.y, M.w, M.h); box($('ledge'), LD.x, LD.y, LD.w, LD.h); Mascot.fit(); const hd = Mascot.head || 0;   /* the rig's canvas follows his box; hd = the clear air above his box for his hair in a max win */
  // tall: he sits behind the board, and a second copy of his shoes (his picture's left part, down to his lower heel) draws in front of it
  { const yc = F.y + F.h * .085 - M.y, xr = F.x + F.w * .95 - M.x; $('man').style.clipPath = port && xr < M.w ? `polygon(0 ${-hd}px, ${M.w}px ${-hd}px, ${M.w}px ${yc}px, ${xr}px ${yc}px, ${xr}px ${M.h}px, 0 ${M.h}px)` : ''; }   // tall: no sliver of chair beside the frame
  $('manFeet').style.clipPath = `inset(0 ${(1 - 0.204) * 100}% ${(1 - G.HEEL.right.y - 0.002) * 100}% 0)`;
  // Phase H 4: the chair stands on the floor. One painted picture under him (art round 6): the pool of shadow under the seat, a contact
  // spot under each chair foot and the faint mirror of the chair on the glossy floor. It is placed by the rig's own origin: its box is
  // in shares of his picture. It replaces the code shadow, spots and mirror of Phase G. The spots under his heels on the ledge stay.
  if (!port) { const CG = ART.chairGround.box; box($('chairGround'), M.x + M.w * CG[0], M.y + M.h * CG[1], M.w * CG[2], M.h * CG[3]);
    const hs = $('shHeels'); box(hs, M.x, M.y, M.w, M.h); if (!hs.firstChild) for (const k of ['left', 'right']) { const i = el('i', '', hs); i.style.cssText = `left:${(G.HEEL[k].x - .05) * 100}%;top:${(G.HEEL[k].y - .012) * 100}%`; } }
  document.querySelectorAll('.ro .val').forEach(e => { e.dataset.f = ''; }); if (UI.ready) UI.draw();
  // tall (Phase F): the band of sky above the group. From band.minPx of it the logo plate stands there, centred, as big as the band lets it
  // (band.top px stay free for the one-line turn hint, band.pad px of air above his hair). Under that it stays beside his shoes as before.
  { const B = G.port.band, free = port ? ty - B.top - B.pad - (Mascot.air || 0) * s : 0, big = port && free >= B.minPx; Layout.logoBand = big;
    if (big) { const asp = ART.logo.w / ART.logo.h, lw = Math.min(fw * B.maxW, free / s * asp), lh = lw / asp; L.logo = { x: fit.x0 + (fw - lw) / 2, y: (B.top + free / 2 - ty) / s - lh / 2, w: lw, h: lh }; }
    document.body.classList.toggle('logo-band', big); }
  box($('logo'), L.logo.x, L.logo.y, L.logo.w, L.logo.h);
  // PHASE A: the side column (three plain buttons, and the bonus readouts while a bonus plays). Wide: left of the board under the logo.
  // Tall: under the control bar. Its text is never under 11.5 px on screen.
  { const SD = G.side, side = $('side'), TL = Layout.tiles || {}, y = port ? H.y + H.h + (TL.out ? TL.rowH + G.KIT.under / s : SD.gap) : L.logo.y + L.logo.h + SD.gap, room = port ? (vh - ty) / s - 10 - y : (TL.out ? Math.min(SD.bottom, H.y + TL.top - SD.gap * .6) : SD.bottom) - y;   /* Phase L. Tall: the readouts start under the row of keys. Wide: the column ends above the keys that stand left of the bar */
    const sx = SD.x - (L.over || 0); if (port) box(side, F.x, y, F.w, Math.max(40, room)); else box(side, sx, y, F.x - sx - SD.gap, room);
    side.style.setProperty('--ico', G.ICON_PX / s + 'px'); side.style.fontSize = Math.max(SD.font, SD.minPx / s) + 'px'; side.style.setProperty('--minpx', SD.minPx / s + 'px'); side.classList.toggle('tight', SD.minPx / s > SD.font * .8); side.classList.toggle('two', !port && (F.x - sx - SD.gap) * s >= SD.twoPx); side.classList.toggle('narrow', !port && (F.x - sx - SD.gap) * s < SD.narrowPx);   /* two: MENU and SOUND side by side, only where the column is wide enough for both labels (a 400x225 window stacks the three) */ /* tight: the small print is at its 11.5 px floor, so the lists go short */ Layout.side = { y, room, px: Math.max(SD.font, SD.minPx / s) * s }; }
  // THE EASTER EGG: his loot, part of the office, not of the group. It stands outside the fit box, so a 16:9 window never shows it.
  const loot = $('loot'); loot.innerHTML = ''; const eggs = [];
  if (!port && vw / vh > G.LOOT_ABOVE) for (const side of ['left', 'right']) for (const p of G.LOOT[side]) {
    const a = ART['egg_' + p.k]; if (!a) continue;
    const h = p.h * M.h, w = h * a.w / a.h, x = side === 'left' ? -(L.over || 0) - p.x - w : Math.max(G.fit.w, M.x + M.w) + p.x, baseY = Math.max(L.floorY + p.dy, (vh - bh * 0.12 - ty) / s), y = baseY - a.base * h;   // never further back than the office floor goes
    const sh = el('i', 'lshadow', loot); sh.style.cssText = `left:${tx + (x - w * .06) * s}px;top:${ty + (baseY - h * .07) * s}px;width:${w * 1.12 * s}px;height:${Math.max(h * .14, w * .16) * s}px`;
    const e = el('img', 'egg', loot); e.src = artUrl('egg_' + p.k); e.alt = ''; e.draggable = false; e.style.cssText = `left:${tx + x * s}px;top:${ty + y * s}px;width:${w * s}px;height:${h * s}px`;
    eggs.push({ k: p.k, side, x: tx + x * s, y: ty + y * s, w: w * s, h: h * s, baseY: ty + baseY * s });
  }
  // for the check script: the plan in window pixels
  const px = b => ({ x: tx + b.x * s, y: ty + b.y * s, w: b.w * s, h: b.h * s });
  Layout.geo = { scale: s, port, variant: G.variant, frame: px(F), hud: px(H), man: px(M), ledge: px(LD), floorY: port ? null : ty + L.floorY * s, heel: G.HEEL, eggs, box: { x0: tx + fit.x0 * s, x1: tx + fit.x1 * s } };
  if (!port && window.Rotate) Rotate.done();
  // the words on the buy key: painted where a capital is 8 px or more on screen, else the plain face at 11 px
  // Phase H 1: the key is the painted blank stone (art round 6). The gold words stand on the stone itself, in the box the art gives.
  // Where a capital of those words would be under BUYKEY.minCap px on screen (phones), the dark plate of Phase G stays under them.
  { const bb = $('bBuy'), pl = $('buyPlate'), A = ART.hudBuy, K = G.BUYKEY, th = A.h * k, st = pl.style; bb.classList.toggle('small', s < CFG.COMPACT_BELOW);
    const words = room => { let cap = 1e9; for (const [id, t] of [['buyW1', 'BUY'], ['buyW2', 'BONUS']]) { const e = $(id), o = { room, k: .86, min: PAINT.MIN_CAP / s, plain: t }; Letters.clear(e); cap = Math.min(cap, Letters.set(e, t, o) ? Letters.fit(e, o) : 0); } return cap * s; };
    bb.classList.remove('plate'); $('buyW2').style.display = ''; st.left = A.box[0] * 100 + '%'; st.top = A.box[1] * 100 + '%'; st.width = A.box[2] * 100 + '%'; st.height = A.box[3] * 100 + '%'; st.fontSize = A.box[3] * th * K.line + 'px';
    if (words(pl.clientWidth * K.room) < K.minCap) { bb.classList.add('plate'); st.left = st.top = st.width = st.height = ''; st.fontSize = Math.max(G.font.buy, 11.2 / s) + 'px'; $('buyW2').style.display = s < CFG.TINY_BELOW ? 'none' : '';   /* a very small window: BONUS does not fit at 11 px, the key says BUY */
      words(pl.clientWidth * .9); if (!$('buyW2').classList.contains('has-lt') && pl.clientWidth > 0 && $('buyW2').scrollWidth > pl.clientWidth * .97) $('buyW2').style.display = 'none'; } }   /* BONUS in the plain face does not fit the plate: the key says BUY */
  Paint.all();
  if (window.requestIdleCallback) requestIdleCallback(() => CardFx.size()); else setTimeout(() => CardFx.size(), 300);
};

// ---- 64-forms.js
// COMPOUND INTEREST FORMS (Phase E). Display only: nothing here changes what a round pays or what the book says.
// Every one of the 20 cells is its own small reel. On a respin each cell that holds no form spins its own strip, top to bottom, and the
// cells stop one after another in reading order. What a cell stops on is exactly the book's result for that cell: a new form, or
// nothing. The strip that passes by is decoration.
//
// ONE CONFIG BLOCK. Everything that can be tuned is here.
const FORMS = {
  // THE TIER OF A FORM, from the book's own numbers for that cheque and nothing else.
  //   amount = the cheque's face value in hundredths of the bet (the book's `amount`), pays = amount x its multiplier now.
  //   paper: face value under 1x the bet. bronze: 1x to under 5x. gold: 5x and up. diamond: any form that now pays 100x the bet or more.
  // In the locked math a landing cheque is paper 78.2%, bronze 20.5%, gold 1.4% (Compound Interest), and a cell lands one on 5% of
  // its respins (4% in Bank Bailout, where the faces are 2x to 15x, so bronze 61.2% and gold 38.8%).
  TIER: { bronzeFrom: 100, goldFrom: 500, diamondPays: 10000 },
  // THE PASSING STRIP. Shares of each tile kind among the tiles that travel by. This is a tease on purpose (Oz, 2026-12-04): gold and
  // diamond pass by far more often than they land. It says nothing about the odds and the rules page says so.
  STRIP: { empty: 44, paper: 24, bronze: 15, gold: 12, diamond: 5 },
  // THE NEAR MISS. On a cell that stops on nothing, a gold (or diamond) form sometimes slides to one place above or below the window and
  // hangs there half in view for a beat before the cell settles on nothing.
  //   rate: chance for each cell that stops on nothing. lastLife: the same chance when one life is left.
  //   maxShare: never more than this share of the stopping cells in one respin (and never all of them). hold: the beat, ms, per speed.
  //   diamond: share of near misses that show the diamond form, the rest show gold. 0 for rate and lastLife switches it off.
  BAIT: { rate: .25, lastLife: .42, maxShare: .4, hold: [340, 150, 0], diamond: .2 },
  // TRAVEL, per speed (normal, turbo, super turbo). tile: ms for one form to pass. first: the first cell's spin. step: between two
  // stops. lastSlow: extra crawl on the last cell when one life is left. A skip ends all of it at once.
  SPIN: { tile: [210, 120, 60], first: [1150, 480, 170], step: [150, 55, 14], lastSlow: [1500, 600, 0] },
  // short numbers on a form: from this amount up they are shortened (12.5K, 1.2M). The win readout always shows the exact amount.
  SHORT_FROM: 10000,
  MIN_PX: 14,        // the number on a form is never smaller than this on screen (the game's font)
  MIN_CAP: 10,       // the same floor for the painted letters, measured as the height of a capital: what a 14 px type shows
  CAP_H: .6,         // a painted number is at most this share of the form's number box high
  ROOM: .9,          // and at most this share of the form's panel wide
  INK: { paper: 'ink', bronze: 'gold', gold: 'gold', diamond: 'gold', empty: 'gold' }
};
const formTier = c => (c.amount * c.mult >= FORMS.TIER.diamondPays ? 'diamond' : c.amount >= FORMS.TIER.goldFrom ? 'gold' : c.amount >= FORMS.TIER.bronzeFrom ? 'bronze' : 'paper');
// a money text made short for a form: no ".00", and K or M from SHORT_FROM up. Cut, never rounded up, so a form never shows more than it pays.
const shortMoney = s => { const m = String(s).match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/); if (!m) return String(s); const v = parseFloat(m[2].replace(/,/g, ''));
  const cut = (x, u) => { const d = x >= 100 ? 0 : x >= 10 ? 1 : 2, k = Math.pow(10, d), t = (Math.floor(x * k + 1e-9) / k).toFixed(d); return (d ? t.replace(/\.?0+$/, '') : t) + u; };
  return m[1] + (v >= 1e6 ? cut(v / 1e6, 'M') : v >= FORMS.SHORT_FROM ? cut(v / 1e3, 'K') : m[2].replace(/\.00$/, '')) + m[3]; };
// the number box of a form picture, as shares of the picture (ART.form_x.num, from art/forms/forms.json)
const formBox = t => { const a = ART['form_' + t], n = a.num; return `left:${n[0] * 100}%;top:${n[1] * 100}%;width:${n[2] * 100}%;height:${n[3] * 100}%`; };
// one form: the picture, ONE big number (what it pays now) in the picture's own number box, and the multiplier as a stamp on its corner
// money: the full amount as the game writes it ($1,250.00). The form prints it short, in the painted letters (formPick).
const formHtml = (tier, money, mult, was) => { const p = money ? formPick(tier, money) : null;
  return `<div class="form t-${tier}"><img alt="" draggable="false" src="${artUrl('form_' + tier)}">` +
  (p ? `<span class="fn ${FORMS.INK[tier]}" style="${formBox(tier)}"><b style="font-size:${p.em}em">${p.lt ? Letters.html(p.text, FORMS.INK[tier]) : esc(p.text)}</b></span>` : '') +
  (mult > 1 || was > 1 ? `<i class="fs">${was > 1 && was !== mult ? `<s>x${was}</s>` : ''}<u>${mult > 1 ? 'x' + mult : ''}</u></i>` : '') + '</div>'; };
// The ways a form may print its amount, longest first: short with the currency sign ($12.5K), the same without the sign, then the
// tightest: thousands from 1,000 up and two figures (1.2K). All are cut, never rounded up. The exact amount is always in the win readout.
const formTexts = money => { const s = shortMoney(money), m = String(money).match(/[\d,]+(?:\.\d+)?/); if (!m) return [s];
  const v = parseFloat(m[0].replace(/,/g, '')), bare = s.replace(/^[^\d]+|[^\dKM]+$/g, '').replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  const cut = (x, u) => { const d = x >= 10 ? 0 : 1, k = Math.pow(10, d), t = (Math.floor(x * k + 1e-9) / k).toFixed(d); return t.replace(/\.0$/, '') + u; };
  const tight = v >= 1e6 ? cut(v / 1e6, 'M') : v >= 1e3 ? cut(v / 1e3, 'K') : v >= 100 ? String(Math.floor(v + 1e-9)) : bare;
  return [s, bare, tight].filter((t, i, a) => t && a.indexOf(t) === i); };
// The text and size of a form's number for the board as it is laid out now: the longest way of writing it that is still MIN_CAP tall on
// screen inside the form's own panel. em: its size in em of the cell's font (the cell's font is 0.2 of its height). In the painted
// letters 1em is the height of a capital (a 14 px type has capitals of 10 px); a text they cannot set uses the game's font at MIN_PX.
const formPick = (tier, money) => { const a = ART['form_' + tier], n = a.num, cellW = Board.cw || 1, cellH = Board.ch || 1, w = FORMS_W * cellW, h = w * a.h / a.w, em = cellH * .2, s = Layout.s || 1;
  const opts = formTexts(money), maxH = n[3] * h * FORMS.CAP_H, room = a.pan[2] * w * FORMS.ROOM; let p = null;
  for (const t of opts) { const lw = Letters.width(t);
    if (lw) { const cap = Math.min(maxH, room / lw); p = { text: t, lt: true, px: cap * s, em: cap / em }; if (cap * s >= FORMS.MIN_CAP) return p; }
    else { const fs = Math.min(n[3] * h * .92, a.pan[2] * w * .94 / (Math.max(2, t.length) * .56)); p = { text: t, lt: false, px: fs * s, em: fs / em }; if (fs * s >= FORMS.MIN_PX) return p; } }
  const min = (p.lt ? FORMS.MIN_CAP : FORMS.MIN_PX) / s; p.em = Math.max(p.em, min / em); p.px = Math.max(p.px, min * s); return p; };   // the tightest text, held at the floor even if it then reaches a little over the panel's edge
const FORMS_W = .98;   // a form picture's width as a share of its cell

// a small seeded dice, so the strip of a round looks the same when the round is replayed
const formDice = seed => { let a = (seed >>> 0) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const stripPick = rnd => { const S0 = FORMS.STRIP, tot = Object.values(S0).reduce((a, b) => a + b, 0); let x = rnd() * tot; for (const k in S0) { x -= S0[k]; if (x < 0) return k; } return 'empty'; };

// THE RESPIN. cells: the places that hold no form, in reading order, each { reel, row, land: cheque or null }.
// o: { lastLife, seed, onLand(cell), onBait(cell, kind), onStop(cell, i) }. Resolves when every cell has stopped.
Board.spinForms = async function (cells, o) {
  const well = $('well'); let layer = $('creels'); if (!layer) { layer = el('div', '', well); layer.id = 'creels'; well.insertBefore(layer, $('cells')); }
  layer.innerHTML = ''; if (!cells.length) return { baits: 0 };
  const sp = S.speed, C = FORMS.SPIN, B = FORMS.BAIT, cw = Board.cw, ch = Board.ch, rnd = formDice(o.seed), fast = FAST || Time.ff;
  // which of the cells that stop on nothing get a near miss: by chance, capped, never all of them
  const dead = cells.filter(c => !c.land), cap = Math.min(Math.max(0, dead.length - 1), Math.floor(cells.length * B.maxShare + .5)), rate = o.lastLife ? B.lastLife : B.rate; let baits = 0;
  for (const c of dead) { c.bait = null; if (baits < cap && rate > 0 && B.hold[sp] > 0 && rnd() < rate) { c.bait = { kind: rnd() < B.diamond ? 'diamond' : 'gold', side: rnd() < .5 ? 'above' : 'below' }; baits++; } }
  const tileHtml = k => (k === 'empty' ? formHtml('empty', '', 0) : formHtml(k, '', 0)), runs = [];
  cells.forEach((c, i) => {
    const box = el('div', 'creel', layer); box.style.cssText = `left:${c.reel * cw}px;top:${c.row * ch}px;width:${cw}px;height:${ch}px;font-size:${ch * .2}px;--ch:${ch}px`; box.dataset.reel = c.reel; box.dataset.row = c.row;
    const last = i === cells.length - 1, dur = fast ? 0 : C.first[sp] + i * C.step[sp] + (last && o.lastLife ? C.lastSlow[sp] : 0), n = Math.max(3, Math.round(dur / C.tile[sp]));
    // the strip, top to bottom: [one place above the window] [the stop] [n tiles that pass by, the first of them one place below the window at the end]
    const kinds = []; for (let j = 0; j < n; j++) kinds.push(stripPick(rnd));
    const stop = c.land ? formHtml(formTier(c.land), Board.money(c.land.amount * c.land.mult), c.land.mult) : tileHtml('empty');
    let above = 'empty'; if (c.bait) { if (c.bait.side === 'above') above = c.bait.kind; else kinds[0] = c.bait.kind; if (kinds[1] === 'gold' || kinds[1] === 'diamond') kinds[1] = 'paper'; }
    else if (!c.land) { if (kinds[0] === 'gold' || kinds[0] === 'diamond') kinds[0] = 'empty'; }   // no near miss by accident: the tile next to a dead stop is plain unless the dice chose one
    const strip = el('div', 'cstrip', box); strip.innerHTML = `<div class="ctile${c.bait && c.bait.side === 'above' ? ' bait' : ''}">${tileHtml(above)}</div><div class="ctile stop">${stop}</div>` + kinds.map((k, j) => `<div class="ctile${j === 0 && c.bait && c.bait.side === 'below' ? ' bait' : ''}">${tileHtml(k)}</div>`).join('');
    const y = k => `translateY(${-k * ch}px)`;   // k = which tile is in the window (0 = the one above the stop, 1 = the stop)
    strip.style.transform = y(n + 1);
    runs.push({ c, i, box, strip, dur, n, y, last });
  });
  if (fast) { for (const r of runs) { r.strip.style.transform = r.y(1); if (r.c.land && o.onLand) o.onLand(r.c); } return { baits }; }
  const hold = B.hold[sp];
  await Promise.all(runs.map(r => (async () => {
    const { c, strip, dur, n, y } = r, slow = r.last && o.lastLife;
    const bait = c.bait, toK = bait ? (bait.side === 'above' ? .5 : 1.5) : 1;
    const a = strip.animate([{ transform: y(n + 1) }, { transform: y(toK) }], { duration: dur, easing: slow ? 'cubic-bezier(.12,.6,.1,1)' : 'cubic-bezier(.2,.5,.3,1)', fill: 'forwards' }); r.anims = [a];
    await formsWait(dur, r);
    if (bait && !Time.slam) {
      r.box.classList.add('baiting'); if (o.onBait) o.onBait(c, bait.kind);
      await formsWait(hold, r);
      const b = strip.animate([{ transform: y(toK) }, { transform: y(1) }], { duration: 170, easing: 'cubic-bezier(.3,0,.6,1)', fill: 'forwards' }); r.anims.push(b); await formsWait(170, r); r.box.classList.remove('baiting');
    }
    for (const x of r.anims) { try { x.finish(); } catch (e) { /* gone */ } } strip.style.transform = y(1);
    r.box.classList.add(c.land ? 'landed' : 'dead'); if (c.land && o.onLand) o.onLand(c); if (o.onStop) o.onStop(c, r.i);
  })()));
  return { baits };
};
// the wait of one cell: the game clock's wait, which a skip shortens. On a skip the cell's own animations are finished at once.
async function formsWait(ms, r) { await wait(ms); if (Time.slam) for (const x of (r.anims || [])) { try { x.finish(); } catch (e) { /* gone */ } } }
Board.clearForms = function () { const l = $('creels'); if (l) l.innerHTML = ''; };

// ---- 65-letters.js
// THE PAINTED LETTERS (art round 5b). Display only. A to Z, 0 to 9 and x $ , . % as pictures on one sheet per ink (gold, and navy for the
// paper form). A text is set glyph by glyph with each glyph's own advance and the kerning pairs from the art's metrics.
// Sizes: 1em of a set text is the height of a capital. The real text stays inside it, unseen, for screen readers and for the checks.
// A text with a sign the sheet does not have (another currency sign, a dash) is not set: the caller keeps the game's own font.
const Letters = {
  M: null,
  init() { const a = ART.letters_gold, M = a && a.letters; if (!M || !ART.letters_ink) return; Letters.M = M; const st = document.documentElement.style;
    st.setProperty('--lt-gold', `url(${artUrl('letters_gold')})`); st.setProperty('--lt-ink', `url(${artUrl('letters_ink')})`);
    st.setProperty('--lt-cw', M.cw + 'em'); st.setProperty('--lt-ch', M.ch + 'em'); st.setProperty('--lt-top', (1 - M.base) + 'em'); st.setProperty('--lt-size', `${M.cw * M.cols}em ${M.ch * M.rows}em`); },
  // the sheet's glyph for a character: a small x and the times sign are the multiplier sign, every other letter is its capital
  key(c) { return c === 'x' || c === '×' ? 'x' : c === ' ' || c === ' ' ? ' ' : c.toUpperCase(); },
  ok(text) { const M = Letters.M; if (!M || !text) return false; for (const c of String(text)) { const k = Letters.key(c); if (k !== ' ' && !M.g[k]) return false; } return true; },
  // where every glyph goes: [{ k, x }] and the width of the line, in capital heights. The line starts at the first glyph's ink.
  lay(text) { const M = Letters.M, cs = [...String(text)], ks = cs.map((c, i) => c === 'x' && !/\d/.test((cs[i - 1] || '') + (cs[i + 1] || '')) ? 'X' : Letters.key(c)), out = []; let pen = 0, x0 = null, right = 0;
    ks.forEach((k, i) => { if (k === ' ') { pen += M.space; return; } const g = M.g[k], x = pen + g[3]; if (x0 == null) x0 = x; out.push({ k, x }); right = x + g[1]; pen += g[2] + (M.kern[k + (ks[i + 1] || '')] || 0); });
    for (const o of out) o.x -= x0; return { list: out, w: right - (x0 || 0) }; },
  width(text) { return Letters.ok(text) ? Letters.lay(text).w : 0; },
  // the text as pictures. ink: 'ink' for the navy set. Returns '' when the text cannot be set.
  html(text, ink, say) { if (!Letters.ok(text)) return ''; const M = Letters.M, L = Letters.lay(text);
    return `<span class="lt${ink === 'ink' ? ' ink' : ''}" style="width:${L.w.toFixed(3)}em" data-w="${L.w.toFixed(3)}"><span class="lt-t">${esc(say == null ? text : say)}</span>` +
      L.list.map(o => { const i = M.g[o.k][0]; return `<i style="left:${(o.x - M.pad).toFixed(3)}em;background-position:${(-(i % M.cols) * M.cw).toFixed(4)}em ${(-Math.floor(i / M.cols) * M.ch).toFixed(4)}em"></i>`; }).join('') + '</span>'; },
  // Put a text into an element in the painted letters, as tall as k of the element's own font size and never wider than `room` px
  // (default: the element's parent). A text the sheet cannot set goes in as plain text. Returns true when it was set in pictures.
  // o.min: the smallest capital height, in px of the element's own space; under it the text goes in as plain text instead.
  // o.plain: the text to use when it is not set in pictures (default: the text itself).
  set(e, text, o) { o = o || {}; const plain = () => { const t = o.plain == null ? text : o.plain; delete e.dataset.lt; e.classList.remove('has-lt'); if (e.textContent !== String(t) || e.firstElementChild) e.textContent = t; return false; };
    const h = Letters.html(text, o.ink, o.say); if (!h) return plain();
    if (e.dataset.lt !== String(text) || !e.firstElementChild) { e.innerHTML = h; e.dataset.lt = String(text); e.classList.add('has-lt'); }
    const cap = Letters.fit(e, o); if (o.min && cap && cap < o.min) return plain(); return true; },
  // the size: k of the element's font size, less if the line would be wider than the room. Returns the capital height in px.
  fit(e, o) { o = o || {}; const lt = e.firstElementChild; if (!lt || !lt.classList.contains('lt')) return 0;
    const fs = parseFloat(getComputedStyle(e).fontSize) || 16, room = o.room || (e.parentElement ? e.parentElement.clientWidth : 0), w = +lt.dataset.w, k = o.k || .74;
    const use = room > 0 && fs * k * w > room * .96 ? room * .96 / w / fs : k; lt.style.fontSize = use.toFixed(4) + 'em'; return fs * use; },
  clear(e) { delete e.dataset.lt; e.classList.remove('has-lt'); }
};

// ---- 66-ticker.js
// The Ticker: a stock tape that scrolls symbols and multipliers through the plaque. On a stop it names one symbol and one multiplier.
// It is the base game's visible volatility: the tape runs with the reels, slows, and stamps its stop while the reels still spin.
// It does not run inside a bonus: the plaque then shows the bonus name.
const Ticker = {};
Ticker.build = function () {
  const mults = LADDER.slice(1), items = [];
  // every eighth item is the game's top prize, so how big it can go is on screen from the first second
  for (let i = 0; i < 16; i++) { if (i % 8 === 0) items.push(`<span class="mx"><i class="pt">MAX WIN ${fmtX(GAME.cap)}</i></span>`); items.push(`<span><i class="pt">${symName(i % 8)} x${mults[(i * 5 + 3) % mults.length]}</i></span>`); }
  $('tape').innerHTML = items.join('') + items.join('');
};
Ticker.anim = () => { const t = $('tape'); return t.getAnimations ? t.getAnimations()[0] || null : null; };
Ticker.run = () => { delete $('ticker').dataset.paid; delete $('ticker').dataset.miss; $('ticker').className = 'fast'; const a = Ticker.anim(); if (a) a.playbackRate = 1; };
Ticker.idle = () => { $('ticker').className = ''; delete $('ticker').dataset.stop; delete $('ticker').dataset.paid; delete $('ticker').dataset.miss; const a = Ticker.anim(); if (a) a.playbackRate = 1; };
// fits the stop into the plate as one piece and returns the size of its text on screen, px
const tickerFit = box => { box.style.fontSize = ''; Paint.in(box); const room = box.clientWidth * .94, w = box.firstChild.offsetWidth; if (w > room) box.style.fontSize = (room / w) + 'em'; return parseFloat(getComputedStyle(box).fontSize) * (Layout.s || 1); };
const TICK_SHORT = { 'Compound Interest': 'COMPOUND', 'Hostile Takeover': 'TAKEOVER' };   // plaque labels, where the full name would fall under the floor
// a stop: the symbol, its name and the multiplier, centred, and shrunk as one piece if the name is long so it is always whole
Ticker.stop = (t, big) => {
  const box = $('tstop'); box.style.fontSize = '';
  box.innerHTML = `<span class="ts"><img alt="" src="${artUrl('sym' + t.symbol)}"><span class="pt">${symName(t.symbol)}</span><b class="pt">x${t.mult}</b></span>`;
  $('ticker').className = 'stop' + (big ? ' big' : ''); $('ticker').dataset.stop = symName(t.symbol) + ' x' + t.mult;
  if (tickerFit(box) < CFG.GROUP.TICK_PX - .05) { box.querySelector('.ts > span').remove(); box.classList.add('noname'); tickerFit(box); } else box.classList.remove('noname');
};
// the stop as a beat: the tape slows over `hold`, a clunk a moment before, then the stamp. x50 and up is the bigger beat.
Ticker.slowStop = async function (t, sp, big) {
  if (FAST || Time.slam || Time.ff) { Ticker.stop(t, big); return; }
  const hold = sp.tick * (big ? 1.7 : 1), a = Ticker.anim(), t0 = performance.now(); let cued = false;
  $('ticker').classList.add('slowing');
  for (;;) {
    const gone = performance.now() - t0, k = Math.min(1, gone / hold); if (a) a.playbackRate = Math.max(.05, 1 - .95 * k * (2 - k));
    if (!cued && hold - gone < 700) { cued = true; Sfx.play('tickerStop'); }
    if (k >= 1 || Time.slam) break; await new Promise(requestAnimationFrame);
  }
  Ticker.stop(t, big); trace('tickerStop', { symbol: symName(t.symbol), mult: t.mult, big });
  if (Time.slam) return;
  Ticker.own(big);
  Sfx.play('stamp'); if (big) { Sfx.play('tickerBig'); Board.shake('shakebig'); SymFx.burst(Board.cw * 2.5, Board.ch * .1, 28, 'gold', 1.1); } else SymFx.burst(Board.cw * 2.5, Board.ch * .05, 8, 'gold', .7);
};
// the stop landed no line of its symbol: the plaque says what was missed (NO YACHT LINE), in the dim red of a miss
Ticker.miss = t => { const box = $('tstop'); if (t) { const pic = `<img alt="" src="${artUrl('sym' + t.symbol)}">`; box.classList.remove('noname');
    box.innerHTML = `<span class="ts">${pic}<span class="pt">NO ${esc(symName(t.symbol))} LINE</span></span>`; if (tickerFit(box) < CFG.GROUP.TICK_PX - .05) { box.innerHTML = `<span class="ts">${pic}<span class="pt">NO LINE</span></span>`; tickerFit(box); }
    $('ticker').dataset.miss = symName(t.symbol) + ' x' + t.mult; }
  $('ticker').classList.add('missed'); };
// the stop paid: what its lines paid, in bets, goes next to the multiplier (x10 PAYS 0.55x), so a small pay under a big multiplier
// reads as what it is. h: hundredths of the bet, from the step's own lines.
Ticker.paid = (t, h) => { const box = $('tstop'), ts = box.querySelector('.ts'); if (!ts || ts.querySelector('.tpay')) return; const e = document.createElement('em'); e.className = 'tpay pt'; e.textContent = 'PAYS ' + fmtX(h / 100); ts.appendChild(e);
  if (tickerFit(box) < CFG.GROUP.TICK_PX - .05) { const n = ts.querySelector(':scope > span'); if (n) { n.remove(); box.classList.add('noname'); tickerFit(box); } }
  $('ticker').dataset.paid = fmtX(h / 100); trace('tickerPaid', { symbol: symName(t.symbol), mult: t.mult, paysX: h / 100 }); };
// the stop owns the plaque for a beat: the plate swells over the top of the board and settles. Shorter in turbo, none in super turbo.
Ticker.own = big => { const p = $('plaque'), ms = [900, 480, 0][S.speed] * (big ? 1.5 : 1); if (!ms || FAST) return; p.classList.remove('own'); void p.offsetWidth; p.style.setProperty('--own', ms + 'ms'); p.classList.add('own'); clearTimeout(Ticker.ownT); Ticker.ownT = setTimeout(() => p.classList.remove('own'), ms + 60); };
// a word on the plaque for a beat (a life lost, a full board): the same stamp, in red or gold. Ticker.label(name) puts the name back
Ticker.flash = (text, cls) => { Ticker.label(text); $('ticker').classList.add('flash', cls); };
// inside a bonus the plaque holds a plain label (the bonus name)
Ticker.label = text => {
  const box = $('tstop'); box.style.fontSize = ''; box.innerHTML = `<span class="ts"><span class="pt">${esc(text)}</span></span>`; Paint.in(box);
  $('ticker').className = 'stop label'; delete $('ticker').dataset.stop; box.classList.remove('noname');
  if (tickerFit(box) < CFG.GROUP.TICK_PX - .05 && TICK_SHORT[text]) { box.firstChild.firstChild.textContent = TICK_SHORT[text]; tickerFit(box); }
};

// ---- 67-paint.js
// ONE DISPLAY FACE (Phase F). Every title, plate and amount is set in the painted letters of art round 5b; every sentence is in the one
// plain face (the page font). Nothing else is on screen.
// How: the elements named in PAINT.SEL (and any element of class `pt`) are leaves that hold one line of text. Whenever such a text
// changes, Paint sets it in the painted letters (Letters.set). The real text stays inside, unseen, so readers and the checks see no change.
// A text the sheet cannot set (a sign it does not have, another currency) or one whose capitals would be under MIN_CAP px on screen stays
// in the plain face: that is the only fallback, so there is never a third style.
// Code that measures a text right after writing it calls Paint.now(e) first; everything else is caught by the observer a moment later.
const PAINT = { K: .74, MIN_CAP: 8,
  SEL: '.pt, .ro .lab, .ro .val, .sb, .bb-row > span, .bb-row > b, .sheethd h2, .close, .chunk, #cfBetRow span, #cfBet, #cfPriceLab, #cfPrice, .b-price b, .set-row > span, .c-top, #cardPayLab, .c-btn, .switch.lab span, #loaderName, .lamt',
  INK: '#ticker.stop.big #tstop .pt:not(.tpay), .c-btn' };   // the navy set, on the gold plate of a big stop
const Paint = {
  on: false,
  scale: e => e.closest('#stage') ? (Layout.s || 1) : 1,
  now(e) { if (!Paint.on || !Letters.M || !e || e.nodeType !== 1 || e.closest('.lt')) return; const kid = e.firstElementChild; if (kid && !kid.classList.contains('lt')) return;   // not a leaf: left alone
    const t = e.textContent, pt = t.replace(/[:()'!?-]/g, ' ').replace(/\s+/g, ' ').trim(), sc = Paint.scale(e), ink = e.matches(PAINT.INK) ? 'ink' : '', key = t + '|' + ink + '|' + sc.toFixed(3);
    if (!t.trim()) { if (e.dataset.lt) Letters.clear(e); delete e.dataset.pk; return; }
    if (e.dataset.pk === key && (e.dataset.lt === pt ? kid : !kid)) return;   // as it should be already
    if (!e.dataset.pd) { e.dataset.pd = getComputedStyle(e).display; e.classList.add('ptd'); if (/^inline/.test(e.dataset.pd)) e.classList.add('lt-inl'); }
    e.dataset.pk = key; if (e.dataset.lt !== pt) Letters.clear(e);
    Letters.set(e, pt, { say: t, ink, room: 1e6, k: +e.dataset.k || PAINT.K, min: PAINT.MIN_CAP / sc, plain: t }); },
  in(root) { if (!Paint.on || !root) return; if (root.matches && root.matches(PAINT.SEL)) Paint.now(root); root.querySelectorAll(PAINT.SEL).forEach(Paint.now); },
  all() { if (!Paint.on) return; document.querySelectorAll(PAINT.SEL).forEach(e => { delete e.dataset.pk; Paint.now(e); }); },
  start() { if (!Letters.M || Paint.on || (LOCAL_PAGE && Q.get('paint') === '0')) return; Paint.on = true; Paint.all();
    new MutationObserver(list => { const seen = new Set();
      for (const m of list) { const n = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!n || n.closest('#reels, #fx, #cells, #symfx')) continue; const host = n.closest(PAINT.SEL); if (host) seen.add(host);
        for (const a of m.addedNodes || []) if (a.nodeType === 1) { if (a.matches(PAINT.SEL)) seen.add(a); a.querySelectorAll(PAINT.SEL).forEach(x => seen.add(x)); } }
      seen.forEach(Paint.now); }).observe(document.body, { subtree: true, childList: true, characterData: true }); }
};

// ---- 68-room.js
// THE ROOM IS ALIVE (Phase F 5). On a spin that pays nothing the office and the tape do the work. DISPLAY ONLY: nothing here reads a
// result before the reels have shown it, nothing changes what a round pays, and nothing shows a symbol that did not land.
//  - skyline: window lights of the towers behind the glass. They twinkle at rest, run in a wave when the reels start, hold their breath
//    while an anticipation reel runs (that reel only runs when two Penthouse buttons have really landed), and a third of them go dark
//    for a moment when the spin pays nothing. On a win they all come on.
//  - glass: a reflection crosses the windows as the reels start. A far aircraft light crosses the sky now and then.
//  - tape: after a dead spin with no Ticker stop the tape rattles on for a moment before it settles (Room.dead).
// Lights are [x, y, colour] as shares of the office picture, so they stay on their towers at every window size (Room.place).
// Phase L: THE BOARD'S OWN LAMPS. The frame has eight painted lamps on its side rails (two amber, two red a side). A soft glow lies on
// each (LAMPS: x, y as shares of the frame picture, read from the art; colour o or r). They breathe at rest, run down the rails when the
// reels start, hold with the skyline, turn gold on a win, and on a spin that pays nothing the red ones blink twice and the amber ones
// dip. Also on a dead spin: the reflection crosses the glass back the other way, and the tape rattles on longer the longer the dead run.
// Opacity and transform only. No symbol, no number, nothing that looks like a near miss.
const ROOM = { L: [[.135, .35, 0], [.17, .42, 1], [.205, .38, 0], [.15, .55, 2], [.19, .6, 0], [.222, .5, 1], [.16, .7, 0], [.2, .78, 2], [.012, .45, 0], [.026, .6, 1], [.015, .75, 0],
  [.775, .33, 0], [.795, .45, 2], [.81, .38, 0], [.785, .6, 1], [.805, .7, 0], [.92, .55, 1], [.95, .48, 0], [.975, .62, 2], [.935, .75, 0], [.985, .8, 1], [.3, .47, 0], [.33, .62, 1], [.7, .52, 0]],
  LAMPS: [[.054, .3774, 'o'], [.0645, .4335, 'r'], [.0641, .518, 'r'], [.0552, .5842, 'o'], [.947, .38, 'o'], [.9348, .4345, 'r'], [.9341, .5181, 'r'], [.9458, .5842, 'o']],
  CHAT: [520, 760, 1000, 1300] };   // how long the tape rattles on after a dead spin, ms, by the length of the dead run (1, 2, 3, 4 and more)
const Room = { el: null, lamps: null,
  build() { const r = $('room'); if (!r) return; Room.el = r;
    r.innerHTML = ROOM.L.map((l, i) => `<i class="rl c${l[2]}" style="left:${(l[0] * 100).toFixed(2)}%;top:${(l[1] * 100).toFixed(2)}%;--d:${(4 + (i * 37 % 50) / 10).toFixed(1)}s;--w:${(-(i * 53 % 70) / 10).toFixed(1)}s;--q:${(l[0] * .45).toFixed(2)}s"></i>`).join('') + '<i class="rp"></i><i class="rs"></i>';
    const b = $('blamps'); if (b) { Room.lamps = b; b.innerHTML = ROOM.LAMPS.map((l, i) => `<i class="bl ${l[2]}" style="left:${(l[0] * 100).toFixed(2)}%;top:${(l[1] * 100).toFixed(2)}%;--d:${(3.2 + (i * 29 % 20) / 10).toFixed(1)}s;--w:${(-(i * 41 % 30) / 10).toFixed(1)}s;--q:${((i % 4) * .07).toFixed(2)}s"></i>`).join(''); } },
  // the office picture's box in the window (from Layout.apply)
  place(x, y, w, h) { const r = Room.el; if (!r) return; r.style.left = x + 'px'; r.style.top = y + 'px'; r.style.width = w + 'px'; r.style.height = h + 'px'; },
  set(c) { for (const r of [Room.el, Room.lamps]) { if (!r) continue; r.classList.remove('run', 'hold', 'dead', 'won'); if (c && !FAST && !Time.ff) { void r.offsetWidth; r.classList.add(c); } } },
  spin() { Room.set('run'); },
  hold() { if (FAST) return; for (const r of [Room.el, Room.lamps]) if (r) { r.classList.remove('run'); r.classList.add('hold'); } },
  won() { Room.set('won'); },
  // a spin that paid nothing: lights go dark for a moment, and with no Ticker stop on the plate the tape rattles on before it settles.
  // streak: how many spins in a row have paid nothing (1 = this is the first)
  dead(tape, streak) { Room.set('dead'); if (!tape || FAST || Time.ff) return; const a = Ticker.anim(), tk = $('ticker'); if (!a) return; a.playbackRate = 7; tk.classList.add('chat');
    const ms = ROOM.CHAT[Math.max(0, Math.min(ROOM.CHAT.length - 1, (streak || 1) - 1))] * [1, .6, .35][S.speed]; trace('tapeChat', Math.round(ms));
    clearTimeout(Room.chatT); Room.chatT = setTimeout(() => { tk.classList.remove('chat'); if (tk.className === '') a.playbackRate = 1; }, ms); }
};

// ---- 70-director.js
// THE BOOKS PLAYER. One round = one book: the list of steps the engine recorded (base spin or trigger board, then every free spin
// or respin of the bonus). The director only shows what a step says. It draws no random number and prices nothing: every amount on
// screen is a step's own `pay` or `total` (hundredths of the bet) times the bet. The total it ends on is checked against the book's
// closing finalWin and against the payout the server reported.
// Phase B: the same steps, shown as a finished slot. Reel feel and anticipation, the Ticker as the visible volatility, wins line
// by line then together, five win tiers as full-screen moments, each bonus as its own game, the Blind Trust envelope and the
// Bank Bailout vault. A skip (tap, Spin, Space) runs the rest of the round's show short; a card that waits for a tap still waits.
//
// Step kinds (src/casino/onepct-engine.js, the recording part):
//   base | trigger | max | bait   grid, lines, ticker {symbol, mult, pin}, pay, total, tier
//   rocks                         + spin, of, carried (glasses before the spin), landed (new glasses), glasses (all, with ice), retrigger, extra
//   takeover                      + spin, of, contracts, landedGrid (the board with the contracts on it), struckNow, struck, deals, glasses, retrigger, extra
//   compoundStart                 lives, cheques [{reel, row, amount, mult}], total
//   compound                      respin, landed, lives, cheques, full, total
const S = { balance: 0, bet: 0, win: 0, speed: 0, busy: false, n: 0, log: [], errors: [], armed: null, sound: true, levels: [], inBonus: false, last: null, mismatch: [], step: 0, net: 0, t0: Date.now() };
const spd = () => CFG.SPEED[S.speed];
const BONUS_NOTE = {
  1: '10 free spins. He flicks whisky glasses onto the board. A glass is a sticky wild with a multiplier and 3 ice cubes. One cube melts each spin.',
  2: '8 free spins. Every contract that lands strikes the cheapest symbol off the reels for the rest of the bonus.',
  3: 'Hold and respin with 3 lives. Cheques lock where they land. Every respin each cheque climbs one rung of the multiplier ladder.',
};
const BONUS_ART = { 1: WILD, 2: CONTRACT, 3: 'cheque' };
const mismatch = (what, data) => { S.mismatch.push({ what, data }); trace('bookMismatch', { what, data }); };
const LOUD_H = 1000;                       // a win of 10x the bet and up is shown the loud way
const symImg = s => `<img alt="" draggable="false" src="${artUrl('sym' + s)}">`;
const tierOf = h => { let t = 0; for (const [x] of CFG.TIERS) if (h >= x * 100) t++; return t; };

// the win readout rolls up to an amount (RGS units)
async function countWin(to, ms) {
  if (FAST || Time.ff || ms <= 0) { S.win = to; UI.draw(); return; }
  const t0 = performance.now(), from = S.win; let lastTick = 0;
  for (;;) { const now = performance.now(), k = Time.slam ? 1 : Math.min(1, (now - t0) / ms); S.win = Math.round(from + (to - from) * k); UI.draw(k < 1); if (k >= 1) break; if (now - lastTick > 75 && to > from) { lastTick = now; Sfx.play('count'); } await new Promise(requestAnimationFrame); }
}

// ---- the full-screen moment: bonus intro, bonus end, win tiers, max win, Blind Trust, Bank Bailout ----
// Built in the frame's stone and gold from what exists: the palette, the logo, the loot props, code flecks. No new art.
// tap: it waits for the player (a tap anywhere on it, Spin or Space); in autoplay and in automated browsers it closes by itself.
// count: { to (RGS units), h (hundredths of the bet), bet } rolls the amount up through the win tiers without showing the end first.
const CardFx = { list: [], run: false, rain: 0 };
CardFx.burst = function (n, x, y) { if (FAST) return; this.list.push({ t0: performance.now(), n, x: x == null ? .5 : x, y: y == null ? .46 : y, seed: (n * 31 + this.list.length * 7) | 0 }); if (!this.run) { this.run = true; requestAnimationFrame(t => this.tick(t)); } };
// the light behind a moment (Phase F: soft light, not flat stripes). One round picture, drawn once: a warm pool in the middle and eleven
// broad beams of uneven width whose edges fade out (each beam is laid down in thin slices, the middle ones on top of each other).
CardFx.rays = function () { const cv = $('cardRays'), c = cv.getContext('2d'), r = cv.width / 2; c.clearRect(0, 0, cv.width, cv.height);
  const pool = c.createRadialGradient(r, r, 0, r, r, r); pool.addColorStop(0, 'rgba(255,233,166,.36)'); pool.addColorStop(.3, 'rgba(242,169,59,.14)'); pool.addColorStop(1, 'rgba(242,169,59,0)'); c.fillStyle = pool; c.fillRect(0, 0, cv.width, cv.height);
  const beam = c.createRadialGradient(r, r, r * .05, r, r, r); beam.addColorStop(0, 'rgba(255,233,166,.05)'); beam.addColorStop(.55, 'rgba(242,169,59,.032)'); beam.addColorStop(1, 'rgba(242,169,59,0)'); c.fillStyle = beam;
  const rnd = sfRng(77), N = 10; for (let i = 0; i < 11; i++) { const mid = (i / 11 + (rnd() - .5) * .05) * 6.2832, half = .06 + rnd() * .1;
    for (let j = 1; j <= N; j++) { const a = half * j / N; c.beginPath(); c.moveTo(r, r); c.arc(r, r, r, mid - a, mid + a); c.closePath(); c.fill(); } } };
// what flies at a moment (Phase F: banknotes and gold coins, not squares). A coin turns on its edge as it falls; a note flutters and falls slower.
CardFx.pieces = function (c, x0, y0, t, n, seed, U, speed) { const r = sfRng(seed), TAU = 6.2832;
  for (let i = 0; i < n; i++) { const te = r() * .16, vx = (r() - .5) * 5.2 * U * speed, vy = -(2.6 + r() * 3.4) * U * speed, life = .7 + r() * .5, size = (.12 + r() * .09) * U, spin = (r() - .5) * 9, rot0 = r() * TAU, note = r() < .45, age = t - te;
    if (age <= 0 || age >= life) continue;
    const drag = note ? .6 : 1, x = x0 + vx * age * drag + (note ? Math.sin(age * 7 + rot0) * U * .12 : 0), y = y0 + vy * age * drag + .5 * (note ? 6 : 11) * U * age * age, a = Math.min(1, (life - age) / .2) * Math.min(1, age / .04), flip = Math.cos(spin * age * 1.6 + rot0);
    c.save(); c.translate(x, y); c.globalAlpha = a;
    if (note) { c.rotate(rot0 * .25 + spin * age * .5); const w = size * 1.9, h = size * (.25 + .75 * Math.abs(flip)); c.fillStyle = '#05060f'; c.fillRect(-w / 2 - 1.5, -h / 2 - 1.5, w + 3, h + 3); c.fillStyle = flip > 0 ? '#BFE3B4' : '#8FCB8A'; c.fillRect(-w / 2, -h / 2, w, h);
      c.strokeStyle = '#2E7D4F'; c.lineWidth = Math.max(1, size * .07); c.strokeRect(-w / 2 + size * .12, -h * .36, w - size * .24, h * .72); c.fillStyle = '#2E7D4F'; c.beginPath(); c.ellipse(0, 0, size * .3, h * .26, 0, 0, TAU); c.fill(); }
    else { const rx = size * .5 * (.18 + .82 * Math.abs(flip)), ry = size * .5; c.fillStyle = '#05060f'; c.beginPath(); c.ellipse(0, 0, rx + 1.5, ry + 1.5, 0, 0, TAU); c.fill(); c.fillStyle = '#B8741A'; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.fill();
      c.fillStyle = '#F2A93B'; c.beginPath(); c.ellipse(-rx * .08, -ry * .06, rx * .82, ry * .82, 0, 0, TAU); c.fill(); c.fillStyle = '#FFE9A6'; c.beginPath(); c.ellipse(-rx * .3, -ry * .32, rx * .3, ry * .22, -.5, 0, TAU); c.fill(); }
    c.restore(); } };
// the canvas is given its size when the window is laid out, not on the first frame of a moment (making a full-screen canvas costs a frame)
CardFx.size = function () { const cv = $('cardFx'), ss = Math.min(1.5, window.devicePixelRatio || 1), w = Math.round(innerWidth * ss), h = Math.round(innerHeight * ss); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return ss; };
CardFx.tick = function (now) {
  const cv = $('cardFx'), card = $('card'); if (card.hidden) { this.list = []; this.run = false; this.rain = 0; return; }
  const w = cv.clientWidth, h = cv.clientHeight, ss = CardFx.size();
  const c = cv.getContext('2d'); c.setTransform(ss, 0, 0, ss, 0, 0); c.clearRect(0, 0, w, h); const U = Math.min(w, h) * .2;
  if (this.rain && now - this.rain > 420) { this.rain = now; this.list.push({ t0: now, n: 14, x: .15 + Math.random() * .7, y: .3 + Math.random() * .2, seed: (now | 0) }); }
  for (let i = this.list.length - 1; i >= 0; i--) { const f = this.list[i], t = (now - f.t0) / 1000; if (t > 1.3) { this.list.splice(i, 1); continue; } CardFx.pieces(c, f.x * w, f.y * h, t, f.n, f.seed, U, 1.3); }
  if (this.list.length || this.rain) requestAnimationFrame(t => this.tick(t)); else this.run = false;
};
const LOOT_ORDER = ['goldStack', 'cashPile', 'cashDuffel', 'safe', 'champagne', 'cashPallet', 'cashDuffelB', 'cashTower'], LOOT_H = [22, 20, 20, 26, 34, 34, 18, 46];
function cardLoot(n) {   // the first n loot props stand along the bottom of the moment, left and right in turn
  const box = $('cardLoot'); while (box.children.length < Math.min(n, LOOT_ORDER.length)) { const i = box.children.length, im = el('img', 'loot ' + (i % 2 ? 'r' : 'l'), box); im.decoding = 'async'; im.src = artUrl('egg_' + LOOT_ORDER[i]); im.alt = ''; im.draggable = false;   /* async: a picture that is still being unpacked never holds a frame back */ im.style.setProperty('--i', (i >> 1)); im.style.setProperty('--h', LOOT_H[i] + 'vmin'); }
}
// the name and the amount of a moment, in the painted letters (65-letters.js). The room is the panel's widest inside width.
// A full-screen moment has no box, so its lines may run nearly the width of the window; where the man's hole of light is beside the
// panel (wide windows) they stop short of it.
const cardRoom = () => { const card = $('card'), pf = parseFloat(getComputedStyle($('cardPanel')).fontSize) || 16; let room = card.classList.contains('full') ? innerWidth * .94 - 5.4 * pf : Math.min(innerWidth * .94, 31 * pf) - 3.2 * pf;
  if (card.classList.contains('star') && document.body.dataset.layout !== 'port') { const h = Star.hole(); room = Math.min(room, h.cx - h.rx - STAR.PAD * 3 - 1.4 * pf); } return Math.max(80, room); };
const cardName = t => { const n = $('cardName'); if (!t) { Letters.clear(n); n.textContent = ''; return; } Letters.set(n, String(t).toUpperCase(), { room: cardRoom(), min: 11.5, plain: t }); };
const cardPay = v => Letters.set($('cardPay'), fmtMoney(v), { room: cardRoom() - $('cardPayLab').offsetWidth, min: 11.5 });
async function tierCount(o) {
  const card = $('card'), num = $('cardPay'), name = $('cardName'), to = o.count.to, tiers = tierOf(o.count.h), f = [1, .55, .3][S.speed];
  let jump = false, cur = 0; tapResolve = () => { jump = true; };   // a tap on the card jumps the count (Phase K: an earlier skip in the round no longer does)
  const setTier = (i, quiet) => { card.dataset.tier = i + 1; if (!card.classList.contains('dry') && !card.classList.contains('warm')) manReact(CFG.TIERS[i][0] * 100); if (i === 4) { Letters.clear(name); name.innerHTML = `<img class="c-logo" alt="The 1 Percent" src="${artUrl('logo')}">`; } else cardName(CFG.TIERS[i][1]); name.classList.remove('slam'); void name.offsetWidth; name.classList.add('slam'); cardLoot((i + 1) * 2 - (i === 4 ? 2 : 0)); if (i >= 2 && !card.classList.contains('star')) { card.classList.add('star'); Star.place(); setMascotState('win_big', 6000); cardName(i === 4 ? '' : CFG.TIERS[i][1]); if (i === 4) name.innerHTML = `<img class="c-logo" alt="The 1 Percent" src="${artUrl('logo')}">`; } if (!quiet) { Sfx.play('tier' + (i + 1)); CardFx.burst(12 + i * 12); } trace('tier', { tier: i + 1, name: CFG.TIERS[i][1] }); };
  const roll = async (target, ms) => { const t0 = performance.now(), from = cur; let lastTick = 0; for (;;) { const now = performance.now(), k = jump || FAST ? 1 : Math.min(1, (now - t0) / ms); cur = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 1.6))); cardPay(cur); S.win = cur; UI.draw(true); if (k >= 1) break; if (now - lastTick > 70) { lastTick = now; Sfx.play('count', { rate: 1 + .5 * k }); } await new Promise(requestAnimationFrame); } };
  cardPay(0);
  if (!tiers) await roll(to, 900 * f);
  else for (let i = 0; i < tiers && !jump; i++) { setTier(i); const next = i + 1 < tiers ? Math.round(CFG.TIERS[i + 1][0] * o.count.bet) : to; await roll(next, (1300 + i * 260) * f); }
  if (jump && tiers) setTier(tiers - 1, true);
  cur = to; cardPay(to); S.win = to; UI.draw(); num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop'); Sfx.play('countEnd', { note: tiers }); if (tiers) CardFx.burst(20 + tiers * 10);
  tapResolve = null;
}
// The first time a moment opens, the graphics card has to build its layers (one frame of 60 to 90 ms in a real Chrome). So the card is
// opened once under the loading screen, next to invisible, for three frames, and closed again. A hidden tab gets no frames: 300 ms cap.
async function warmCard() { const card = $('card'); if (!card.hidden) return; card.className = 'warm'; card.dataset.tier = 5; card.hidden = false; cardLoot(2);
  await Promise.race([new Promise(r => { let n = 0; const f = () => (++n >= 3 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), sleep(300)]);
  card.hidden = true; card.className = ''; delete card.dataset.tier; $('cardLoot').innerHTML = ''; }
// Phase E: the wider warm-up, also under the loading screen. Chrome builds a graphics pipeline the first time each kind of layer is
// drawn (a masked card, a filtered picture, a clipped one, the painted letters), and that first draw is a slow frame in the middle of
// play. So each kind is drawn once here, next to invisible: the boxless card in its four dresses with the hole of light, then a small
// box with the painted letters, the forms, the whisky layers, the symbol parts and one picture per effect the game uses.
// The pictures are fetched and decoded first (1.5 s at most), so the first form or painted number is not a decode in mid spin.
// WARM.on = false switches it off (local pages: ?warm=0), which is how the before and after frame times were measured.
const WARM = { on: !(LOCAL_PAGE && Q.get('warm') === '0'), DECODE_MS: 1500 };
async function warmMore() { if (!WARM.on) return; const t0 = performance.now(), frames = n => Promise.race([new Promise(r => { let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), sleep(120 * n)]);
  const keys = Object.keys(ART).filter(k => /^letters_|^form_|^wild_|^part_/.test(k));
  await Promise.race([Promise.all(keys.map(k => { const im = new Image(); im.src = artUrl(k); (warmArt.keep = warmArt.keep || []).push(im); return im.decode ? im.decode().catch(() => 0) : 0; })), sleep(WARM.DECODE_MS)]);
  const card = $('card');
  if (card.hidden) { for (const cls of ['warm full tier star', 'warm full intro star', 'warm full end dry', 'warm full vaultc star']) { card.className = cls; card.dataset.tier = 3; card.hidden = false; Star.place(); await frames(2); }
    card.hidden = true; card.className = ''; delete card.dataset.tier; Star.clear(); }
  const box = document.createElement('div'); box.id = 'warmbox'; const pic = (k, st) => ART[k] ? `<img alt="" src="${artUrl(k)}" style="${st || ''}">` : '';
  box.innerHTML = Letters.html('0123456789', 'gold') + Letters.html('$1,234.50', 'ink') + keys.filter(k => !/^letters_/.test(k)).map(k => pic(k)).join('') +
    pic('sym0', 'filter:brightness(1.5)') + pic('sym1', 'filter:grayscale(.8) brightness(.8)') + pic('sym2', 'filter:drop-shadow(0 2px 0 #000)') + pic('sym3', 'clip-path:polygon(0 0,100% 0,50% 100%)') +
    pic('sym4', '-webkit-mask-image:linear-gradient(90deg,transparent,#000);mask-image:linear-gradient(90deg,transparent,#000)') + pic('sym5', 'transform:scale(1.2) rotate(5deg);will-change:transform');
  document.body.appendChild(box); await frames(3); box.remove(); trace('warm', { ms: Math.round(performance.now() - t0), pictures: keys.length }); }
// The max win card's hole of light. The card (its dim, rays, flecks and loot) is masked with a soft ellipse around the man, so he and
// his chair show through at full brightness and in their own layer order (legs behind the bar, shoes in front). The ellipse is set
// from his box on screen: centre at CX, CY of the box, radii R times its width and height, fully clear out to CLEAR of the radius.
// FACE is his face inside that box (left, top, right, bottom as shares): the checks use it. The panel is moved out of the hole:
// down in the tall layout (he is above the board), left in the wide one. He is never moved.
const STAR = { BEAT: 1200, CX: .6, CY: .4, R: .7, CLEAR: .82, FACE: [.6, 0, .82, .26], PAD: 8 };
const Star = {
  hole() { const m = $('man').getBoundingClientRect(); return { cx: m.left + m.width * STAR.CX, cy: m.top + m.height * STAR.CY, rx: m.width * STAR.R, ry: m.height * STAR.R }; },
  face() { const m = $('man').getBoundingClientRect(), F = STAR.FACE; return { left: m.left + m.width * F[0], top: m.top + m.height * F[1], right: m.left + m.width * F[2], bottom: m.top + m.height * F[3] }; },
  place() {
    const card = $('card'), p = $('cardPanel'); if (card.hidden || !card.classList.contains('star')) return; const h = Star.hole();
    for (const [k, v] of [['--sx', h.cx], ['--sy', h.cy], ['--srx', h.rx], ['--sry', h.ry]]) card.style.setProperty(k, v + 'px'); card.style.setProperty('--sclear', STAR.CLEAR * 100 + '%');
    // the panel's box from its middle and its laid-out size (it scales in when it opens: its drawn box is too small for a moment)
    p.style.left = p.style.top = ''; const b = p.getBoundingClientRect(), mx = (b.left + b.right) / 2, my = (b.top + b.bottom) / 2, q = { left: mx - p.offsetWidth / 2, right: mx + p.offsetWidth / 2, top: my - p.offsetHeight / 2, bottom: my + p.offsetHeight / 2 }, port = document.body.dataset.layout === 'port';
    if (port) { const need = h.cy + h.ry + STAR.PAD - q.top; if (need > 0) p.style.top = Math.max(0, Math.min(need, innerHeight - STAR.PAD - q.bottom)) + 'px'; }
    else { const need = q.right - (h.cx - h.rx - STAR.PAD); if (need > 0) p.style.left = -Math.max(0, Math.min(need, q.left - STAR.PAD)) + 'px'; }
  },
  clear() { const card = $('card'), p = $('cardPanel'); for (const k of ['--sx', '--sy', '--srx', '--sry', '--sclear']) card.style.removeProperty(k); p.style.left = p.style.top = ''; },
};
window.addEventListener('resize', () => setTimeout(() => { Star.place(); if (!$('card').hidden) { Letters.fit($('cardName'), { room: cardRoom() }); Letters.fit($('cardPay'), { room: cardRoom() - $('cardPayLab').offsetWidth }); } }, 60));
// the whole max win moment: he wakes first, then the card
async function maxMoment(note, pay) {
  setMascotState('max_win'); trace('maxWake', STAR.BEAT); if (Mascot.rig) await wait(STAR.BEAT);
  const r = await showCard({ kind: 'max', cls: 'max star', top: 'MAX WIN', name: fmtX(GAME.cap), pay, note, tap: true, sound: 'maxWin', loot: 8, rain: true, pre: () => Star.place() });
  Star.clear(); setMascotState('idle'); return r;
}
async function showCard(o) {
  if (Time.ff) return;
  const card = $('card');
  $('cardTop').textContent = o.top || ''; cardName(''); $('cardName').classList.remove('slam'); $('cardArt').innerHTML = o.art || ''; $('cardArt').hidden = !o.art;
  $('cardPayRow').hidden = o.pay == null && !o.count; $('cardPayLab').textContent = o.payLab || ''; Letters.clear($('cardPay')); $('cardPay').textContent = ''; $('cardPay').classList.remove('pop');
  $('cardSub').textContent = o.sub || ''; $('cardSub').hidden = !o.sub; $('cardNote').textContent = o.note || ''; $('cardNote').hidden = !o.note;
  const timed = !o.tap || Auto.left > 0 || TIMED();
  $('cardBtn').textContent = timed ? '' : (o.btn || 'TAP TO CONTINUE'); $('cardBtn').hidden = timed;
  $('cardLoot').innerHTML = ''; card.className = (o.cls || '') + (/^(intro|end|tier|vault|bait|resume)/.test(o.kind || '') ? ' full' : ''); card.dataset.kind = o.kind || ''; delete card.dataset.tier; card.hidden = false; Card.shownAt = performance.now(); cardName(o.name); if (o.pay != null) cardPay(o.pay); trace('card', { kind: o.kind, name: o.name });
  Time.slam = false; if (o.sound) Sfx.play(o.sound); if (o.loot) cardLoot(o.loot); if (o.burst) CardFx.burst(o.burst); if (o.rain) { CardFx.rain = performance.now(); CardFx.burst(30); }
  if (card.classList.contains('star') && !o.pre) Star.place();
  if (o.pre) { Card.pre = true; try { await o.pre(card); } finally { Card.pre = false; Time.slam = false; } }   // Phase K: a tap shortens the reveal only
  if (o.count) await tierCount(o);
  await holdOrTap(o.ms || spd().card * (o.tap ? 1.6 : 1), timed);
  if (o.cover) await o.cover();                      // what changes under the moment happens while it still covers the screen: no seam
  const starred = card.classList.contains('star') && o.kind !== 'max';
  card.classList.add('out'); if (!FAST) await sleep(200); card.hidden = true; card.className = ''; CardFx.rain = 0; if (starred) Star.clear();
  beatStart(250);   // Phase K: what comes after a card starts at the chosen speed, and the tap that closed it cannot also skip it
}
const Card = { pre: false, shownAt: 0 };   // pre: the card is playing its own reveal (the envelope, the vault): a tap may shorten that. shownAt: when it opened

// a glass on a winning line calls out the multiplier it adds
function callGlasses(L) { let i = 0; for (const [r, h] of L.cells) { const g = Board.glasses.get(cellKey(r, h)); if (g && g.value > 1) { Board.callGlass(r, h); Sfx.play('glassCall', { note: i++ }); } } }
// ---- lines of one spin ----
// More than one line: each in turn with its own amount, then all together. Winners move, the rest dim toward navy.
// A win of 10x the bet and up is the loud version. defer: the readout is left for the win tier moment to roll.
const MAN_SMALL_H = 500, MAN_BIG_H = CFG.TIERS[2][0] * 100, MAN_HUGE_H = CFG.TIERS[3][0] * 100;
// the man's move for a win of h hundredths of the bet: under 5x he sleeps on; 5x through tier 2 the sleepy grin; tier 3 the fist pump; tier 4 and up (short of max) he half sits up
// Phase M: one: h is what ONE spin paid (not a total that a card counts up). One spin of 100x and up is win_huge too. A paying spin under 5x is win_tiny.
const MAN_ONE_HUGE_H = 10000;
const manReact = (h, one) => { const n = h >= MAN_HUGE_H || (one && h >= MAN_ONE_HUGE_H) ? 'win_huge' : h >= MAN_BIG_H ? 'win_big' : h >= MAN_SMALL_H ? 'win_small' : one && h > 0 ? 'win_tiny' : ''; if (n) setMascotState(n, MASCOT.HOLD[n]); };
async function showWin(s, C, defer) {
  const sp = spd(), loud = s.pay >= LOUD_H;
  if (s.lines.length && !Time.ff) {
    $('roWin').classList.add('hit');
    if (sp.each && s.lines.length > 1 && !Time.slam && !FAST) {
      let i = 0; for (const L of s.lines.slice(0, 8)) { if (Time.slam) break; Board.oneLine(L, fmtMoney(C.M(L.pay)), loud); Sfx.play('lineWin', { note: i++ }); callGlasses(L); await wait(sp.each); }
    }
    Board.markWin(s.lines, loud);
    if (s.lines.length === 1) { const L = s.lines[0]; $('lines').innerHTML = ''; Board.drawLine(L, fmtMoney(C.M(L.pay))); callGlasses(L); }
    Sfx.play('lineWin', { note: loud ? 7 : 4 }); if (loud && !FAST) Board.shake();
    // the man: under 5x he sleeps on. From 5x a deeper breath and a nod. From the third win tier (250x) the smile.
    manReact(s.pay, true);
    if (defer) await wait(sp.hold); else await Promise.all([countWin(C.M(s.total), sp.hold * .6), wait(sp.hold)]);
  } else if (!defer && C.M(s.total) !== S.win) { S.win = C.M(s.total); UI.draw(); }
  // the step's own numbers must agree with each other
  if (s.lines.reduce((a, l) => a + l.pay, 0) !== s.rawPay) mismatch('lines do not add up to rawPay', { kind: s.kind, spin: s.spin });
}
// the sounds of the reels: each stop, each PH button, the riser of an anticipation reel. named: the Ticker's symbol lights as it lands
function reelSounds(named) {
  let riser = null, lit = 0; const stopRiser = () => { if (riser) { riser(); riser = null; } };
  return { stopRiser,
    onSlow: (r, n) => { stopRiser(); riser = Sfx.play('riser', { dur: spd().antic * (1 + .3 * (n - 1)) / 1000 + .15, note: n * 2 }); if (r === R - 1) Sfx.play('heart'); trace('anticipation', { reel: r, nth: n }); },
    onStop: (r, before, after, slammed) => {
      stopRiser(); if (slammed) return; Sfx.play('reelStop', { rate: 1.06 - r * .04 });
      for (let h = 0; h < H; h++) { const e = Board.at(r, h), s = +e.dataset.s;
        if (s === SCAT && after > before) SymFx.burst(...SymFx.cell(r, h), 5, 'gold', .7);
        if (named != null && s === named) { e.classList.add('named'); Sfx.play('lineWin', { note: lit++, gain: .7 }); } }
      if (after > before) Sfx.play('scatter' + Math.min(3, after));
    } };
}

// ---- the first step of every round: the base spin, a trigger board, the max board or a Bank Bailout miss ----
// The Ticker is the base game's visible volatility: the tape runs with the reels, slows and stamps its symbol and multiplier while
// they still spin, then every named symbol lights as its reel lands. So the player knows what a line of them is worth before
// the last reel stops, and a stop that lands no line reads as the near miss it is.
async function baseStep(s, C, round) {
  const sp = spd(), tk = s.ticker, big = !!tk && tk.mult >= 50, snd = reelSounds(tk ? tk.symbol : null);
  Board.unmark('named'); Board.unmark('miss'); Sfx.play('spin'); Ticker.run(); Room.spin();
  const spun = Board.spin(s.grid, sp, { hold: tk ? sp.tick * (big ? 1.7 : 1) : 0, scat: round.mode === 'BAILOUT' ? 'every' : round.mode === 'BULL' ? null : 'three', onSlow: (r, n) => { Room.hold(); snd.onSlow(r, n); }, onStop: snd.onStop });
  if (tk) await Ticker.slowStop(tk, sp, big);
  await spun; snd.stopRiser();
  if (!tk) Ticker.idle();
  const scats = Board.count(SCAT), tkWon = !!tk && s.lines.some(l => l.symbol === tk.symbol);
  // Phase K: a trigger always gets its beat. A skip of this spin ends here, the hold-to-spin key is let go, and taps are ignored for a moment.
  if (s.kind === 'trigger' || scats >= 3) { beatStart(250); Hold.up(); setMascotState('bonus_trigger', MASCOT.HOLD.bonus_trigger); Board.mark(SCAT, 'pulse'); if (!FAST) for (let i = 0; i < scats; i++) setTimeout(() => Sfx.play('scatter3', { rate: 1 + i * .06 }), i * 90); await wait(sp.beat * 1.6); }
  else if (scats === 2 && round.mode !== 'BAILOUT') { Board.mark(SCAT, 'miss'); Sfx.play('nearMiss', { gain: .6 }); trace('nearMiss', 'buttons'); if (!tk && !s.total) { Ticker.flash('ONE BUTTON SHORT', 'short'); trace('tease', 'one button short'); } await wait(sp.beat * .7); }
  if (tk && !tkWon && s.kind !== 'max') { Ticker.miss(tk); Board.mark(tk.symbol, 'miss'); Sfx.play('nearMiss'); trace('nearMiss', 'ticker ' + symName(tk.symbol) + ' x' + tk.mult); await wait(sp.beat * 1.1); }
  const tier = s.pay >= LOUD_H && s.kind !== 'max', price0 = (MODE[round.mode] || {}).cost || 1;
  // Phase F 5: the room answers the spin (display only). Phase L: a run of dead spins is answered more: S.dead counts the spins in a row
  // that paid nothing, he stirs in his sleep more often the longer the run (40% on the first, always from the fourth), and the tape runs on longer.
  if (!s.total) { S.dead = (S.dead || 0) + 1; Room.dead(!tk && $('ticker').className === '', S.dead); if (price0 === 1 && Mascot.fidget(Math.min(1, .2 + .2 * S.dead))) trace('deadStir', S.dead); } else { S.dead = 0; Room.won(); }
  if (tkWon && s.kind !== 'max') Ticker.paid(tk, s.lines.filter(l => l.symbol === tk.symbol).reduce((a, l) => a + l.pay, 0));
  // a buy that paid less than its price gets no party: the amount counts up plainly, no tier name, no rays, no loot
  const price = (MODE[round.mode] || {}).cost || 1, dry = price > 1 && !round.ev.bonus && s.total < price * 100;
  await showWin(s, C, tier);
  if (tier) { $('well').classList.add('counting');   // the line's own plate would give the total away under a card that is still counting
    await showCard({ kind: 'tier', cls: 'tier' + (dry ? ' dry' : ''), top: dry ? `PAID ON A ${fmtPlain(price)}x BUY` : tkWon ? `${symName(tk.symbol)} x${tk.mult}` : 'BIG WIN', count: { to: C.M(s.total), h: dry ? 0 : s.total, bet: C.bet }, tap: !round.ev.bonus, ms: sp.card * .8 });
    $('well').classList.remove('counting'); }
}

// a retrigger: the PH buttons flash, a banner slams across the well, the spin counter climbs
async function retrigger(n, sp, note) { Board.mark(SCAT, 'pulse'); Board.banner(`+${n} SPINS`, 'gold'); Sfx.play('tier2'); if (!FAST && !Time.ff) { Board.shake(); SymFx.burst(Board.cw * 2.5, Board.ch * 2, 26, 'gold', 1.2); } Bonus.set({ note }); await wait(sp.beat * 2.6); Board.banner(null); }

// ---- bonus 1, On The Rocks: sticky multiplier glasses on ice. One cube melts in every glass after each spin ----
async function rocksBonus(steps, C) {
  const HEAD = !!(GAME.cal.rocks.nat.open && GAME.cal.rocks.nat.open.p >= 1);
  let last = null, of = steps.length ? steps[0].of - (steps[0].retrigger ? GAME.cal.rocks.nat.retSpins : 0) : 0, melted = [], i = 0;
  for (const s of steps) {
    C.gate(1 + i); const sp = spd(), snd = reelSounds(null); beatStart(); last = s; Board.clearWins(); $('roWin').classList.remove('hit');   // Phase K: every free spin starts at the chosen speed
    // what the last spin left on the board must be what this spin starts with
    if (JSON.stringify(melted) !== JSON.stringify(s.carried)) mismatch('glasses carried', { spin: s.spin });
    Board.setGlasses(s.carried);
    Bonus.set({ lab1: s.extra ? 'EXTRA SPIN' : 'SPIN', val1: s.extra ? String(s.spin) : `${s.spin} OF ${Math.max(of, s.spin)}`, total: C.M(s.total - s.pay), lab3: 'GLASSES', val3: String(s.carried.length), glasses: s.carried, note: s.extra ? 'The round keeps spinning until it has paid its price back.' : '' });
    // Math v4c: a spun-in round (no rich or lean draw in its record) opens with one glass on the board. The book has it first in
    // `landed` of free spin 1. It gets its own beat before the reels of spin 1 run, so it reads as the head start it is and not as
    // a glass that was simply there. A bought round plays as before: its opening glasses land with the throw, after the reels.
    const opener = i === 0 && s.spin === 1 && s.rich === undefined && HEAD && s.landed.length ? s.landed[0] : null, have0 = [];
    if (opener) {
      have0.push({ reel: opener.reel, row: opener.row, value: opener.value, ice: GAME.cal.rocks.nat.ice }); trace('rocksHeadStart', opener);
      Board.banner('HEAD START', 'gold'); Bonus.set({ note: 'A spun-in round opens with one whisky glass on the board.' }); await wait(sp.beat * 1.5); Board.banner(null);
      Board.setGlasses(have0); Sfx.play('glassLand', { rate: opener.value >= 25 ? .8 : 1 });
      if (!Time.ff && !FAST) { setTimeout(() => SymFx.burst(...SymFx.cell(opener.reel, opener.row), opener.value >= 25 ? 26 : 14, 'ice', 1.1), 240); if (opener.value >= 25) Board.shake(); }
      Bonus.set({ val3: '1', glasses: have0, note: opener.value > 1 ? `Head start: a x${opener.value} glass on ${GAME.cal.rocks.nat.ice} ice cubes.` : `Head start: a plain glass on ${GAME.cal.rocks.nat.ice} ice cubes.` }); await wait(sp.beat * 2.4);
    }
    beatStart(); await Board.spin(s.grid, sp, { scat: 'three', onSlow: snd.onSlow, onStop: snd.onStop }); snd.stopRiser(); beatStart();   // a skip landed these reels: the glasses, the win and the melt still play
    if (s.landed.length > have0.length) {   // he flicks new glasses onto the board, one at a time, each with full ice
      const have = s.carried.concat(have0);
      for (const g of s.landed.slice(have0.length)) { have.push({ reel: g.reel, row: g.row, value: g.value, ice: GAME.cal.rocks.nat.ice }); Board.setGlasses(have); Sfx.play('glassLand', { rate: g.value >= 25 ? .8 : 1 });
        if (!Time.ff && !FAST) { setTimeout(() => SymFx.burst(...SymFx.cell(g.reel, g.row), g.value >= 25 ? 22 : 8, 'ice', 1), 240); if (g.value >= 25) Board.shake(); }
        Bonus.set({ val3: String(have.length), glasses: have, note: g.value > 1 ? `A x${g.value} glass lands.` : 'A plain glass lands.' }); await wait(sp.beat * 1.3); }
    }
    if (s.retrigger) await retrigger(GAME.cal.rocks.nat.retSpins, sp, `3 Penthouse buttons: +${GAME.cal.rocks.nat.retSpins} spins and every glass is topped up to 3 ice cubes.`);
    of = s.of; Board.setGlasses(s.glasses);
    Bonus.set({ val1: s.extra ? String(s.spin) : `${s.spin} OF ${s.of}`, val3: String(s.glasses.length), glasses: s.glasses, left: s.of - s.spin });
    C.spins++; if (s.pay > C.best) C.best = s.pay;
    beatStart(); Bonus.set({ total: C.M(s.total) }); await showWin(s, C); beatStart();
    C.done(1 + i++); if (!s.lines.length && !s.glasses.length) await wait(sp.beat * .7);   // Phase K: a dead free spin still gets a breath before the next one
    if (s.total >= CAP_H) break;
    // after the spin pays, every glass loses one ice cube; a glass with none left is cleared
    melted = s.glasses.map(g => Object.assign({}, g, { ice: g.ice - 1 })).filter(g => g.ice > 0);
    if (s.glasses.length) { const lastCube = melted.some(g => g.ice === 1), gone = melted.length < s.glasses.length;
      Board.clearWins(); Board.setGlasses(melted); Sfx.play(lastCube ? 'lastIce' : 'iceMelt');
      Bonus.set({ val3: String(melted.length), glasses: melted, note: gone ? 'A glass ran out of ice and is cleared.' : lastCube ? 'One ice cube melts in every glass. A glass is on its last cube.' : 'One ice cube melts in every glass.' }); await wait(sp.beat * (lastCube ? 1.7 : 1.2)); }
  }
  return last;
}

// ---- bonus 2, Hostile Takeover: contracts strike the cheapest symbol off the reels and off the list. Then sealed deals ----
async function takeoverBonus(steps, C) {
  let last = null, struck = steps.length && steps[0].opened ? steps[0].opened : 0, of = steps.length ? steps[0].of - (steps[0].retrigger ? GAME.cal.takeover.retSpins : 0) : 0, glasses = [], i = 0;
  Bonus.strikes(struck);
  for (const s of steps) {
    C.gate(1 + i); const sp = spd(), snd = reelSounds(null), show = !Time.ff && !FAST; beatStart(); last = s; Board.clearWins(); $('roWin').classList.remove('hit');
    Bonus.set({ lab1: s.extra ? 'EXTRA SPIN' : 'SPIN', val1: s.extra ? String(s.spin) : `${s.spin} OF ${Math.max(of, s.spin)}`, total: C.M(s.total - s.pay), lab3: 'STRUCK', val3: `${struck} OF 7`, note: s.extra ? 'The round keeps spinning until it has paid its price back.' : '' });
    await Board.spin(s.landedGrid || s.grid, sp, { scat: 'three', onSlow: snd.onSlow, onStop: snd.onStop }); snd.stopRiser(); beatStart();   // a skip landed these reels: the contracts and their strikes still play
    if (s.retrigger) await retrigger(GAME.cal.takeover.retSpins, sp, `3 Penthouse buttons: +${GAME.cal.takeover.retSpins} spins.`);
    of = s.of; Bonus.set({ val1: s.extra ? String(s.spin) : `${s.spin} OF ${s.of}`, left: s.of - s.spin });
    if (s.contracts) {
      if (!s.landedGrid) mismatch('contracts without a landed board', { spin: s.spin });
      const cs = Board.mark(CONTRACT, 'slam', 170); if (show) cs.forEach((c, j) => setTimeout(() => { Sfx.play('contract'); Board.shake(); SymFx.burst(...SymFx.cell(c[0], c[1]), 10, 'red', .9); }, j * 170 + 230)); await wait(sp.beat * 1.3 + cs.length * 120);
      for (const k of s.struckNow) { beatStart(); struck++; const hit = Board.mark(k, 'struck', 45); Sfx.play('strike'); if (show) hit.slice(0, 8).forEach(c => SymFx.burst(...SymFx.cell(c[0], c[1]), 5, 'red', .7)); Bonus.strikes(struck, k); Bonus.set({ val3: `${struck} OF 7`, note: `${symName(k)} is bought out and leaves the reels.` }); await wait(sp.beat * 1.5); }
      if (s.landedGrid) { Board.swap(s.grid); await wait(sp.beat); }
    }
    if (struck !== s.struck) mismatch('strike count', { spin: s.spin, struck, book: s.struck });
    beatStart();
    if (s.deals && s.deals.length) for (const d of s.deals) {   // a sealed deal: a contract with nothing left to strike turns into a glass that stays
      glasses = glasses.concat([{ reel: d.reel, row: d.row, value: d.value }]); Board.banner('SEALED DEAL', 'seal'); Sfx.play('stamp'); Sfx.play('tier1', { rate: 1.2, gain: .8 }); if (show) Board.shake('shakebig');
      await wait(sp.beat * .9); Board.setGlasses(glasses); Sfx.play('glassLand', { rate: .8 }); if (show) SymFx.burst(...SymFx.cell(d.reel, d.row), 26, 'gold', 1.2);
      Bonus.set({ note: `Sealed deal: a x${d.value} glass that stays for the rest of the bonus.` }); await wait(sp.beat * 1.8); Board.banner(null);
    }
    if (s.glasses) { glasses = s.glasses.map(g => ({ reel: g.reel, row: g.row, value: g.value })); Board.setGlasses(glasses); }
    C.spins++; if (s.pay > C.best) C.best = s.pay;
    beatStart(); Bonus.set({ total: C.M(s.total) }); await showWin(s, C);
    C.done(1 + i++); if (!s.lines.length && !s.contracts) await wait(sp.beat * .7);   // Phase K: a breath after a dead free spin
    if (s.total >= CAP_H) break;
  }
  return last;
}

// ---- bonus 3, Compound Interest: hold and respin. Every respin each cheque climbs one rung of the ladder ----
async function compoundBonus(steps, C) {
  const start = steps[0]; let last = start, lives = start.lives, i = 1; const sp0 = spd();
  C.gate(1); Board.clearWins(); Board.hold = true; Board.setCheques(start.cheques); if (!Time.ff && !FAST) start.cheques.forEach((c, j) => setTimeout(() => Sfx.play('chequeLand'), j * 70));
  const biggest = list => list.reduce((m, c) => Math.max(m, c.amount * c.mult), 0), topRung = list => list.reduce((m, c) => Math.max(m, LADDER.indexOf(c.mult)), 0);
  const show = (s, note) => Bonus.set({ lab1: 'LIVES', val1: String(lives), lives, total: C.M(s.total), lab3: 'CHEQUES', val3: `${s.cheques.length} OF ${R * H}`, note, rung: topRung(s.cheques) });
  S.win = C.M(start.total); UI.draw(); show(start, 'The Penthouse buttons turn into the first cheques.'); await wait(sp0.beat * 2.2); C.done(1);
  for (const s of steps.slice(1)) {
    C.gate(1 + i); const sp = spd(), empty = R * H - last.cheques.length, tense = empty <= 4 || lives === 1, fx = !Time.ff && !FAST; beatStart();   // Phase K: every respin starts at the chosen speed
    Bonus.set({ note: `Respin ${s.respin}.` }); $('well').classList.add('respin'); $('well').classList.toggle('tension', tense && fx); let stopR = null; if (tense) { Sfx.play('heart'); stopR = Sfx.play('riser', { dur: sp.beat * 1.5 / 1000, note: 4 }); }
    // ONE LIFE LEFT: a slow beat and a clear call before the cells spin
    const lastLife = lives === 1; $('well').classList.toggle('lastlife', lastLife);
    if (lastLife && fx) { Ticker.flash('LAST LIFE', 'red'); await wait(sp.beat * 2.4); } else await wait(sp.beat * .5);
    // THE RESPIN (Phase E): every cell that holds no form spins its own strip and they stop one after another, in reading order.
    // What a cell stops on is the book's result for that cell and nothing else: a form if the step landed one there, else nothing.
    { const taken = new Set(last.cheques.map(c => cellKey(c.reel, c.row))), cells = [];
      for (let h = 0; h < H; h++) for (let r = 0; r < R; r++) if (!taken.has(cellKey(r, h))) cells.push({ reel: r, row: h, land: s.landed.some(c => c.reel === r && c.row === h) ? s.cheques.find(c => c.reel === r && c.row === h) : null });
      if (cells.filter(c => c.land).length !== s.landed.length) mismatch('a landed form has no place', { respin: s.respin });
      const spin = await Board.spinForms(cells, { lastLife, seed: (s.total | 0) + s.respin * 7919 + cells.length * 31,
        onLand: c => { if (fx) { Sfx.play('chequeLand'); SymFx.burst(...SymFx.cell(c.reel, c.row), 8, 'gold', .8); } },
        onBait: (c, kind) => { Sfx.play('formTease', { note: kind === 'diamond' ? 14 : 11 }); trace('formTease', { reel: c.reel, row: c.row, kind }); } });
      trace('formsSpin', { respin: s.respin, cells: cells.length, landed: s.landed.length, baits: spin.baits, lastLife }); }
    beatStart();   // a skip landed these cells: the life lost, the climb and the count still play
    if (stopR) stopR(); $('well').classList.remove('respin', 'tension', 'lastlife'); if (lastLife) Ticker.label(BONUS_NAMES[3]);
    const lost = s.lives < lives && !s.landed.length, ups = last.cheques.length; last = s; lives = s.lives; Board.setCheques(s.cheques, true); Board.clearForms();
    if (fx) { const n = Math.min(ups, 10), top = topRung(s.cheques); for (let j = 0; j < n; j++) setTimeout(() => Sfx.play('rung', { note: Math.max(0, Math.min(14, top - n + j + 2)) }), j * 55); }
    C.spins++; C.best = Math.max(C.best, biggest(s.cheques));
    // the news goes on the plaque and the well gets an edge: no banner may lie across the cheques
    const news = (text, cls) => { Ticker.flash(text, cls); const w = $('well'); w.classList.remove('edge-red', 'edge-gold'); void w.offsetWidth; w.classList.add('edge-' + cls); };
    if (s.full) { news('FULL BOARD', 'gold'); Sfx.play('tier4'); if (fx) Board.shake('shakebig'); } else if (lost) { news(s.lives ? 'LIFE LOST' : 'OUT OF LIVES', 'red'); Sfx.play('lifeLost'); }
    show(s, s.full ? 'A full board.' : s.landed.length ? `${s.landed.length === 1 ? 'A new cheque lands' : s.landed.length + ' new cheques land'}. Lives back to ${s.lives}. Every older cheque climbs one rung.` : `No new cheque: one life lost. Every cheque climbs one rung.`);
    await countWin(C.M(s.total), sp.beat);
    // the cheques on screen must add up to the step's total (a full board pays the max win instead)
    if (!s.full) { const sum = Math.min(CAP_H, s.cheques.reduce((a, c) => a + c.amount * c.mult, 0) + C.start); if (sum !== s.total) mismatch('cheques do not add up', { respin: s.respin, sum, total: s.total }); }
    await wait(sp.beat * (s.full || lost ? 1.8 : 1)); if (s.full || lost) { Ticker.label(BONUS_NAMES[3]); $('well').classList.remove('edge-red', 'edge-gold'); } C.done(1 + i++);
  }
  // THE END (Phase E): the round does not just stop. Every form is counted in, one after another, lowest first, then the board holds.
  beatStart();
  if (!Time.ff && !FAST && last.cheques.length && !last.full) {
    const sp = spd(), list = last.cheques.slice().sort((a, b) => a.amount * a.mult - b.amount * b.mult), gap = Math.max(40, Math.min(170, sp.beat * 4.5 / list.length));
    Bonus.set({ note: 'The forms are cashed.' }); Ticker.flash('CASHING IN', 'gold');
    for (let j = 0; j < list.length; j++) { const c = list[j], e = document.querySelector(`#fx > .chq[data-reel="${c.reel}"][data-row="${c.row}"]`); if (e) { const old = e.querySelector('.fs s'); if (old) old.remove(); e.classList.add('tally'); }
      Sfx.play('rung', { note: Math.min(14, 2 + Math.round(12 * j / Math.max(1, list.length - 1))) }); await wait(gap); }   /* a skip runs the rest of the tally at eight times the speed: every form is still counted in */
    await wait(sp.beat * 2); Ticker.label(BONUS_NAMES[3]);
  }
  return last;
}

// Blind Trust: a sealed envelope. It shakes, the seal breaks, the flap lifts and the bonus inside is named.
const ENVELOPE = '<div class="env"><i class="env-back"></i><div class="env-letter"><span></span></div><i class="env-front"></i><i class="env-flap"></i><i class="env-seal"></i></div>';
const bonusArt = t => BONUS_ART[t] === 'cheque' ? '<i class="mini-chq"><u>x250</u></i>' : BONUS_ART[t] === WILD ? glassHtml(3) /* Phase L: On The Rocks shows the painted glass on ice, as on the reels (it was the flat neat glass) */ : symImg(BONUS_ART[t]);
async function envelopeReveal(card, t) {
  card.querySelector('.env-letter span').innerHTML = bonusArt(t); if (FAST) { card.classList.add('opened', 'named'); return; }
  const sp = spd(), stop = Sfx.play('riser', { dur: sp.beat * 3.4 / 1000, note: 3 });
  card.classList.add('shaking'); await wait(sp.beat * 3.2); stop(); Sfx.play('envelope'); card.classList.remove('shaking'); card.classList.add('opened'); await wait(sp.beat * 1.4);
  Sfx.play('bonusTrigger'); CardFx.burst(30); card.classList.add('named'); trace('envelope', BONUS_NAMES[t]);
}
// Bank Bailout: the vault. A drum roll, three lamps come on one by one, then the verdict is stamped. All three outcomes get the same wait.
const VAULT = () => `<div class="vault"><img alt="" draggable="false" src="${artUrl('egg_safe')}"><i class="lamps"><u></u><u></u><u></u></i><b class="verdict"></b></div>`;
async function vaultReveal(card, verdict, cls) {
  const v = card.querySelector('.verdict'); v.textContent = verdict; if (FAST) { card.classList.add('stamped', cls); return; }
  const sp = spd(), lamps = card.querySelectorAll('.lamps u'); Sfx.play('bailout'); card.classList.add('shaking');
  for (let i = 0; i < 3; i++) { await wait(sp.beat * (1.1 + i * .35)); lamps[i].classList.add('on'); Sfx.play('heart', { gain: .8 + i * .2 }); }
  await wait(sp.beat * 1.5); card.classList.remove('shaking'); card.classList.add('stamped', cls); Sfx.play('stamp'); trace('vault', verdict);
  if (cls === 'no') Sfx.play('brick'); else { Sfx.play('vault'); CardFx.burst(40); }
  await wait(sp.beat * 1.2);
}

// ---- one whole round. from: the step to pick the round up at (a resumed round): everything before it is set, not shown ----
async function playRound(round, from) {
  const ev = round.ev, steps = ev.steps, s0 = steps[0], bet = round.amount, M = h => Math.round(h * bet / 100);
  from = Math.max(0, Math.min(steps.length - 1, from | 0)); if (!ev.bonus) from = 0;
  const C = { M, bet, spins: 0, best: 0, start: s0.total || 0, from,
    gate(i) { if (Time.ff && i >= from) { Time.ff = false; trace('resumedAt', i); } },
    done(i) { S.step = i + 1; if (!Time.ff && round.active && ev.bonus && Server.event) Server.event(String(i + 1)).catch(e => trace('eventFailed', e.code || String(e))); } };
  Board.money = h => fmtMoney(M(h)); Rotate.done();
  Time.slam = false; Time.guard = 0; Time.ff = from > 0; S.step = 0; S.win = 0; $('roWin').classList.remove('hit'); Board.clearWins(); Board.resetFx(); SymFx.clear(); Bonus.hide(); UI.draw();
  setMascotState('idle'); trace('round', { mode: round.mode, branch: ev.branch, bonus: ev.bonus, steps: steps.length, from });
  const bail = round.mode === 'BAILOUT', blind = round.mode === 'BLIND';
  if (Time.ff) { Board.show(s0.grid); Ticker.idle(); } else { await baseStep(s0, C, round); C.done(0); }
  let last = s0;
  // max win: he wakes and stays awake until the card closes, then he goes back to sleep
  // He is the star of it: the board holds, he wakes in full light BEFORE the card comes in (a beat a tap shortens), and the card has
  // a hole of light around him (Star), so nothing of the card dims or covers him while it is up.
  const maxCard = note => maxMoment(note, M(CAP_H));
  if (s0.kind === 'max') {
    if (bail) await showCard({ kind: 'vault', cls: 'vaultc star', top: 'BANK BAILOUT', art: VAULT(), pre: c => { Star.place(); return vaultReveal(c, 'PAID IN FULL', 'yes'); }, ms: 500 });
    await maxCard('The executive wakes. A full board and the Ticker on ' + symName(0) + ' x250.');
  } else if (s0.kind === 'bait') {
    await showCard({ kind: 'bait', cls: 'vaultc star', top: 'BANK BAILOUT', name: 'NO BAILOUT', art: VAULT(), pay: 0, payLab: 'PAYS', note: 'Two Penthouse buttons and no more. The bank says no. This one pays nothing.', pre: c => { Star.place(); return vaultReveal(c, 'DECLINED', 'no'); }, ms: spd().card * 1.2 });
  } else if (ev.bonus) {
    const t = ev.bonus, name = BONUS_NAMES[t], rest = steps.slice(1);
    const dress = () => { Ticker.label(name); Bonus.show(t, name); Board.clearWins(); Board.unmark('named'); Board.unmark('miss'); if (t === 3) { Board.hold = true; Board.drawFx(); } };
    Auto.stop(); Hold.up(); S.inBonus = true; UI.draw();   // Phase K: hold-to-spin never drives a bonus Sfx.music(t === 3 ? 'musicCompound' : 'musicBonus');
    if (from > 0) { dress(); Time.ff = false; await showCard({ kind: 'resume', cls: 'intro', top: 'YOUR ROUND GOES ON', name, art: `<span class="c-big">${bonusArt(t)}</span>`, note: 'This bonus was open when the game closed. It picks up where it was.', tap: true }); Time.ff = true; }
    else {
      if (bail) await showCard({ kind: 'vault', cls: 'vaultc star', top: 'BANK BAILOUT', art: VAULT(), pre: c => { Star.place(); return vaultReveal(c, 'APPROVED', 'yes'); }, ms: 500 });
      await showCard({ kind: 'intro' + t, cls: 'intro star' + (blind ? ' blind' : ''), top: blind ? 'BLIND TRUST OPENS' : bail ? 'BAILOUT APPROVED' : `${t + 2} PENTHOUSE BUTTONS`, name, note: BONUS_NOTE[t], sub: 'WINS UP TO ' + fmtX(GAME.cap), tap: true, btn: 'TAP TO START',
        art: blind ? ENVELOPE : `<span class="c-ph">${symImg(SCAT).repeat(t + 2)}</span><span class="c-big">${bonusArt(t)}</span>`, sound: blind ? null : 'bonusTrigger', burst: blind ? 0 : 24,
        pre: blind ? c => { Star.place(); return envelopeReveal(c, t); } : null, cover: async () => dress() });
    }
    last = t === 1 ? await rocksBonus(rest, C) : t === 2 ? await takeoverBonus(rest, C) : await compoundBonus(rest, C);
    Time.ff = false; Time.slam = false;
    if (!last) { last = s0; mismatch('a bonus with no steps', {}); }
    if (last.total >= CAP_H) await maxCard(t === 3 && last.full ? 'A full board of cheques.' : 'The round stops the moment it reaches the max win.');
    else if (!(((MODE[round.mode] || {}).cost || 1) > 1 && last.total < MODE[round.mode].cost * 100)) manReact(last.total);   // a bought round under its price gets no grin: he sags when the card is gone
    const sub = t === 3 ? `RESPINS ${C.spins}   BIGGEST CHEQUE ${fmtMoney(M(C.best))}` : `SPINS ${C.spins}   BEST SPIN ${fmtMoney(M(C.best))}`;
    // the total win moment. Under it, while it still covers the screen, the board goes back to the base game: no seam
    // A bought round that paid less than its price: no rays, no loot, no count-up party. A dry beat and the plain amount.
    const price = (MODE[round.mode] || {}).cost || 1, dry = price > 1 && last.total < price * 100; if (dry) trace('dryEnd', { mode: round.mode, price, totalX: last.total / 100 });
    await showCard({ kind: 'end' + t, cls: dry ? 'end dry' : 'end star', top: 'TOTAL WIN', name, tap: true, sub, note: dry ? `The market was closed. This round paid less than the ${fmtPlain(price)}x it cost.` : '', sound: dry ? 'lifeLost' : last.total >= LOUD_H ? null : 'tier1',
      count: dry || last.total >= CAP_H ? null : { to: M(last.total), h: last.total, bet }, pay: M(last.total),
      cover: async () => { Board.clearWins(); Board.resetFx(); SymFx.clear(); Bonus.hide(); Ticker.idle(); S.inBonus = false; Sfx.music('musicBase'); UI.draw(); } });
    // Phase M: the total is banked. One long breath and he sinks deeper into the chair. Not after a round under its price (he sags, below) and not after a max win.
    if (!dry && last.total < CAP_H) setMascotState('bonus_end', MASCOT.HOLD.bonus_end + Mascot.left());
  }
  Time.slam = false; Time.ff = false;
  // the total the screen ended on, against the book and against the server
  const shownH = last.total, shown = M(shownH);
  if (round.finalH != null && round.finalH !== shownH) mismatch('finalWin', { shownH, finalH: round.finalH });
  if (round.payout !== shown) mismatch('payout', { shown, payout: round.payout });
  S.win = round.payout; UI.draw();   // winnings are settled by what the server reported
  { const price = (MODE[round.mode] || {}).cost || 1; if (price > 1 && !ARMABLE.has(round.mode) && shownH < price * 100) setMascotState('brick_react', MASCOT.HOLD.brick_react); }
  S.last = { mode: round.mode, betID: round.betID, shownH, finalH: round.finalH, shown, payout: round.payout, spins: C.spins, bestH: C.best, branch: ev.branch, bonus: ev.bonus, from };
  return S.last;
}

// ---- 80-ui.js
// HUD and panels. The control bar is the approved Gate 4 bar: the arrow slab lowers the bet, a tap on the bet value raises it, the
// spin slab spins (or skips, or stops autoplay), the gold-square button is autoplay, the double-arrow button is the speed.
// The side column: bonus menu, menu and rules, sound, and the bonus readouts. Panels: bonus menu, confirm, autoplay, menu and rules.
// Phase B: the panels wear the frame's stone and gold, the bonus menu shows how much each mode swings, its max win and its RTP,
// the menu has the sound switch with a music and an effects volume and full screen, and Spin or Space held down keeps spinning.
const UI = window.UI = { ready: false, config: null, flags: {} };
const BOLT_OFF = '<svg class="off" viewBox="0 0 20 24"><path d="M12.5 1 3 13.5h5.6L6.4 23 17 9.6h-5.8z" fill="#1b2460" stroke="#05060f" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const BOLT = '<svg viewBox="0 0 20 24"><path d="M12.5 1 3 13.5h5.6L6.4 23 17 9.6h-5.8z" fill="#F2A93B" stroke="#05060f" stroke-width="1.6" stroke-linejoin="round"/></svg>';

// Autoplay, as in the shell we took: pick 10, 25, 50 or 100 spins. It stops when a bonus starts, when Spin is pressed,
// when the balance runs low and on any error. It plays the base spin, or Insider Tip while that is switched on.
// the pause before autoplay or a held Spin starts the next round. Phase M: at normal speed it also waits for the man's move to end
// (win_small is 1.5 s, the win hold 1.35 s). In turbo and super turbo nobody waits for him: his move plays on over the next spin.
const nextGap = () => FAST ? 0 : spd().gap + (S.speed === 0 ? Mascot.left() : 0);
const Auto = {
  left: 0,
  start(n) { this.left = n - 1; UI.draw(); startRound(); },
  stop() { if (!this.left) return; this.left = 0; trace('autoStop'); UI.draw(); },
  next() {
    setTimeout(() => {
      if (!this.left || S.busy) return;
      if (UI.priceOf(S.armed || 'BASE') > S.balance) { this.stop(); toast(ERR_TEXT.ERR_IPB); return; }
      this.left--; startRound();
    }, nextGap());
  },
};

// Hold to spin: Spin (or Space) held down for a moment keeps starting rounds until it is let go. A bonus still waits for its taps.
const Hold = {
  on: false, t: 0, ate: false,
  down() { this.ate = false; clearTimeout(this.t); if (STAKE.replay || UI.flags.disabledAutoplay || !UI.config) return;
    // Phase K: a hold never arms inside a bonus (the key reads Skip there), and a bonus trigger lets go of it (Hold.up in the director),
    // so a held key can never drive bonus spins or start a round the moment a bonus ends. The press is still eaten: a long press is no skip.
    this.t = setTimeout(() => { this.ate = true; if (S.inBonus) { trace('holdSpin', 'not in a bonus'); return; } this.on = true; trace('holdSpin', true); if (!S.busy && Auto.left === 0 && !UI.isOpen() && $('fatal').hidden) startRound(); }, 450); },
  up() { clearTimeout(this.t); if (this.on) { this.on = false; trace('holdSpin', false); } },
  next() { setTimeout(() => { if (!this.on || S.busy || S.inBonus || UI.isOpen() || !$('fatal').hidden) return; if (UI.priceOf(S.armed || 'BASE') > S.balance) { this.up(); toast(ERR_TEXT.ERR_IPB); return; } startRound(); }, nextGap()); },
};

// a value that is too long for its column shrinks its own text only
// Phones (two rows): each value has its label beside it, as long as the value still reads at 11 px with the label there.
// If it would not, that one label steps aside and the value takes the whole column, as before.
UI.fit = function (e, txt) {
  const lab = e.previousElementSibling, inl = $('panel').classList.contains('inl'), key = Layout.roFont + (inl ? 'i' : '') + lab.textContent;
  // a count-up changes the text every frame: a value of the same length that had room to spare is not measured again (measuring forces a layout)
  if (e.dataset.f === key && e.dataset.tight !== '1' && e.textContent.length === txt.length) { if (e.textContent !== txt) e.textContent = txt; return; }
  if (e.textContent !== txt || e.dataset.f !== key) {
    e.textContent = txt; e.dataset.f = key; e.style.fontSize = Layout.roFont + 'px'; lab.classList.remove('off'); Paint.now(lab); Paint.now(e);
    const all = e.parentNode.clientWidth - (e.id === 'vBet' ? Layout.betCue || 0 : 0) /* Phase L: the bet well's arrow tab */, w = e.offsetWidth, s = Layout.s || 1; let room = inl ? all - lab.offsetWidth - Layout.roFont * .3 : all;
    if (inl && w > room && Layout.roFont * room / w * s < 11) { lab.classList.add('off'); room = all; }
    e.dataset.tight = w > room * .9 ? '1' : '';   /* close to its column's edge: measured every time */
    if (w > room) e.style.fontSize = Math.floor(Layout.roFont * room / w * 10) / 10 + 'px';
  }
};
UI.priceOf = mode => Math.round(S.bet * MODE[mode].cost);
UI.draw = function (rolling) {
  if (!UI.ready) return;
  UI.fit($('vBal'), stakeBalance(S.balance));
  UI.fit($('vBet'), fmtMoney(S.armed ? UI.priceOf(S.armed) : S.bet));
  UI.fit($('vWin'), rolling ? stakeMoney(S.win, true) : fmtMoney(S.win));
  $('labBet').textContent = S.armed ? 'PRICE' : 'BET';
  $('bolts').innerHTML = BOLT.repeat(S.speed); $('bTurbo').dataset.speed = S.speed; $('bTurbo').setAttribute('aria-label', 'Speed: ' + CFG.SPEED[S.speed].name);
  const auto = Auto.left > 0, lock = S.busy || auto;
  $('bAuto').classList.toggle('on', auto); $('autoN').textContent = auto ? Auto.left : ''; $('hud').classList.toggle('busy', S.busy);
  $('bSpin').setAttribute('aria-label', STAKE.replay ? 'Play the replay' : auto ? 'Stop autoplay' : S.busy ? 'Skip' : 'Spin');
  document.body.classList.toggle('busy', lock); document.body.classList.toggle('in-bonus', S.inBonus);
  { const bi = S.levels.indexOf(S.bet); $('bBet').disabled = lock || bi <= 0; $('bBetUp').disabled = lock || bi >= S.levels.length - 1; $('bBuy').disabled = lock; }   // Phase I: minus is dim at the lowest bet, plus at the highest
  const tag = $('modeTag'); tag.hidden = !S.armed; if (S.armed) tag.textContent = `${MODE[S.armed].label.toUpperCase()} ON: ${fmtPlain(MODE[S.armed].cost)}x THE BET EVERY SPIN`;
  { const t = S.sound ? 'SOUND ON' : 'SOUND OFF'; if ($('bSoundT').textContent !== t) $('bSoundT').textContent = t; $('bSound').classList.toggle('off', !S.sound); } $('bSound').setAttribute('aria-pressed', S.sound); $('setSound').setAttribute('aria-checked', S.sound);
};
// one switch for all sound (the side button and the switch in the menu are the same switch)
UI.setSound = function (on) { S.sound = !!on; store.set(SOUND_KEY, S.sound ? '1' : '0'); trace('sound', S.sound); Sfx.levels(); UI.draw(); };
// where a jurisdiction asks for it: time in the session and the net position (wins less what was paid) since the game opened
UI.sess = function () {
  const f = UI.flags || {}, e = $('sess'), t = f.displaySessionTimer, n = f.displayNetPosition; e.hidden = !(t || n) || STAKE.replay; if (e.hidden) return;
  const sec = Math.floor((Date.now() - S.t0) / 1000), p = v => String(v).padStart(2, '0'), parts = [];
  if (t) parts.push(`SESSION ${p(Math.floor(sec / 3600))}:${p(Math.floor(sec / 60) % 60)}:${p(sec % 60)}`);
  if (n) parts.push('NET ' + (S.net < 0 ? '-' : '') + fmtMoney(Math.abs(S.net)));
  const txt = parts.join('   '); if (e.textContent !== txt) e.textContent = txt;
};
UI.bet = function (d) {
  if (S.busy || Auto.left > 0 || STAKE.replay) return; const L = S.levels, n = L.length; if (!n) return;
  // Phase I: the keys stop at the ends. Up to here plus at the top bet wrapped round to the lowest bet, and minus at the lowest to the top.
  const i = Math.max(0, L.indexOf(S.bet)), j = Math.max(0, Math.min(n - 1, i + d)); if (j === i) return;
  S.bet = L[j]; UI.draw(); UI.syncPanels();
};
// the list of bets (Phase G): a tap on the bet plate. On a phone it is the only way to change the bet from the bar.
UI.openBet = function () { if (S.busy || Auto.left > 0 || STAKE.replay || !S.levels.length) return; UI.renderBet(); UI.open('modalBet'); };
UI.renderBet = function () { $('betBal').textContent = stakeBalance(S.balance); $('betPick').innerHTML = S.levels.map((v, i) => `<button class="chunk${v === S.bet ? ' go' : ''}" data-bet="${i}" aria-pressed="${v === S.bet}">${esc(fmtMoney(v))}</button>`).join(''); };
UI.setSpeed = function (v) { S.speed = v; if (UI.flags.disabledTurbo) S.speed = 0; else if (UI.flags.disabledSuperTurbo && S.speed > 1) S.speed = 0; store.set(SPEED_KEY, S.speed); UI.draw(); UI.speedLabel(); };
// Phase K: the speed says its name when the key is tapped, and once on load when a visit starts faster than normal
const SPEED_LABEL = ['NORMAL SPEED', 'TURBO', 'SUPER TURBO'];
UI.speedLabel = function () { const e = $('speedTag'); if (!e) return; e.textContent = SPEED_LABEL[S.speed]; e.dataset.speed = S.speed; e.hidden = false; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); trace('speedLabel', SPEED_LABEL[S.speed]); clearTimeout(UI.speedT); UI.speedT = setTimeout(() => { e.classList.remove('on'); e.hidden = true; }, 1700); };

// ---- panels ----
UI.open = function (id) { UI.closeAll(); UI.zoom(); $(id).classList.add('on'); trace('open', id); };
UI.closeAll = function () { document.querySelectorAll('.modal.on').forEach(m => m.classList.remove('on')); };
UI.isOpen = () => !!document.querySelector('.modal.on');
UI.openBuy = function () {
  if (S.busy || Auto.left > 0 || STAKE.replay || UI.flags.disabledBuyFeature) return;
  UI.buyOpen = null; UI.renderBuy(); UI.open('modalBuy'); UI.fitBuy();
};
// a picture for every mode in the bonus menu (Phase E): a symbol of the game that stands for it
const BUY_PIC = { TIP: 'sym6', BULL: 'sym0', ROCKS: 'sym8', BLIND: 'sym9', TAKEOVER: 'sym10', COMPOUND: 'form_gold', BAILOUT: 'egg_safe' };
// Phase F: one card a mode. Its name on a painted plate, a picture, one short line, the price and the button. The long text, the swing
// scale, max win and RTP are behind the card's i (UI.buyOpen: the mode whose details are open). No card is ever cut by the window: the
// list is fitted to the room (UI.fitBuy) and where it must scroll it moves a whole row at a time.
UI.renderBuy = function () {
  $('buyBet').textContent = fmtMoney(S.bet); $('buyBal').textContent = stakeBalance(S.balance);
  $('buyList').innerHTML = BUY_ORDER.map(k => { const m = MODE[k], on = S.armed === k, price = UI.priceOf(k), poor = price > S.balance && !on, open = UI.buyOpen === k;
    const v = CFG.VOL[k] || 3, stay = ARMABLE.has(k);
    // a mode that stays on is a switch, not a buy: it says so, and it shows whether it is on
    const btn = stay ? `<button class="switch lab" role="switch" aria-checked="${on}" data-buy="${k}"${poor ? ' disabled' : ''}><i></i><span>${on ? 'ON' : 'OFF'}</span></button>` : `<button class="chunk go" data-buy="${k}"${poor ? ' disabled' : ''}>Buy</button>`;
    return `<div class="buy${on ? ' on' : ''}${stay ? ' stay' : ''}${open ? ' open' : ''}${poor ? ' poor' : ''}" data-mode="${k}"><div class="b-plate"><div class="b-name">${esc(m.label)}</div></div>
      ${k === 'ROCKS' ? `<span class="b-pic b-glass">${glassHtml(3)}</span>` /* Phase L: the painted glass of the bonus itself, on ice (it was the flat neat glass) */ : BUY_PIC[k] && ART[BUY_PIC[k]] ? `<img class="b-pic" alt="" draggable="false" src="${artUrl(BUY_PIC[k])}">` : '<i class="b-pic"></i>'}
      <div class="b-line">${esc(poor ? 'Not enough balance for this bet.' : buyLine(k))}</div>
      <div class="b-mini"><span>MAX <b>${fmtX(m.maxWin)}</b></span><span class="b-vol" role="img" aria-label="Swing ${v} of 5"><span>SWING</span>${BOLT.repeat(v)}${BOLT_OFF.repeat(5 - v)}</span></div>
      <div class="b-foot"><div class="b-price"><b>${esc(fmtMoney(price))}</b><span>${fmtPlain(m.cost)}x<i> ${stay ? 'a spin' : 'the bet'}</i></span></div>${btn}</div>${poor ? '<div class="b-poor" hidden>Not enough balance for this bet.</div>' : ''}
      <button class="b-info" data-info="${k}" aria-label="Details: ${esc(m.label)}" aria-expanded="${open}"><span>${open ? 'x' : 'i'}</span></button>
      <div class="b-more"><div class="b-what">${esc(buyText(k))}</div>${stay ? `<div class="b-stay">${on ? 'ON. STAYS ON UNTIL YOU SWITCH IT OFF' : 'A SWITCH. STAYS ON UNTIL YOU SWITCH IT OFF'}</div>` : ''}
        <div class="b-vol" role="img" aria-label="Swing ${v} of 5" data-vol="${v}"><span>SWING</span>${BOLT.repeat(v)}${BOLT_OFF.repeat(5 - v)}</div>
        <div class="b-stats"><span>MAX WIN <b>${fmtX(m.maxWin)}</b></span><span>RTP <b>${(m.rtp * 100).toFixed(2)}%</b></span></div></div></div>`; }).join('');
  UI.fitBuy();
};
// The list fitted to the window. Columns from its width, then the row height: all rows on screen where they fit, else as many whole rows
// as fit, each exactly a share of the room, and the list scrolls row by row (CSS scroll snap). Then every name is set on its plate.
const BUYFIT = { minW: [158, 132], minH: [150, 112], maxH: 230, gap: [8, 6], cols: 4, shortH: 460, statsH: 205 };   // statsH: a card this high or higher shows max win and swing on its face (Phase L)
// Phase L: every panel grows with a big window. One factor (--mz) for all sheets: 1 up to 1280 by 720, then with the window, to 1.75.
// The sheet is laid out at its own size and drawn bigger (CSS transform), so every text and key grows by the same factor.
UI.zoom = function () { const z = Math.max(1, Math.min(1.75, innerWidth / 1280, innerHeight / 720)); if (UI.mz !== z) { UI.mz = z; document.documentElement.style.setProperty('--mz', z.toFixed(4)); } return z; };
UI.fitBuy = function () { const list = $('buyList'), n = list.children.length; if (!n || !$('modalBuy').classList.contains('on')) return;
  const z = UI.zoom(), vh = innerHeight / z, B = BUYFIT, sh = vh < B.shortH ? 1 : 0, gap = B.gap[sh], sheet = list.closest('.sheet'), cs = getComputedStyle(sheet), ms = getComputedStyle($('modalBuy'));
  list.style.height = ''; const W = list.clientWidth, cols = Math.max(1, Math.min(B.cols, Math.floor((W + gap) / (B.minW[sh] + gap)))), rows = Math.ceil(n / cols);
  const avail = Math.max(B.minH[1], vh - (parseFloat(ms.paddingTop) + parseFloat(ms.paddingBottom) + (list.getBoundingClientRect().top - sheet.getBoundingClientRect().top)) / z - parseFloat(cs.paddingBottom) - parseFloat(cs.borderBottomWidth) - 4);   // the room under the head when the sheet is as tall as the window lets it be (in the sheet's own px)
  let h; if (rows * B.minH[sh] + (rows - 1) * gap <= avail) h = Math.min(B.maxH, (avail - (rows - 1) * gap) / rows);
  else { const vis = Math.max(1, Math.floor((avail + gap) / (B.minH[sh] + gap))); h = (avail - (vis - 1) * gap) / vis; list.style.height = avail + 'px'; }
  list.style.setProperty('--bcols', cols); list.style.setProperty('--bh', Math.floor(h) + 'px'); list.style.setProperty('--bgap', gap + 'px'); list.classList.toggle('low', !!sh || h < 156); list.classList.toggle('narrow', (W - (cols - 1) * gap) / cols < 182); list.classList.toggle('stats', !sh && h >= B.statsH); list.classList.toggle('slim', (W - (cols - 1) * gap) / cols < 216);
  for (const c of list.children) { const e = c.querySelector('.b-name'), label = MODE[c.dataset.mode].label; Letters.clear(e); Letters.set(e, label, { room: e.parentElement.clientWidth - 9, k: .74, min: 8.05, plain: label }); }
};
addEventListener('resize', () => setTimeout(() => { UI.zoom(); UI.fitBuy(); }, 120));

let confirmMode = null;
UI.openConfirm = function (k) {
  if (S.armed === k) { S.armed = null; UI.draw(); UI.renderBuy(); toast(`${MODE[k].label} is off.`, 1800); return; }   // switching off asks nothing
  confirmMode = k; UI.renderConfirm(); UI.open('modalConfirm');
};
UI.renderConfirm = function () {
  const k = confirmMode; if (!k) return; const m = MODE[k], price = UI.priceOf(k), arm = ARMABLE.has(k), poor = price > S.balance;
  $('cfName').textContent = m.label; $('cfWhat').textContent = buyText(k);
  $('cfBet').textContent = fmtMoney(S.bet); $('cfPrice').textContent = fmtMoney(price); $('cfPriceLab').textContent = arm ? 'PRICE PER SPIN' : 'PRICE';
  $('cfYes').textContent = arm ? 'Switch On' : `Buy for ${fmtMoney(price)}`; $('cfYes').disabled = poor; $('cfWarn').hidden = !poor;
  $('cfDown').disabled = S.levels.indexOf(S.bet) <= 0; $('cfUp').disabled = S.levels.indexOf(S.bet) >= S.levels.length - 1;
};
UI.syncPanels = function () { if ($('modalBuy').classList.contains('on')) UI.renderBuy(); if ($('modalConfirm').classList.contains('on')) UI.renderConfirm(); if ($('modalRules').classList.contains('on')) UI.renderRules(); };
UI.confirmYes = function () {
  const k = confirmMode; if (!k || UI.priceOf(k) > S.balance) return;
  UI.closeAll(); confirmMode = null; setMascotState('buy_react', 1500);
  if (ARMABLE.has(k)) { S.armed = k; UI.draw(); toast(`${MODE[k].label} is on. Every spin now takes ${fmtMoney(UI.priceOf(k))}.`, 2600); return; }   // nothing is taken until Spin
  startRound(k);
};
UI.openAuto = function () {
  if (STAKE.replay || UI.flags.disabledAutoplay) return;
  if (Auto.left > 0) { Auto.stop(); return; }
  if (S.busy) return;
  $('autoCost').textContent = fmtMoney(UI.priceOf(S.armed || 'BASE')); UI.open('modalAuto');
};
UI.renderRules = function () { $('rules').innerHTML = rulesHtml();
  for (const h of $('rules').querySelectorAll('h3')) for (const n of [...h.childNodes]) if (n.nodeType === 3 && n.textContent.trim()) { const s = document.createElement('span'); s.className = 'pt'; s.textContent = n.textContent.trim(); h.replaceChild(s, n); }
  Paint.in($('rules')); $('setMusic').value = Math.round(Sfx.musicVol * 100); $('setSfx').value = Math.round(Sfx.sfxVol * 100);
  $('setFullRow').hidden = !document.fullscreenEnabled || !!UI.flags.disabledFullscreen; $('setFull').setAttribute('aria-checked', !!document.fullscreenElement); };
UI.fullscreen = function () {
  try { const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (p && p.catch) p.catch(e => trace('fullscreenRefused', String(e && e.message || e).slice(0, 80))); }
  catch (e) { trace('fullscreenRefused', String(e && e.message || e).slice(0, 80)); }
};
UI.fatal = function (msg) { $('fatalText').textContent = msg; $('fatal').hidden = false; trace('fatal', msg); };

UI.init = function () {
  $('bSpin').addEventListener('click', () => { if (Hold.ate) { Hold.ate = false; return; } pressSpin(); });
  $('bSpin').addEventListener('pointerdown', () => Hold.down());
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('bSpin').addEventListener(ev, () => Hold.up());
  addEventListener('blur', () => Hold.up()); addEventListener('keyup', e => { if (e.code === 'Space') Hold.up(); });
  $('bBet').addEventListener('click', () => UI.bet(-1));
  $('bBetUp').addEventListener('click', () => UI.bet(1));
  $('roBet').addEventListener('click', () => UI.openBet()); $('roBet').addEventListener('keydown', e => { if (e.code === 'Enter') UI.openBet(); });
  $('betPick').addEventListener('click', e => { const b = e.target.closest('[data-bet]'); if (!b || S.busy || Auto.left > 0) return; S.bet = S.levels[+b.dataset.bet]; UI.closeAll(); UI.draw(); });
  $('bTurbo').addEventListener('click', () => UI.setSpeed((S.speed + 1) % 3));
  $('bAuto').addEventListener('click', () => UI.openAuto());
  $('bBuy').addEventListener('click', () => UI.openBuy());
  $('bInfo').addEventListener('click', () => { UI.renderRules(); UI.open('modalRules'); });
  $('bSound').addEventListener('click', () => UI.setSound(!S.sound)); $('setSound').addEventListener('click', () => UI.setSound(!S.sound));
  $('setMusic').addEventListener('input', e => Sfx.setMusic(+e.target.value / 100)); $('setSfx').addEventListener('input', e => Sfx.setSfx(+e.target.value / 100));
  $('setSfx').addEventListener('change', () => Sfx.play('click')); $('setFull').addEventListener('click', () => UI.fullscreen());
  document.addEventListener('fullscreenchange', () => $('setFull').setAttribute('aria-checked', !!document.fullscreenElement));
  document.addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.id !== 'bSpin') Sfx.play('click'); }, true);
  setInterval(() => UI.sess(), 1000);
  $('buyList').addEventListener('click', e => { const i = e.target.closest('[data-info]'); if (i) { UI.buyOpen = UI.buyOpen === i.dataset.info ? null : i.dataset.info; for (const c of $('buyList').children) { const o = c.dataset.mode === UI.buyOpen, bi = c.querySelector('.b-info'); c.classList.toggle('open', o); bi.setAttribute('aria-expanded', o); bi.firstChild.textContent = o ? 'x' : 'i'; } return; }
    const b = e.target.closest('[data-buy]'); if (b && !b.disabled) UI.openConfirm(b.dataset.buy); });
  $('cfDown').addEventListener('click', () => UI.bet(-1)); $('cfUp').addEventListener('click', () => UI.bet(1));
  $('cfYes').addEventListener('click', () => UI.confirmYes());
  $('autoPick').innerHTML = AUTO_COUNTS.map((n, i) => `<button class="chunk${i ? '' : ' go'}" data-n="${n}">${n}</button>`).join('');
  $('autoPick').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; UI.closeAll(); Auto.start(+b.dataset.n); });
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) UI.closeAll(); else if (e.target.classList && e.target.classList.contains('modal')) UI.closeAll(); });
  // Phase K: a press that began before a card opened never closes it (a finger held on Spin through a bonus trigger, then lifted, landed
  // its click on the intro card that had come up under it)
  { let downAt = 0; addEventListener('pointerdown', () => { downAt = performance.now(); }, true);
    $('card').addEventListener('click', () => { if (downAt < Card.shownAt) { trace('cardTapStale'); return; } cardTap(); }); }
  // Phase K: a touch on the reels is not a skip (on a phone the board is most of the screen and a stray thumb ran whole bonuses short).
  // There the Spin key is the one skip. A mouse click on the reels still skips, as before.
  { let touch = false; $('well').addEventListener('pointerdown', e => { touch = e.pointerType === 'touch' || e.pointerType === 'pen'; });
    $('well').addEventListener('click', () => { if (!S.busy) return; if (touch) { trace('wellTouch'); return; } skip(); }); }
  $('fatalBtn').addEventListener('click', () => location.reload());
  addEventListener('keydown', e => {
    if (e.code === 'Escape') { UI.closeAll(); return; }
    if (e.code !== 'Space' || UI.flags.disabledSpacebar) return;
    const a = document.activeElement; if (a && (/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable)) return;
    e.preventDefault(); if (UI.isOpen() || e.repeat) return; pressSpin(); Hold.down(); Hold.ate = false;
  });
  UI.ready = true; UI.draw();
};

// ---- the bonus readouts in the side column ----
const Bonus = { t: 0 };
Bonus.show = function (t, name) {
  Bonus.t = t; $('bonusBox').hidden = false; Bonus.name = name; Bonus.title(); $('bbNote').textContent = ''; $('bbList').innerHTML = ''; $('bbList').className = 't' + t;
  $('bonusBox').dataset.bonus = t; document.body.dataset.bonus = t;
  if (t === 2) Bonus.strikes(0);
  if (Layout.port) { Layout.apply(); Bonus.title(); }   // tall: the group makes room under the buttons for these readouts
};
// the bonus name in the painted letters, where they are 11.5 px or more on screen; else in the game font. The room behind the board changes with it.
Bonus.title = function () { const e = $('bbName'); if (!Bonus.t) return; Letters.set(e, String(Bonus.name).toUpperCase(), { room: e.clientWidth, k: .78, min: PAINT.MIN_CAP / (Layout.s || 1), plain: Bonus.name });
  const b = $('bgBonus'), k = 'bgBonus' + Bonus.t; if (b && ART[k] && b.dataset.k !== k) { b.dataset.k = k; b.style.backgroundImage = `url(${artUrl(k)})`; } };
addEventListener('resize', () => setTimeout(() => { if (Bonus.t) { Letters.clear($('bbName')); Bonus.title(); } }, 90));
Bonus.hide = function () { const was = Bonus.t; Bonus.t = 0; $('bonusBox').hidden = true; delete document.body.dataset.bonus; if (was && Layout.port) Layout.apply(); };   // tall: the group stands low again
Bonus.set = function (o) {
  if (o.lab1 != null) $('bbLab1').textContent = o.lab1; if (o.val1 != null) $('bbVal1').textContent = o.val1;
  if (o.total != null) {   // a long total is set smaller so it stays inside the box
    const b = $('bbTotal'), row = b.parentNode, tight = $('side').classList.contains('tight'); b.textContent = fmtMoney(o.total); b.style.fontSize = '';
    // small screens: a short label, and the value is never set under the 11.5 px floor (a very long one takes its own line instead)
    const lab = tight ? 'TOTAL' : 'TOTAL WIN';   /* Phase E: one WIN label on screen, the bar's; this one is the round's total */ if (row.firstElementChild.dataset.t !== lab) { row.firstElementChild.dataset.t = lab; row.firstElementChild.textContent = lab; }
    if (tight) return Bonus.rest(o);
    const room = row.clientWidth - row.firstElementChild.offsetWidth - parseFloat(getComputedStyle(row).columnGap || 0);
    if (room > 0 && b.offsetWidth > room) b.style.fontSize = Math.max(.45, room / b.offsetWidth * .98).toFixed(3) + 'em';
  }
  Bonus.rest(o);
};
Bonus.rest = function (o) {
  if (o.lab3 != null) $('bbLab3').textContent = o.lab3; if (o.val3 != null) $('bbVal3').textContent = o.val3;
  if (o.note != null) $('bbNote').textContent = o.note;
  if (o.left != null) $('bonusBox').dataset.left = o.left;
  if (o.lives != null) $('bbVal1').innerHTML = `<i class="lives">${[0, 1, 2].map(i => `<u class="${i < o.lives ? 'on' : ''}"></u>`).join('')}</i>`;
  // On The Rocks: every glass on the board with its multiplier and the ice it has left
  // Compound Interest: the multiplier ladder, lit up to the highest rung a cheque has reached
  // On a small screen only the rungs around the top one are shown (the one below it, it, and the next two)
  if (o.rung != null) { const tight = $('side').classList.contains('tight'), lo = tight ? Math.max(0, Math.min(LADDER.length - 4, o.rung - 1)) : 0, hi = tight ? lo + 3 : LADDER.length - 1;
    $('bbList').innerHTML = LADDER.map((v, i) => i < lo || i > hi ? '' : `<span class="rg${i <= o.rung ? ' on' : ''}${i === o.rung ? ' top' : ''}">x${v}</span>`).join(''); $('bonusBox').dataset.rung = o.rung; }
  if (o.glasses) $('bbList').innerHTML = o.glasses.map(g => `<span class="g"><b>${g.value > 1 ? 'x' + g.value : 'PLAIN'}</b><i class="ice">${[0, 1, 2].map(i => `<u class="${i < g.ice ? 'on' : ''}"></u>`).join('')}</i></span>`).join('');
};
// Hostile Takeover: the strike-off list, cheapest at the bottom. struck = how many are gone (from the cheapest up)
Bonus.strikes = function (struck, just) {
  $('bbList').innerHTML = [0, 1, 2, 3, 4, 5, 6, 7].map(s => `<span class="k${s >= 8 - struck ? ' out' : ''}${s === just ? ' just' : ''}" data-s="${s}"><img alt="" src="${artUrl('sym' + s)}"><em>${esc(symName(s))}</em>${s >= 8 - struck ? '<b>OUT</b>' : ''}</span>`).join('');
  $('bonusBox').dataset.struck = struck;
};

// Phase E: one line at the top of the screen, once a session on a touch device held upright. It blocks nothing (no touch lands on it)
// and it goes with the first spin, or when the phone is turned.
const Rotate = window.Rotate = {};
Rotate.seen = () => { try { return sessionStorage.getItem('onepct.rot') === '1'; } catch (e) { return Rotate._seen; } };
Rotate.done = function () { if ($('rotate').hidden) return; $('rotate').hidden = true; Rotate._seen = true; try { sessionStorage.setItem('onepct.rot', '1'); } catch (e) { /* private window */ } };
Rotate.init = function () {
  const touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 0;
  if (touch && Layout.port && !Rotate.seen()) $('rotate').hidden = false;
};

// ---- 82-rules.js
// RULES AND PAYTABLE. Every number here is read from GAME: the locked math file (cfg, cal) and the export's report (RTP, max win per
// mode), baked in by build.js. Nothing is typed in by hand, so the rules cannot drift from what the books play.
// Wording follows math/RULES.md. Symbol names are the names on screen (art-manifest.json).
const pctOf = (w, d = 1) => { const s = w.reduce((a, b) => a + b, 0); return w.map(x => (x / s * 100).toFixed(d).replace(/\.0+$/, '') + '%'); };
const pc = (p, d = 1) => (p * 100).toFixed(d).replace(/\.0+$/, '') + '%';
const oneIn = p => '1 in ' + fmtPlain(Math.round(1 / p));
const ladderText = () => LADDER.map(v => v === 1 ? 'plain' : 'x' + v).join(', ');
const FACTS = (() => {
  const c = GAME.cal, B = c.base, sc = B.scat, any = sc[0] + sc[1] + sc[2];
  // Math v4c: Insider Tip has its own button odds (cal.tip.scat), not one factor for all three bonuses
  const ts = c.tip.scat;
  return { c, B, sc, any, tipAny: ts[0] + ts[1] + ts[2], tipRocks: ts[0] / sc[0], tipTake: ts[1] / sc[1], tipComp: ts[2] / sc[2], wsum: GAME.cfg.weights.reduce((a, b) => a + b, 0) };
})();
// "Hostile Takeover and Compound Interest are each 5.7 times as likely": one number when the two round to the same, else each its own
const tipLean = F => { const a = F.tipTake.toFixed(1), b = F.tipComp.toFixed(1); return (a === b ? `Hostile Takeover and Compound Interest are each ${a} times as likely as on a normal spin` : `Hostile Takeover is ${a} times as likely as on a normal spin, Compound Interest ${b} times`) + `, On The Rocks ${F.tipRocks.toFixed(1)} times`; };
// short: the buy menu's card (two short lines). The confirm box and the rules keep the full sentence.
function buyText(k, short) {
  const F = FACTS, c = F.c, bl = c.blind, bo = c.bailout;
  if (short && k === 'TIP') return `A bonus about ${oneIn(F.tipAny)} spins.\nLine wins pay on your bet.`;
  if (short && k === 'BULL') return `One spin where the Ticker always stops.\nNo bonus can start on this spin.`;
  return {
    TIP: `The same spin and the same three bonuses, with its own Penthouse button odds: a bonus about ${oneIn(F.tipAny)} spins instead of ${oneIn(F.any)}. The tip leans to the dearer bonuses: ${tipLean(F)}. Line wins still pay on your bet. Stays on, and takes its price on every spin, until you switch it off.`,
    BULL: `One spin where the Ticker always stops. The named symbol is ${c.bull.tick.boost} times as likely and symbols run along the rows. No Penthouse buttons on this spin.`,
    ROCKS: `Straight into On The Rocks: ${c.rocks.buy.spins} free spins with sticky whisky glasses on ice.`,
    BLIND: `A sealed envelope: On The Rocks ${pc(bl.rocks)}, Hostile Takeover ${pc(bl.takeover)}, Compound Interest ${pc(bl.compound)}.`,
    TAKEOVER: `Straight into Hostile Takeover: ${c.takeoverBuy.spins} free spins where contracts strike the cheap symbols off the reels.`,
    COMPOUND: `Straight into Compound Interest: hold and respin with ${c.compound.std.lives} lives, every cheque climbs the ladder.`,
    BAILOUT: `All or nothing. ${pc(1 - bo.max - bo.top)}: two Penthouse buttons and nothing. ${pc(bo.top)}: Compound Interest with bigger cheques that start at x${LADDER[c.compound.bailout.startRung]}. ${pc(bo.max)}: the max win.`,
  }[k];
}
// Phase F: one short line a mode for its card in the bonus menu. The full text (buyText) is behind the card's i.
function buyLine(k) { const F = FACTS, c = F.c; return { TIP: `A bonus about ${oneIn(F.tipAny)} spins.`, BULL: 'One spin. The Ticker always stops.', ROCKS: `${c.rocks.buy.spins} free spins, sticky whisky on ice.`,
  BLIND: 'A sealed envelope: one of three bonuses.', TAKEOVER: `${c.takeoverBuy.spins} free spins that strike symbols off.`, COMPOUND: `Hold and respin, ${c.compound.std.lives} lives. Cheques climb.`, BAILOUT: 'All or nothing: the vault or bust.' }[k]; }
function rulesHtml() {
  const F = FACTS, c = F.c, cfg = GAME.cfg, B = F.B, rk = c.rocks, tk = c.takeover, tb = c.takeoverBuy, ci = c.compound, FL = UI.flags || {};
  const money = x => fmtMoney(Math.round(x * S.bet)), sym = s => `<img class="r-sym" alt="" src="${artUrl('sym' + s)}">`;
  const tier = k => cfg.tiers[k].v.map((v, i) => `${v === 1 ? 'plain' : 'x' + v} ${pctOf(cfg.tiers[k].w, 0)[i]}`).join(', ');
  const list = (vals, w, f) => vals.map((v, i) => `${f(v)} ${pctOf(w)[i]}`).join(', ');
  const share = cfg.weights.map(w => pc(w / (F.wsum + B.wildW)));
  const rich = rk.buy.alt, trich = tb.alt, nopen = rk.nat.open;
  const sizes = w => `Small ${pctOf(w, 0)[0]}, Medium ${pctOf(w, 0)[1]}, Large ${pctOf(w, 0)[2]}`;
  // the reel rule of a bonus, from its `st` setting: above 0 a position copies its left neighbour on the row, under 0 a repeat of the reel to the left is redrawn once
  const reelRule = st => st > 0 ? `each position copies the symbol to its left on the same row with a chance of ${pc(st, 0)}, so symbols run along the rows` : st < 0 ? `a symbol that already shows on the reel to its left is redrawn once with a chance of ${pc(-st, 0)}` : 'every position is drawn on its own';
  const whisky = t => pc(t.wildW / (F.wsum + t.wildW)), cons = w => `0: ${pctOf(w, 0)[0]}, 1: ${pctOf(w, 0)[1]}, 2: ${pctOf(w, 0)[2]}`;
  // max win odds (math v4c: maxOdds in the locked math file, measured per bonus round). A road that was not seen has no stated odds.
  const MO = GAME.maxOdds || {}, road = k => !MO[k] ? '' : MO[k].notSeen || !MO[k].p ? 'not stated' : oneIn(MO[k].p);
  const payRows = cfg.pay.map((p, s) => `<tr><td>${sym(s)}<span>${esc(symName(s))}</span></td>${p.map(v => `<td><b>${fmtPlain(v)}x</b><i>${esc(money(v))}</i></td>`).join('')}</tr>`).join('')
    + `<tr><td>${sym(WILD)}<span>${esc(symName(WILD))} (wild)</span></td><td></td><td></td><td><b>${fmtPlain(cfg.wild5)}x</b><i>${esc(money(cfg.wild5))}</i></td></tr>`;
  const modeRows = GAME.modes.map(m => `<tr><td><b>${esc(m.label)}</b></td><td>${fmtPlain(m.cost)}x<i>${esc(fmtMoney(UI.priceOf(m.name)))}</i></td><td>${(m.rtp * 100).toFixed(1)}%</td><td>${fmtPlain(m.maxWin)}x</td></tr>`).join('');
  const lineSvg = L => `<svg class="r-line" viewBox="0 0 50 40">${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(h => `<rect x="${r * 10 + 1}" y="${h * 10 + 1}" width="8" height="8" class="${L[r] === h ? 'on' : ''}"/>`).join('')).join('')}</svg>`;
  return `
  <p class="r-lead">${esc(GAME.name)} by ${esc(GAME.studio)}. 5 reels, 4 rows, 25 fixed lines. Return to player ${(GAME.modes[0].rtp * 100).toFixed(1)}% in every mode. The most a round can pay is ${fmtPlain(GAME.cap)}x the bet.</p>
  <h3>Paytable</h3>
  <p>Wins per line, as a multiple of the bet and at your bet of ${esc(fmtMoney(S.bet))}.</p>
  <table class="r-pay"><tr><th>Symbol</th><th>3</th><th>4</th><th>5</th></tr>${payRows}</table>
  <ul><li>Lines pay left to right, starting on reel 1, for 3, 4 or 5 of a kind. Only the highest win on a line is paid. Wins on different lines add up.</li>
  <li>${esc(symName(0))} is the dearest symbol, ${esc(symName(7))} the cheapest.</li>
  <li>A round can never pay more than ${fmtPlain(GAME.cap)}x. When the running total reaches it the round stops and pays exactly that.</li></ul>
  <h3>The 25 lines</h3><div class="r-lines">${cfg.lines.map((L, i) => `<span>${lineSvg(L)}<em>${i + 1}</em></span>`).join('')}</div>
  <h3>${sym(WILD)} Whisky (wild)</h3>
  <ul><li>In the base game the whisky is a neat glass with no ice. It stands in for any paying symbol. It has no multiplier.</li>
  <li>Five whiskies on a line pay ${fmtPlain(cfg.wild5)}x.</li>
  <li>Three or four whiskies from reel 1 also count as ${esc(symName(0))}. The line pays whichever is more: those, or the longer line they make with the symbol that follows.</li>
  <li>Whisky does not stand in for the Penthouse button or for a contract.</li></ul>
  <h3>${sym(SCAT)} The Penthouse button (scatter)</h3>
  <ul><li>At most one Penthouse button per reel. It pays nothing by itself and it breaks a line that runs through it.</li>
  <li>3 Penthouse buttons start On The Rocks, 4 start Hostile Takeover, 5 start Compound Interest. The line wins of the trigger spin are paid first.</li>
  <li>On a normal spin: 3 buttons ${oneIn(F.sc[0])}, 4 buttons ${oneIn(F.sc[1])}, 5 buttons ${oneIn(F.sc[2])}. Any bonus: ${oneIn(F.any)} spins.</li>
  <li>On the other spins the board shows 0 buttons (${pctOf(B.scatLow, 0)[0]}), 1 (${pctOf(B.scatLow, 0)[1]}) or 2 (${pctOf(B.scatLow, 0)[2]}).</li></ul>
  <h3>The Ticker</h3>
  <ul><li>A stock ticker scrolls symbols and multipliers through the plaque above the reels on every spin.</li>
  <li>On ${oneIn(B.tick.p)} spins it stops and names one symbol and one multiplier, for example ${esc(symName(1))} x10.</li>
  <li>Every line win made with the named symbol on that spin is multiplied by the Ticker's multiplier. Wins with other symbols pay as normal. A line of five whiskies is not multiplied.</li>
  <li>On ${pc(B.tick.pin, 0)} of stops the Ticker pins its symbol: the named symbol lands on reels 1, 2 and 3 along one of the 25 lines, so that line pays at least three of a kind, times the multiplier.</li>
  <li>A stop where the named symbol makes no win pays nothing extra.</li>
  <li>Which symbol: ${list([0, 1, 2, 3, 4, 5, 6, 7], B.tick.symW, s => esc(symName(s)))}.</li>
  <li>Which multiplier: ${list(LADDER.slice(1), B.tick.multW, v => 'x' + v)}.</li>
  <li>The Ticker does not run inside a bonus.</li>
  <li>The wake event: about ${oneIn(B.eventP)} spins the executive wakes. The board fills with ${esc(symName(0))} and the Ticker stops on ${esc(symName(0))} x250. This pays the max win, ${fmtPlain(GAME.cap)}x.</li></ul>
  <h3>Bonus 1: On The Rocks (3 Penthouse buttons)</h3>
  <ul><li>${rk.nat.spins} free spins. The reels hold no neat whisky and the Ticker does not run.</li>
  <li>On each free spin the executive may flick whisky glasses onto the board. Each glass lands on a random cell that has no glass.</li>
  <li>A glass is a sticky wild with one fixed multiplier and ${rk.nat.ice} ice cubes. Its multiplier never changes.</li>
  <li>The multipliers of all glasses on a winning line are added together and multiply that line. A plain glass adds nothing.</li>
  <li>After the spin pays, every glass loses one ice cube. A glass with no ice left is cleared. So a glass pays on ${rk.nat.ice} spins: the one it lands on and the next ${rk.nat.ice - 1}.</li>
  <li>Retrigger: 3 Penthouse buttons on a free spin add ${rk.nat.retSpins} spins and top every glass back up to ${rk.nat.ice} cubes before that spin pays. At most ${rk.nat.maxRet} retriggers. The buttons never land on a glass.</li>
  <li>At most ${rk.nat.maxG} glasses are on the board at once.</li>
  <li>Glass values. Small: ${tier('S')}. Medium: ${tier('M')}. Large: ${tier('L')}.</li>
  <li>A spun-in round (3 Penthouse buttons) and a bought round do not share all settings. They are listed apart here.</li>
  <li>Spun in: a throw on ${pc(rk.nat.tossP, 0)} of free spins, 1 glass ${pctOf(rk.nat.tossK, 0)[0]} or 2 glasses ${pctOf(rk.nat.tossK, 0)[1]}; glass size ${sizes(rk.nat.tierW)}; retrigger chance ${pc(rk.nat.pRet)} per free spin; no floor.</li>
  ${nopen && nopen.p >= 1 ? `<li>Head start of a spun-in round: it opens with ${nopen.n === 1 ? 'one whisky glass' : nopen.n + ' whisky glasses'} already on the board. ${nopen.n === 1 ? 'It lands' : 'They land'} on a random cell before free spin 1 pays, glass size ${sizes(nopen.tierW)}. It is a glass like any other: ${rk.nat.ice} ice cubes, a sticky wild for ${rk.nat.ice} spins, topped back up by a retrigger. The round always ends on time: ${rk.nat.spins} free spins plus retriggers, never an added spin.</li>` : ''}
  <li>Reels in this bonus. Spun in: ${reelRule(rk.nat.st)}. Bought: ${reelRule(rk.buy.st)}.</li>
  <li>Bought (${fmtPlain(MODE.ROCKS.cost)}x): 1 glass ${pctOf(rk.buy.tossK, 0)[0]} or 2 glasses ${pctOf(rk.buy.tossK, 0)[1]} a throw. One draw at the start decides how the round opens. ${pc(rich.p)} of buys are a rich round: a throw on ${pc(rich.set.tossP, 0)} of free spins, glass size Small ${pctOf(rich.set.tierW, 0)[0]}, Medium ${pctOf(rich.set.tierW, 0)[1]}, Large ${pctOf(rich.set.tierW, 0)[2]}, ${rich.set.open.n} opening glasses on spin 1 (Small ${pctOf(rich.set.open.tierW, 0)[0]}, Medium ${pctOf(rich.set.open.tierW, 0)[1]}, Large ${pctOf(rich.set.open.tierW, 0)[2]}), retrigger chance ${pc(rich.set.pRet)}, and a floor: if the free spins run out while the round has paid less than ${fmtPlain(rich.set.floor)}x, one more free spin is added, again and again, until it has. The rest are a lean round: a throw on ${pc(rk.buy.tossP, 0)} of free spins, glass size ${sizes(rk.buy.tierW)}, retrigger chance ${pc(rk.buy.pRet)}, no opening glass, no floor.</li>
  <li>Inside Blind Trust the same two rounds are played with the same chance; the floor of the rich round is ${fmtPlain(rk.blind.alt.set.floor)}x there.</li></ul>
  <h3>Bonus 2: Hostile Takeover (4 Penthouse buttons)</h3>
  <ul><li>${tk.spins} free spins. A strike-off list beside the board shows the 8 paying symbols, cheapest at the bottom.</li>
  <li>On each free spin 0, 1 or 2 contracts land on random cells. How often is listed below, for a spun-in round and for a bought round.</li>
  <li>Each contract strikes the cheapest symbol still in the game. It is bought out and removed from the reels for the rest of the bonus.</li>
  <li>Every copy of a struck symbol on the board, and every contract, is then replaced by a fresh draw from the symbols that are left. Then the spin pays.</li>
  <li>After ${tk.maxStrike} strikes only ${esc(symName(0))} and whisky are left, and every spin is a full board.</li>
  <li>Sealed deals: once all ${tk.maxStrike} symbols are struck, every contract that lands turns into a whisky glass with a multiplier, on a random cell with no glass. The glass has no ice and stays for the rest of the bonus. At most ${tk.gold.maxG} glasses.</li>
  <li>Sealed deal values: ${list(tk.gold.v, tk.gold.w, v => 'x' + v)}.</li>
  <li>Glasses on one winning line add their values and multiply that line.</li>
  <li>Neat whisky is on the reels all bonus. It is never struck.</li>
  <li>Reels in this bonus: ${reelRule(tk.st)}${tb.st === tk.st ? '' : ' (spun in); ' + reelRule(tb.st) + ' (bought)'}.</li>
  <li>Retrigger: on ${pc(tk.pRet, 0)} of free spins 3 Penthouse buttons land and add ${tk.retSpins} spins. At most ${tk.maxRet} retriggers. The list and every glass are kept.</li>
  <li>A spun-in round (4 Penthouse buttons) and a bought round do not share all settings.</li>
  <li>Spun in: contracts per free spin ${cons(tk.contractW)}; neat whisky on ${whisky(tk)} of reel positions at the start; no floor.</li>
  <li>Bought (${fmtPlain(MODE.TAKEOVER.cost)}x, also inside Blind Trust): neat whisky on ${whisky(tb)} of reel positions at the start. One draw at the start decides how the round opens. ${pc(trich.p)} of buys are a rich round: contracts per free spin ${cons(trich.set.contractW || tb.contractW)}, and a floor of ${fmtPlain(trich.set.floor)}x (if the free spins run out while the round has paid less, one more free spin is added, again and again, until it has). The rest are a lean round: contracts ${cons(tb.contractW)}, no floor.</li></ul>
  <h3>Bonus 3: Compound Interest (5 Penthouse buttons)</h3>
  <ul><li>Hold and respin with ${ci.std.lives} lives. The reels are replaced by 20 empty cells.</li>
  <li>The 5 Penthouse buttons turn into the first 5 cheques, where they stand. A cheque is shown as a form: the big number is what it pays now (its amount times its multiplier), the stamp is its multiplier. A new cheque is plain. The look of a form follows its numbers: paper under 1x the bet of amount, bronze from 1x, gold from 5x, diamond once it pays 100x the bet or more. On a form, a long number is shortened (12.5K); the win readout shows the exact amount.</li>
  <li>Each respin, every empty cell has a chance to land a new cheque: ${pc((ci.nat || ci.std).pLand)} in a spun-in round (5 Penthouse buttons), ${pc(ci.std.pLand)} in a bought round (${fmtPlain(MODE.COMPOUND.cost)}x, also inside Blind Trust), ${pc(ci.bailout.pLand)} inside Bank Bailout. Cheques lock where they land. The forms that travel past in a spinning cell are for show only: they do not show the chances, and only the form a cell stops on counts.</li>
  <li>Every cheque that was on the board before that respin steps one rung up the ladder: ${ladderText()}. At x250 it stays.</li>
  <li>A respin that lands at least one new cheque puts the lives back to ${ci.std.lives}. A respin that lands none takes one life.</li>
  <li>With no lives left the bonus ends and every cheque pays its amount times its multiplier.</li>
  <li>A full board, all 20 cells, pays the max win at once.</li>
  <li>Cheque amounts, spun in and bought alike: ${list(ci.std.amtV, ci.std.amtW, v => fmtPlain(v) + 'x')}. The 5 opening cheques are plain. ${ci.std.lives} lives in every Compound Interest.</li>
  <li>Inside Bank Bailout: amounts ${list(ci.bailout.amtV, ci.bailout.amtW, v => fmtPlain(v) + 'x')}; the 5 opening cheques start at x${LADDER[ci.bailout.startRung]}.</li></ul>
  <h3>Multiplier ladder</h3>
  <p>The only multiplier values a glass, a cheque or a Ticker stop may show: ${ladderText()}. Two or more glasses on one winning line add their values, so the multiplier of that line can be a sum of ladder values (for example x25 + x20 = x45).</p>
  <h3>Bet modes</h3>
  <table class="r-modes"><tr><th>Mode</th><th>Price</th><th>RTP</th><th>Max win</th></tr>${modeRows}</table>
  <ul class="r-modes-what">
  <li><b>Spin</b>: the base game. Bonuses from 3, 4 or 5 Penthouse buttons.</li>
  ${BUY_ORDER.map(k => `<li><b>${esc(MODE[k].label)}</b> (${fmtPlain(MODE[k].cost)}x the bet): ${esc(buyText(k))}</li>`).join('')}
  <li>Bull Run has its own multiplier table: ${list(LADDER.slice(1), c.bull.tick.multW, v => 'x' + v)}.</li>
  <li>A bought bonus opens on a board with its Penthouse buttons that pays nothing. Buys never multiply the paytable.</li></ul>
  ${GAME.maxOdds ? `<h3>Roads to the max win</h3>
  <p>The max win is ${fmtPlain(GAME.cap)}x the bet. Measured odds per bonus round:</p>
  <table class="r-roads"><tr><th>Road</th><th>Spun in</th><th>Bought</th></tr>
  <tr><td><b>On The Rocks</b>: big glasses adding on dear lines</td><td>${road('rocksNat')}</td><td>${road('rocksBuy')}${MO.rocksBlind ? `<i>inside Blind Trust ${road('rocksBlind')}</i>` : ''}</td></tr>
  <tr><td><b>Hostile Takeover</b>: sealed deals on a board of ${esc(symName(0))}</td><td>${road('takeoverNat')}</td><td>${road('takeoverBuy')}</td></tr>
  <tr><td><b>Compound Interest</b>: a full board</td><td>${road('compoundNat')}</td><td>${road('compoundBuy')}</td></tr>
  <tr><td><b>Compound Interest</b> inside Bank Bailout</td><td></td><td>${road('bailoutTop')}</td></tr>
  <tr><td><b>The wake event</b></td><td>${oneIn(B.eventP)} spins</td><td>Bank Bailout: ${pc(c.bailout.max)} of buys</td></tr></table>
  <ul><li>"Not stated" means that road was not seen once in the measured rounds, so no odds are given for it.</li>
  <li>The max win from one round of each mode, all roads together: ${GAME.modes.map(m => `${esc(m.label)} 1 in ${fmtPlain(m.maxOneIn)}`).join(', ')}.</li>
  <li>Any win at all from one round of each mode: ${GAME.modes.map(m => `${esc(m.label)} 1 in ${m.hitOneIn.toFixed(2)}`).join(', ')}.</li></ul>` : ''}
  <h3>Buttons</h3>
  <ul>
  <li><b>Spin</b> (the wide stone with the gold arrows): plays one round. Press it while a spin plays to skip that spin: its reels land at once. The next spin of a bonus plays at its own speed again. The result does not change.${FL.disabledSpacebar ? '' : ' The space bar does the same.'} With a mouse, a click on the reels also skips.${FL.disabledAutoplay ? '' : ' Hold Spin' + (FL.disabledSpacebar ? '' : ' or the space bar') + ' down to keep spinning until you let go. A bonus stops it.'}</li>
  <li><b>Bet</b>: the minus and plus keys on the bar lower and raise the bet. A tap on the bet amount opens the list of bets. On a phone held upright the minus and plus keys stand in the row under the bar. On a phone held sideways there is no minus and plus: tap the bet amount, the gold arrow marks it. Every price in the game is a multiple of this bet.</li>
  ${FL.disabledAutoplay ? '' : '<li><b>Autoplay</b> (the small stone with the gold square): pick 10, 25, 50 or 100 spins. While it runs, press it or Spin to stop it. It also stops when a bonus starts or the balance runs low.</li>'}
  ${FL.disabledTurbo ? '' : '<li><b>Speed</b> (the small stone with the double arrow): press once for Turbo (one bolt), again for Super Turbo (two bolts), a third time for normal speed. The game says the speed when you change it. Turbo is kept for your next visit, Super Turbo is not. Results do not change.</li>'}
  ${FL.disabledBuyFeature ? '' : '<li><b>Buy Bonus</b>: the bonus menu. Each mode shows what it does and its price, and asks you to confirm before anything is taken. In the confirm, - and + change the bet and <b>Never Mind</b> closes it. Insider Tip is a switch: <b>Switch On</b> takes nothing until you press Spin, then every spin takes its price until you switch it off.</li>'}
  <li><b>Menu</b>: this panel, with the settings on top and the rules under them. <b>Close</b> closes any panel.</li>
  <li><b>Sound</b>: one switch for all sound, on or off. <b>Menu</b> has the same switch, a volume for the music and a volume for the effects${FL.disabledFullscreen ? '' : ', and full screen'}.</li>
  <li><b>Big wins</b>: a win of 10 times the bet or more is counted up on its own screen. The names are ${CFG.TIERS.map(t => `${esc(t[1])} (${fmtPlain(t[0])}x and up)`).join(', ')}. Tap to jump to the total.</li>
  <li><b>The Ticker</b>: the tape in the top plaque. When it stops it names one symbol and one multiplier before the reels land.</li>
  <li><b>Screens</b>: a bonus start, a bonus end and a max win wait for a tap or Spin. During Autoplay they close on their own.</li>
  <li><b>Open rounds</b>: if the game closes during a bonus, it picks the bonus up where it was when you come back.</li>
  <li><b>Balance</b>, <b>Bet</b> and <b>Win</b>: your balance, the bet (or the price per spin while Insider Tip is on) and the win of the round on screen.</li></ul>
  <h3>Fair play</h3>
  <p>Each round is independent of every other round. Nothing carries over between rounds: every glass, list and cheque lives inside one round. The biggest possible win is ${fmtPlain(GAME.cap)}x the bet, and a round stops the moment it reaches it.</p>
  <h3>Disclaimer</h3>
  <p class="stake-disc" id="engineDisclaimer">Malfunction voids all wins and plays. A consistent internet connection is required. In the event of a disconnection, reload the game to finish any uncompleted rounds. The expected return is calculated over many plays. The game display is not representative of any physical device and is for illustrative purposes only. Winnings are settled according to the amount received from the Remote Game Server and not from events within the web browser. TM and &copy; 2026 Engine.</p>
  <p class="stake-disc">${STAKE_COPYRIGHT}</p>
  <p class="r-ver">Math v${esc(GAME.ver)} ${esc(GAME.hash)}</p>`;
}

// ---- 90-main.js
// Game loop: authenticate, play, show the book, settle. The balance on screen only ever comes from a server response.
addEventListener('error', e => { S.errors.push(String(e.message)); trace('error', String(e.message)); });
addEventListener('unhandledrejection', e => { S.errors.push(String(e.reason)); trace('rejection', String(e.reason)); });

// Returns the settled { balance }, or the plain balance if the server says the round is already closed. From the shell we took.
async function endRoundSafely() {
  for (let i = 0; ; i++) {
    try { const r = await Server.endRound(); if (i) toast('Back online. Your win is in.'); else toastClear(); return r; }
    catch (e) {
      if (e.code === 'ERR_VAL' || e.code === 'ERR_IS') { trace('endRoundGone', e.code); let b = null; try { b = await Server.balance(); } catch (e2) { /* the next call will say */ } toastClear(); return b; }
      trace('endRoundRetry', { code: e.code, i });
      toast('Lost the server for a moment. Your win is safe. Retrying...', 0, true);
      await sleep(Math.min(5000, 600 + i * 800));
    }
  }
}
// show one round (a fresh play, or an open round the server handed back) and close it on the server
async function runRound(round, from) {
  if (!round || !round.ev || !Array.isArray(round.ev.steps) || !round.ev.steps.length) throw new ApiError('ERR_VAL', 0, 'no round data');
  const out = await playRound(round, from);
  if (round.active || round.payout > 0) { const r = await endRoundSafely(); if (r && r.balance) S.balance = r.balance.amount; }
  S.n++;
  S.log.push({ n: S.n, seed: round.seed, mode: round.mode, bet: round.amount, x: Math.round(round.payout * 100 / round.amount), xBook: out.shownH, trig: round.ev.bonus, win: round.payout, balance: S.balance,
    lines: round.ev.steps[0].lines ? round.ev.steps[0].lines.length : 0, ticker: round.ev.steps[0].ticker ? symName(round.ev.steps[0].ticker.symbol) + ' x' + round.ev.steps[0].ticker.mult : null });
  if (S.log.length > 5000) S.log.splice(0, 1000);
  UI.draw();
}
async function resumeFromServer(reason) {
  const a = await Server.auth(); S.balance = a.balance.amount; UI.draw();
  if (a.round && a.round.active && a.round.ev) { trace('resume', { reason, betID: a.round.betID }); toast('Picking up your open round...'); if (S.levels.includes(a.round.amount)) S.bet = a.round.amount; await runRound(a.round, +a.round.event || 0); return true; }
  return false;
}
// after anything that broke while a round was on screen: clear the board's extras and ask the server where things stand
async function refreshAfterFault() {
  Board.clearWins(); Board.resetFx(); Bonus.hide(); Ticker.idle(); S.inBonus = false; $('card').hidden = true; Time.ff = false; Time.slam = false; Sfx.music('musicBase'); setMascotState('idle');
  try { const a = await Server.auth(); S.balance = a.balance.amount; if (a.round && a.round.active) { const r = await endRoundSafely(); if (r && r.balance) S.balance = r.balance.amount; } } catch (e) { toast(errText(e)); }
}
const FATAL = new Set(['ERR_IS', 'ERR_ATE', 'ERR_LOC', 'ERR_MAINTENANCE', 'ERR_LAUNCH']);
async function startRound(mode) {
  if (S.busy || !UI.config) return;
  const m = mode || S.armed || 'BASE', amount = S.bet;
  if (UI.priceOf(m) > S.balance) { Auto.stop(); toast(ERR_TEXT.ERR_IPB); return; }
  S.busy = true; Time.slam = false; S.win = 0; $('roWin').classList.remove('hit'); UI.closeAll(); UI.draw();
  const t0 = performance.now();
  try {
    const res = await Server.play(m, amount);
    S.balance = res.balance.amount; UI.draw();
    trace('play', { mode: m, amount, balance: S.balance });
    const cost = UI.priceOf(m); await runRound(res.round); S.net += res.round.payout - cost; await stakeMinRound(t0);
  } catch (e) {
    trace('playError', { code: e.code, msg: String(e && e.message) });
    Auto.stop();
    if (!(e instanceof ApiError)) { S.errors.push('round view: ' + String(e && e.stack || e)); toast('Something went wrong showing that round. Your balance is safe.'); await refreshAfterFault(); }
    else if (e.code === 'ERR_IPB') toast(errText(e));
    else if (FATAL.has(e.code)) UI.fatal(errText(e));
    else if (e.code === 'ERR_VAL' || e.code === 'ERR_NET' || e.code === 'ERR_HTTP') {
      // the server may be holding a round we never saw: ask it, and show that round if so
      toast(errText(e));
      try { const had = await resumeFromServer(e.code); if (!had && e.code === 'ERR_VAL') toast('That spin was refused. Check your bet.'); }
      catch (e2) { if (FATAL.has(e2.code) || e2.code === 'ERR_NET') UI.fatal(errText(e2)); else toast(errText(e2)); }
    } else toast(errText(e));
  } finally {
    S.busy = false; Time.slam = false; UI.draw();
    trace('roundDone', { balance: S.balance });
    if (Auto.left > 0) Auto.next(); else if (Hold.on) Hold.next();
  }
}
// A skip (a tap on the reels, Spin or Space while a round plays): the rest of the round's show runs short, a bonus included. The reels
// land now, pauses run at an eighth, and that holds until the round ends. A moment that waits for a tap still waits: a tap while it is
// up belongs to the moment (it jumps the count-up, or closes it), never to what is behind it. The result is never changed, only how long it is shown.
// Phase K: a skip is for the step on screen only. It ends with the beat: the next free spin, respin, feature beat or win plays at the
// chosen speed again. (Up to here one tap set skipAll, and the whole rest of the round, a bonus included, ran at eight times the speed
// with no reels shown.) A tap on a card only shortens the card's own reveal (Card.pre), and never leaks into what comes after it.
function cardTap() { if (tapResolve) tapped(); else if (Card.pre) Time.slam = true; }
function skip() { if (!$('card').hidden) { cardTap(); return; } if (UI.flags.disabledSlamstop) return; if (performance.now() < Time.guard) { trace('skipGuarded'); return; } Time.slam = true; Board.slam(); trace('skip'); }
function pressSpin() {
  if (!UI.config || UI.isOpen() || !$('fatal').hidden) return;
  if (STAKE.replay) { stakeReplayPlay(); return; }
  if (Auto.left > 0) { Auto.stop(); return; }
  if (S.busy) { skip(); return; }
  startRound();
}

async function boot() {
  Sfx.init();
  // Phase K: turbo is remembered between visits, super turbo is not. A visit that was left in super turbo starts in turbo.
  { const v = +store.get(SPEED_KEY); if (v >= 0 && v <= 2) S.speed = Math.min(1, v | 0); if (LOCAL_PAGE && Q.has('speed')) S.speed = Math.max(0, Math.min(2, +Q.get('speed') | 0)); S.sound = store.get(SOUND_KEY) !== '0'; }
  const connecting = (STAKE.replay ? stakeReplayLoad() : Server.auth()); connecting.catch(() => {});
  AVIF_OK = !(LOCAL_PAGE && Q.get('avif') === '0') && await avifProbe();
  try { await loadArt(p => { $('loaderFill').style.width = Math.round(p * 100) + '%'; }); }
  catch (e) { S.errors.push(String(e)); $('loaderMsg').textContent = 'Could not load the game. Check your connection and reload.'; return; }
  $('bg').style.backgroundImage = `url(${artUrl('bg')})`; Letters.init();
  document.documentElement.style.setProperty('--stone', `url(${artUrl('hudPanelM')})`); document.documentElement.style.setProperty('--tile', `url(${artUrl('hudBuy')})`);   // --tile: the blank painted stone, for the keys of the key row (Phase L)
  $('frame').src = artUrl('frame'); $('logo').src = artUrl('logo'); $('ledge').src = artUrl('ledge'); $('chairGround').src = artUrl('chairGround'); Mascot.init();
  for (const [id, k] of [['iArrow', 'hudBuy'], ['kMenu', 'iconMenu'], ['kMinus', 'iconMinus'], ['kPlus', 'iconPlus'], ['kSound', 'iconSound'], ['kMuted', 'iconMuted'], ['iSpin', 'hudSpin'], ['iAuto', 'hudAuto'], ['iTurbo', 'hudTurbo']]) $(id).src = artUrl(k);
  // the opening board: from the engine in the local build, else a fixed board that pays nothing
  Board.grid = STAKE.local ? STAKE.openingGrid() : [[4, 1, 6, 3], [7, 5, 0, 2], [3, 6, 4, 1], [5, 2, 7, 0], [6, 0, 3, 5]];
  Ticker.build(); Room.build(); Layout.apply(); UI.init(); Rotate.init(); Paint.start();
  // the window can change size without a resize event reaching us (some phones on rotate), so watch the page box too
  let lw = innerWidth, lh = innerHeight; const relay = () => { if (innerWidth === lw && innerHeight === lh) return; lw = innerWidth; lh = innerHeight; Layout.apply(); };
  addEventListener('resize', relay); addEventListener('orientationchange', () => setTimeout(relay, 60));
  if (window.ResizeObserver) new ResizeObserver(relay).observe(document.documentElement);
  window.__g1p = { ART, S, CFG, TRACE, Time, GAME, STAKE, round: startRound, play: startRound, ready: false, idle: () => !S.busy && Auto.left === 0, mathHash: GAME.hash, unit: API / 100, layout: () => document.body.dataset.layout, scale: () => Layout.s, tick: () => Layout.tick, tiles: () => Layout.tiles,
    geo: () => Layout.geo, side: () => Layout.side, draw: () => UI.draw(), auto: () => Auto.left, audio: () => Sfx.report(), mascot: () => Mascot.state, mascotInfo: () => Mascot.info(), mascotSeek: (a, t) => Mascot.seek(a, t), mascotResume: () => Mascot.resume(), mascotPause: on => Mascot.pause(on), mascotSet: (n, h) => setMascotState(n, h), mascotPlay: n => Mascot.demo(n), fxCost: () => SymFx.cost, forms: { tier: formTier, short: shortMoney, texts: formTexts, pick: formPick, cfg: FORMS }, letters: Letters, hold: () => Hold.on,
    // the max win moment's light on the man: where his face and the hole are, and (local pages only, for the layout check) the moment itself
    starFace: () => Star.face(), starHole: () => Object.assign(Star.hole(), { clear: STAR.CLEAR }), starShow: () => { if (LOCAL_PAGE) maxMoment('Layout check.', 0); } };
  let a;
  try { a = await connecting; }
  catch (e) { $('loader').remove(); document.body.classList.add('ready'); UI.fatal(errText(e)); window.__g1p.ready = true; window.__g1p.failed = e.code || String(e); return; }
  UI.config = a.replay ? a.config : stakeConfig(a); Layout.apply();   // Phase L: again, now that the flags are known (a hidden key leaves no gap in the key row)
  S.levels = UI.config.betLevels; S.bet = UI.config.defaultBetLevel; S.balance = a.balance.amount;
  if (a.round && a.round.active && S.levels.includes(a.round.amount)) S.bet = a.round.amount;
  CardFx.rays(); UI.draw(); CardFx.size(); await warmCard(); await warmMore();
  $('loader').remove(); document.body.classList.add('ready'); window.__g1p.ready = true; setTimeout(warmArt, 400);
  trace('ready', { local: !!STAKE.local, replay: STAKE.replay, currency: STAKE.currency });
  Sfx.load(); Sfx.music('musicBase');   // sound is fetched after the board is up; it starts with the first tap
  if (S.speed && !a.replay) setTimeout(() => UI.speedLabel(), 600);   // Phase K: a visit that starts faster than normal says so once
  if (a.replay) { stakeReplayReady(); if (LOCAL_PAGE && Q.has('go')) stakeReplayPlay(); return; }
  // an unfinished round comes back from authenticate with how far it had got (round.event): pick it up there and close it
  if (a.round && a.round.active && a.round.ev) {
    S.busy = true; UI.draw(); toast('Picking up your open round...');
    try { await runRound(a.round, +a.round.event || 0); } catch (e) { S.errors.push('resume: ' + String(e && e.stack || e)); toast('Your open round could not be shown. Your balance is safe.'); await refreshAfterFault(); }
    finally { S.busy = false; UI.draw(); }
  } else if (LOCAL_PAGE && Q.get('go') && MODE[Q.get('go')]) startRound(Q.get('go'));   // local pages only: play one round of this mode at once (forced states)
}

// ---- 95-stake.js
// Stake Engine side, after the game: bet levels from authenticate, jurisdiction flags, minimum round time, balance poll, replay mode.
// From the Time's Up front end (SOURCES.json).

// authenticate's config: only bet levels inside minBet..maxBet on the stepBet grid; currency and flags from the RGS
function stakeConfig(a) {
  const c = Object.assign({}, a.config || {});
  if (a.balance && a.balance.currency) STAKE.currency = String(a.balance.currency).toUpperCase();
  const all = (c.betLevels && c.betLevels.length ? c.betLevels : [c.minBet || API]).map(Number);
  const ok = all.filter(l => (!c.minBet || l >= c.minBet) && (!c.maxBet || l <= c.maxBet) && (!c.stepBet || l % c.stepBet === 0));
  c.betLevels = ok.length ? ok : all;
  if (!c.betLevels.includes(+c.defaultBetLevel)) c.defaultBetLevel = c.betLevels[0];
  STAKE.flags = c.jurisdiction || {};
  if (STAKE.flags.socialCasino) STAKE.social = true;
  stakeApplyFlags();
  return c;
}
function stakeApplyFlags() {
  const f = UI.flags = STAKE.flags;
  if (f.disabledTurbo) { S.speed = 0; $('bTurbo').hidden = true; } else if (f.disabledSuperTurbo && S.speed > 1) S.speed = 1;
  if (f.disabledAutoplay) $('bAuto').hidden = true;
  if (f.disabledBuyFeature) { $('bBuy').hidden = true; S.armed = null; }
  document.documentElement.classList.toggle('stake-nobuy', !!f.disabledBuyFeature);
  if (STAKE.social) startSocial();
}
// minimumRoundDuration: the next round cannot start sooner than this after the last one started
async function stakeMinRound(t0) { const min = +STAKE.flags.minimumRoundDuration || 0, gone = performance.now() - t0; if (min > gone && !FAST) await sleep(min - gone); }
// the balance is kept fresh while idle (another tab or the casino can change it)
setInterval(async () => { if (STAKE.replay || STAKE.local || !UI.config || S.busy || Auto.left > 0 || !STAKE.sid || !$('fatal').hidden) return; try { const b = await Server.balance(); if (!S.busy) { S.balance = b.balance.amount; UI.draw(); } } catch (e) { trace('balancePoll', e.code); } }, 60000);

// ---- replay: ?replay=true&game&version&mode&event&rgs_url[&amount&currency&social&lang]. No wallet calls at all.
const RP = { round: null, cost: 0, label: '', played: false };
async function stakeReplayLoad() {
  const mode = Q.get('mode') || 'BASE', amount = Math.round(+Q.get('amount') || API);
  const d = await Server.replay(Q.get('game') || '', Q.get('version') || '', mode, Q.get('event') || '');
  const r = normRound({ state: d.state, payoutMultiplier: d.payoutMultiplier, mode, amount, active: false, betID: 'Replay' }, mode, amount);
  if (!r.ev || !Array.isArray(r.ev.steps)) throw new ApiError('ERR_VAL', 404, 'no replay data');
  const def = MODE[mode]; if (!def) throw new ApiError('ERR_VAL', 404, 'unknown mode');
  const costMult = +d.costMultiplier || def.cost;
  if (r.finalH != null) r.payout = Math.round(r.finalH * amount / 100);   // the book's own total
  RP.round = r; RP.cost = Math.round(amount * costMult); RP.label = def.label; RP.costMult = costMult;
  return { replay: true, balance: { amount: 0, currency: STAKE.currency }, config: { betLevels: [amount], defaultBetLevel: amount, minBet: amount, maxBet: amount, stepBet: 0, jurisdiction: {} }, round: null };
}
function replayLine(win) {
  const r = RP.round, s = `Replay. ${RP.label}: base bet ${fmtMoney(r.amount)} x ${fmtPlain(RP.costMult)} = price ${fmtMoney(RP.cost)}`;
  return win == null ? s + '. Press Spin to play it.' : `${s}. Win ${fmtMoney(r.payout)} (${fmtPlain(r.payout / r.amount)}x). Press Spin to play it again.`;
}
function stakeReplayReady() {
  document.documentElement.classList.add('stake-replay');
  if (STAKE.social) startSocial();
  $('replayInfo').hidden = false; $('replayInfo').textContent = replayLine(); UI.draw();
}
async function stakeReplayPlay() {
  if (S.busy || !RP.round) return;
  S.busy = true; UI.draw();
  try { await playRound(Object.assign({}, RP.round)); trace('replayDone', { payout: RP.round.payout }); }
  catch (e) { S.errors.push('replay: ' + String(e && e.stack || e)); trace('replayError', String(e && e.message)); toast('This replay could not be shown.'); }
  finally { S.busy = false; RP.played = true; $('replayInfo').textContent = replayLine(true); UI.draw(); }
}
boot();

})();
