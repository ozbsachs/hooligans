(function(){'use strict';
const ART={"egg_cashTower":{"f":"egg_cashTower.webp","w":375,"h":1148,"src":"props/easter/cash-tower-cut.png","base":0.9983,"v":"6bf24e6916"},"egg_cashPile":{"f":"egg_cashPile.webp","w":520,"h":465,"src":"props/easter/cash-pile-cut.png","base":0.8767,"v":"52cae54c6c"},"egg_cashPallet":{"f":"egg_cashPallet.webp","w":620,"h":653,"src":"props/easter/cash-pallet-cut.png","base":0.9955,"v":"6955d72e58"},"egg_cashDuffel":{"f":"egg_cashDuffel.webp","w":520,"h":471,"src":"props/easter/cash-duffel-cut.png","base":0.9939,"v":"585be0532e"},"egg_cashDuffelB":{"f":"egg_cashDuffelB.webp","w":520,"h":386,"src":"props/easter/cash-duffel-b-cut.png","base":0.9932,"v":"e6c88fff4d"},"egg_safe":{"f":"egg_safe.webp","w":482,"h":588,"src":"props/easter/safe-cut.png","base":0.9966,"v":"5cf9144822"},"egg_champagne":{"f":"egg_champagne.webp","w":272,"h":861,"src":"props/easter/champagne-cut.png","base":0.9977,"v":"c86c7ba718"},"egg_goldStack":{"f":"egg_goldStack.webp","w":520,"h":418,"src":"props/easter/gold-stack-cut.png","base":0.9987,"v":"2bb9218b59"},"bg":{"f":"bg.webp","w":2200,"h":1228,"src":"bg/office-C1.png","v":"380bdbd731"},"frame":{"f":"frame.webp","w":1500,"h":1223,"src":"frame/frame-C1-cut.png","topStep":3,"top":[0,135,131,127,123,68,63,60,57,55,52,50,48,45,43,40,38,35,33,30,28,25,23,21,19,17,14,12,9,7,5,3,2,1,3,5,8,10,12,15,17,19,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,25,27,30,33,36,39,41,44,46,48,50,53,56,64,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,70,72,72,72,72,71,70,70,69,69,68,68,68,67,67,67,67,66,66,65,65,65,64,64,63,63,63,63,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,58,52,49,47,45,43,40,37,34,31,29,29,29,29,29,29,29,29,29,29,29,29,29,29,30,33,38,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,40,35,31,29,28,28,28,28,28,28,28,28,28,28,28,28,29,29,31,34,37,40,43,45,48,50,52,62,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,68,69,69,69,69,69,68,67,66,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,65,55,52,49,47,44,42,40,37,35,33,31,28,26,24,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,22,21,19,17,14,12,10,8,6,3,2,1,3,5,8,11,14,16,19,21,23,25,28,30,33,35,38,40,42,45,47,49,51,54,56,58,61,65,123,126,130,133,138],"v":"0576c431da"},"hudArrow":{"f":"hudArrow.webp","w":328,"h":327,"src":"hud/hud-C1-cut.png","x":0,"y":0,"cw":326,"of":[1600,327],"v":"48fd252d59"},"hudPanelL":{"f":"hudPanelL.webp","w":116,"h":327,"src":"hud/hud-C1-cut.png","x":326,"y":0,"cw":114,"of":[1600,327],"v":"b237c943e5"},"hudPanelM":{"f":"hudPanelM.webp","w":622,"h":327,"src":"hud/hud-C1-cut.png","x":440,"y":0,"cw":620,"of":[1600,327],"v":"bbe9455337"},"hudPanelR":{"f":"hudPanelR.webp","w":114,"h":327,"src":"hud/hud-C1-cut.png","x":1060,"y":0,"cw":112,"of":[1600,327],"v":"a16c429cb6"},"hudSpin":{"f":"hudSpin.webp","w":323,"h":327,"src":"hud/hud-C1-cut.png","x":1172,"y":0,"cw":428,"of":[1600,327],"v":"7fb33899bc"},"ledge":{"f":"ledge.webp","w":328,"h":327,"src":"hud/hud-C1-cut.png","of":[1600,327],"top":[0.0238,0.1424],"v":"d8a7199b49"},"hudAuto":{"f":"hudAuto.webp","w":117,"h":115,"src":"hud/hud-C1-cut.png","x":1483,"y":57,"cw":117,"of":[1600,327],"v":"a25509379b"},"hudTurbo":{"f":"hudTurbo.webp","w":125,"h":115,"src":"hud/hud-C1-cut.png","x":1463,"y":169,"cw":125,"of":[1600,327],"v":"c073c36f8c"},"logo":{"f":"logo.webp","w":800,"h":407,"src":"logo/logo-C-raster-cut.png","v":"f7930692f6"},"man":{"f":"man.webp","w":1500,"h":1212,"src":"hero/man-A-cut-pass6b.png","v":"d559127504"},"sym0":{"f":"sym0.webp","w":360,"h":337,"src":"symbols/yacht-cut.png","name":"YACHT","v":"e8485ba16d"},"sym1":{"f":"sym1.webp","w":360,"h":466,"src":"symbols/briefcase-cut.png","name":"BRIEFCASE","v":"e89d57a682"},"sym2":{"f":"sym2.webp","w":360,"h":591,"src":"symbols/gold-watch-cut.png","name":"GOLD WATCH","v":"3dd925c28a"},"sym3":{"f":"sym3-r8.webp","w":360,"h":437,"src":"symbols/royal-A-cut.png","name":"ACE","v":"a1c087e2cf"},"sym4":{"f":"sym4-r8.webp","w":360,"h":478,"src":"symbols/royal-K-cut.png","name":"KING","v":"d198f14f09"},"sym5":{"f":"sym5-r8.webp","w":360,"h":495,"src":"symbols/royal-Q-cut.png","name":"QUEEN","v":"7f611041b1"},"sym6":{"f":"sym6-r8.webp","w":360,"h":573,"src":"symbols/royal-J-cut.png","name":"JACK","v":"754eef5ed2"},"sym7":{"f":"sym7-r8.webp","w":360,"h":343,"src":"symbols/royal-10-cut.png","name":"TEN","v":"ab04eb6b99"},"sym8":{"f":"sym8-r8.webp","w":360,"h":443,"src":"symbols/whisky-w-cut.png","name":"WHISKY","v":"ca1a554618"},"sym9":{"f":"sym9-r8.webp","w":360,"h":326,"src":"symbols/scatter-fs-a-cut.png","name":"SCATTER","v":"575b2b833c"},"sym10":{"f":"sym10.webp","w":360,"h":348,"src":"symbols/contract-cut.png","name":"CONTRACT","v":"a120f4e03c"},"wild_glass_back":{"f":"wild_glass_back.webp","w":360,"h":440,"src":"layers/whisky-painted/glass_back.png","layer":"wild","v":"502012421b"},"wild_whisky_body":{"f":"wild_whisky_body.webp","w":360,"h":440,"src":"layers/whisky-painted/whisky_body.png","layer":"wild","v":"4c89a3ba18"},"wild_whisky_surface":{"f":"wild_whisky_surface.webp","w":360,"h":440,"src":"layers/whisky-painted/whisky_surface.png","layer":"wild","v":"9fc156ea37"},"wild_ice_1":{"f":"wild_ice_1.webp","w":360,"h":440,"src":"layers/whisky-painted/ice_1.png","layer":"wild","v":"d323a8aab1"},"wild_ice_2":{"f":"wild_ice_2.webp","w":360,"h":440,"src":"layers/whisky-painted/ice_2.png","layer":"wild","v":"c8e38b24ba"},"wild_ice_3":{"f":"wild_ice_3.webp","w":360,"h":440,"src":"layers/whisky-painted/ice_3.png","layer":"wild","v":"11e924af0b"},"wild_whisky_front":{"f":"wild_whisky_front.webp","w":360,"h":440,"src":"layers/whisky-painted/whisky_front.png","layer":"wild","v":"857ae22424"},"wild_glass_front":{"f":"wild_glass_front.webp","w":360,"h":440,"src":"layers/whisky-painted/glass_front.png","layer":"wild","v":"5d915b6650"},"letters_gold":{"f":"letters_gold.webp","w":1099,"h":948,"src":"lettering/glyphs","letters":{"cap":1,"cw":1.404,"ch":1.4091,"base":1.1717,"pad":0.0303,"cols":7,"rows":6,"space":0.298,"g":{"0":[0,0.8333,0.8232,-0.0051],"1":[1,0.5455,0.8232,0.1364],"2":[2,0.7576,0.8232,0.0303],"3":[3,0.7828,0.8232,0.0202],"4":[4,0.8636,0.8232,-0.0202],"5":[5,0.7828,0.8232,0.0202],"6":[6,0.7929,0.8232,0.0152],"7":[7,0.7626,0.8232,0.0303],"8":[8,0.803,0.8232,0.0101],"9":[9,0.7929,0.8232,0.0152],"A":[10,1.0303,1.101,0.0354],"B":[11,0.8939,0.9646,0.0354],"C":[12,0.8889,0.9596,0.0354],"D":[13,0.9646,1.0354,0.0354],"E":[14,0.8586,0.9293,0.0354],"F":[15,0.8232,0.8939,0.0354],"G":[16,0.9949,1.0657,0.0354],"H":[17,1.0152,1.0859,0.0354],"I":[18,0.4747,0.5455,0.0354],"J":[19,0.697,0.7677,0.0354],"K":[20,0.9848,1.0556,0.0354],"L":[21,0.8232,0.8939,0.0354],"M":[22,1.1717,1.2424,0.0354],"N":[23,0.9798,1.0505,0.0354],"O":[24,0.9747,1.0455,0.0354],"P":[25,0.8535,0.9242,0.0354],"Q":[26,1.0101,1.0808,0.0354],"R":[27,0.9697,1.0404,0.0354],"S":[28,0.7626,0.8333,0.0354],"T":[29,0.8939,0.9646,0.0354],"U":[30,0.9798,1.0505,0.0354],"V":[31,1.0202,1.0909,0.0354],"W":[32,1.3434,1.4141,0.0354],"X":[33,0.9899,1.0606,0.0354],"Y":[34,0.9798,1.0505,0.0354],"Z":[35,0.8232,0.8939,0.0354],"x":[36,0.6313,0.702,0.0354],"$":[37,0.7626,0.8333,0.0354],",":[38,0.2929,0.3636,0.0354],".":[39,0.2929,0.3636,0.0354],"%":[40,1.0404,1.1111,0.0354]},"kern":{"$1":-0.1869,"$2":-0.0606,"$3":-0.0354,"$4":0.0253,"$5":-0.0455,"$6":-0.0152,"$7":-0.0909,"$9":-0.0758,",0":-0.0505,",1":-0.1212,",2":-0.0253,",3":-0.0152,",5":-0.0202,",6":-0.0657,",7":-0.1212,",8":-0.0152,",9":-0.0606,".0":-0.0455,".1":-0.1212,".2":-0.0253,".3":-0.0152,".5":-0.0202,".6":-0.0606,".7":-0.1212,".8":-0.0152,".9":-0.0606,"x1":-0.1768,"x2":-0.0758,"x3":-0.0404,"x4":0.0202,"x5":-0.0505,"x6":-0.0303,"x7":-0.0303,"x9":-0.0152,"%1":-0.1869,"%2":-0.0455,"%3":-0.0303,"%4":0.0253,"%5":-0.0354,"%6":-0.0253,"%7":-0.202,"%9":-0.0758,"K0":-0.1111,"K1":-0.1616,"K2":-0.0253,"K3":-0.0152,"K4":-0.1313,"K5":-0.0202,"K6":-0.1212,"K7":-0.1263,"K8":-0.0556,"K9":-0.0606,"M0":-0.0909,"M1":-0.1465,"M2":-0.0303,"M3":-0.0202,"M4":-0.0758,"M5":-0.0253,"M6":-0.1111,"M7":-0.0758,"M8":-0.0556,"M9":-0.0657,"0,":-0.0404,"0.":-0.0455,"0K":-0.0859,"0M":-0.096,"1$":-0.1364,"1,":-0.1212,"1.":-0.1212,"1x":-0.2222,"1%":-0.2222,"1K":-0.1364,"1M":-0.1364,"2$":-0.0404,"2,":-0.0556,"2.":-0.0556,"2x":-0.0404,"2%":-0.0556,"2K":-0.0707,"2M":-0.0707,"3$":-0.0202,"3,":-0.0253,"3.":-0.0253,"3x":-0.0202,"3%":-0.0556,"3K":-0.0657,"3M":-0.0657,"4,":-0.0303,"4.":-0.0303,"4%":-0.0354,"4K":-0.0556,"4M":-0.0556,"5$":-0.0253,"5,":-0.0303,"5.":-0.0303,"5x":-0.0202,"5%":-0.0808,"5K":-0.0505,"5M":-0.0707,"6$":-0.0202,"6,":-0.0253,"6.":-0.0303,"6x":-0.0152,"6%":-0.0657,"6K":-0.0556,"6M":-0.0758,"7$":-0.0505,"7,":-0.1212,"7.":-0.1212,"7x":-0.0808,"7%":-0.0303,"7K":-0.0253,"7M":-0.0455,"8%":-0.0505,"8K":-0.0556,"8M":-0.0606,"9$":-0.0253,"9,":-0.0657,"9.":-0.0707,"9x":-0.0253,"9%":-0.0202,"9K":-0.1061,"9M":-0.1162,"$,":-0.0455,"$.":-0.0455,"$x":-0.0354,"$%":-0.0909,"$K":-0.0859,"$M":-0.096,",$":-0.0303,",.":-0.0303,",x":-0.0657,",%":-0.1212,",K":-0.0303,",M":-0.0303,".$":-0.0303,".,":-0.0303,".x":-0.0657,".%":-0.1212,".K":-0.0303,".M":-0.0303,"x$":-0.0455,"x,":-0.0606,"x.":-0.0606,"x%":-0.0354,"xK":-0.1313,"xM":-0.1364,"%$":-0.0354,"%,":-0.0354,"%.":-0.0354,"%x":-0.0354,"%K":-0.0606,"%M":-0.0657,"K$":-0.0303,"K,":-0.0303,"K.":-0.0303,"Kx":-0.197,"K%":-0.1212,"KM":0.0152,"M$":-0.0354,"M,":-0.0354,"M.":-0.0354,"Mx":-0.1364,"M%":-0.0707,"AA":0.0152,"AB":0.0152,"AC":-0.1212,"AG":-0.1212,"AH":0.0152,"AI":0.0152,"AJ":0.0152,"AK":0.0152,"AL":0.0152,"AM":0.0152,"AN":0.0152,"AO":-0.1212,"AP":0.0152,"AQ":-0.1263,"AS":0.0152,"AT":-0.1919,"AU":-0.1515,"AV":-0.2222,"AW":-0.2222,"AX":0.0152,"AY":-0.2222,"AZ":0.0152,"BA":-0.0404,"BB":-0.0404,"BD":-0.0404,"BE":-0.0404,"BF":-0.0404,"BH":-0.0354,"BI":-0.0404,"BK":-0.0354,"BL":-0.0354,"BM":-0.0404,"BN":-0.0404,"BP":-0.0354,"BR":-0.0404,"BT":-0.0354,"BU":-0.0758,"BV":-0.0707,"BW":-0.0707,"BX":-0.0354,"BY":-0.0707,"BZ":-0.0303,"CT":-0.0253,"CU":-0.0202,"CV":-0.0202,"CW":-0.0202,"CY":-0.0202,"DA":-0.1414,"DB":-0.0859,"DD":-0.0859,"DE":-0.0808,"DF":-0.0859,"DH":-0.0859,"DI":-0.0859,"DJ":-0.0556,"DK":-0.0859,"DL":-0.0808,"DM":-0.096,"DN":-0.101,"DP":-0.0859,"DR":-0.0859,"DU":-0.0859,"DV":-0.1313,"DW":-0.1263,"DX":-0.1364,"DY":-0.1263,"DZ":-0.0253,"EA":-0.0152,"EB":-0.0152,"ED":-0.0152,"EE":-0.0152,"EF":-0.0152,"EI":-0.0152,"EM":-0.0152,"EN":-0.0152,"ER":-0.0152,"ET":-0.0404,"EU":-0.0556,"EV":-0.0556,"EW":-0.0556,"EY":-0.0556,"FA":-0.2222,"FB":-0.0152,"FE":-0.0152,"FJ":-0.1869,"FM":-0.0303,"FN":-0.0202,"FR":-0.0152,"FX":-0.0354,"GA":-0.0758,"GB":-0.0758,"GC":0.0152,"GD":-0.0808,"GE":-0.0758,"GF":-0.0808,"GG":0.0152,"GH":-0.0707,"GI":-0.0758,"GJ":-0.0657,"GK":-0.0758,"GL":-0.0707,"GM":-0.0758,"GN":-0.0758,"GO":0.0152,"GP":-0.0707,"GQ":0.0152,"GR":-0.0758,"GT":-0.1212,"GU":-0.0808,"GV":-0.1162,"GW":-0.1162,"GX":-0.0707,"GY":-0.1162,"GZ":-0.0758,"HA":0.0152,"HB":0.0152,"HC":-0.0808,"HD":0.0152,"HE":0.0152,"HF":0.0152,"HG":-0.0808,"HH":0.0152,"HI":0.0152,"HJ":0.0152,"HK":0.0152,"HL":0.0152,"HM":0.0152,"HN":0.0152,"HO":-0.0808,"HP":0.0152,"HQ":-0.0808,"HR":0.0152,"HS":0.0152,"HU":0.0152,"HV":0.0152,"HW":0.0152,"HX":0.0152,"HY":0.0152,"HZ":0.0152,"IC":-0.0808,"IG":-0.0808,"IO":-0.0808,"IQ":-0.0808,"JA":-0.1414,"JB":0.0152,"JC":-0.0808,"JD":0.0152,"JE":0.0152,"JF":0.0152,"JG":-0.0808,"JH":0.0152,"JI":0.0152,"JJ":-0.1162,"JK":0.0152,"JL":0.0152,"JO":-0.0808,"JP":0.0152,"JQ":-0.0808,"JR":0.0152,"JS":-0.0455,"JU":0.0152,"JV":0.0152,"JW":0.0152,"JY":0.0152,"JZ":-0.0303,"KA":0.0152,"KB":0.0152,"KC":-0.1263,"KG":-0.1263,"KH":0.0152,"KI":0.0152,"KJ":0.0152,"KK":0.0152,"KL":0.0152,"KN":0.0152,"KO":-0.1212,"KP":0.0152,"KQ":-0.1263,"KS":0.0152,"KT":-0.0657,"KU":-0.0455,"KV":-0.0455,"KW":-0.0455,"KX":0.0152,"KY":-0.0455,"KZ":0.0152,"LA":-0.0202,"LB":-0.0202,"LD":-0.0202,"LE":-0.0202,"LF":-0.0202,"LH":-0.0152,"LI":-0.0152,"LJ":-0.0152,"LK":-0.0152,"LL":-0.0152,"LM":-0.0152,"LN":-0.0152,"LP":-0.0152,"LR":-0.0202,"LT":-0.2222,"LU":-0.0808,"LV":-0.2222,"LW":-0.2222,"LX":-0.0152,"LY":-0.2222,"LZ":-0.0152,"MC":-0.0859,"MG":-0.0859,"MO":-0.0859,"MQ":-0.0859,"MT":-0.0202,"NA":-0.096,"NB":0.0152,"NC":-0.0909,"ND":0.0152,"NE":0.0152,"NF":0.0152,"NG":-0.0909,"NH":0.0152,"NI":0.0152,"NJ":-0.0909,"NK":0.0152,"NL":0.0152,"NO":-0.0909,"NP":0.0152,"NQ":-0.0909,"NR":0.0152,"NS":-0.0455,"NU":0.0152,"NV":0.0152,"NW":0.0152,"NY":0.0152,"NZ":-0.0303,"OA":-0.1313,"OB":-0.0859,"OD":-0.0859,"OE":-0.0808,"OF":-0.0859,"OH":-0.0859,"OI":-0.0859,"OJ":-0.0556,"OK":-0.0859,"OL":-0.0808,"OM":-0.096,"ON":-0.101,"OP":-0.0859,"OR":-0.0859,"OU":-0.0859,"OV":-0.1313,"OW":-0.1263,"OX":-0.1263,"OY":-0.1263,"OZ":-0.0253,"PA":-0.2222,"PB":-0.0404,"PD":-0.0404,"PE":-0.0354,"PF":-0.0404,"PH":-0.0404,"PI":-0.0404,"PJ":-0.2222,"PK":-0.0354,"PL":-0.0354,"PM":-0.0556,"PN":-0.0505,"PP":-0.0354,"PR":-0.0404,"PU":-0.0404,"PV":-0.0404,"PW":-0.0354,"PX":-0.0606,"PY":-0.0354,"QC":-0.0253,"QG":-0.0253,"QO":-0.0253,"QQ":-0.0253,"QT":-0.0354,"QU":-0.1212,"QV":-0.1616,"QW":-0.1566,"QY":-0.1566,"RA":0.0152,"RB":0.0152,"RC":-0.1212,"RG":-0.1212,"RH":0.0152,"RI":0.0152,"RJ":0.0152,"RK":0.0152,"RL":0.0152,"RM":0.0152,"RN":0.0152,"RO":-0.1162,"RP":0.0152,"RQ":-0.1212,"RS":0.0152,"RT":-0.1111,"RU":-0.1515,"RV":-0.1515,"RW":-0.1515,"RX":0.0152,"RY":-0.1515,"RZ":0.0152,"SA":-0.0505,"SB":-0.0354,"SD":-0.0354,"SE":-0.0354,"SF":-0.0354,"SH":-0.0354,"SI":-0.0354,"SJ":-0.0202,"SK":-0.0354,"SL":-0.0354,"SM":-0.0505,"SN":-0.0455,"SP":-0.0354,"SR":-0.0354,"ST":-0.0505,"SU":-0.0354,"SV":-0.0354,"SW":-0.0354,"SX":-0.0455,"SY":-0.0354,"SZ":-0.0404,"TA":-0.1919,"TJ":-0.1919,"TM":-0.0303,"TN":-0.0202,"TX":-0.0354,"TZ":-0.0152,"UA":-0.1616,"UB":0.0152,"UC":-0.0909,"UD":0.0152,"UE":0.0152,"UF":0.0152,"UG":-0.0909,"UH":0.0152,"UI":0.0152,"UJ":-0.1313,"UK":0.0152,"UL":0.0152,"UO":-0.0909,"UP":0.0152,"UQ":-0.0909,"UR":0.0152,"US":-0.0455,"UU":0.0152,"UV":0.0152,"UW":0.0152,"UY":0.0152,"UZ":-0.0303,"VA":-0.2222,"VB":0.0152,"VC":-0.1313,"VD":0.0152,"VE":0.0152,"VF":0.0152,"VG":-0.1313,"VH":0.0152,"VI":0.0152,"VJ":-0.2121,"VK":0.0152,"VL":0.0152,"VO":-0.1212,"VP":0.0152,"VQ":-0.1263,"VR":0.0152,"VS":-0.0505,"VU":0.0152,"VV":0.0152,"VW":0.0152,"VY":0.0152,"VZ":-0.0303,"WA":-0.2222,"WC":-0.1313,"WG":-0.1313,"WJ":-0.2172,"WO":-0.1212,"WQ":-0.1263,"WS":-0.0505,"WX":-0.0152,"WZ":-0.0354,"XA":0.0152,"XB":0.0152,"XC":-0.1212,"XG":-0.1212,"XH":0.0152,"XI":0.0152,"XJ":0.0152,"XK":0.0152,"XL":0.0152,"XM":0.0152,"XN":0.0152,"XO":-0.1162,"XP":0.0152,"XQ":-0.1212,"XS":0.0152,"XT":-0.0303,"XX":0.0152,"XZ":0.0152,"YA":-0.2222,"YB":0.0152,"YC":-0.1263,"YD":0.0152,"YE":0.0152,"YF":0.0152,"YG":-0.1263,"YH":0.0152,"YI":0.0152,"YJ":-0.2121,"YK":0.0152,"YL":0.0152,"YO":-0.1162,"YP":0.0152,"YQ":-0.1212,"YR":0.0152,"YS":-0.0455,"YU":0.0152,"YV":0.0152,"YW":0.0152,"YY":0.0152,"YZ":-0.0303,"ZA":-0.0152,"ZM":-0.0152,"ZN":-0.0152,"ZT":-0.0253,"ZX":-0.0152,"ZZ":-0.0152}},"v":"49466b69b6"},"letters_ink":{"f":"letters_ink.webp","w":630,"h":540,"src":"lettering/glyphs-ink","v":"a5c7666821"},"bgBonus2":{"f":"bgBonus2.webp","w":2200,"h":1228,"src":"bg/bonus/hostile-takeover.png","opaque":true,"v":"3a65bf196d"},"part_yacht_yacht":{"f":"part_yacht_yacht.webp","w":360,"h":338,"src":"layers/yacht/yacht.png","part":"yacht","box":[0,0,1,1],"piv":[0.5,0.7994],"v":"ff9626aef5"},"part_yacht_wake":{"f":"part_yacht_wake.webp","w":315,"h":141,"src":"layers/yacht/wake.png","part":"yacht","box":[0.0319,0.7427,0.8754,0.4175],"piv":[0.5347,0.6163],"v":"812fb66983"},"part_yacht_flag":{"f":"part_yacht_flag.webp","w":109,"h":82,"src":"layers/yacht/flag.png","part":"yacht","box":[0.6535,-0.1375,0.3024,0.2411],"piv":[0.0653,1],"v":"6b5f1a9d42"},"parts_yacht":{"f":"part_yacht_yacht.webp","w":360,"h":338,"src":"layers/yacht","sym":0,"order":["yacht","wake","flag"],"squash":1,"v":"ff9626aef5"},"part_watch_watch":{"f":"part_watch_watch.webp","w":360,"h":585,"src":"layers/watch/watch.png","part":"watch","box":[0,0,1,1],"piv":[0.414,0.4512],"v":"8dcc723b47"},"part_watch_hand_hour":{"f":"part_watch_hand_hour.webp","w":31,"h":84,"src":"layers/watch/hand_hour.png","part":"watch","box":[0.3737,0.3355,0.086,0.1438],"piv":[0.4688,0.8046],"v":"066d106689"},"part_watch_hand_minute":{"f":"part_watch_hand_minute.webp","w":26,"h":139,"src":"layers/watch/hand_minute.png","part":"watch","box":[0.379,0.2777,0.0726,0.238],"piv":[0.4815,0.7292],"v":"50208dbe59"},"parts_watch":{"f":"part_watch_watch.webp","w":360,"h":585,"src":"layers/watch","sym":2,"order":["watch","hand_hour","hand_minute"],"squash":0.918,"v":"8dcc723b47"},"hudBuy":{"f":"hudBuy.webp","w":326,"h":327,"src":"ui/buy-tile.png","x":0,"y":0,"cw":326,"of":[1600,327],"words":[0.5568,0.5105],"box":[0.2396,0.2649,0.6342,0.4912],"v":"41f36b4c65"},"deckDesk":{"f":"deckDesk.webp","w":1268,"h":248,"src":"ui/deck-desktop.png","bal":[0.0355,0.1653,0.3754,0.3306],"bet":[0.429,0.1653,0.2177,0.3306],"win":[0.6664,0.1653,0.2965,0.3306],"menu":[0.0339,0.5887,0.22,0.2258],"minus":[0.2752,0.5887,0.2161,0.2258],"plus":[0.5071,0.5887,0.2208,0.2258],"sound":[0.7437,0.5887,0.2208,0.2258],"v":"ef9033e6fe"},"deckPhone":{"f":"deckPhone.webp","w":900,"h":200,"src":"ui/deck-phone.png","menu":[0.0311,0.12,0.1389,0.36],"bal":[0.1833,0.15,0.6311,0.29],"sound":[0.83,0.12,0.1389,0.36],"bet":[0.0378,0.55,0.3944,0.29],"win":[0.4556,0.55,0.5033,0.29],"v":"fc81f8fcd7"},"iconMenu":{"f":"iconMenu.webp","w":96,"h":96,"src":"ui/icon-menu.png","v":"9dcd4d1d08"},"iconMinus":{"f":"iconMinus.webp","w":96,"h":96,"src":"ui/icon-minus.png","v":"40fe47bab8"},"iconPlus":{"f":"iconPlus.webp","w":96,"h":96,"src":"ui/icon-plus.png","v":"f92512cc6e"},"iconSound":{"f":"iconSound.webp","w":96,"h":96,"src":"ui/icon-sound.png","v":"713adba798"},"iconMuted":{"f":"iconMuted.webp","w":96,"h":96,"src":"ui/icon-sound-muted.png","v":"aa75308f0d"},"chairGround":{"f":"chairGround.webp","w":1140,"h":433,"src":"props/chair-ground.png","box":[-0.001,0.7643,1.0757,0.5062],"v":"5b740b35fe"},"wild_w_mark":{"f":"wild_w_mark.webp","w":360,"h":440,"src":"layers/whisky-painted/w_mark.png","layer":"wild","v":"36ff33c5c1"},"ovTitle1":{"f":"ov/title1.webp","w":1303,"h":436,"src":"overlay/title-hostile-takeover.webp","v":"4633c7c7fe"},"ovLine1":{"f":"ov/line1.webp","w":1181,"h":118,"src":"overlay/title-hostile-takeover-line.webp","v":"0e58d60e71"},"ovTitle2":{"f":"ov/title2.webp","w":1330,"h":702,"src":"overlay/title-super-takeover.webp","v":"6e368b9b75"},"ovLine2":{"f":"ov/line2.webp","w":1057,"h":131,"src":"overlay/title-super-takeover-line.webp","v":"fcc871e658"},"ovTitle3":{"f":"ov/title3.webp","w":1973,"h":890,"src":"overlay/title-epic-takeover.webp","v":"6862072d78"},"ovLine3":{"f":"ov/line3.webp","w":973,"h":131,"src":"overlay/title-epic-takeover-line.webp","v":"b389028932"},"ovPlate":{"f":"ov/plate.webp","w":1200,"h":360,"src":"overlay/plate-banner.webp","slice":150,"gold":{"top":0.1872,"h":1.5911,"space":0.3005,"g":{"0":["0",0.7241,0.6059,-0.0739],"1":["1",0.5714,0.6059,0],"2":["2",0.6749,0.6059,-0.0493],"3":["3",0.7044,0.6059,-0.064],"4":["4",0.7291,0.6059,-0.0788],"5":["5",0.6995,0.6059,-0.064],"6":["6",0.7143,0.6059,-0.069],"7":["7",0.67,0.6059,-0.0493],"8":["8",0.734,0.6059,-0.0788],"9":["9",0.7094,0.6059,-0.069],"A":["A",0.9754,0.8473,-0.0788],"B":["B",0.8768,0.7488,-0.0788],"C":["C",0.9754,0.8473,-0.0788],"D":["D",0.9852,0.8571,-0.0788],"E":["E",0.8571,0.7291,-0.0788],"F":["F",0.8571,0.7291,-0.0788],"G":["G",1.0148,0.8867,-0.0788],"H":["H",0.9557,0.8276,-0.0788],"I":["I",0.6059,0.4778,-0.0788],"J":["J",0.6404,0.5123,-0.0788],"K":["K",1.0197,0.8916,-0.0788],"L":["L",0.867,0.7389,-0.0788],"M":["M",1.266,1.1379,-0.0788],"N":["N",1.0099,0.8818,-0.0788],"O":["O",1.0197,0.8916,-0.0788],"P":["P",0.8768,0.7488,-0.0788],"Q":["Q",1.0197,0.8916,-0.0788],"R":["R",0.9655,0.8374,-0.0788],"S":["S",0.7094,0.5813,-0.0788],"T":["T",0.8719,0.7438,-0.0788],"U":["U",0.8966,0.7685,-0.0788],"V":["V",0.9507,0.8227,-0.0788],"W":["W",1.266,1.1379,-0.0788],"X":["X",1.0049,0.8768,-0.0788],"Y":["Y",0.9606,0.8325,-0.0788],"Z":["Z",0.798,0.67,-0.0788],"x":["times",0.6946,0.5665,-0.0788],"$":["dollar",0.7192,0.5911,-0.0788],".":["period",0.399,0.2709,-0.0788],",":["comma",0.399,0.2709,-0.0788]}},"v":"dcef190db6"},"ovTag":{"f":"ov/tag.webp","w":240,"h":148,"src":"overlay/plate-tag.webp","slice":60,"v":"c9bfe30473"},"ovYes":{"f":"ov/yes.webp","w":659,"h":118,"src":"overlay/word-approved-green.webp","v":"56a2eac4f6"},"ovNo":{"f":"ov/no.webp","w":625,"h":117,"src":"overlay/word-declined-red.webp","v":"807d157105"},"ovG_0":{"f":"ov/g/0.webp","w":147,"h":323,"src":"overlay/glyphs/0.webp","v":"845af49596"},"ovG_1":{"f":"ov/g/1.webp","w":116,"h":323,"src":"overlay/glyphs/1.webp","v":"d6b53355c8"},"ovG_2":{"f":"ov/g/2.webp","w":137,"h":323,"src":"overlay/glyphs/2.webp","v":"45f8c16de0"},"ovG_3":{"f":"ov/g/3.webp","w":143,"h":323,"src":"overlay/glyphs/3.webp","v":"f536e3d0f8"},"ovG_4":{"f":"ov/g/4.webp","w":148,"h":323,"src":"overlay/glyphs/4.webp","v":"0df0855448"},"ovG_5":{"f":"ov/g/5.webp","w":142,"h":323,"src":"overlay/glyphs/5.webp","v":"616f8ff73b"},"ovG_6":{"f":"ov/g/6.webp","w":145,"h":323,"src":"overlay/glyphs/6.webp","v":"7d0bfa6bd9"},"ovG_7":{"f":"ov/g/7.webp","w":136,"h":323,"src":"overlay/glyphs/7.webp","v":"06185349ab"},"ovG_8":{"f":"ov/g/8.webp","w":149,"h":323,"src":"overlay/glyphs/8.webp","v":"bde2c6d761"},"ovG_9":{"f":"ov/g/9.webp","w":144,"h":323,"src":"overlay/glyphs/9.webp","v":"c31419de38"},"ovG_A":{"f":"ov/g/A.webp","w":198,"h":323,"src":"overlay/glyphs/A.webp","v":"3423ad2d9b"},"ovG_B":{"f":"ov/g/B.webp","w":178,"h":323,"src":"overlay/glyphs/B.webp","v":"c70bbe266a"},"ovG_C":{"f":"ov/g/C.webp","w":198,"h":323,"src":"overlay/glyphs/C.webp","v":"baef48e376"},"ovG_D":{"f":"ov/g/D.webp","w":200,"h":323,"src":"overlay/glyphs/D.webp","v":"62c9c246a2"},"ovG_E":{"f":"ov/g/E.webp","w":174,"h":323,"src":"overlay/glyphs/E.webp","v":"5be65bb441"},"ovG_F":{"f":"ov/g/F.webp","w":174,"h":323,"src":"overlay/glyphs/F.webp","v":"43d828dd5a"},"ovG_G":{"f":"ov/g/G.webp","w":206,"h":323,"src":"overlay/glyphs/G.webp","v":"973e4d49f4"},"ovG_H":{"f":"ov/g/H.webp","w":194,"h":323,"src":"overlay/glyphs/H.webp","v":"0b4f178715"},"ovG_I":{"f":"ov/g/I.webp","w":123,"h":323,"src":"overlay/glyphs/I.webp","v":"6776a8b9b3"},"ovG_J":{"f":"ov/g/J.webp","w":130,"h":323,"src":"overlay/glyphs/J.webp","v":"aaacac4205"},"ovG_K":{"f":"ov/g/K.webp","w":207,"h":323,"src":"overlay/glyphs/K.webp","v":"e47a761ed2"},"ovG_L":{"f":"ov/g/L.webp","w":176,"h":323,"src":"overlay/glyphs/L.webp","v":"6fce743b32"},"ovG_M":{"f":"ov/g/M.webp","w":257,"h":323,"src":"overlay/glyphs/M.webp","v":"96998f7aca"},"ovG_N":{"f":"ov/g/N.webp","w":205,"h":323,"src":"overlay/glyphs/N.webp","v":"16c5c8fe70"},"ovG_O":{"f":"ov/g/O.webp","w":207,"h":323,"src":"overlay/glyphs/O.webp","v":"594081f2b2"},"ovG_P":{"f":"ov/g/P.webp","w":178,"h":323,"src":"overlay/glyphs/P.webp","v":"af7274f890"},"ovG_Q":{"f":"ov/g/Q.webp","w":207,"h":323,"src":"overlay/glyphs/Q.webp","v":"f62b36587c"},"ovG_R":{"f":"ov/g/R.webp","w":196,"h":323,"src":"overlay/glyphs/R.webp","v":"40ee1252bf"},"ovG_S":{"f":"ov/g/S.webp","w":144,"h":323,"src":"overlay/glyphs/S.webp","v":"a88d59f84f"},"ovG_T":{"f":"ov/g/T.webp","w":177,"h":323,"src":"overlay/glyphs/T.webp","v":"eabaf17c85"},"ovG_U":{"f":"ov/g/U.webp","w":182,"h":323,"src":"overlay/glyphs/U.webp","v":"38982a71e8"},"ovG_V":{"f":"ov/g/V.webp","w":193,"h":323,"src":"overlay/glyphs/V.webp","v":"47b74395cb"},"ovG_W":{"f":"ov/g/W.webp","w":257,"h":323,"src":"overlay/glyphs/W.webp","v":"bb42a9ac47"},"ovG_X":{"f":"ov/g/X.webp","w":204,"h":323,"src":"overlay/glyphs/X.webp","v":"f9b1d00bf7"},"ovG_Y":{"f":"ov/g/Y.webp","w":195,"h":323,"src":"overlay/glyphs/Y.webp","v":"ac3e06bb4a"},"ovG_Z":{"f":"ov/g/Z.webp","w":162,"h":323,"src":"overlay/glyphs/Z.webp","v":"5313d72368"},"ovG_times":{"f":"ov/g/times.webp","w":141,"h":323,"src":"overlay/glyphs/times.webp","v":"af451202d6"},"ovG_dollar":{"f":"ov/g/dollar.webp","w":146,"h":323,"src":"overlay/glyphs/dollar.webp","v":"472dce85f9"},"ovG_period":{"f":"ov/g/period.webp","w":81,"h":323,"src":"overlay/glyphs/period.webp","v":"75a759a59c"},"ovG_comma":{"f":"ov/g/comma.webp","w":81,"h":323,"src":"overlay/glyphs/comma.webp","v":"48e4f98cf4"},"stoneCard":{"f":"stoneCard.webp","w":506,"h":346,"src":"phaseS17/art/stone-card-A.png (cut from white, trimmed, 0.5x)","v":"8dca449220"},"cardTicker":{"f":"cardTicker.webp","w":804,"h":1323,"src":"studio notes (magenta keyed, despilled, trimmed)","v":"09d7f0bdb7"},"cardTakeover":{"f":"cardTakeover.webp","w":824,"h":1323,"src":"studio notes (magenta keyed, despilled, trimmed)","v":"95586fb92b"},"cardMaxwin":{"f":"cardMaxwin.webp","w":805,"h":1323,"src":"studio notes (magenta keyed, despilled, trimmed)","v":"219ee506c4"},"dealGrip":{"f":"dealPanel.webp","w":1536,"h":1024,"src":"astra-01/grip-master.png","v":"fe033554b2"},"dealContract":{"f":"dealContract.webp","w":1260,"h":259,"src":"astra-01/contract-master.png","v":"dccab0b49d"},"cashMachine":{"f":"cashMachine.webp","w":1561,"h":1008,"src":"astra-02/machine-master.png","v":"d767b5f30f"},"cashNote":{"f":"cashNote.webp","w":520,"h":204,"src":"astra-02/note-master.png","v":"d08768b64e"}};
const RIG={"man":{"of":[2010,1627],"crop":[8,8,2003,1620],"sets":{"x1":{"f":"man_1x","w":534,"h":432,"ox":267,"heels":[[-236.636,171.81],[-181.389,163.314]],"kb":702},"x2":{"f":"man_2x","w":1067,"h":864,"ox":533.5,"heels":[[-472.773,343.62],[-362.279,326.628]],"kb":889}},"anims":["idle_sleep","idle_twitch","win_tiny","win_small","win_big","win_huge","bonus_trigger","bonus_end","buy_react","brick_react","idle_finger_tap","idle_head_tilt","max_win_wake","max_win_hold","max_win_sleep"]}};
const GAME={"name":"The 1 Percent","studio":"Hooligans Studios","hash":"80a9002c219783ce","ver":"7.1","R":5,"H":4,"cap":33333,"cfg":{"pay":[[0.5,2.5,15],[0.4,2,10],[0.3,1.5,7],[0.3,0.8,5],[0.1,0.4,1.5],[0.1,0.3,1.2],[0.05,0.25,0.8],[0.05,0.2,0.6]],"wild5":15,"weights":[9,10,11,12,13,14,15,16],"ladder":[1,2,3,4,5,10,15,20,25,50,75,100,250],"tiers":{"S":{"v":[1,2,3],"w":[40,35,25]},"M":{"v":[4,5,10,15,20],"w":[28,27,25,12,8]},"L":{"v":[25,50,75,100,250],"w":[45,28,14,9,4]}},"prices":{"TIP":3,"BULL":50,"T1":100,"T2":200,"BAILOUT":1000},"lines":[[1,1,1,1,1],[2,2,2,2,2],[0,0,0,0,0],[3,3,3,3,3],[0,1,2,1,0],[3,2,1,2,3],[1,0,0,0,1],[2,3,3,3,2],[1,2,3,2,1],[2,1,0,1,2],[0,1,1,1,0],[3,2,2,2,3],[1,1,0,1,1],[2,2,3,2,2],[0,0,1,0,0],[3,3,2,3,3],[1,1,2,1,1],[2,2,1,2,2],[0,1,0,1,0],[3,2,3,2,3],[1,0,1,0,1],[2,3,2,3,2],[1,2,1,2,1],[2,1,2,1,2],[1,2,2,2,1]],"modes":["BASE","TIP","BULL","T1","T2","BAILOUT"]},"cal":{"cap":3333300,"base":{"st":-2,"wildW":1.50398,"scat":[0.008242764312072102,0.0009090909090909091,0.0007491348778468884],"scatLow":[70,23,7],"eventP":5e-8,"tick":{"p":0.125,"st":-2,"boost":0.25,"symW":[10,11,12,12,13,14,14,14],"multW":[1.77321,2.77321,25.46408,5.99999,48.90712,2.90717,6.33904,1.63608,2.51723,0.76716,0.55644,0.35929],"keep":true,"pin":0.75}},"tip":{"scat":[0.01621749652734468,0.005166271515184335,0.004257257598496624]},"bull":{"st":0.35,"wildW":2,"tick":{"st":0.35,"boost":7.947,"symW":[12,12,12,12,13,13,13,13],"multW":[32.41584,23.32108,14.88685,12.22631,8.67892,3.45262,2.33946,1.22631,0.81499,0.3575,0.17921,0.10092]}},"rocks":{"nat":{"spins":10,"st":0.2,"tossP":0.1,"tossK":[80,20],"tierW":[78,16,6],"ice":3,"maxG":12,"pRet":0.015,"retSpins":5,"maxRet":3,"open":{"p":1,"n":1,"tierW":[78,16,6]}},"buy":{"spins":10,"st":-0.31144,"tossP":0.15,"tossK":[80,20],"tierW":[55,35,10],"ice":3,"maxG":12,"pRet":0.005,"retSpins":5,"maxRet":3,"open":null,"alt":{"p":0.28035,"set":{"open":{"p":1,"n":2,"tierW":[30,60,10]},"tossP":0.75,"tierW":[62,32,6],"pRet":0.02,"floor":100}}},"blind":{"spins":10,"st":-0.31144,"tossP":0.15,"tossK":[80,20],"tierW":[55,35,10],"ice":3,"maxG":12,"pRet":0.005,"retSpins":5,"maxRet":3,"open":null,"alt":{"p":0.28035,"set":{"open":{"p":1,"n":2,"tierW":[30,60,10]},"tossP":0.75,"tierW":[62,32,6],"pRet":0.02,"floor":150}}}},"takeover":{"spins":8,"st":0.3,"wildW":2,"contractW":[69,27,4],"maxStrike":7,"pRet":0.03,"retSpins":5,"maxRet":3,"openP":0,"openN":1,"gold":{"v":[2,3,4,5,10,25,50,100],"w":[47.86102,24,13.03475,7.54054,4.28185,1.91853,0.8834,0.47992],"maxG":20}},"compound":{"std":{"start":5,"lives":3,"pLand":0.05,"amtV":[0.2,0.5,1,2,5],"amtW":[48.17348,30,15.79149,4.66972,1.3653],"startRung":0},"bailout":{"start":5,"lives":3,"pLand":0.04,"amtV":[2,3,5,10,15],"amtW":[33.20679,28.03447,20.71728,12.11039,5.93107],"startRung":8},"nat":{"start":5,"lives":3,"pLand":0.034,"amtV":[0.2,0.5,1,2,5],"amtW":[48.17348,30,15.79149,4.66972,1.3653],"startRung":0}},"blind":{"rocks":0.80316,"takeover":0.15684,"compound":0.04},"bailout":{"max":0.005,"top":0.133},"v5":{"eventP":2.5e-7,"round":{"spins":8,"guarW":[4,9,14,17,17,14,9,4],"chainP":0.12,"maxChain":8,"pRet":0.03,"retSpins":5,"maxRet":3},"tiers":[{"open":0,"guar":2,"pC":0,"spins":7,"floor":2000,"guarW":[1,2,3,5,8,12,18],"gl":{"p":0,"v":[2,3,5,10,25,50,100,250],"w":[84,9,3.5,1.5,1,0.6,0.25,0.1],"openN":[1],"openW":[1]}},{"open":1,"guar":2,"pC":0,"spins":7,"floor":5000,"guarW":[4,9,14,17,17,14,9],"gl":{"p":0.005,"v":[2,3,5,10,25,50,100,250],"w":[90,6,2.2,0.9,0.5,0.2,0.1,0.05],"openN":[1],"openW":[1]}},{"open":4,"guar":1,"pC":0,"spins":10,"floor":25000,"guarW":[4,9,14,17,17,14,9,4,3,2],"gl":{"p":0.006,"v":[2,3,5,10,25,50,100,250],"w":[74,13.5,6,3.3,1.8,0.8,0.4,0.2],"openN":[2],"openW":[1]}}],"spin":{"p":0.006797921820989226,"mix":[0.89,0.1,0.01],"land":[0.9368421052631579,0.05906432748538012,0.004093567251461988]},"tip":{"p":0.02039376546296768,"mix":[0.8174114452377744,0.1277055483968088,0.054883006365416834],"land":[0.8604331002502889,0.0940932148714382,0.04547368487827301]},"A":{"min":99,"reels":2,"cap":3,"lag":0,"maxRung":12,"all":99,"win":[[1,2,2],[3,4,2]]},"bailout":{"max":0.005,"top":0.128,"round":{"open":6,"guar":1,"pC":0,"spins":2,"floor":70000,"guarW":[1,1],"gl":{"p":0,"v":[2,3],"w":[90,10],"openN":[2],"openW":[1]}}},"vote":[0.05,0.1],"buy":[{"open":0,"guar":2,"pC":0.00025,"spins":14,"floor":5000,"guarW":[1,1,1,1,1,1,1,1,1,1,1,1,1,1],"gl":{"p":0,"v":[2,3,5,10,25,50,100,250],"w":[136.2,9,3,1,0.6,0.3,0.2,0.15],"openN":[1],"openW":[1]}},{"open":1,"guar":2,"pC":0.00007,"spins":14,"floor":10000,"guarW":[15,15,16,15,14,11,8,6],"gl":{"p":0.00404,"v":[2,3,5,10,25,50,100,250],"w":[90,6,2.2,0.9,0.5,0.2,0.1,0.05],"openN":[1],"openW":[1]}}]},"v7":{"baseGl":{"p":0.08,"v":[2,3,5,10],"w":[60,25,10,5]}}},"maxOdds":null,"modes":[{"name":"BASE","label":"Spin","cost":1,"rtp":0.965,"maxWin":33333,"maxOneIn":2622318,"hitOneIn":5.56,"hit":0.17979210294101514,"paysCost":0.08345307058840633,"p1000":0.0000397380778010266},{"name":"TIP","label":"Insider Tip","cost":3,"rtp":0.965,"maxWin":33333,"maxOneIn":430832,"hitOneIn":5.23,"hit":0.191175988287563,"paysCost":0.05969332622982056,"p1000":0.0003317867708828988},{"name":"BULL","label":"Bull Run","cost":50,"rtp":0.965,"maxWin":33333,"maxOneIn":443576,"hitOneIn":1.08,"hit":0.9241444658094681,"paysCost":0.18656580608395318,"p1000":0.0048416049593550765},{"name":"T1","label":"Hostile Takeover","cost":100,"rtp":0.965,"maxWin":33333,"maxOneIn":310559,"hitOneIn":1,"hit":1.0000000000016382,"paysCost":0.23793325798375264,"p1000":0.0037008246249520898},{"name":"T2","label":"Super Takeover","cost":200,"rtp":0.965,"maxWin":33333,"maxOneIn":43497,"hitOneIn":1,"hit":0.9999999999990009,"paysCost":0.22560547035891274,"p1000":0.01007743157314258},{"name":"BAILOUT","label":"Bank Bailout","cost":1000,"rtp":0.965,"maxWin":33333,"maxOneIn":200,"hitOneIn":7.52,"hit":0.133,"paysCost":0.132999999956,"p1000":0.132999999956}]};
const AUDIO={"pad":0.25,"cues":{"musicBase":{"f":"musicBase","bus":"music","loop":57.797982},"musicBonus":{"f":"musicBonus","bus":"music","loop":28.798571},"spin":{"bus":"sfx","gain":0.31,"f":"spin"},"reelSpin":{"bus":"sfx","gain":0.19,"hold":1,"f":"reelSpin"},"reelStop":{"bus":"sfx","gain":0.48,"f":"reelStop"},"scatter1":{"bus":"sfx","gain":0.28,"f":"scatter1"},"scatter2":{"bus":"sfx","gain":0.56,"f":"scatter2"},"scatter3":{"bus":"sfx","gain":0.46,"f":"scatter3"},"tickerStop":{"bus":"sfx","gain":0.53,"f":"tickerStop"},"tickerBig":{"bus":"sfx","gain":0.48,"duck":2,"f":"tickerBig"},"bonusTrigger":{"bus":"sfx","gain":0.59,"duck":4,"f":"bonusTrigger"},"tier1":{"bus":"sfx","gain":0.88,"rate":1,"duck":3.2,"f":"riseTier1"},"tier2":{"bus":"sfx","gain":0.9,"duck":3,"f":"riseTier2"},"tier3":{"bus":"sfx","gain":0.93,"duck":2.8,"f":"riseTier3"},"tier4":{"bus":"sfx","gain":0.99,"duck":2.4,"f":"riseTier4"},"tier5":{"bus":"sfx","gain":0.88,"duck":3.6,"f":"riseTier5"},"maxWin":{"bus":"sfx","gain":0.81,"duck":8.3,"f":"maxWin"},"bailout":{"bus":"sfx","gain":0.69,"duck":2.2,"f":"bailout"},"click":{"bus":"sfx","gain":0.16,"f":"click"},"brick":{"bus":"sfx","gain":0.26,"f":"brick"},"riser":{"bus":"sfx","gain":0.36,"lead":1,"f":"riser"},"heart":{"bus":"sfx","gain":0.33,"f":"heart"},"lineWin":{"bus":"sfx","gain":0.45,"steps":1,"f":"lineWin"},"lineWinM":{"bus":"sfx","gain":0.39,"steps":1,"f":"lineWinM"},"lineWinL":{"bus":"sfx","gain":0.5,"duck":0.9,"f":"lineWinL"},"symbolPop":{"bus":"sfx","gain":0.45,"f":"symbolPop"},"countLoop":{"bus":"sfx","gain":0.17,"hold":1,"f":"countLoop"},"countEnd":{"bus":"sfx","gain":0.48,"steps":1,"f":"countEnd"},"stamp":{"bus":"sfx","gain":0.57,"f":"stamp"},"glassLand":{"bus":"sfx","gain":0.36,"f":"glassLand"},"glassCall":{"bus":"sfx","gain":0.2,"steps":1,"f":"glassCall"},"contract":{"bus":"sfx","gain":0.58,"f":"contract"},"strike":{"bus":"sfx","gain":0.43,"f":"strike"},"rung":{"bus":"sfx","gain":0.25,"steps":1,"f":"rung"},"lifeLost":{"bus":"sfx","gain":0.34,"f":"lifeLost"},"nearMiss":{"bus":"sfx","gain":0.21,"f":"nearMiss"},"whoosh":{"bus":"sfx","gain":0.49,"f":"whoosh"},"vault":{"bus":"sfx","gain":0.65,"duck":1.2,"f":"vault"},"buyConfirm":{"bus":"sfx","gain":0.62,"duck":0.6,"f":"buyConfirm"},"autoplayStart":{"bus":"sfx","gain":0.49,"f":"autoplayStart"},"winLoop":{"bus":"sfx","gain":0.65,"hold":1,"f":"riseLoop"},"smallWin":{"bus":"sfx","gain":0.72,"f":"smallWin"},"bellHit":{"bus":"sfx","gain":0.8,"f":"bellHit"},"cashRegister":{"bus":"sfx","gain":0.8,"f":"cashRegister"},"coinShower":{"bus":"sfx","gain":0.58,"f":"coinShower"},"jackpotBell":{"bus":"sfx","gain":0.65,"f":"jackpotBell"},"crowdCheer":{"bus":"sfx","gain":1.6,"f":"crowdCheer"},"airHorn":{"bus":"sfx","gain":1.7,"f":"airHorn"},"champagnePop":{"bus":"sfx","gain":0.8,"f":"champagnePop"},"riseTier1":{"f":"riseTier1","bus":"sfx","gain":0.74},"riseTier2":{"f":"riseTier2","bus":"sfx","gain":0.76},"riseTier3":{"f":"riseTier3","bus":"sfx","gain":0.83},"riseTier4":{"f":"riseTier4","bus":"sfx","gain":0.84},"riseTier5":{"f":"riseTier5","bus":"sfx","gain":0.88},"riseEnd":{"f":"riseEnd","bus":"sfx","gain":0.78},"riseTick":{"f":"riseTick","bus":"sfx","gain":0.245},"riseLoop":{"f":"riseLoop","bus":"music","gain":0.92},"trayHit":{"f":"trayHit","bus":"sfx","gain":1.1},"riseJump":{"f":"riseJump","bus":"sfx","gain":0.46}},"v":"e3931dbb6db6"};
const STAKE_BUILD=true;
const Q = new URLSearchParams(location.search), QS = Q;
const API = 1e6;
const FAST=false, TIMED=()=>false;
const R = GAME.R, H = GAME.H, WILD = 8, SCAT = 9, CONTRACT = 10, CAP_H = Math.round(GAME.cap * 100);
const LADDER = GAME.cfg.ladder;
const BONUS_NAMES = { 1: 'On The Rocks', 2: 'Hostile Takeover', 3: 'Compound Interest' };
const MODE = Object.fromEntries(GAME.modes.map(m => [m.name, m]));
const V5 = !!(GAME.cal && GAME.cal.v5);
const V7B = !!(GAME.cal && GAME.cal.v7) && GAME.ver === '7.1';
const V7 = !!(GAME.cal && GAME.cal.v7);
const V5CFG = {
  BUY_ORDER: GAME.modes.map(m => m.name).filter(n => n !== 'BASE'),
  VOL: { TIP: 3, BULL: 3, T1: 3, T2: 4, BAILOUT: 5 },
  NAME: 'Hostile Takeover',
  TIERS: { 1: { buttons: 3, roman: 'I', name: 'Hostile Takeover', open: 0 }, 2: { buttons: 4, roman: 'II', name: 'Super Takeover', open: 2 }, 3: { buttons: 5, roman: 'III', name: 'Epic Takeover', open: 4 },
    4: { buttons: 5, roman: 'BAILOUT', name: 'Bank Bailout', open: 6 } },
  TIER_MODE: { 1: 'T1', 2: 'T2' },
  STRIKE_ORDER: [7, 6, 5, 4, 3, 2, 1],
  SPINS: 8, RET_SPINS: 5, MAX_RET: 3, MAX_CHAIN: 8, SEAL_MAX: 100,
  STRIKE: { stamp: 1.15, pay: 0, cross: .9, shred: .85, tick: .4, tumble: .85, deal: 1.9 },
  ROAD: 'One For The Road',
  ROAD_ONE_IN: 223,
  ROAD_BEAT: { held: 1.1, step: .9, dead: .9 },
  FLOOR: { kind: 'floor', name: 'Severance Pay', f: { floor: 'floor', round: 'round', pay: 'pay', total: 'total' }, beat: { say: 1.5, pay: 1.9 } },
  VOTE_BEAT: { fill: 1.7, hold: .8, carry: 1.3 },
};
const V5M = V5 ? GAME.cal.v5 : null;
const tierMath = (t, bought) => !V5M ? null : t === 4 ? (V5M.bailout && V5M.bailout.round) : ((bought && V5M.buy && V5M.buy[t - 1]) || (V5M.tiers && V5M.tiers[t - 1])) || null;
const floorOf = (t, bought) => { const m = tierMath(t, bought); return m && m.floor ? m.floor / 100 : 0; };
const spinsOf = (t, bought) => { const m = tierMath(t, bought); return (m && m.spins) || (V5M && V5M.round && V5M.round.spins) || V5CFG.SPINS; };
const tierInfo = (t, bought) => { const c = V5CFG.TIERS[t] || V5CFG.TIERS[1], m = tierMath(t, bought); return Object.assign({ t, bought: !!bought }, c, m && m.open != null ? { open: m.open } : {}, { spins: spinsOf(t, bought), least: floorOf(t, bought), guar: m ? m.guar : 0, pC: m ? m.pC : 0, gl: m && m.gl ? { open: Math.max(...m.gl.openN), p: m.gl.p, v: m.gl.v, w: m.gl.w } : null }); };
const BUY_ORDER = V5 ? V5CFG.BUY_ORDER : ['TIP', 'BULL', 'ROCKS', 'BLIND', 'TAKEOVER', 'COMPOUND', 'BAILOUT'];
const ARMABLE = new Set(V5 ? ['TIP', 'BAILOUT']   : ['TIP']);
const AUTO_COUNTS = [10, 25, 50, 100];
const SPEED_KEY = 'onepct.speed', SOUND_KEY = 'onepct.sound';
const WINCFG = {
  eachAdd: 50,
  eachFactor: [1, .52, .28],
  barShare: .8,
  count: { values: 26 },
  amt: { life: 950, min: .45, max: .8, rise: .6 },
  tier: { leg: [5000, 3200, 3200, 3200, 3200], pow: 1.6, landPow: 2.4, bump: 260, land: 520 },
  plain: { ms: 900 },
};
const CFG = {
  bets: [20, 40, 100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000].map(c => c * API / 100),
  startBet: API, startBalance: 1000 * API,
  SPEED: [
    { name: 'normal', first: 1000, step: 300, hold: 970, each: 445 + WINCFG.eachAdd, card: 1950, gap: 210, beat: 410, per: 52, wind: 110, bounce: 170, antic: 1140, tick: 675 },
    { name: 'turbo', first: 450, step: 110, hold: 505, each: 0, card: 900, gap: 100, beat: 205, per: 44, wind: 60, bounce: 110, antic: 530, tick: 315 },
    { name: 'super turbo', first: 250, step: 45, hold: 275, each: 0, card: 525, gap: 35, beat: 100, per: 40, wind: 0, bounce: 80, antic: 0, tick: 130 }
  ],
  TIERS: [[10, 'Comfortable'], [50, 'Wealthy'], [250, 'Filthy Rich'], [1000, 'Old Money'], [5000, 'The 1 Percent']],
  VOL: V5 ? V5CFG.VOL : { TIP: 3, BULL: 3, ROCKS: 3, BLIND: 4, TAKEOVER: 4, COMPOUND: 5, BAILOUT: 5 },
  WELL: { x0: 0.102, x1: 0.897, y0: 0.142, y1: 0.866 },
  PLAQUE: { x0: 0.368, x1: 0.632, y0: 0.056, y1: 0.108 },
  COMPACT_BELOW: 0.5,
  TINY_BELOW: 0.31,
  GROUP: {
    hud: { h: 165, tuck: 12 },
    INSET: { x0: 384, x1: 1117, y0: 0.29, y1: 0.73 },
    SPIN_ICON: { x0: 1243, x1: 1400, y0: 0.245, y1: 0.765 },
    LEDGE: { out: 100, heelIn: -22, sink: 1 },
    HEEL: { left: { x: 0.0507, y: 0.6040 }, right: { x: 0.1513, y: 0.6229 } },
    variant: 'man40',
    variants: { man40: { frameW: 1026, frameY: 16, manW: 570 }, bigboard: { frameW: 1058, frameY: 32, manW: 516 } },
    fit: { w: 1920, h: 1080, chair: null, chairMin: 600 },
    logo: { x: 36, y: 56, w: 380 },
    port: { frameW: 1030, pad: 14, manW: 1040, lift: 1.5, heelFrom: 0.125, heelTo: 0.166, logo: { x: 20, y: 16, w: 330 }, band: { minPx: 84, top: 30, pad: 10, maxW: .86 }, up: 0.35, sideMin: 150, bonusPx: 118, spinPx: 100, spinMin: 64, low: 0.2, lowMax: 14 },
    LOOT_ABOVE: 2.2,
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
    BG_FLOOR: 0.90,
    font: { ro: 20, lab: 10, roCompact: 34, tick: 28, bolt: 30, buy: 27 },
    PANEL: { padX: 26, roomy: [.155, .845], small: [.085, .915] },
    BUYKEY: { cx: 186, cy: 160, faceW: 232, safe: [84, 80, 288, 240], span: .80, gap: .42, minCap: 6 },    
    DECK: { roomy: { fill: .984, maxH: .8, cy: .5 }, small: { fill: .96, maxH: .86, cy: .5 } },
    KIT: { vis: { q: [[14.8 / 328, 25.2 / 327], [314.1 / 328, 64.9 / 327], [314.0 / 328, 264.4 / 327], [62.8 / 328, 307.5 / 327]]  , inset: 15 / 327  , gap: 16 / 327   }, face: { x0: 63 / 328, x1: 309 / 328, y0: 65 / 327, y1: 244 / 327 }, faceM: 3, visMin: 26, gap: 6, under: 7, edge: 6, line: .02, padX: .006, padY: .03, cue: .2, seat: 1.5, hang: 6 },
    TAP: 44, TICK_PX: 14, TICK_PORT: 17, TAPE_EM: .8, TILE_PX: 34, TILE_MAX: 1, TILE_TOP: 26, TILE_OUT: 34, ICON_PX: 30,      
    side: { x: 40, gap: 16, bottom: 1046, font: 30, minPx: 11.5, twoPx: 130, narrowPx: 100 }
  }
};
const STAKE = (() => {
  const host = (Q.get('rgs_url') || '').trim();
  let base='';
  if(host) try {
    const addr=new URL(/^[a-z]+:\/\//i.test(host)?host:'https://'+host);
    const local=['localhost','127.0.0.1','[::1]'].includes(addr.hostname);
    if (!addr.username && !addr.password && !addr.search && !addr.hash && (addr.protocol==='https:' || (local && addr.protocol==='http:'))) base=addr.href.replace(/\/+$/,'');
  } catch {}
  const replay = Q.get('replay') === 'true', code=(Q.get('currency')||'').toUpperCase();
  const social=Q.get('social')==='true'||/^X(SC|GC|EC)$/.test(code);
  return {base, sid: Q.get('sessionID')||'', lang:'en', device:Q.get('device')||'',
    currency:/^[A-Z]{3,6}$/.test(code)?code:(social?'XSC':'USD'), social, replay, flags:{},
  };
})();
const STAKE_COPYRIGHT = "The 1 Percent&trade; and &copy; 2026 Hooligans Studios. All rights reserved.";
const CUR = {USD:['$',2],CAD:['CA$',2],JPY:['¥',0],EUR:['€',2],RUB:['₽',2],CNY:['CN¥',2],PHP:['₱',2],INR:['₹',2],IDR:['Rp',0],KRW:['₩',0],BRL:['R$',2],MXN:['MX$',2],
  DKK:['KR',2,1],PLN:['zł',2,1],VND:['₫',0,1],TRY:['₺',2],CLP:['CLP',0,1],ARS:['ARS',2,1],PEN:['S/',2],NGN:['₦',2],SAR:['SAR',2,1],ILS:['ILS',2,1],AED:['AED',2,1],TWD:['NT$',2],
  NOK:['kr',2],KWD:['KD',2],JOD:['JD',2],CRC:['₡',2],TND:['TND',2,1],SGD:['SG$',2],MYR:['RM',2],OMR:['OMR',2,1],QAR:['QAR',2,1],BHD:['BD',2],
  XGC:['GC',2,1],XSC:['SC',2,1],XEC:['SC',2,1],
  BTC:['BTC',6,1],USDT:['USDT',2,1],
  EGP:['EGP',2,1],NZD:['NZ$',2],BOB:['Bs',2],GHS:['GH₵',2],KES:['KSh',2],MAD:['MAD',2,1],BAM:['KM',2],ISK:['kr',0,1],TZS:['TSh',2],UGX:['USh',0],XOF:['CFA',0,1]};
const STAKE_MAXD = Math.round(Math.log10(API));
function stakeBalance(units) {return stakeMoney(units);}
function stakeMoney(units, rolling) {
  const v = units / API, m = CUR[STAKE.currency] || [STAKE.currency, 2, 1];
  let d = m[1]; while (!rolling && d < Math.max(m[1], STAKE_MAXD) && Math.round(Math.abs(units)) % 10 ** (STAKE_MAXD - d) !== 0) d++;
  const s = nfNum(Math.abs(v), d, d), sign = v < 0 ? '-' : '';
  if (STAKE.social && /\p{Sc}/u.test(m[0])) return sign + s;
  return m[2] ? `${sign}${s} ${m[0]}` : `${sign}${m[0]}${s}`;
}
const moneyStep = () => { const m = CUR[STAKE.currency] || [0, 2]; return 10 ** (STAKE_MAXD - Math.min(m[1], STAKE_MAXD)); };
const fmtMoney = units => stakeMoney(Math.round(units));
const SOCIAL = [["be awarded to player's accounts","appear in player's accounts"],['at the cost of','for'],['place your bets','come and play'],['bonus buy','bonus'],['buy bonus','get bonus'],
  ['line wins still pay on your bet','line prizes still use your base play amount'],['wins with other symbols pay as normal','prizes for other symbols stay the same'],
  ['lines pay left to right','lines award prizes from left to right'],['makes no win','earns no prize'],['the spin pays first','the spin awards its prizes first'],
  ['the board first pays its lines as it stands','the board awards line prizes before the symbols change'],['the board pays again','the board awards line prizes again'],
  ['a bought round','an instantly triggered round'],['buy menu','bonus menu'],['free spins paid less','free spins gave less'],['pays its price','returns its price'],['pays its cost','returns its cost'],
  ['win feature','play feature'],['total bet','total play'],['loss limit','stop limit'],['loss streak','miss streak'],['pay table','prize table'],['paytable','prize table'],['paylines','lines'],['payline','line'],
  ['bought out','struck off'],['severance pay','severance award'],['paid on spin','used on spin'],['paid in full','awarded in full'],['pay symbol','regular symbol'],['neither wins','neither earns a prize'],
  ['payouts','prizes'],['payout','prize'],['pays out','gives'],['paid out','awarded'],['pay out','give'],['cost of','can be played for'],['betting','playing'],['bets','plays'],['bet','play'],['buys','plays'],['buy','play'],
  ['bought','instantly triggered'],['purchase','play'],['wager','play'],['gamble','play'],['stake','play amount'],['cash','coins'],['money','coins'],['credit','coins'],['currency','token'],['deposit','get coins'],
  ['withdraw','redeem'],['profit','net gain'],['payer','winner'],['pays','gives'],['paid','awarded'],['pay','give'],['rebet','respin'],['fund','balance'],['wins','prizes'],['win','prize']];
const SOCIAL_RE = SOCIAL.map(([a, b]) => [new RegExp(`\\b${a.replace(/ /g, '\\s+')}\\b`, 'gi'), b]);
const keepCase = (src, rep) => src === src.toUpperCase() ? rep.toUpperCase() : src[0] === src[0].toUpperCase() ? rep[0].toUpperCase() + rep.slice(1) : rep;
function socialText(s) { let out = s.replace(/\p{Sc}/gu, ''); if (!/[a-z]{3}/i.test(out)) return out; for (const [re, rep] of SOCIAL_RE) out = out.replace(re, m => keepCase(m, rep)); return out; }
const paintText = t => STAKE.social && typeof t === 'string' ? socialText(t) : t;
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
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const el = (tag, cls, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {   } },
};
const artUrl = k => 'assets/'+ART[k].f+'?v='+ART[k].v;
const symName = s => ART['sym' + s].name;
const NF = {}, nfNum = (n, min, max) => { const k = min + '.' + max; return (NF[k] || (NF[k] = new Intl.NumberFormat('en-US', { minimumFractionDigits: min, maximumFractionDigits: max }))).format(n); };
const fmtX = x => nfNum(+x, (+x >= 100 || Number.isInteger(+x)) ? 0 : 2, +x >= 100 ? 0 : 2) + 'x';
const fmtPlain = n => nfNum(+n, 0, 2);
const multText = v => (v == null || +v <= 1 ? '' : 'x' + v);
const Time = { slam: false, pause: false, ff: false, guard: 0 };
const beatStart = ms => { Time.slam = false; if (ms) Time.guard = performance.now() + ms; };
async function wait(ms) {
  if (FAST || Time.ff) return;
  let left = ms; while (left > 0) {
    const r = Time.slam ? 8 : 1, step = Math.max(1, Math.min(left / r, 30)); await sleep(step); left -= step * r; }
}
let tapResolve = null;
function tapped() { if (tapResolve) tapResolve(); }
function holdOrTap(ms, timed) {
  if (FAST) return Promise.resolve();
  const armed = performance.now() + 350;
  if (!timed) window.__waiting = 1; return new Promise(r => { const t = timed ? setTimeout(done, ms) : 0; function done() { window.__waiting = 0; clearTimeout(t); tapResolve = null; r(); } tapResolve = () => { if (performance.now() >= armed) done(); }; });
}
const TRACE = [];
function trace(ev, data) { if (!/^(speedUp|spaceGuard|holdSpin|frame|layout)/.test(ev)) window.__SC.beat(ev); TRACE.push({ ev, data, t: Math.round(performance.now()) }); if (TRACE.length > 4000) TRACE.splice(0, 1000); }
let toastT = 0;
function toast(msg, ms = 3200, sticky = false) { const t = $('toast'); t.textContent = msg; if (typeof UI !== 'undefined' && UI.noteAt) UI.noteAt(t, 'low'); t.classList.add('on'); trace('toast', msg); clearTimeout(toastT); if (!sticky) toastT = setTimeout(() => t.classList.remove('on'), ms); }
function toastClear() { clearTimeout(toastT); $('toast').classList.remove('on'); }
class ApiError extends Error { constructor(code, status, message) { super(message || code); this.code = code; this.status = status; } }
const CALL_TIMEOUT_MS = 20000;
async function rawCall(path, body) {
  if (!STAKE.base || (STAKE.replay && body)) throw new ApiError('ERR_LAUNCH', 0, 'no rgs_url');
  const signal = AbortSignal.timeout ? AbortSignal.timeout(CALL_TIMEOUT_MS) : undefined;
  let res;
  try {
    res = await fetch(STAKE.base + path, Object.assign({ signal, redirect:'error',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer' }, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}));
  } catch (e) { throw new ApiError('ERR_NET', 0, e && e.name === 'TimeoutError' ? 'timeout' : 'network'); }
  const j = await res.json().catch(() => null);
  if (!res.ok || !j || j.error) throw new ApiError((j && (j.code || j.error)) || 'ERR_HTTP', res.status, j && j.message);
  return j;
}
const apiCall = rawCall;
function roundEvents(s) {
  const evs = Array.isArray(s) ? s : s && Array.isArray(s.events) ? s.events : null; if (!evs) return { ev: null, fin: null };
  return { ev: evs.find(x => x && Array.isArray(x.steps)) || null, fin: evs.find(x => x && x.type === 'finalWin') || null };
}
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
  event: ev => apiCall('/bet/event', { sessionID: STAKE.sid, event: String(ev) }),
  replay: (game, version, mode, event) => apiCall(`/bet/replay/${encodeURIComponent(game)}/${encodeURIComponent(version)}/${encodeURIComponent(mode)}/${encodeURIComponent(event)}`),
};
const Server=RemoteServer;
const ERR_TEXT = {
  ERR_IPB: 'Not enough balance for this bet.',
  ERR_ACT: 'Please wait a moment and try again.',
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
function errText(e) { if (STAKE.replay) return e.code === 'ERR_NET' ? 'Connection problem. Check your connection and try again.' : 'This replay could not be loaded. Check the link and try again.'; return ERR_TEXT[e.code] || ERR_TEXT.ERR_GEN; }
const MUSIC_VOL_KEY = 'onepct.musicvol', SFX_VOL_KEY = 'onepct.sfxvol', VOL_KEY = 'onepct.vol';
let audioExtV = null;
const audioExt = () => audioExtV || (audioExtV = (() => { try { return document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"') === 'probably' ? 'ogg' : 'mp3'; } catch (e) { return 'mp3'; } })());
const MP3_ONLY=new Set(["riseTier1","riseTier2","riseTier3","riseTier4","riseTier5","riseLoop","riseEnd","riseTick","trayHit","riseJump"]);
const Sfx = {
  rise: function rise({tiers=0,dry=false,fast=false}={}) {
  if(this.riseVoice)this.riseVoice.close();
  const c=this.ctx;
  const usable=()=>c&&S.sound&&!FAST&&!Time.ff&&!document.hidden&&c.state!=='closed';
  const silent={tier(){},jump(){},tick(){},slam(){},land(){},close(){}};
  if(!usable())return silent;
  let level=0,hits=0,lastTick=-Infinity,finished=false,bedSwapped=false,track=null;
  const ladder=[1,1.12,1.26,1.33,1.5,1.68,1.89,2];
  const held=[],ones=[];
  const ramp=(g,value,sec)=>{
    const t=c.currentTime,old=g.value;
    if(typeof g.cancelAndHoldAtTime==='function')g.cancelAndHoldAtTime(t);
    else {g.cancelScheduledValues(t);g.setValueAtTime(old,t);}
    g.linearRampToValueAtTime(value,t+sec);
  };
  const bed=(gain,seconds)=>ramp(this.duckBus.gain,gain,seconds);
  const play=(name,gain=1,rate=1)=>{
    if(!usable()||!this.buf[AUDIO.cues[name]?.f])return ()=>{};
    const off=this.play(name,{gain,rate});
    if(name!=='riseTick')ones.push(off);
    return off;
  };
  const hold=(key,bus,target,attack,fade)=>{
    const file=AUDIO.cues[key].f, b=this.buf[file];
    if(!b||!usable())return false;
    const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime;
    s.buffer=b;s.loop=true;s.connect(g);g.connect(bus);track=g;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(target,t+attack);
    const rec={cue:key,t:Math.round(performance.now()),hold:true,loop:true,end:null,why:null};
    rec.stop=why=>{
      if(rec.why)return;
      rec.why=why||'stopped';
      const time=why==='land'?fade:.15;
      ramp(g.gain,0,time);try{s.stop(c.currentTime+time+.03);}catch(_){}
    };
    s.onended=()=>{
      rec.end=Math.round(performance.now());this.live.delete(rec);
      try{s.disconnect();g.disconnect();}catch(_){}
    };
    s.start(t);this.log.push(rec);this.live.add(rec);held.push(rec);
    return true;
  };
  const finish=(why,land)=>{
    if(finished)return;
    finished=true;
    if(this.riseVoice===controller)this.riseVoice=null;
    for(const r of held)r.stop(why);
    bed(1,why==='land'?(bedSwapped?.8:.4):.15);
    if(why!=='land')for(const off of ones)off(why);
    if(sting&&this.stingStop===sting){if(why!=='land')sting('countEnd');this.stingStop=null;}
    if(land&&usable()){
      if(dry||why==='skip')play('riseJump',dry?.55:.79,1);
      else play('riseEnd',level>0?1:.60);
    }
    trace('riseAudioEnd',{why,level,bedSwapped});
  };
  let sting=null;
  const controller={
    tier:n=>{
      if(dry||finished||!usable()||n<=level||n<1||n>5)return;
      level=n;
      const target=[0,.74,.87,.96,1.02,1.08][n];
      if(!fast&&!bedSwapped){
        bedSwapped=hold('riseLoop',this.musicBus,target,.11,.43);
        if(bedSwapped)bed(0,.15);
      }else if(track&&bedSwapped)ramp(track.gain,target,.22);
      if(!bedSwapped)bed(.16,.08);
      if(this.stingStop)this.stingStop('next');
      this.stingStop=sting=play('riseTier'+n);
      trace('riseAudioTier',{tier:n,bedSwapped});
    },
    slam:()=>{
      if(!dry&&!finished&&usable())play('trayHit',fast?.67:1,[1,.96,1.025,.995,.975,.95][level]||1);
    },
    jump:()=>{
      if(!dry&&!fast&&!finished&&usable())play('riseJump',.9,ladder[Math.min(5,hits++)]);
    },
    tick:(speed=1)=>{
      if(dry||fast||finished||!usable())return;
      const t=performance.now();if(t-lastTick<114-52*speed)return;
      lastTick=t;
      play('riseTick',.95,1.04+.39*speed);
    },
    land:skipped=>finish(skipped?'skip':'land',true),
    close:(why='close')=>finish(why,false)
  };
  this.riseVoice=controller;
  bed(dry?.65:tiers>=3?.30:.45,.15);
  trace('riseAudioStart',{tiers,fast,dry});
  return controller;
},
  ctx: null, raw: {}, buf: {}, failed: [], musicVol: .7, sfxVol: .8, vol: 1, bed: null, bedName: null, wantBed: null, duckT: 0, started: false,
  init() {
    const m = parseFloat(store.get(MUSIC_VOL_KEY)), s = parseFloat(store.get(SFX_VOL_KEY)); if (m >= 0 && m <= 1) this.musicVol = m; if (s >= 0 && s <= 1) this.sfxVol = s; const v = parseFloat(store.get(VOL_KEY)); if (v >= 0 && v <= 1) this.vol = v;
    const go = () => { removeEventListener('pointerdown', go, true); removeEventListener('keydown', go, true); this.unlock(); };
    addEventListener('pointerdown', go, true); addEventListener('keydown', go, true);
    document.addEventListener('visibilitychange', () => { const c = this.ctx; if (!c) return; if (document.hidden) this.stopHeld('hidden'); try { const p = document.hidden ? c.suspend() : c.resume(); if (p && p.catch) p.catch(() => 0); } catch (e) {   } });
  },
  files() { const f = {}; for (const k in AUDIO.cues) if (AUDIO.cues[k].f) f[AUDIO.cues[k].f] = 1; return Object.keys(f); },
  load() {
    const all = this.files(), late = all.filter(n => /^(music|winLoop|riseLoop)/.test(n) && n !== AUDIO.cues.musicBase.f), first = all.filter(n => !late.includes(n)); let left = all.length;
    const wave = names => Promise.all(names.map(n => fetch(`assets/audio/${n}.${(MP3_ONLY.has(n)?'mp3':audioExt())}?v=${AUDIO.v}`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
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
    const c = this.ctx; this.master = c.createGain(); this.lim = c.createDynamicsCompressor(); this.lim.threshold.value = -5; this.lim.knee.value = 0; this.lim.ratio.value = 20; this.lim.attack.value = .002; this.lim.release.value = .12; this.master.connect(this.lim); this.lim.connect(c.destination);
    this.musicBus = c.createGain(); this.duckBus = c.createGain(); this.duckBus.connect(this.musicBus); this.musicBus.connect(this.master);
    this.sfxBus = c.createGain(); this.sfxBus.connect(this.master); this.levels();
    if (c.state === 'suspended' && c.resume) c.resume().catch(() => 0);
    for (const n of Object.keys(this.raw)) this.decode(n);
    this.started = true; trace('audioStart', { ext: audioExt(), rate: c.sampleRate }); if (this.wantBed) this.music(this.wantBed);
  },
  levels() { if (!this.ctx) return; const t = this.ctx.currentTime; this.master.gain.setTargetAtTime(S.sound ? .9 * this.vol : 0, t, .02); this.musicBus.gain.setTargetAtTime(this.musicVol * .8, t, .05); this.sfxBus.gain.setTargetAtTime(this.sfxVol, t, .02); },
  setVol(v) { this.vol = v; store.set(VOL_KEY, String(v)); this.levels(); },
  setMusic(v) { this.musicVol = v; store.set(MUSIC_VOL_KEY, String(v)); this.levels(); },
  setSfx(v) { this.sfxVol = v; store.set(SFX_VOL_KEY, String(v)); this.levels(); },
  report() { const n = this.files().length; return { ext: audioExt(), files: n, fetched: n - this.failed.length - 0, decoded: Object.keys(this.buf).length, failed: this.failed.slice(), context: this.ctx ? this.ctx.state : 'none', bed: this.bedName }; },
  duck(sec, depth) { if (!this.ctx || this.wl || this.riseVoice) return; const t = this.ctx.currentTime, g = this.duckBus.gain; g.cancelScheduledValues(t); g.setTargetAtTime(depth == null ? .22 : depth, t, .04);     g.setTargetAtTime(1, t + sec, .25); },
  log: [], live: new Set(),
  play(name, opt) {
    const cue = AUDIO.cues[name]; if (!cue) { trace('audioNoCue', name); return () => 0; }
    if (!this.ctx || !S.sound || FAST || Time.ff || document.hidden) return () => 0;
    opt = opt || {}; const c = this.ctx, t = c.currentTime, g = c.createGain(); g.gain.value = (cue.gain == null ? 1 : cue.gain) * (opt.gain == null ? 1 : opt.gain); g.connect(this.sfxBus);
    if (cue.duck) this.duck(cue.duck);
    const b = cue.f && this.buf[cue.f], rec = { cue: name, t: Math.round(performance.now()), hold: !!cue.hold, end: null, why: null };
    this.log.push(rec); if (this.log.length > 3000) this.log.splice(0, 1000);
    if (b) {
      const s = c.createBufferSource(); s.buffer = b; let rate = (cue.rate || 1) * (opt.rate || 1);
      if (cue.steps && opt.note != null) rate *= Math.pow(2, SCALE[Math.max(0, Math.min(SCALE.length - 1, opt.note | 0))] / 24);
      s.playbackRate.value = rate; s.connect(g); if (rate !== 1) rec.rate = +rate.toFixed(3);
      const from = cue.lead && opt.dur ? Math.max(0, b.duration - opt.dur * rate) : 0; if (from) rec.from = +from.toFixed(2);
      this.live.add(rec); s.onended = () => { rec.end = Math.round(performance.now()); if (!rec.why) rec.why = 'ended'; this.live.delete(rec); try { g.disconnect(); } catch (e) {   } };
      s.start(t, from);
      const stop = why => { if (rec.why) return; rec.why = typeof why === 'string' ? why : 'stopped'; try { g.gain.setTargetAtTime(0, c.currentTime, .03); s.stop(c.currentTime + .15); } catch (e) {   } };
      stop.rate = v => { try { s.playbackRate.setTargetAtTime(rate * v, c.currentTime, .05); } catch (e) {   } };
      rec.stop = stop; return stop;
    }
    rec.end = rec.t; rec.why = 'synth';
    if (cue.f && !this.noted) { this.noted = {}; } if (cue.f && !this.noted[name]) { this.noted[name] = 1; trace('audioSynthFor', name); }
    return Synth[cue.synth || 'tick'](c, g, t, opt) || (() => 0);
  },
  stopHeld(why, all) { let n = 0; if(this.riseVoice){this.riseVoice.close(why);n++;} if (this.wl) { this.winEnd(true); n++; } for (const h of [...this.loops]) { if (h.rec.stop) h.rec.stop(.15); n++; } for (const r of [...this.live]) if ((all || r.hold) && !r.why && r.stop) { r.stop(why || 'stopped'); n++; } if (n) trace('audioStopHeld', { why, n }); return n; },
  winStart() {
    if (this.wl || !this.ctx || !S.sound || FAST || Time.ff || document.hidden) return; const cue = AUDIO.cues.winLoop, b = cue && this.buf[cue.f]; if (!b) { trace('audioNoWinLoop'); return; }
    const c = this.ctx, t = c.currentTime, g = c.createGain(), s = c.createBufferSource(), rec = { cue: 'winLoop', t: Math.round(performance.now()), hold: true, end: null, why: null };
    this.log.push(rec); s.buffer = b; s.loop = true; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(cue.gain == null ? .5 : cue.gain, t + .3); s.connect(g); g.connect(this.sfxBus);
    const bg = this.duckBus.gain; bg.cancelScheduledValues(t); bg.setTargetAtTime(0, t, .1); s.start(t); this.wl = { s, g, rec }; this.live.add(rec); rec.stop = why => this.winEnd(false, why);
  },
  winEnd(fast, why) {
    const w = this.wl; if (!w) return; this.wl = null; const c = this.ctx, t = c.currentTime, fade = fast ? .15 : .6;
    try { w.g.gain.cancelScheduledValues(t); w.g.gain.setValueAtTime(w.g.gain.value, t); w.g.gain.linearRampToValueAtTime(0, t + fade); w.s.stop(t + fade + .05); } catch (e) {   }
    w.s.onended = () => { w.rec.end = Math.round(performance.now()); w.rec.why = why || 'ended'; this.live.delete(w.rec); try { w.g.disconnect(); } catch (e) {   } };
    const bg = this.duckBus.gain; bg.cancelScheduledValues(t); bg.setTargetAtTime(1, t + (fast ? 0 : .1), fast ? .08 : .27);
  },
  loops: new Set(),
  loopCue(name, opt) {
    opt = opt || {}; const cue = AUDIO.cues[name], b = cue && this.buf[cue.f]; if (!this.ctx || !S.sound || FAST || Time.ff || document.hidden || !b) return () => 0;
    const c = this.ctx, t = c.currentTime, g = c.createGain(), s = c.createBufferSource(), rec = { cue: name, t: Math.round(performance.now()), hold: true, end: null, why: null, loop: true };
    this.log.push(rec); s.buffer = b; s.loop = true; if (opt.rate) s.playbackRate.value = opt.rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((cue.gain == null ? 1 : cue.gain) * (opt.gain == null ? 1 : opt.gain), t + .05); s.connect(g); g.connect(this.sfxBus);
    s.start(t); const h = { s, g, rec }; this.loops.add(h); this.live.add(rec); this.bedDip();
    const stop = why => { if (rec.why) return; rec.why = typeof why === 'string' ? why : 'stopped'; const n = c.currentTime, f = (typeof why === 'number' ? why : .2); try { g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + f); s.stop(n + f + .05); } catch (e) {   }
      s.onended = () => { rec.end = Math.round(performance.now()); this.live.delete(rec); this.loops.delete(h); try { g.disconnect(); } catch (e) {   } this.bedDip(); }; };
    rec.stop = stop; return stop;
  },
  bedDip() { if (!this.ctx || this.wl || this.riseVoice) return; const t = this.ctx.currentTime, g = this.duckBus.gain; g.cancelScheduledValues(t); if (this.loops.size) g.setTargetAtTime(.5, t, .05); else g.setTargetAtTime(1, t, .13); },
  tierSting(n, opt) { if (this.stingStop) this.stingStop('next'); this.stingStop = this.play('tier' + n, opt); },
  playing() { return [...this.live].map(r => r.cue); },
  lines(since) { return this.log.filter(r => r.t >= (since || 0)).map(r => ({ cue: r.cue, t: r.t, hold: r.hold, end: r.end, why: r.why, rate: r.rate, from: r.from })); },
  music(name) {
    this.wantBed = name; if (!this.ctx) return; if (name === this.bedName && this.bed) return;
    const c = this.ctx, t = c.currentTime;
    if (this.bed) { const o = this.bed; o.g.gain.setTargetAtTime(0, t, .18); try { o.s.stop(t + 1); } catch (e) {   } this.bed = null; this.bedName = null; }
    if (!name) return; const cue = AUDIO.cues[name], b = cue && this.buf[cue.f]; if (!b) return;
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = AUDIO.pad; s.loopEnd = AUDIO.pad + cue.loop;
    g.gain.value = 0; g.gain.setTargetAtTime(1, t + .1, .25); s.connect(g); g.connect(this.duckBus); s.start(t, AUDIO.pad);
    this.bed = { s, g }; this.bedName = name; trace('music', name);
  },
};
const F3 = 174.61, SCALE = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];
const hz = st => F3 * Math.pow(2, st / 12);
function tone(c, out, t, type, f0, f1, dur, vol, at) { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + (at || .004)); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .03); return o; }
let noiseBuf = null;
function noise(c, out, t, dur, vol, type, f0, f1, q) { if (!noiseBuf) { noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noiseBuf; s.loop = true; f.type = type; f.Q.value = q || 1; f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.02, dur * .3)); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + .03); return s; }
AUDIO.cues.fsLand = { synth: 'fsLand', gain: .82 };
const Synth = {
  fsLand(c, out, t, p) {
    const f = hz(24 + [0, 4, 7, 9, 12][p.note]);
    tone(c, out, t, 'sine', f, f, .69, .52, .003);
    tone(c, out, t + .006, 'sine', f * 1.006, f * 1.006, .50, .15, .004);
    tone(c, out, t, 'sine', f * 2.65, f * 2.63, .28, .24, .002);
    tone(c, out, t, 'sine', f * 4.21, f * 4.18, .094, .10, .002);
  },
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
  riser(c, o, t, p) { const d = p.dur || 2, os = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    os.type = 'sawtooth'; os.frequency.setValueAtTime(hz(0), t); os.frequency.exponentialRampToValueAtTime(hz(12 + (p.note || 0)), t + d); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3200, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.5, t + d); lfo.frequency.setValueAtTime(4, t); lfo.frequency.linearRampToValueAtTime(11, t + d); lg.gain.value = .25; lfo.connect(lg); lg.connect(g.gain);
    os.connect(f); f.connect(g); g.connect(o); os.start(t); lfo.start(t); os.stop(t + d + .5); lfo.stop(t + d + .5);
    return () => { const n = c.currentTime; try { g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0, n, .03); os.stop(n + .2); lfo.stop(n + .2); } catch (e) {   } }; },
};
function warmArt(re) { for (const k of Object.keys(ART)) if ((re || /^egg_|^form_|^logo$|^wild_|^letters_|^bgBonus/).test(k)) { const im = new Image(); im.decoding = 'async'; im.src = artUrl(k); if (im.decode) im.decode().catch(() => 0); (warmArt.keep = warmArt.keep || []).push(im); } }
async function loadArt(onStep) {
  const keys = Object.keys(ART).filter(k => !/^hudArrow$|^hudPanel[LR]$/.test(k));
  let done = 0;
  warmArt.keep = warmArt.keep || [];
  const images = await Promise.all(keys.map(k => new Promise((resolve, reject) => {
    const im = new Image();
    const timeout = k === 'bg' ? setTimeout(() => reject(new Error('office timed out')), 45000) : 0;
    im.onload = async () => {
      if (k === 'bg') {
        try {
          if (im.decode) await im.decode();
          if (!im.complete || im.naturalWidth !== ART.bg.w || im.naturalHeight !== ART.bg.h) throw new Error('incomplete office');
          const sample = document.createElement('canvas');
          sample.width = 8; sample.height = 1;
          const ctx = sample.getContext('2d');
          ctx.drawImage(im, 0, im.naturalHeight - 1, im.naturalWidth, 1, 0, 0, 8, 1);
          const row = ctx.getImageData(0, 0, 8, 1).data;
          if (!row.some((v, i) => i % 4 !== 3 && v > 0) || row.some((v, i) => i % 4 === 3 && v === 0)) throw new Error('blank office floor');
        } catch (error) { reject(error); return; }
        finally { clearTimeout(timeout); }
      }
      if (onStep) onStep(++done / keys.length);
      resolve(im);
    };
    im.onerror = () => { clearTimeout(timeout); reject(new Error('art missing: ' + k)); };
    im.src = artUrl(k);
    warmArt.keep.push(im);
  })));
  const office = images[keys.indexOf('bg')];
  const optional = Promise.all(images.map(im => im !== office && im.decode ? im.decode().catch(() => 0) : 0));
  await Promise.race([optional, new Promise(r => setTimeout(r, 15000))]);
  if (document.fonts && document.fonts.load) await document.fonts.load('20px OnePct').catch(() => 0);
  office.id = 'office'; office.alt = ''; office.draggable = false;
  return office;
}
const Board = { reels: [], cw: 0, ch: 0, grid: null, cells: [], anims: [], timers: [], glasses: new Map(), cheques: new Map(), hold: false, rest: [true, true, true, true, true] };
const WG = ['glass_back', 'whisky_body', 'whisky_surface', 'ice_1', 'ice_2', 'ice_3', 'whisky_front', 'glass_front', 'w_mark'];
const glassHtml = (n, melt, cls) => `<span class="wg pic n${n}${melt ? ' melting' : ''}${cls ? ' ' + cls : ''}">${WG.map(k => { const i = k.startsWith('ice_') ? +k[4] : 0; if (i > n + (melt || 0) || !ART['wild_' + k]) return '';
  return `<img alt="" draggable="false" class="${i ? 'cube c' + i + (i > n ? ' melt' : '') : k.replace('_', '-')}" src="${artUrl('wild_' + k)}">`; }).join('')}</span>`;
const PARTS = {}; let partsRead = false;
const partsHtml = s => { if (!partsRead) { partsRead = true; for (const k of Object.keys(ART)) if (/^parts_/.test(k)) PARTS[ART[k].sym] = k.slice(6); } const k = PARTS[s]; if (!k) return '';
  const P = ART['parts_' + k], w = Math.min(Board.cw * .84, Board.ch * .86 * P.w / P.h), h = w * P.h / P.w;
  return `<span class="pt pic pt-${k}" style="width:${w.toFixed(2)}px;height:${h.toFixed(2)}px;--sq:${P.squash}">` + P.order.map(p => { const a = ART[`part_${k}_${p}`], b = a.box;
    return `<img alt="" draggable="false" class="p-${p}" src="${artUrl(`part_${k}_${p}`)}" style="left:${(b[0] * 100).toFixed(2)}%;top:${(b[1] * 100).toFixed(2)}%;width:${(b[2] * 100).toFixed(2)}%;height:${(b[3] * 100).toFixed(2)}%;transform-origin:${(a.piv[0] * 100).toFixed(2)}% ${(a.piv[1] * 100).toFixed(2)}%">`; }).join('') + '</span>'; };
Board.symEl = (s, flatYacht = false) => { const d = el('div', 'sym'); d.style.height = Board.ch + 'px'; d.dataset.s = s; const parts = s === WILD || flatYacht ? '' : partsHtml(s); if (s === WILD) d.innerHTML = glassHtml(0); else if (parts) d.innerHTML = parts; else { const im = el('img', 'pic', d); im.src = artUrl(flatYacht ? 'part_yacht_yacht' : 'sym' + s); im.alt = ''; im.draggable = false; } return d; };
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
  for (const [key, tag] of Ticker.tags) { Board.cells[key].appendChild(tag); Ticker.fitTag(tag); }
  if (Board.focus) Board.paintWins();
  if (Board.payLabel) Board.placeAmount();
};
Board.show = function (grid) {
  Board.grid = grid;
  for (let r = 0; r < R; r++) Board.showReel(r, Board.landed?.[r] || grid[r]);
  Board.syncUnder();
};
Board.showReel = function (r, col) {
  const st = Board.reels[r].strip;
  st.replaceChildren(Board.symEl(Board.rnd()));
  st.style.transform = '';
  col.forEach((s, h) => st.appendChild(SymFx.dress(Board.symEl(s), r, h)));
  Board.rest[r] = true;
};
Board.left = null;
Board.rnd = () => { const L = Board.left; return L && L.length ? L[(Math.random() * L.length) | 0] : (Math.random() * 8) | 0; };
Board.at = (r, h) => Board.reels[r].strip.children[h + 1];
Board.spinReel = function (r, col, o, sp) {
  const { reel, strip } = Board.reels[r], old = Board.grid[r], ch = Board.ch;
  const wind = Math.min(sp.wind, o.dur * .2), bounce = Math.min(sp.bounce, o.dur * .25), run = Math.max(60, o.dur - wind - bounce - o.slow);
  const k = Math.max(5, Math.round(run / sp.per)), ka = o.slow ? Math.max(3, Math.round(o.slow / (sp.per * 2.4))) : 0, n = k + ka;
  strip.innerHTML = ''; strip.appendChild(Board.symEl(Board.rnd()));
  const blank = (e, h) => { if (Board.covered(r, h)) e.classList.add('under'); return e; };
  for (let h = 0; h < H; h++) strip.appendChild(blank(SymFx.dress(Board.symEl(col[h]), r, h), h));
  let watch;
  for (let i = 0; i < n; i++) {
    const s = Board.rnd();
    if (s === 2 && watch) strip.appendChild(watch.cloneNode(true));
    else {
      const node = Board.symEl(s, s === 0);
      if (s === 2) watch = node;
      strip.appendChild(node);
    }
  }
  for (let h = 0; h < H; h++) strip.appendChild(blank(Board.symEl(old[h]), h));
  strip.appendChild(Board.symEl(Board.rnd()));
  reel.classList.add('spin'); Board.rest[r] = false;
  const y0 = -(n + H) * ch, T = o.dur, y = v => `translateY(${v}px)`;
  const kf = [{ transform: y(y0), offset: 0, easing: 'cubic-bezier(.3,0,.5,1)' }, { transform: y(y0 - ch * .16), offset: wind / T, easing: 'cubic-bezier(.5,0,.9,.6)' }];
  if (ka) kf.push({ transform: y(-ka * ch), offset: (wind + run) / T, easing: 'cubic-bezier(.1,.4,.5,1)' });
  kf.push({ transform: y(ch * .13), offset: (T - bounce) / T, easing: 'cubic-bezier(.3,0,.4,1)' }, { transform: y(0), offset: 1 });
  if (!ka) kf[1].easing = 'cubic-bezier(.45,.05,.75,.95)';
  const a = strip.animate(kf, { duration: T, fill: 'both' });
  Board.anims.push(a);
  if (!SymFx.reduced.matches) for (let h = 0; h < H; h++) {
    if (!Board.covered(r, h)) Board.anims.push(SymFx.land(Board.at(r, h), T, bounce));
  }
  if (o.slow && o.onSlow) Board.timers.push(setTimeout(() => { if (!Time.slam) { reel.classList.add('antic'); $('well').classList.add('tension'); o.onSlow(r); } }, wind + run));
  return a.finished.catch(() => 0).then(() => {
    while (strip.children.length > H + 1) strip.removeChild(strip.lastChild); a.cancel(); reel.classList.remove('spin', 'antic');
    Board.landed[r] = col;
    if (strip !== Board.reels[r].strip) Board.showReel(r, col);
    Board.rest[r] = true; Board.syncUnder();
    const paper = col.indexOf(CONTRACT);
    if (paper >= 0 && r < R - 1 && !Board.covered(r, paper) && !SymFx.resting &&
        !Time.slam && !Time.ff && !SymFx.reduced.matches && S.speed < 2) {
      SymFx.cueRest(Board.at(r, paper), performance.now());
    }
  });
};
Board.spin = function (grid, sp, opt) {
  opt = opt || {}; Board.stopTimers(); $('well').classList.remove('tension');
  const ringFS = n => {
    if (!opt.onStop || FAST || Time.ff || !S.sound || document.hidden || !Sfx.ctx) return;
    Sfx.duck(.19, .57);
    Sfx.play('fsLand', { note: Math.min(4, n - 1), gain: S.speed === 2 || Time.slam ? .81 : 1 });
  };
  if (FAST || Time.slam || Time.ff) {
    Board.show(grid);
    if (Time.slam && !FAST && !Time.ff) for (let n = 1; n <= Board.count(SCAT); n++) ringFS(n);
    return Promise.resolve();
  }
  Board.landed = [];
  Board.anims = []; const jobs = []; let t = sp.first + (opt.hold || 0), scat = 0, nth = 0;
  for (let r = 0; r < R; r++) {
    const can = opt.scat === 'three' ? scat >= 2 : opt.scat === 'every' ? (r >= 2 && scat === r) : false, slow = can && sp.antic ? sp.antic * (1 + .3 * nth) : 0;
    if (slow) { t += slow; nth++; }
    const n = nth, before = scat; scat += grid[r].filter(v => v === SCAT).length; const after = scat;
    let rung = before;
    const land = () => { while (rung < after) ringFS(++rung); };
    const reel = Board.spinReel(r, grid[r], { dur: t, slow, onSlow: opt.onSlow ? rr => opt.onSlow(rr, n) : null }, sp);
    if (after > before) Board.timers.push(setTimeout(land, t - Math.min(sp.bounce, t * .25)));
    jobs.push(reel.then(() => { land(); if (opt.onStop) opt.onStop(r, before, after, Time.slam); }));
    t += sp.step;
  }
  return Promise.all(jobs).then(() => {
    Board.grid = grid; Board.landed = null;
    Board.anims = []; Board.stopTimers(); $('well').classList.remove('tension');
  });
};
Board.stopTimers = function () { for (const t of Board.timers) clearTimeout(t); Board.timers = []; };
Board.slam = function () { Board.stopTimers(); for (const a of Board.anims) { try { a.finish(); } catch (e) {   } } };
Board.swap = function (grid) {
  for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (Board.grid[r][h] !== grid[r][h]) { const e = Board.symEl(grid[r][h]); e.classList.add('swapin'); e.style.animationDelay = (r * 40 + h * 25) + 'ms'; Board.reels[r].strip.replaceChild(e, Board.at(r, h)); }
  Board.grid = grid; Board.syncUnder();
};
Board.mark = function (s, cls, stagger) {
  const hit = []; for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (Board.grid[r][h] === s) { const e = Board.at(r, h); SymFx.dress(e, r, h); e.classList.remove(cls); void e.offsetWidth; e.style.animationDelay = stagger ? hit.length * stagger + 'ms' : ''; e.classList.add(cls); hit.push([r, h]); }
  return hit;
};
Board.pulse = s => Board.mark(s, 'pulse').length;
Board.unmark = cls => document.querySelectorAll('#reels .sym.' + cls).forEach(e => e.classList.remove(cls));
Board.count = s => Board.grid.flat().filter(v => v === s).length;
Board.shake = function (cls) { const w = $('board'); w.classList.remove('shake', 'shakebig'); void w.offsetWidth; w.classList.add(cls || 'shake'); };
const cellKey = (r, h) => r * H + h;
Board.fading = new Map();
Board.covered = (r, h) => Board.glasses.has(cellKey(r, h)) || (Board.fading.get(cellKey(r, h)) || 0) > performance.now();
Board.syncUnder = function () {
  for (let r = 0; r < R; r++) {
    if (!Board.rest[r] || !Board.reels[r]) continue;
    for (let h = 0; h < H; h++) {
      const e = Board.at(r, h);
      if (!e) continue;
      if (e.classList.contains('dropin') || e.classList.contains('swapin')) SymFx.dress(e, r, h);
      e.classList.toggle('under', Board.covered(r, h));
    }
  }
};
Board.setGlasses = function (list) {
  if (list.length === Board.glasses.size && list.every(g => { const o = Board.glasses.get(cellKey(g.reel, g.row)); return o && o.value === g.value && o.ice === g.ice && o.held === !!g.held && o.gold === !!g.gold; })) return;
  const old = Board.glasses; Board.glasses = new Map(); Board.ghosts = [];
  for (const g of list) { const k = cellKey(g.reel, g.row), o = old.get(k); Board.glasses.set(k, { reel: g.reel, row: g.row, value: g.value, ice: g.ice, held: !!g.held, gold: !!g.gold  , up: !!o && o.value !== g.value, fresh: !o, melt: o && o.ice != null && g.ice != null && g.ice < o.ice ? o.ice - g.ice : 0, topped: !!o && g.ice > o.ice }); }
  for (const [k, o] of old) if (!Board.glasses.has(k)) Board.ghosts.push(o);
  Board.drawFx();
};
Board.setCheques = function (list, landed) {
  const old = Board.cheques; Board.cheques = new Map(); let i = 0;
  for (const c of list) { const k = cellKey(c.reel, c.row), o = old.get(k); Board.cheques.set(k, { reel: c.reel, row: c.row, amount: c.amount, mult: c.mult, fresh: !o && !landed, up: !!o && o.mult !== c.mult, was: o ? o.mult : 0, i: i++ }); }
  Board.drawFx();
};
Board.resetFx = function () { if (Board.clearForms) Board.clearForms(); Board.glasses = new Map(); Board.cheques = new Map(); Board.ghosts = []; Board.fading = new Map(); Board.hold = false; Board.drawFx(); Board.clearAmount(); Board.banner(null); };
Board.money = h => String(h);
const iceHtml = (n, melt, cap) => `<i class="cubes">${[0, 1, 2].slice(0, cap || 3).map(i => `<u class="${i < n ? 'on' : i < n + melt ? 'melt' : ''}"></u>`).join('')}</i>`;
Board.drawFx = function () {
  const fx = $('fx'); if (!fx) return; fx.innerHTML = ''; const cw = Board.cw, ch = Board.ch;
  $('well').style.setProperty('--fmin', 11.5 / (Layout.s || 1) + 'px'); $('well').classList.toggle('hold', Board.hold); $('well').classList.toggle('pips', ch * .86 * (Layout.s || 1) < 64);
  const at = (e, r, h) => { e.style.cssText = `left:${r * cw}px;top:${h * ch}px;width:${cw}px;height:${ch}px;font-size:${ch * .2}px`; e.dataset.reel = r; e.dataset.row = h; return e; };
  if (Board.hold) for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) {
    const c = Board.cheques.get(cellKey(r, h)); if (!c) { at(el('div', 'slot', fx), r, h).innerHTML = formHtml('empty', '', 0); continue; }
    const tier = formTier(c), promo = c.up && formTier({ amount: c.amount, mult: c.was }) !== tier;
    const e = at(el('div', 'chq t-' + tier + (c.fresh ? ' in' : '') + (c.up ? ' up' : '') + (promo ? ' promo' : ''), fx), r, h);
    e.style.setProperty('--d', (c.up ? Math.round(c.i * Math.min(55, 300 / Math.max(1, Board.cheques.size - 1))) : 0) + 'ms');
    e.innerHTML = formHtml(tier, Board.money(c.amount * c.mult), c.mult, c.up ? c.was : 0);
    e.dataset.amount = c.amount; e.dataset.mult = c.mult; e.dataset.tier = tier; e.dataset.pays = Board.money(c.amount * c.mult);
  }
  for (const g of (Board.ghosts || [])) { const e = at(el('div', 'gl gone', fx), g.reel, g.row); e.innerHTML = glassHtml(0, 1) + iceHtml(0, 1); Board.fading.set(cellKey(g.reel, g.row), performance.now() + 1240); setTimeout(Board.syncUnder, 1260); }
  Board.ghosts = [];
  for (const g of Board.glasses.values()) {
    const sealed = g.ice == null && !g.held && !g.gold, e = at(el('div', 'gl' + (g.fresh ? ' in' : '') + (sealed ? ' sealed' : '') + (g.gold ? ' gold' : '') + (g.held ? ' held' : '') + (g.held && g.up ? ' up' : '') + (g.ice === 1 ? ' last' : '') + (g.topped ? ' topped' : ''), fx), g.reel, g.row);
    e.innerHTML = glassHtml(sealed || g.held || g.gold ? 0 : g.ice, g.melt, g.topped || g.fresh ? 'filled' : '') + `${sealed ? '<i class="seal"></i>' : g.held || g.gold ? '' : iceHtml(g.ice, g.melt)}${g.value > 1 ? `<b class="gx${Gold.M ? ' tag9' : ''}">${Gold.html('x' + g.value) || 'x' + g.value}</b>` : ''}`;
    e.dataset.value = g.value; if (g.ice != null) e.dataset.ice = g.ice;
    SymFx.dress(e, g.reel, g.row);
    g.fresh = false; g.melt = 0; g.topped = false; g.up = false;
  }
  for (const c of Board.cheques.values()) { c.fresh = false; c.up = false; }
  Board.syncUnder();
};
Board.fxAt = (r, h) => document.querySelector(`#fx > .gl:not(.gone)[data-reel="${r}"][data-row="${h}"]`);
Board.banner = function (text, cls) { const b = $('banner'), well = $('well'); if (!b) return; b.className = ''; b.textContent = ''; well.classList.remove('bnup'); if (text == null) { b.hidden = true; return; }
  text = paintText(text);
  b.hidden = false; b.className = 'plate9 ' + (cls || ''); well.classList.add('bnup'); const room = well.clientWidth * .88, goal = Board.ch * 1.1, K = .8;
  const put = parts => { b.textContent = ''; b.style.fontSize = (goal / K).toFixed(1) + 'px'; for (const p of parts) { const w = el('span', 'bn-w', b); Gold.set(w, p, { k: K, room, plain: p }); } };
  const words = String(text).split(' '); let two = null; if (words.length > 1) { let best = 1; for (let i = 1; i < words.length; i++) if (Math.abs(words.slice(0, i).join(' ').length - words.slice(i).join(' ').length) < Math.abs(words.slice(0, best).join(' ').length - words.slice(best).join(' ').length)) best = i; two = [words.slice(0, best).join(' '), words.slice(best).join(' ')]; }
  put([text]); const gh = () => { const g = b.querySelector('.gd'); return g ? parseFloat(g.style.fontSize || 0) * parseFloat(getComputedStyle(b).fontSize) : goal; };
  if (two && gh() < goal * .8) { put(two); b.classList.add('two'); const gs = [...b.querySelectorAll('.gd')], m = Math.min(...gs.map(g => parseFloat(g.style.fontSize) || 99)); if (gs.length > 1 && m < 99) gs.forEach(g => { g.style.fontSize = m + 'em'; }); }    
  void b.offsetWidth; b.classList.add('on'); };
Board.callGlass = function (r, h) { const g = Board.fxAt(r, h), b = g && g.querySelector('.gx'); if (!b) return; b.classList.remove('call'); void b.offsetWidth; b.classList.add('call'); };
Board.clearAmount = function () {
  Board.payLabel = null;
  $('lamts').replaceChildren();
};
Board.clearHits = function () {
  for (const e of document.querySelectorAll('#reels .sym.win, #fx .gl.win')) {
    e.classList.remove('win');
    e.style.filter = '';
    e.style.removeProperty('--cue');
  }
};
Board.clearWins = function () {
  Board.focus = null;
  $('well').classList.remove('haswin', 'loud');
  Board.clearHits();
  Board.clearAmount();
  Ticker.clearTags();
};
Board.highlight = function (lines, loud, ms, pulseMs) {
  const hits = new Set();
  for (const L of lines) for (const [r, h] of L.cells) hits.add(cellKey(r, h));
  Board.clearAmount();
  Board.focus = { hits, loud, ms };
  Board.paintWins();
  Ticker.focusTags(hits, pulseMs);
};
Board.paintWins = function () {
  const { hits, loud, ms } = Board.focus, well = $('well');
  Board.clearHits();
  well.classList.add('haswin');
  well.classList.toggle('loud', loud);
  if (ms) void well.offsetWidth;
  const rim = Math.max(1 / Layout.s, Board.ch * .014);
  const edge = 'drop-shadow(-' + rim + 'px -' + rim + 'px 0 #FFE8A3) drop-shadow(' + rim + 'px ' + rim + 'px 0 #75B6FF)';
  for (const key of hits) {
    const r = Math.floor(key / H), h = key % H;
    const e = Board.fxAt(r, h) || Board.at(r, h);
    SymFx.dress(e, r, h);
    if (e.classList.contains('gl')) {
      e.classList.remove('in');
      e.firstElementChild.classList.remove('filled');
    }
    e.style.setProperty('--cue', ms ? SymFx.duration(e) : '0ms');
    e.classList.add('win');
    e.style.filter = edge;
  }
};
Board.amount = function (L, label, ms) {
  Board.clearAmount();
  const e = el('div', 'lamt amt', $('lamts')), gold = Gold.html(label);
  if (gold) e.innerHTML = gold; else e.textContent = label;
  e.style.cssText = 'animation:none;display:flex;translate:-50% -50%;transform:none';
  const mid = Math.floor((L.cells.length - 1) / 2);
  const at = L.cells.slice().sort(([a], [b]) => Math.abs(a - mid) - Math.abs(b - mid))
    .find(([r, h]) => !Board.glasses.has(cellKey(r, h))) || L.cells[mid];
  Board.payLabel = { e, at, pay: L.pay };
  const packed = Board.placeAmount();
  if (ms) e.animate(packed ? [
    { transform: 'scale(.82)', opacity: 0 },
    { transform: 'scale(1)', opacity: 1 }
  ] : [
    { transform: 'translateY(20%) scale(.62)', opacity: 0 },
    { transform: 'translateY(5%) scale(1.1)', opacity: 1, offset: .55 },
    { transform: 'scale(1)' }
  ], { duration: ms, easing: 'ease-out' });
};
Board.tickerPocket = function (r, h) {
  let best = null;
  for (let row = 0; row < H; row++) {
    let start = 0;
    for (let end = 0; end <= R; end++) {
      const key = cellKey(end, row);
      if (end < R && !Ticker.tags.has(key) && !Board.focus.hits.has(key)) continue;
      if (end - start >= 2) {
        const x = Math.max(start + 1, Math.min(end - 1, r + .5));
        const distance = Math.abs(x - r - .5) + 1.6 * Math.abs(row - h);
        if (!best || distance < best.distance) best = { x, row, distance, half: Math.min(x - start, end - x) };
      }
      start = end + 1;
    }
  }
  return best;
};
Board.placeAmount = function () {
  const { e, at: [r, h], pay } = Board.payLabel, cw = Board.cw, ch = Board.ch;
  const k = Math.max(0, Math.min(5, Math.log10(Math.max(.1, pay / 100)) + 1));
  const cap = Math.max(12 / Layout.s, Math.min(cw, ch) * Math.min(.51, .29 + k * .045));
  if (Ticker.tags.size) {
    const pocket = Board.tickerPocket(r, h);
    const size = Layout.popout ? Math.min(cap, 9.5 / Layout.s) : Math.min(cap, ch * (pocket ? .36 : .20));
    const packedY = Layout.popout ? .72 * size + (STAKE.replay ? H * ch : 0) : .16 * ch;
    const room = ((pocket ? pocket.half * 2 : R) - .2) * cw;
    e.style.fontSize = size + 'px';
    e.style.left = (pocket ? pocket.x : R / 2) * cw + 'px';
    e.style.top = (pocket ? (pocket.row + .5) * ch : packedY) + 'px';
    e.style.scale = Math.min(1, room / ((e.offsetWidth + .2 * size) * (pocket ? 1.1 : 1))) + ' 1';
    return !pocket;
  }
  e.style.fontSize = cap + 'px';
  const width = e.offsetWidth, fit = Math.min(1, (R * cw - 8) / (width * 1.1));
  const margin = width * fit * .55 + 3;
  e.style.scale = fit + ' 1';
  e.style.left = Math.max(margin, Math.min(R * cw - margin, (r + .5) * cw)) + 'px';
  e.style.top = (h + (Board.glasses.size ? .5 : .36)) * ch + 'px';
  return false;
};
const SymFx = {
  reduced: matchMedia('(prefers-reduced-motion: reduce)'),
  duration(e) {
    const s = +(e.dataset.s ?? WILD);
    const normal = [800, 800, 800, 600, 667, 733, 667, 600, 800, 667, 600][s];
    return Math.round(normal * [1, .48, .27][S.speed]) + 'ms';
  },
  dress(e, r, h) {
    const s = +(e.dataset.s ?? WILD);
    if (s >= 3 && s <= 7) return e;
    e.style.setProperty('--rest-phase', -(((r * H + h) * 7) % 20) * 211 + 'ms');
    if (s === WILD && e.classList.contains('gl')) e.style.setProperty('--arrival', [440, 235, 145][S.speed] + 'ms');
    if (s !== 1 && s !== SCAT && s !== CONTRACT) return e;
    e.style.setProperty('--accent-time', this.duration(e));
    const img = e.firstElementChild;
    if (img.tagName !== 'IMG') return e;
    const a = ART['sym' + s], k = Math.min(Board.cw * .84 / a.w, Board.ch * .86 / a.h);
    const rig = el('span', 'pic prop ' + (s === 1 ? 'case' : s === SCAT ? 'bars' : 'deed'));
    rig.style.width = a.w * k + 'px'; rig.style.height = a.h * k + 'px';
    img.replaceWith(rig); img.className = 'body'; rig.appendChild(img);
    const cut = img.cloneNode(false);
    cut.className = s === 1 ? 'lid' : s === SCAT ? 'foil' : 'wax';
    rig.appendChild(cut);
    return e;
  },
  land(e, stop, rebound) {
    const s = +e.dataset.s, heavy = s === SCAT || s === WILD;
    const weight = heavy ? .21 : s <= 2 ? .15 : .115;
    const duration = rebound * 1.56;
    return e.animate([
      { transform: 'none', easing: 'ease-in' },
      { transform: 'scale(.96,1.055)', offset: .16, easing: 'ease-in' },
      { transform: 'scale(' + (1 + weight * .63) + ',' + (1 - weight) + ')', offset: .32, easing: 'ease-out' },
      { transform: 'scale(.97,' + (1 + weight * .42) + ')', offset: .62, easing: 'ease-in-out' },
      { transform: 'scale(1.02,.97)', offset: .84, easing: 'ease-out' },
      { transform: 'none' }
    ], { duration, delay: stop - rebound - .32 * duration });
  },
  burst() {},
  nextRest: 0, cursor: 0, resting: null,
  cueRest(e, now) {
    this.nextRest = now + 1540;
    this.resting = e;
    e.style.setProperty('--rest-ms', S.speed ? '480ms' : '940ms');
    e.classList.add('rest-cue');
  },
  rest(now) {
    if (this.resting && now > this.nextRest - 460) {
      this.resting.classList.remove('rest-cue');
      this.resting = null;
    }
    if (now < this.nextRest || S.busy || Board.focus || Board.landed || S.speed === 2 ||
        document.body.classList.contains('qa-still')) return;
    this.nextRest = now + 1540;
    for (let i = 0; i < R * H; i++) {
      const key = this.cursor, r = Math.floor(key / H), h = key % H;
      this.cursor = (key + 7) % (R * H);
      const s = Board.grid[r][h];
      if (s < 3 || s === WILD || Board.covered(r, h)) continue;
      const e = Board.at(r, h);
      if (e.matches('.miss, .pulse, .slam, .shred, .under')) continue;
      this.cueRest(e, now);
      break;
    }
  },
  cell: (r, h) => [(r + .5) * Board.cw, (h + .5) * Board.ch],
  cost: [], fx: [],
  clear() {
    this.fx.length = 0;
    this.resting?.classList.remove('rest-cue');
    this.resting = null;
  },
  win(r, h, s, loud) {
    if (!FAST && !Time.ff && !this.reduced.matches && s === SCAT) {
      this.fx.push({ r, h, loud, start: performance.now(), ms: [460, 225, 135][S.speed] });
    }
  },
  resize(w, h) {
    const cv = $('symfx'); if (!cv) return;
    this.ss = Math.max(.4, Math.min(2, (Layout.s || 1) * Math.min(2, window.devicePixelRatio || 1)));
    cv.width = Math.round(w * this.ss); cv.height = Math.round(h * this.ss);
    cv.style.width = w + 'px'; cv.style.height = h + 'px'; this.c = cv.getContext('2d');
    this.c.setTransform(this.ss, 0, 0, this.ss, 0, 0);
    if (!this.run) { this.run = true; requestAnimationFrame(this.tick); }
  },
  glint(r, h, s, u, loud) {
    if (u <= 0 || u >= 1) return;
    const a = ART[s === 2 ? 'parts_watch' : 'sym9'], cw = Board.cw, ch = Board.ch;
    const k = Math.min(cw * .84 / a.w, ch * .86 / a.h), f = Math.sin(Math.PI * u);
    const x = (r + .5) * cw + (s === 2 ? .11 : loud ? .26 : -.32) * a.w * k;
    const y = (h + .5) * ch - (s === 2 ? .285 : loud ? .08 : .44) * a.h * k;
    const rad = ch * (loud ? .155 : .105) * f, c = this.c;
    c.save(); c.translate(x, y); c.rotate(.72 * u); c.globalAlpha = f;
    c.fillStyle = '#fffde0'; c.beginPath();
    for (let i = 0; i < 4; i++) {
      c.lineTo(0, -rad); c.lineTo(rad * .13, -rad * .13); c.rotate(Math.PI / 2);
    }
    c.closePath(); c.fill(); c.restore();
    this.clearRects.push([x - rad - 3, y - rad - 3, 2 * rad + 6, 2 * rad + 6]);
  },
  last: 0, clearRects: [],
  tick(now) {
    const fx = SymFx;
    requestAnimationFrame(fx.tick);
    if (document.hidden || now - fx.last < 40) return;
    const before = performance.now(); fx.last = now;
    const dirty = fx.clearRects.length;
    for (const rect of fx.clearRects) fx.c.clearRect(...rect);
    fx.clearRects.length = 0;
    if (Amb.off || FAST || fx.reduced.matches || !Board.grid || Board.hold) { fx.clear(); return; }
    fx.rest(now);
    if (!Board.focus) for (let r = 0; r < R; r++) {
      if (!Board.rest[r]) continue;
      const col = Board.landed?.[r] || Board.grid[r];
      for (let h = 0; h < H; h++) {
        if (col[h] !== 2 || Board.covered(r, h)) continue;
        fx.glint(r, h, 2, ((now + (r * 4 + h) * 1637) % 6700) / 670);
      }
    }
    for (let i = fx.fx.length - 1; i >= 0; i--) {
      const f = fx.fx[i], u = (now - f.start) / f.ms;
      if (u >= 1 || !Board.rest[f.r]) fx.fx.splice(i, 1);
      else fx.glint(f.r, f.h, SCAT, u, f.loud);
    }
    if (dirty || fx.clearRects.length) fx.cost.push(performance.now() - before);
    if (fx.cost.length > 600) fx.cost.splice(0, 300);
  }
};
const sfRng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const Mascot = { state: 'idle', states: ['idle', 'win_tiny', 'win_small', 'win_big', 'win_huge', 'bonus_trigger', 'bonus_end', 'buy_react', 'brick_react', 'max_win'], back: 0, rig: null, why: 'loading', head: 0, twitch: 0, busyUntil: 0, rank: 0, awake: false };
const MASCOT = { HEAD: 0.05  , AIR: 0.03  , FPS: 30, X2_ABOVE: 434, SMALL: 600, MIX: 0.18, TWITCH: [9000, 18000], IDLES: ['idle_twitch', 'idle_finger_tap', 'idle_head_tilt'], WAIT_MAX: 3500,
  RANK: { idle: 0, win_tiny: 1, buy_react: 2, win_small: 2, brick_react: 3, bonus_trigger: 3, bonus_end: 3, win_big: 4, win_huge: 5, max_win: 6 },
  HOLD: { win_tiny: 1300, win_small: 1800, win_big: 4000, win_huge: 4600, bonus_trigger: 5000, bonus_end: 3000, buy_react: 1500, brick_react: 3200 } };
Mascot.left = function () { const r = Mascot.rig; if (!r || Mascot.awake || !Mascot.rank || r.paused || r.frozen) return 0; return Math.max(0, Math.min(MASCOT.WAIT_MAX, Mascot.busyUntil - performance.now())); };
Mascot.init = function () {
  $('manBase').src = artUrl('man'); $('manShoes').src = artUrl('man'); document.documentElement.style.setProperty('--man-pic', `url(${artUrl('man')})`); Mascot.set('idle');
  const still = why => { Mascot.why = why; trace('mascotStill', why); };
  if (!RIG.man) return still('no rig in this build');
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return still('reduced motion');
  Mascot.mounted = Mascot.mount().catch(e => { Mascot.unmount(); still('rig failed: ' + (e && e.message || e)); });
  document.addEventListener('visibilitychange', () => Mascot.pause(document.hidden));
};
Mascot.runtime = function () {
  if (!Mascot._rt) Mascot._rt = (async () => {
    if (!window.PIXI) await new Promise((ok, bad) => { const s = el('script'); s.src = 'assets/vendor/pixi-8.23.0.min.js'; s.onload = ok; s.onerror = () => bad(new Error('player not loaded')); document.head.appendChild(s); });
    if (window.PIXI.Assets && window.PIXI.Assets.setPreferences) window.PIXI.Assets.setPreferences({ preferWorkers: false });    
    const m = await import('./assets/vendor/rigby2d-pixi-0.6.1.js');
    return Object.assign({ PIXI: window.PIXI }, m.rigbyPixi(window.PIXI));
  })();
  return Mascot._rt;
};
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
Mascot.small = () => Math.min(innerWidth, innerHeight) < MASCOT.SMALL;    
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
  const seat = data.skeleton.bones.find(b => b.name === 'chair')?.setup;
  if (seat) Mascot.rig.seat = { bone: seat, x: seat.x, rotation: seat.rotation, time: 0 };
  $('man').appendChild(canvas); Mascot.fit();
  for (const a of data.skeleton.animations) for (const t of [0, a.duration * .5]) { sk.play(a.name, false, 0); sk.update(t); app.render(); }
  sk.play('idle_sleep', true, 0); sk.update(0); app.render();
  $('man').classList.add('rigged'); Mascot.why = ''; trace('mascotRig', key);
  Mascot.awake = false; Mascot.rank = 0; Mascot.busyUntil = 0; Mascot.show(Mascot.state, true); Mascot.loop(); Mascot.nextTwitch();
};
Mascot.unmount = function () {
  const r = Mascot.rig; if (!r) { const c = $('manRig'); if (c) c.remove(); $('man').classList.remove('rigged'); return; }
  cancelAnimationFrame(r.raf); clearTimeout(Mascot.twitch); try { r.app.destroy(false, { children: true }); } catch (e) {   } r.canvas.remove(); Mascot.rig = null; $('man').classList.remove('rigged');
};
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
  r.k = pw / r.set.w; r.sk.scale.set(r.k); r.sk.position.set(r.set.ox * r.k, ph);
  r.sk.update(0); r.app.render();
};
Mascot.loop = function () {
  const r = Mascot.rig; if (!r) return;
  const tick = now => {
    if (Mascot.rig !== r) return; r.raf = requestAnimationFrame(tick);
    if (r.paused || r.frozen || Amb.parked) { r.last = now; return; }
    if (now - r.last < 1000 / MASCOT.FPS - 2) return;
    const dt = Math.min(.1, (now - (r.last || now)) / 1000), t0 = performance.now(); r.last = now;
    const seat = r.seat;
    if (seat) {
      seat.time += dt;
      const phase = seat.time * 2 * Math.PI / (r.durs.idle_sleep || 4.6);
      const tilt = .33 * (1 - Math.cos(phase - .26)) * .5;
      seat.bone.rotation = seat.rotation - tilt;
      seat.bone.x = seat.x + seat.bone.y * Math.sin(tilt * Math.PI / 180);
    }
    try { r.sk.update(dt); r.app.render(); } catch (e) { Mascot.unmount(); Mascot.why = 'rig failed: ' + (e && e.message || e); trace('mascotStill', Mascot.why); return; }
    finally { if (seat) { seat.bone.rotation = seat.rotation; seat.bone.x = seat.x; } }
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
Mascot.fidget = function (p) { const q = Mascot.rig; if (!q || q.paused || q.frozen || Amb.parked || Mascot.awake || Mascot.state !== 'idle' || performance.now() <= Mascot.busyUntil || Math.random() >= p) return false;
  const have = MASCOT.IDLES.filter(n => q.durs[n]), n = have[Math.floor(Math.random() * have.length)]; if (!n) return false;
  q.sk.play(n, false, MASCOT.MIX); q.sk.queue('idle_sleep', true, MASCOT.MIX); q.anim = n; Mascot.rank = 0; Mascot.busyUntil = performance.now() + q.durs[n] * 1000; trace('mascotClip', n); return true; };
Mascot.show = function (name, force) {
  const r = Mascot.rig; if (!r) return; const sk = r.sk, now = performance.now(), M = MASCOT.MIX, clip = c => { r.anim = c; trace('mascotClip', c); };
  if (name === 'max_win') { if (Mascot.awake) return; Mascot.awake = true; sk.play('max_win_wake', false, M); sk.queue('max_win_hold', true, 0); clip('max_win_wake'); Mascot.rank = MASCOT.RANK.max_win; Mascot.busyUntil = Infinity; return; }
  if (Mascot.awake) {
    Mascot.awake = false; sk.play('max_win_sleep', false, M); clip('max_win_sleep'); let t = r.durs.max_win_sleep;
    if (name !== 'idle') { sk.queue(name, false, 0); t += r.durs[name]; }
    sk.queue('idle_sleep', true, name === 'idle' ? 0 : M); Mascot.rank = MASCOT.RANK[name]; Mascot.busyUntil = now + t * 1000; return;
  }
  if (name === 'idle') { if (now >= Mascot.busyUntil) { if (r.anim !== 'idle_sleep' && force) { sk.play('idle_sleep', true, M); clip('idle_sleep'); } Mascot.rank = 0; } return; }
  if (now < Mascot.busyUntil && MASCOT.RANK[name] < Mascot.rank) {
    if (name === 'bonus_end') { clearTimeout(Mascot.later); Mascot.later = setTimeout(() => { if (Mascot.state === 'bonus_end') Mascot.show('bonus_end'); }, Mascot.busyUntil - now + 30); }
    return; }
  if (now < Mascot.busyUntil && r.anim === name && !force) return;
  if (!r.durs[name]) { const alt = { win_huge: 'win_big', win_tiny: 'win_small', buy_react: 'win_small', brick_react: 'idle_twitch' }[name]; if (!alt || !r.durs[alt]) return; trace('mascotFallback', name + ' as ' + alt); name = alt; }
  sk.play(name, false, M); sk.queue('idle_sleep', true, M); clip(name); Mascot.rank = MASCOT.RANK[name]; Mascot.busyUntil = now + r.durs[name] * 1000;
};
Mascot.set = function (name, hold) {
  if (!Mascot.states.includes(name)) { trace('mascotUnknown', name); return; }
  const r0 = Mascot.rig; if (hold && r0 && r0.durs[name]) hold = Math.max(hold, r0.durs[name] * 1000 + 100);
  clearTimeout(Mascot.back); if (hold) Mascot.back = setTimeout(() => Mascot.set('idle'), hold);
  const same = name === Mascot.state && $('man').dataset.state === name;
  if (!same) { Mascot.state = name; $('man').dataset.state = name; trace('mascot', name); }
  if (!same || name !== 'idle') Mascot.show(name);
};
function setMascotState(name, hold) { Mascot.set(name, hold); }
Mascot.heels = function () {
  const r = Mascot.rig; if (!r) return null; const b = r.canvas.getBoundingClientRect(), o = {};
  return ['heel_a', 'heel_b'].map(n => { const t = r.sk.boneTransform(n, o); return t ? { x: b.left + (r.sk.position.x + t.x * r.k) / r.pw * b.width, y: b.top + (r.sk.position.y + t.y * r.k) / r.ph * b.height } : null; });
};
Mascot.seek = function (anim, t) { const r = Mascot.rig; if (!r) return false; r.frozen = true; r.sk.play(anim, false, 0); r.sk.update(t); r.app.render(); r.anim = anim; return true; };
Mascot.demo = function (n) { const r = Mascot.rig; if (!r || !r.durs[n]) return 0; r.frozen = false; const loop = n === 'max_win_hold'; r.sk.play(n, loop, 0); if (!loop) r.sk.queue('idle_sleep', true, 0); r.anim = n; r.last = 0; Mascot.rank = 9; Mascot.busyUntil = performance.now() + r.durs[n] * 1000; return r.durs[n]; };
Mascot.resume = function () { const r = Mascot.rig; if (!r) return; r.frozen = false; Mascot.awake = false; Mascot.busyUntil = 0; Mascot.rank = 0; r.sk.play('idle_sleep', true, 0); r.anim = 'idle_sleep'; r.last = 0; };
Mascot.info = function () {
  const r = Mascot.rig, c = r ? r.canvas.getBoundingClientRect() : null;
  return { state: Mascot.state, rig: !!r, settled: !!r || Mascot.why !== 'loading', why: Mascot.why, set: r ? r.key : null, anim: r ? r.anim : null, awake: Mascot.awake, paused: r ? r.paused : null, clips: r ? r.durs : null,
    canvas: c ? { x: c.left, y: c.top, w: c.width, h: c.height, pw: r.pw, ph: r.ph } : null, heels: Mascot.heels(), frames: r ? r.frames : 0, ms: r && r.frames ? r.cost / r.frames : 0 };
};
const Layout = { s: 1, port: false, geo: null };
Layout.planPort = function () {
  const G = CFG.GROUP, A = G.port, k = G.hud.h / ART.ledge.of[1], T = ART.frame.top, step = ART.frame.topStep;
  const F = { w: A.frameW, h: Math.round(A.frameW * ART.frame.h / ART.frame.w), x: A.pad }, fs = F.w / ART.frame.w;
  const top = x => { const i = Math.max(0, Math.min(T.length - 1.001, x / fs / step)), i0 = Math.floor(i); return (T[i0] + (T[i0 + 1] - T[i0]) * (i - i0)) * fs; };
  const mw = A.manW, mh = mw * ART.man.h / ART.man.w, sep = (G.HEEL.right.x - G.HEEL.left.x) * mw, drop = (G.HEEL.right.y - G.HEEL.left.y) * mh;
  let xl = A.heelFrom * F.w, best = 1e9; for (let x = A.heelFrom * F.w; x <= A.heelTo * F.w; x += 0.25) { const d = Math.abs(top(x + sep) - top(x) - drop); if (d < best) { best = d; xl = x; } }
  const man = { x: F.x + xl - G.HEEL.left.x * mw, y: A.pad, w: mw, h: mh }; F.y = man.y + G.HEEL.right.y * mh + A.lift - top(xl + sep);
  const hud = { x: F.x, y: F.y + F.h - G.hud.tuck, w: F.w, h: G.hud.h };
  const lg = { x: A.logo.x, y: A.logo.y, w: A.logo.w, h: A.logo.w * ART.logo.h / ART.logo.w };
  return { fit: { x0: 0, y0: 0, x1: F.w + 2 * A.pad, y1: hud.y + hud.h + 2 * A.pad }, frame: F, hud, ledge: { x: 0, y: 0, w: 0, h: 0 }, man, logo: lg, floorY: null, k };
};
Layout.plan = function (port, small) {
  if (port) return Layout.planPort();
  const G = CFG.GROUP, V = G.variants[G.variant], k = G.hud.h / ART.ledge.of[1];
  const F = { w: V.frameW, h: Math.round(V.frameW * ART.frame.h / ART.frame.w), y: V.frameY }; F.x = Math.round((G.fit.w - F.w) / 2);
  const hud = { x: F.x, y: F.y + F.h - G.hud.tuck, w: F.w, h: G.hud.h }, FR = F.x + F.w;
  const ledge = { w: ART.ledge.w * k, h: ART.ledge.h * k, y: hud.y }; ledge.x = FR + G.LEDGE.out - ledge.w;
  const topAt = x => ledge.y + (ART.ledge.top[0] + ART.ledge.top[1] * (x - ledge.x) / ledge.w) * ledge.h;
  const mw = V.manW, mh = mw * ART.man.h / ART.man.w, mx = FR + G.LEDGE.heelIn - G.HEEL.left.x * mw, my = topAt(mx + G.HEEL.right.x * mw) - G.HEEL.right.y * mh + G.LEDGE.sink;
  const man = { x: mx, y: my, w: mw, h: mh }, floorY = my + mh;
  const lg = { w: G.logo.w, h: G.logo.w * ART.logo.h / ART.logo.w, x: G.logo.x, y: G.logo.y };
  const over = G.fit.chair == null || small ? 0 : Math.max(0, Math.ceil(mx + mw + G.fit.chair - G.fit.w)); lg.x -= over;
  const fit = { x0: -over, y0: 0, x1: G.fit.w + over, y1: G.fit.h };
  return { fit, frame: F, hud, ledge, man, logo: lg, floorY, k, topAt, over };
};
Layout.safe = function () { let p = Layout._safe; if (!p) { p = Layout._safe = el('i', '', document.body); p.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)'; }
  const c = getComputedStyle(p); return { t: parseFloat(c.paddingTop) || 0, r: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, l: parseFloat(c.paddingLeft) || 0 }; };
Layout.apply = function () {
  const vw = innerWidth, vh = innerHeight, G = CFG.GROUP, port = vw / vh < 1, L = Layout.plan(port, Math.min(vw, vh) < G.fit.chairMin), fit = L.fit, fw = fit.x1 - fit.x0, fh = fit.y1 - fit.y0;
  const TAP = G.TAP + .5, s0 = vw / fw, rowU = port ? TAP / s0 + G.side.gap * 2 + 10 / s0 : 0, fitScale = Math.min(s0, vh / (fh + (port ? Math.max(G.port.sideMin, rowU) : 0)));
  const phone = fitScale < CFG.COMPACT_BELOW && (port || (vw >= 535 && vh >= 310)), wing = phone && !port;
  const pop = !port && vw <= 500 && vh <= 300, popTop = pop && STAKE.replay ? 30 : 0;
  Layout.popout = pop;
  document.body.classList.toggle('popout', pop);
  const deckArt = 47, deckH = deckArt * .71 + TAP, deckExtra = phone ? Math.max(0, deckH + 3 - L.hud.h * fitScale) : 0;
  const popH = Math.min(66, vh * .293);
  const s = pop ? Math.min(fitScale, (vh - popTop - popH + 1) / (L.frame.y + L.frame.h))
    : wing ? Math.min(fitScale, (vh - deckH - 5) / (L.frame.y + L.frame.h)) : fitScale, tx = (vw - fw * s) / 2 - fit.x0 * s;
  if (phone && port) L.hud.h += deckExtra / s;
  const under = port ? (ART.hudAuto.h * L.k * s >= G.TILE_OUT ? 10 : TAP + G.KIT.under * 2 + 10) + G.port.bonusPx   : 0, free = vh - fh * s - under - deckExtra;
  let ty = (port ? Math.max(0, free - Math.min(G.port.lowMax, Math.max(0, free) * G.port.low)) : (vh - fh * s) * 0.5) - fit.y0 * s;
  if (pop) {
    const { frame: f, hud: h, ledge: a, man: m, logo } = L;
    ty = popTop;
    h.x = (Math.max(4, (vw - 380) / 2) - tx) / s;
    h.y = (vh - popTop - popH - 1) / s;
    h.w = (vw / 2 - tx + 106) / s - h.x;
    h.h = popH / s;
    a.x = h.x + h.w - 3 / s; a.w = 53 / s; a.h = (popH + 7) / s;
    a.y = h.y + h.h - a.h;
    m.x = a.x + .14 * a.w - G.HEEL.left.x * m.w;
    m.y = L.topAt(m.x + G.HEEL.right.x * m.w) - G.HEEL.right.y * m.h + G.LEDGE.sink;
    L.floorY = m.y + m.h;
    logo.w = Math.min(logo.w, (STAKE.replay ? 48 : 58) / s); logo.h = logo.w * ART.logo.h / ART.logo.w;
    logo.x = (f.x - tx / s - logo.w) / 2; logo.y = 3 / s;
  }
  if (wing) {
    const f = L.frame, h = L.hud, a = L.ledge, m = L.man;
    ty = Math.max(0, Math.min(ty, vh - deckH - 5 - (f.y + f.h) * s));
    a.w = 66 / s; a.h = 136 / s;
    a.x = f.x + f.w - 5 / s;
    a.y = Math.min((vh - 3 - ty) / s - a.h, f.y + f.h + (deckH + 3) / s - a.h);
    h.y = a.y; h.h = a.h;
    m.x = a.x + .24 * a.w - G.HEEL.left.x * m.w;
    m.y = L.topAt(m.x + G.HEEL.right.x * m.w) - G.HEEL.right.y * m.h + G.LEDGE.sink;
    L.floorY = m.y + m.h;
  }
  const bar = ART.bg.w / ART.bg.h; let bh = Math.max(vh, vw / bar); const band = 1 - G.BG_FLOOR;
  let need = port ? 0 : (vh - bh * band) - (ty + L.floorY * s);
  if (need > 0) { const slide = wing || pop ? 0 : Math.min(need, Math.max(0, vh - (ty + fit.y1 * s))); ty += slide; need -= slide; if (need > 0.5) bh = (vh - (ty + L.floorY * s)) / band; }
  ty = Math.round(ty);
  const bg = $('bg').style; bg.backgroundSize = `${Math.ceil(bh * bar)}px ${Math.ceil(bh)}px`; bg.backgroundPosition = `${Math.round((vw - bh * bar) / 2)}px ${Math.round(vh - bh)}px`;
  const office = $('office');
  if (office) {
    office.style.width = Math.ceil(bh * bar) + 'px'; office.style.height = Math.ceil(bh) + 'px';
    office.style.left = Math.round((vw - bh * bar) / 2) + 'px'; office.style.top = Math.round(vh - bh) + 'px';
  }
  Room.place(Math.round((vw - bh * bar) / 2), Math.round(vh - bh), Math.ceil(bh * bar), Math.ceil(bh));
  { const b2 = $('bgBonus'); if (b2) { b2.style.backgroundSize = bg.backgroundSize; b2.style.backgroundPosition = bg.backgroundPosition; } }
  Layout.s = s; Layout.port = port; document.body.dataset.layout = port ? 'port' : 'land';
  const st = $('stage').style; st.width = G.fit.w + 'px'; st.height = G.fit.h + 'px'; st.transform = `translate(${tx}px,${ty}px) scale(${s})`;
  const box = (e, x, y, w, h) => { e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.width = w + 'px'; e.style.height = h + 'px'; };
  const F = L.frame; box($('board'), F.x, F.y, F.w, F.h);
  const W = CFG.WELL, wx = Math.round(F.w * W.x0), wy = Math.round(F.h * W.y0), ww = Math.round(F.w * (W.x1 - W.x0)), wh = Math.round(F.h * (W.y1 - W.y0));
  box($('well'), wx, wy, ww, wh); Board.build(ww, wh);
  $('lines').setAttribute('viewBox', `0 0 ${ww} ${wh}`);
  { const P = CFG.PLAQUE, ph0 = F.h * (P.y1 - P.y0), pw0 = F.w * (P.x1 - P.x0), tfMin = Math.max(G.font.tick, G.TICK_PX / G.TAPE_EM / s), wellTop = F.h * CFG.WELL.y0, topMin = F.h * (P.y0 + P.y1) / 2 - Math.max(ph0, tfMin * 1.34) / 2,
      tf = port ? Math.max(tfMin, Math.min(G.TICK_PORT / G.TAPE_EM / s, (wellTop - 4 - topMin) / 1.34)) : tfMin, ph = Math.max(ph0, tf * 1.34), grown = ph > ph0 * 1.02;
    const pw = grown && !port ? Math.min(F.w * .56, Math.max(pw0, tf * 9.5)) : pw0,     cx = F.w * (P.x0 + P.x1) / 2;
    let py = F.h * (P.y0 + P.y1) / 2 - ph / 2; if (port) py = Math.max(py, topMin); if (py + ph > wellTop - 4) py = wellTop - 4 - ph; if (py < 2) py = 2;
    box($('plaque'), cx - pw / 2, py, pw, ph);
    $('plaque').style.setProperty('--lip-x', F.w * .156 + 'px'); $('plaque').style.setProperty('--lip-y', F.h * .0545 + 'px');
    $('plaque').classList.toggle('grown', grown); $('ticker').style.fontSize = tf + 'px'; Layout.tick = { px: tf * G.TAPE_EM * s, grown }; }
  const H = L.hud, k = L.k, srcW = ART.hudArrow.of[0]; box($('hud'), H.x, H.y, H.w, H.h);
  const rowCY = wing ? (L.frame.y + L.frame.h - H.y + H.h) * .5 : H.h * .5;
  const fromR = a => H.w - (srcW - a.x) * k;
  const buy = ART.hudBuy, buyK = pop ? .85 * H.h / buy.h : wing ? Math.max(TAP / s / buy.w, Math.min(k, .9 * deckH / s / buy.h)) : k;
  const small = s < CFG.COMPACT_BELOW, kit = phone || !pop && ART.hudAuto.h * k * s < G.TILE_OUT && (port || 2 * (G.TAP + G.KIT.gap) <= H.x * s + tx - G.KIT.edge);
  const spinRoom = (vh - ty) / s - H.y - (H.h + G.KIT.under / s + TAP / s + 6 / s) - 6 / s  , bigSpin = port && kit && !Bonus.t && spinRoom * s >= G.port.spinMin;
  const spinW = pop ? H.h * .9 : wing ? deckH / s * ART.hudSpin.w / ART.hudSpin.h : ART.hudSpin.w * k;
  const spinX = pop ? H.w - spinW : wing ? L.ledge.x - H.x + 3 / s - spinW : kit && port ? H.w - spinW : fromR(ART.hudSpin);
  const spinH = spinW * ART.hudSpin.h / ART.hudSpin.w, spinY = rowCY - spinH / 2;
  box($('bBuy'), buy.x * buyK, rowCY - buy.h * buyK / 2, buy.w * buyK, buy.h * buyK);
  box($('bSpin'), spinX, spinY, spinW, spinH); document.body.classList.toggle('big-spin', bigSpin);
  const A = ART.hudAuto, T = ART.hudTurbo, tap = TAP / s, hudE = $('hud'); hudE.style.setProperty('--tap', tap + 'px'); document.documentElement.style.setProperty('--tap', tap + 'px');
  const FK = G.KIT.face, LDG = L.ledge, faceX = LDG.x - H.x + FK.x0 * LDG.w, faceY = LDG.y - H.y + FK.y0 * LDG.h, faceW = (FK.x1 - FK.x0) * LDG.w, faceH = (FK.y1 - FK.y0) * LDG.h, fm = G.KIT.faceM / s;
  const stk = !port;
  const insetQ = (P, m) => { const E = P.map((p, i) => { const q = P[(i + 1) % 4], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), d = [dx / len, dy / len], n = [-d[1], d[0]]; return { p: [p[0] + n[0] * m, p[1] + n[1] * m], d }; }),
      meet = (e1, e2) => { const cr = (u, v) => u[0] * v[1] - u[1] * v[0], t = cr([e2.p[0] - e1.p[0], e2.p[1] - e1.p[1]], e2.d) / cr(e1.d, e2.d); return [e1.p[0] + e1.d[0] * t, e1.p[1] + e1.d[1] * t]; };
    return P.map((_, i) => meet(E[(i + 3) % 4], E[i])); };
  const areaC = P => { let A = 0, x = 0, y = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], c = p[0] * q[1] - q[0] * p[1]; A += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; } return [x / (3 * A), y / (3 * A)]; };
  const insetP = (P, m) => { const n = P.length, E = P.map((p, i) => { const q = P[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy) || 1, d = [dx / len, dy / len], nn = [-d[1], d[0]]; return { p: [p[0] + nn[0] * m, p[1] + nn[1] * m], d }; }),
      meet = (e1, e2) => { const cr = (u, v) => u[0] * v[1] - u[1] * v[0], den = cr(e1.d, e2.d) || 1e-9, t = cr([e2.p[0] - e1.p[0], e2.p[1] - e1.p[1]], e2.d) / den; return [e1.p[0] + e1.d[0] * t, e1.p[1] + e1.d[1] * t]; };
    return P.map((_, i) => meet(E[(i + n - 1) % n], E[i])); };
  const chamfer = (P, c) => { const n = P.length, out = []; for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], p = P[i], b = P[(i + 1) % n], da = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, db = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1; out.push([p[0] + (a[0] - p[0]) / da * c, p[1] + (a[1] - p[1]) / da * c], [p[0] + (b[0] - p[0]) / db * c, p[1] + (b[1] - p[1]) / db * c]); } return out; };
  const keyDim = m => ({ c: Math.max(2.4, Math.min(m * .15, 6)), o: Math.max(1, Math.min(m * .05, 2.4)), b: Math.max(1.8, Math.min(m * .1, 4.6)) });
  const keyArt = (e, Q, w, h) => { const u = 1 / s, m = Math.min(w, h) * s, { c, o, b } = keyDim(m),
      O = chamfer(Q, c * u), R = chamfer(insetP(Q, o * u), Math.max(.8, c - .586 * o) * u), F = chamfer(insetP(Q, (o + b) * u), Math.max(.8, c - .586 * (o + b)) * u),
      f = P => P.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' '), lerp = (a, z, t) => a.map((v, i) => Math.round(v + (z[i] - v) * t)), DK = [18, 40, 84], LT = [176, 220, 255];
    let fac = ''; for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, dx = R[j][0] - R[i][0], dy = R[j][1] - R[i][1], len = Math.hypot(dx, dy) || 1, nx = dy / len, ny = -dx / len  , t = Math.max(0, Math.min(1, ((nx * -.55 + ny * -.83) + 1) / 2)), col = lerp(DK, LT, t * t * .35 + t * .65);
      fac += '<polygon points="' + f([R[i], R[j], F[j], F[i]]) + '" fill="rgb(' + col.join(',') + ')"/>'; }
    const id = 'kg' + e.id, bb = [Math.min(...Q.map(p => p[0])), Math.min(...Q.map(p => p[1])), Math.max(...Q.map(p => p[0])), Math.max(...Q.map(p => p[1]))], vw2 = bb[2] - bb[0], vh2 = bb[3] - bb[1];
    let sv = e.querySelector('svg.ks'); if (!sv) { sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'ks'); sv.setAttribute('aria-hidden', 'true'); e.insertBefore(sv, e.firstChild); }
    sv.setAttribute('viewBox', '0 0 ' + w.toFixed(2) + ' ' + h.toFixed(2)); sv.setAttribute('preserveAspectRatio', 'none');
    sv.innerHTML = '<defs><linearGradient id="' + id + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a92d6"/><stop offset=".55" stop-color="#3f70b4"/><stop offset="1" stop-color="#2f5896"/></linearGradient>' +
      '<radialGradient id="' + id + 'l" cx="' + ((F[0][0] + vw2 * .12) / w).toFixed(3) + '" cy="' + ((F[0][1] + vh2 * .05) / h).toFixed(3) + '" r="' + (Math.max(vw2, vh2) * .75 / Math.max(w, h)).toFixed(3) + '"><stop offset="0" stop-color="#cfe8ff" stop-opacity=".42"/><stop offset="1" stop-color="#cfe8ff" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + id + 'n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + (.9 * s).toFixed(3) + '" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .05  0 0 0 0 .12  0 0 0 0 .3  0 0 0 .55 -.18"/></filter></defs>' +
      '<polygon class="ol" points="' + f(O) + '"/>' + fac + '<polygon points="' + f(F) + '" fill="url(#' + id + 'f)"/><polygon points="' + f(F) + '" fill="url(#' + id + 'l)"/>' +
      '<rect x="0" y="0" width="' + w.toFixed(2) + '" height="' + h.toFixed(2) + '" filter="url(#' + id + 'n)" opacity=".55" style="clip-path:polygon(' + F.map(p => p[0].toFixed(2) + 'px ' + p[1].toFixed(2) + 'px').join(',') + ')"/>' +
      '<polygon points="' + f(F) + '" fill="none" stroke="#071030" stroke-opacity=".55" stroke-width="' + (1 * u).toFixed(3) + '"/>';
    { const C = areaC(F), chord = (v, ax) => { const hit = []; for (let i = 0; i < F.length; i++) { const p = F[i], q = F[(i + 1) % F.length], a0 = p[ax], a1 = q[ax]; if ((a0 - v) * (a1 - v) <= 0 && a0 !== a1) hit.push(p[1 - ax] + (q[1 - ax] - p[1 - ax]) * (v - a0) / (a1 - a0)); } return hit.length > 1 ? Math.max(...hit) - Math.min(...hit) : 0; };
      e.dataset.fh = chord(C[0], 0).toFixed(2); e.dataset.fw = chord(C[1], 1).toFixed(2); if (e.id === 'bAuto' && UI.autoSize) UI.autoSize(); }
    return F; };
  const stackKeys = () => { const dpr = window.devicePixelRatio || 1, ox = tx + H.x * s, oy = ty + H.y * s, V = G.KIT.vis,
      toS = (v, o) => o + v * s, fromS = (v, o) => (v - o) / s, LH = LDG.h * s, LW = LDG.w * s, lx = toS(LDG.x - H.x, ox), ly = toS(LDG.y - H.y, oy),
      lit = V.q.map(([fx, fy]) => [lx + fx * LW, ly + fy * LH]), inQ = insetQ(lit, wing ? 2.8 : Math.max(2, V.inset * LH)), [TL, TR, BR, BL] = inQ,
      avgH = ((BL[1] - TL[1]) + (BR[1] - TR[1])) / 2, gapS = wing ? 3.2 : Math.max(2.3, V.gap * LH), gf = gapS / Math.min(BL[1] - TL[1], BR[1] - TR[1]), at = (A0, B0, f) => [A0[0] + (B0[0] - A0[0]) * f, A0[1] + (B0[1] - A0[1]) * f],
      fa = .5 - gf / 2, fb = .5 + gf / 2, up = [TL, TR, at(TR, BR, fa), at(TL, BL, fa)], lo = [at(TL, BL, fb), at(TR, BR, fb), BR, BL], quads = { bAuto: up, bTurbo: lo },
      ymS = (at(TL, BL, .5)[1] + at(TR, BR, .5)[1]) / 2, ym = fromS(ymS, oy), M = gapS,
      spinR = spinX + spinW, winR = (vw - tx) / s - H.x - 1 / s, winB = (vh - ty) / s - H.y - 1 / s, info = {};
    for (const id in quads) { const Q = quads[id], xs = Q.map(p => p[0]), ys = Q.map(p => p[1]), bx = Math.min(...xs), by0 = Math.min(...ys), bw2 = Math.max(...xs) - bx, bh2 = Math.max(...ys) - by0,
        mH = ((Q[3][1] - Q[0][1]) + (Q[2][1] - Q[1][1])) / 2, bwd = (Math.min(bw2, bh2) < 26 ? 1 : Math.min(bw2, bh2) < 60 ? 2 : 3), rim = insetQ(Q, bwd), cen = areaC(rim)  ,
        poly = (P, o) => P.map(p => ((p[0] - o[0]) / s).toFixed(2) + 'px ' + ((p[1] - o[1]) / s).toFixed(2) + 'px').join(', '), e = $(id), st = e.style;
      box(e, fromS(bx, ox), fromS(by0, oy), bw2 / s, bh2 / s); st.setProperty('--qo', poly(Q, [bx, by0])); st.setProperty('--qi', poly(rim, [bx, by0])); st.setProperty('--qh', poly([rim[0], rim[1], [rim[1][0], rim[1][1] + bwd], [rim[0][0], rim[0][1] + bwd]], [bx, by0]));
      st.setProperty('--ix', (cen[0] - (bx + bw2 / 2)) / s + 'px'); st.setProperty('--iy', (cen[1] - (by0 + bh2 / 2)) / s + 'px'); st.setProperty('--tilh', mH / s + 'px'); e.dataset.quad = JSON.stringify(Q.map(p => p.map(v => +v.toFixed(2))));
      keyArt(e, Q.map(p => [(p[0] - bx) / s, (p[1] - by0) / s]), bw2 / s, bh2 / s);
      info[id] = { bx, by0, bw2, bh2, mH, cx: bx + bw2 / 2 }; }
    const W2 = Math.max(info.bAuto.bw2 / s, tap), rects = { bAuto: [ym - tap, ym, info.bAuto.by0], bTurbo: [ym, Math.min(winB, ym + tap), info.bTurbo.by0] }; Layout.wslab = { tile: [info.bAuto.bw2, info.bAuto.mH], margin: M, tap: {}, quads, lit };
    for (const id in rects) { const [t, bb] = rects[id], I = info[id], st = $(id).style, cx = fromS(I.cx, ox), l = Math.max(spinR + 1 / s, cx - W2 / 2), r = Math.min(winR, cx + W2 / 2), tyTop = fromS(I.by0, oy), h2 = I.bh2 / s;
      st.setProperty('--tw', (r - l) + 'px'); st.setProperty('--th', (bb - t) + 'px'); st.setProperty('--tdx', ((l + r) / 2 - cx) + 'px'); st.setProperty('--tdy', ((t + bb) / 2 - (tyTop + h2 / 2)) + 'px'); Layout.wslab.tap[id] = [(r - l) * s, (bb - t) * s]; $(id).classList.remove('tile'); }
    hudE.classList.add('turbo-vis', 'wslab', 'ico'); hudE.style.setProperty('--mg', M / s + 'px'); { const d = keyDim(Math.min(info.bAuto.bw2, info.bAuto.bh2)); hudE.style.setProperty('--sym', (info.bAuto.mH - 2 * (d.o + d.b)) / s * (vh > 480 ? .8 : .84) + 'px'); } };    
  for (const id of ['bAuto', 'bTurbo']) delete $(id).dataset.quad;
  hudE.classList.remove('turbo-vis', 'wslab', 'ico', 'lap'); Layout.wslab = null;
  const gp = 3 / s, th = Math.max(0, Math.min(A.h * k, (faceW - 2 * fm - gp) / (A.w / A.h + T.w / T.h), faceH - 2 * fm)), wa = th * A.w / A.h, wt = th * T.w / T.h, x0 = faceX + (faceW - (wa + wt + gp)) / 2, y0 = faceY + (faceH - th) / 2,
    wide = vw > vh && vh <= 480 && vw >= 640  , wslab = !port && vh <= 480  , bothFit = wing || wslab || (!wide && th * s >= G.KIT.visMin);
  if (!kit) { const onFace = pop || th * s >= G.KIT.visMin;
    hudE.classList.toggle('on-face', onFace);
    if (onFace && stk) { stackKeys(); Layout.tiles = { f: th / (A.h * k) }; } else if (onFace) { box($('bAuto'), x0, y0, wa, th); box($('bTurbo'), x0 + wa + gp, y0, wt, th); Layout.tiles = { f: th / (A.h * k) }; }
    else {   const f = Math.max(1, Math.min(G.TILE_MAX, G.TILE_PX / (A.h * k * s))), y1 = f > 1 ? Math.min(A.y * k, G.TILE_TOP) : A.y * k, h = A.h * k * f;
      box($('bAuto'), fromR(A), y1, A.w * k * f, h); box($('bTurbo'), fromR(T), f > 1 ? y1 + h * .98 : T.y * k, T.w * k * f, T.h * k * f); Layout.tiles = { f }; } }
  else hudE.classList.remove('on-face');
  hudE.classList.toggle('tiles-out', kit || hudE.classList.contains('on-face')); hudE.classList.toggle('kit', kit && small);
  const DK = small ? ART.deckPhone : ART.deckDesk, DC = small ? G.DECK.small : G.DECK.roomy, panelBox = {};
  { const g0 = pop && STAKE.replay ? 0 : (buy.x + buy.w) * buyK, g1 = bigSpin ? H.w : spinX, asp = DK.w / DK.h; let dw = (g1 - g0) * DC.fill, dh = dw / asp; if (dh > H.h * DC.maxH) { dh = H.h * DC.maxH; dw = dh * asp; }
    if (pop) { dw = g1 - g0; dh = H.h; }
    panelBox.x = (g0 + g1) / 2 - dw / 2; if (bigSpin) { panelBox.x = g0 + (g1 - g0) * (1 - DC.fill) / 2; dw = g1 - panelBox.x; }    
    if (phone) dh = deckH / s;
    const desk = !small && !port, rail = F.y + F.h - H.y;
    if (desk) dh = Math.max(dh, Math.min(28.5 / DK.menu[3] / s, (vh - ty - 4) / s - H.y - rail));
    panelBox.y = desk ? Math.max(rail, rowCY - dh / 2) : rowCY - dh / 2; panelBox.w = dw; panelBox.h = dh;
    box($('panel'), panelBox.x, panelBox.y, dw, dh); if ($('iDeck').dataset.k !== DK.f) { $('iDeck').dataset.k = DK.f; $('iDeck').src = artUrl(small ? 'deckPhone' : 'deckDesk'); }
    for (const [id, key] of [['roBal', 'bal'], ['roBet', 'bet'], ['roWin', 'win'], ['bInfo', 'menu'], ['bBet', 'minus'], ['bBetUp', 'plus'], ['bSound', 'sound']]) {
      const b = DK[key], e = $(id), st = e.style; e.classList.remove('tile'); if (!b) continue;
      const seat = desk && e.classList.contains('pk') ? Math.max(b[3], 28.5 / s / dh) : b[3];
      st.left = b[0] * 100 + '%'; st.top = (b[1] + (b[3] - seat) / 2) * 100 + '%'; st.width = b[2] * 100 + '%'; st.height = seat * 100 + '%';
    } }
  const panel = $('panel');
  panel.classList.toggle('touch-deck', phone);
  hudE.classList.toggle('raised-ledge', wing);
  if (phone) {
    panel.style.setProperty('--deck-img', 'url(' + artUrl('deckPhone') + ')');
    panel.style.setProperty('--deck-h', deckArt / s + 'px');
    panel.style.setProperty('--deck-cut', deckArt * .55 / s + 'px');
    const balance = $('roBal').style;
    balance.top = DK.bal[1] * deckArt / s + 'px'; balance.height = DK.bal[3] * deckArt / s + 'px';
    for (const id of ['roBet', 'roWin']) { const st = $(id).style; st.top = deckArt * .55 / s + 'px'; st.height = tap + 'px'; }
  }
  const betW = DK.bet[2] * panelBox.w;
  Layout.betCue = small && !STAKE.replay ? Math.max(betW * G.KIT.cue, wing ? .31 * tap + .05 * betW + 2 / s : 0) : 0;
  $('roBet').style.paddingRight = Layout.betCue ? Layout.betCue + 'px' : '';
  let bigBox = null; { const fix = $('deckFix'), kitS = kit && small; fix.hidden = !kitS;
    if (kitS) { const m = DK.menu, b = DK.bal, so = DK.sound, px = G.KIT.padX, py = G.KIT.padY, x0 = m[0] - px, x1 = so[0] + so[2] + px, cw = b[2] + 2 * px, ch = b[3] + 2 * py, st = fix.style;
      st.left = x0 * 100 + '%'; st.top = (b[1] - py) * 100 + '%'; st.width = (x1 - x0) * 100 + '%'; st.height = ch * 100 + '%'; if (phone) { st.top = (b[1] - py) * deckArt / s + 'px'; st.height = ch * deckArt / s + 'px'; } st.backgroundImage = `url(${artUrl('deckPhone')})`;
      st.backgroundSize = `${100 / cw}% ${100 / ch}%`; st.backgroundPosition = `${(b[0] - px) / (1 - cw) * 100}% ${(b[1] - py) / (1 - ch) * 100}%`;
      const rb = $('roBal').style; rb.left = (x0 + px) * 100 + '%'; rb.width = (x1 - x0 - 2 * px) * 100 + '%'; }
    if (kit) { const keys = (small ? (port ? ['bInfo', 'bSound', 'bBet', 'bBetUp', 'bAuto', 'bTurbo'] : ['bInfo', 'bSound', 'bAuto', 'bTurbo']) : ['bAuto', 'bTurbo']).filter(id => !$(id).hidden && !(STAKE.replay && /^(bAuto|bBet|bBetUp)$/.test(id))), n = keys.length, g = G.KIT.gap / s, pos = [];
      let top = 0, rowH = 0, ledgeKey = false;
      if (port) { const y = H.h + G.KIT.under / s; top = y; rowH = G.KIT.under / s + tap; for (let i = 0; i < n; i++) pos.push([n > 2 ? i * (H.w - tap) / (n - 1) : H.w - (n - i) * tap - (n - 1 - i) * g, y]);
        if (bigSpin) { const bandY = y + tap + 6 / s, bandH = G.port.bonusPx / s - 12 / s, sz = Math.min(G.port.spinPx / s, bandH, spinRoom), f = sz / (ART.hudSpin.h * k), w = ART.hudSpin.w * k * f, bx = (H.w - w) / 2, by = bandY + Math.max(0, (Math.min(bandH, spinRoom) - sz) / 2), rowK = keys.filter(id => id !== 'bAuto' && id !== 'bTurbo'), m = rowK.length;
          bigBox = { x: bx, y: by, w, h: sz, f }; keys.forEach((id, i) => { const j = rowK.indexOf(id); pos[i] = id === 'bAuto' ? [bx - tap - 14 / s, by + (sz - tap) / 2] : id === 'bTurbo' ? [bx + w + 14 / s, by + (sz - tap) / 2] : [m > 1 ? j * (H.w - tap) / (m - 1) : 0, y]; }); } }
      else {
        const LG = L.ledge, fx0 = spinX + ART.hudSpin.w * k, fx1 = LG.x + LG.w - H.x, fy = L.topAt ? Math.max(L.topAt(H.x + fx0), L.topAt(LG.x + LG.w)) - H.y : 0, seat = (G.KIT.seat + 2 + 5.5 * s) / s  , hang = G.KIT.hang / s  ,
          onLedge = keys.includes('bTurbo') && keys.includes('bAuto') && !!L.topAt && bothFit, row = onLedge ? keys.filter(id => id !== 'bTurbo' && id !== 'bAuto') : keys; ledgeKey = onLedge;    
        const SA = Layout.safe(), edge = (Math.max(G.KIT.edge, SA.l) - tx) / s - H.x, one = -(row.length * (tap + g)) >= edge, yLine = rowCY - tap / 2 + (wing ? 0 : G.KIT.line * H.h), onLine = one ? row : row.filter(id => id === 'bAuto' || id === 'bTurbo'), corner = row.filter(id => !onLine.includes(id));
        for (const id of keys) { const i = onLine.indexOf(id), j = corner.indexOf(id); if (onLedge && (id === 'bTurbo' || id === 'bAuto')) { pos.push([0, 0]); continue; }
          pos.push(i >= 0 ? [-(onLine.length - i) * (tap + g), yLine] : [(vw - Math.max(G.KIT.edge, SA.r) - tx) / s - H.x - (corner.length - j) * tap - (corner.length - 1 - j) * g, (Math.max(G.KIT.edge, SA.t) - ty) / s - H.y]); }
        top = yLine; }
      keys.forEach((id, i) => { const e = $(id), inPanel = e.parentNode.id === 'panel'; box(e, pos[i][0] - (inPanel ? panelBox.x : 0), pos[i][1] - (inPanel ? panelBox.y : 0), tap, tap); e.classList.toggle('tile', inPanel); });
      if (ledgeKey && stk) stackKeys();
      else if (ledgeKey) { box($('bAuto'), x0, y0, wa, th); box($('bTurbo'), x0 + wa + gp, y0, wt, th); $('bAuto').classList.remove('tile'); $('bTurbo').classList.remove('tile'); hudE.classList.add('turbo-vis'); }
      Layout.tiles = { out: true, top, rowH, n, f: tap / (A.h * k) }; } }
  const SI = G.SPIN_ICON; if (bigBox) { const f = bigBox.f; box($('bSpin'), bigBox.x, bigBox.y, bigBox.w, bigBox.h); box($('spinIcon'), bigBox.x + (SI.x0 - ART.hudSpin.x) * k * f, bigBox.y + (SI.y0 * G.hud.h - ART.hudSpin.y * k) * f, (SI.x1 - SI.x0) * k * f, (SI.y1 - SI.y0) * G.hud.h * f); }
  else box($('spinIcon'), spinX + (SI.x0 - ART.hudSpin.x) * spinW / ART.hudSpin.w, spinY + SI.y0 * spinH, (SI.x1 - SI.x0) * spinW / ART.hudSpin.w, (SI.y1 - SI.y0) * spinH);
  $('panel').classList.toggle('small', small); $('panel').classList.toggle('inl', small && !pop); Layout.small = small;
  const deskCaps = !small && !port;
  Layout.roFont = pop ? 10.6 / PAINT.K / s : small ? Math.max(G.font.roCompact, Math.ceil(11.2 / s)) : deskCaps ? Math.max(22, 15 / PAINT.K / s) : Math.max(G.font.ro, Math.ceil(11 / s));
  $('hud').style.setProperty('--bolt', Math.max(G.font.bolt, 15 / s) + 'px');
  Layout.labFont = pop ? 9.1 / PAINT.K / s : small ? Math.max(G.font.lab, 11.2 / s) : deskCaps ? Math.max(16, 11.3 / PAINT.K / s) : Math.max(8 / s, 16);
  Layout.labPx = Layout.labFont * s; document.querySelectorAll('#panel .lab').forEach(e => { e.style.fontSize = Layout.labFont + 'px'; if (small) delete e.dataset.mincap; else e.dataset.mincap = '5.5'; });
  const M = L.man, LD = L.ledge; for (const id of ['man', 'manFeet']) box($(id), M.x, M.y, M.w, M.h); box($('ledge'), LD.x, LD.y, LD.w, LD.h);
  $('ledge').style.visibility = LD.w > 0 && !hudE.classList.contains('on-face') && !hudE.classList.contains('turbo-vis') ? 'hidden' : '';
  Mascot.fit(); const hd = Mascot.head || 0;    
  { const yc = F.y + F.h * .085 - M.y, xr = F.x + F.w * .95 - M.x; $('man').style.clipPath = port && xr < M.w ? `polygon(0 ${-hd}px, ${M.w}px ${-hd}px, ${M.w}px ${yc}px, ${xr}px ${yc}px, ${xr}px ${M.h}px, 0 ${M.h}px)` : ''; }
  $('manFeet').style.clipPath = `inset(0 ${(1 - 0.204) * 100}% ${(1 - G.HEEL.right.y - 0.002) * 100}% 0)`;
  if (!port) { const CG = ART.chairGround.box; box($('chairGround'), M.x + M.w * CG[0], M.y + M.h * CG[1], M.w * CG[2], M.h * CG[3]);
    const hs = $('shHeels'); box(hs, M.x, M.y, M.w, M.h); if (!hs.firstChild) for (const k of ['left', 'right']) { const i = el('i', '', hs); i.style.cssText = `left:${(G.HEEL[k].x - .05) * 100}%;top:${(G.HEEL[k].y - .012) * 100}%`; } }
  document.querySelectorAll('.ro .val').forEach(e => { e.dataset.f = ''; }); if (UI.ready) UI.draw();
  { const B = G.port.band, free = port ? ty - B.top - B.pad - (Mascot.air || 0) * s : 0, big = port && free >= B.minPx; Layout.logoBand = big;
    if (big) { const asp = ART.logo.w / ART.logo.h, lw = Math.min(fw * B.maxW, free / s * asp), lh = lw / asp; L.logo = { x: fit.x0 + (fw - lw) / 2, y: (B.top + free / 2 - ty) / s - lh / 2, w: lw, h: lh }; }
    document.body.classList.toggle('logo-band', big); }
  box($('logo'), L.logo.x, L.logo.y, L.logo.w, L.logo.h);
  { const SD = G.side, side = $('side'), TL = Layout.tiles || {}, y = port ? H.y + H.h + (TL.out ? TL.rowH + (G.KIT.under + 4) / s : SD.gap)     : L.logo.y + L.logo.h + SD.gap, room = port ? (vh - ty) / s - 10 - y : (TL.out ? Math.min(SD.bottom, H.y + TL.top - SD.gap * .6) : SD.bottom) - y;    
    const sx = SD.x - (L.over || 0); if (port) box(side, F.x, y, F.w, Math.max(40, room)); else box(side, sx, y, F.x - sx - SD.gap, room);
    side.style.setProperty('--ico', G.ICON_PX / s + 'px'); side.style.fontSize = Math.max(SD.font, SD.minPx / s) + 'px'; side.style.setProperty('--minpx', SD.minPx / s + 'px'); side.classList.toggle('tight', SD.minPx / s > SD.font * .8); side.classList.toggle('two', !port && (F.x - sx - SD.gap) * s >= SD.twoPx); side.classList.toggle('narrow', !port && (F.x - sx - SD.gap) * s < SD.narrowPx);       Layout.side = { y, room, px: Math.max(SD.font, SD.minPx / s) * s }; }
  if (pop) {
    const side = $('side'), x = (3 - tx) / s, y = L.logo.y + L.logo.h + 2 / s;
    box(side, x, y, F.x - x - 2 / s, H.y - y - 1 / s);
    side.style.fontSize = 12.3 / s + 'px';
    side.style.setProperty('--minpx', 12.3 / s + 'px');
  }
  const loot = $('loot'); loot.innerHTML = ''; const eggs = [];
  if (!port && vw / vh > G.LOOT_ABOVE) for (const side of ['left', 'right']) for (const p of G.LOOT[side]) {
    const a = ART['egg_' + p.k]; if (!a) continue;
    const h = p.h * M.h, w = h * a.w / a.h, x = side === 'left' ? -(L.over || 0) - p.x - w : Math.max(G.fit.w, M.x + M.w) + p.x, baseY = Math.max(L.floorY + p.dy, (vh - bh * 0.12 - ty) / s), y = baseY - a.base * h;
    const sh = el('i', 'lshadow', loot); sh.style.cssText = `left:${tx + (x - w * .06) * s}px;top:${ty + (baseY - h * .07) * s}px;width:${w * 1.12 * s}px;height:${Math.max(h * .14, w * .16) * s}px`;
    const e = el('img', 'egg', loot); e.src = artUrl('egg_' + p.k); e.alt = ''; e.draggable = false; e.style.cssText = `left:${tx + x * s}px;top:${ty + y * s}px;width:${w * s}px;height:${h * s}px`;
    eggs.push({ k: p.k, side, x: tx + x * s, y: ty + y * s, w: w * s, h: h * s, baseY: ty + baseY * s });
  }
  const px = b => ({ x: tx + b.x * s, y: ty + b.y * s, w: b.w * s, h: b.h * s });
  for (const id of ['bAuto', 'bTurbo']) { const e = $(id), w = parseFloat(e.style.width) || 0, h = parseFloat(e.style.height) || 0, m = Math.min(w, h) * s; if (m > 0) { e.style.setProperty('--bw', (m < 26 ? 1 : m < 60 ? 2 : 3) / s + 'px'); e.style.setProperty('--br', Math.round(m * .2) / s + 'px'); e.style.setProperty('--ip', Math.max(1, m * .1) / s + 'px'); if (!hudE.classList.contains('wslab')) keyArt(e, [[0, 0], [w, 0], [w, h], [0, h]], w, h); e.style.setProperty('--bf', Math.max(7, Math.min(m * .55, 22)) / s + 'px'); } }
  Layout.geo = { scale: s, port, variant: G.variant, frame: px(F), hud: px(H), man: px(M), ledge: px(LD), floorY: port ? null : ty + L.floorY * s, heel: G.HEEL, eggs, box: { x0: tx + fit.x0 * s, x1: tx + fit.x1 * s } };
  { const bb = $('bBuy'), pl = $('buyPlate'), A = ART.hudBuy, K = G.BUYKEY, st = pl.style, kw = A.w * buyK, u = kw * 1.03 / A.w;
    bb.classList.toggle('small', s < CFG.COMPACT_BELOW);
    const fx = a => (.5 + (a / A.w - .5) * 1.03) * 100, fy = a => (.5 + (a / A.h - .5) * 1.03) * 100;
    const [first, second] = paintText('BUY BONUS').split(' '), short = paintText('BUY');
    const wBonus = Letters.width(second) || 4.742, wBuy = Letters.width(short) || 2.934, fw = K.span * K.faceW * u, sh = (K.safe[3] - K.safe[1]) * u, capTwo = Math.min(fw / wBonus, sh / (2 + K.gap));
    const two = capTwo * s >= (pop ? 9 : K.minCap), cap = two ? capTwo : Math.min(fw / wBuy, sh * .7);
    $('buyW2').style.display = two ? '' : 'none';
    const fs = Math.max(cap / .86, 11.2 / s), set = (id, t) => { const e = $(id); Letters.clear(e); Letters.set(e, t, { room: 1e6, k: cap / fs, plain: t }); e.style.minHeight = '0'; };
    set('buyW1', two ? first : short); set('buyW2', second);
    st.width = '100%'; st.height = '100%'; st.left = (fx(K.cx) - 50) * kw / 100 + 'px'; st.top = (fy(K.cy) - 50) * A.h * buyK / 100 + 'px'; st.fontSize = fs + 'px'; st.gap = (two ? cap * K.gap : 0) + 'px'; }
  Paint.all();
  if (window.requestIdleCallback) requestIdleCallback(() => CardFx.size()); else setTimeout(() => CardFx.size(), 300);
};
const FORMS = {
  TIER: { bronzeFrom: 100, goldFrom: 500, diamondPays: 10000 },
  STRIP: { empty: 44, paper: 24, bronze: 15, gold: 12, diamond: 5 },
  BAIT: { hit: .6, hitTop: 1, dead: .018, deadLastLife: .018, maxShare: .4, hold: [340, 150, 0] },
  SPIN: { tile: [210, 120, 60], first: [1150, 480, 170], step: [150, 55, 14], lastSlow: [1500, 600, 0] },
  SHORT_FROM: 10000,
  MIN_PX: 14,
  MIN_CAP: 10,
  CAP_H: .6,
  ROOM: .9,
  INK: { paper: 'ink', bronze: 'gold', gold: 'gold', diamond: 'gold', empty: 'gold' }
};
const formTier = c => (c.amount * c.mult >= FORMS.TIER.diamondPays ? 'diamond' : c.amount >= FORMS.TIER.goldFrom ? 'gold' : c.amount >= FORMS.TIER.bronzeFrom ? 'bronze' : 'paper');
const shortMoney = s => { const m = String(s).match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/); if (!m) return String(s); const v = parseFloat(m[2].replace(/,/g, ''));
  const cut = (x, u) => { const d = x >= 100 ? 0 : x >= 10 ? 1 : 2, k = Math.pow(10, d), t = (Math.floor(x * k + 1e-9) / k).toFixed(d); return (d ? t.replace(/\.?0+$/, '') : t) + u; };
  return m[1] + (v >= 1e6 ? cut(v / 1e6, 'M') : v >= FORMS.SHORT_FROM ? cut(v / 1e3, 'K') : m[2].replace(/\.00$/, '')) + m[3]; };
const formBox = t => { const a = ART['form_' + t], n = a.num; return `left:${n[0] * 100}%;top:${n[1] * 100}%;width:${n[2] * 100}%;height:${n[3] * 100}%`; };
const formHtml = (tier, money, mult, was) => { const p = money ? formPick(tier, money) : null;
  return `<div class="form t-${tier}"><img alt="" draggable="false" src="${artUrl('form_' + tier)}">` +
  (p ? `<span class="fn ${FORMS.INK[tier]}" style="${formBox(tier)}"><b style="font-size:${p.em}em">${p.lt ? Letters.html(p.text, FORMS.INK[tier]) : esc(p.text)}</b></span>` : '') +
  (mult > 1 || was > 1 ? `<i class="fs">${was > 1 && was !== mult ? `<s>x${was}</s>` : ''}<u>${mult > 1 ? 'x' + mult : ''}</u></i>` : '') + '</div>'; };
const formTexts = money => { const s = shortMoney(money), m = String(money).match(/[\d,]+(?:\.\d+)?/); if (!m) return [s];
  const v = parseFloat(m[0].replace(/,/g, '')), bare = s.replace(/^[^\d]+|[^\dKM]+$/g, '').replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  const cut = (x, u) => { const d = x >= 10 ? 0 : 1, k = Math.pow(10, d), t = (Math.floor(x * k + 1e-9) / k).toFixed(d); return t.replace(/\.0$/, '') + u; };
  const tight = v >= 1e6 ? cut(v / 1e6, 'M') : v >= 1e3 ? cut(v / 1e3, 'K') : v >= 100 ? String(Math.floor(v + 1e-9)) : bare;
  return [s, bare, tight].filter((t, i, a) => t && a.indexOf(t) === i); };
const formPick = (tier, money) => { const a = ART['form_' + tier], n = a.num, cellW = Board.cw || 1, cellH = Board.ch || 1, w = FORMS_W * cellW, h = w * a.h / a.w, em = cellH * .2, s = Layout.s || 1;
  const opts = formTexts(money), maxH = n[3] * h * FORMS.CAP_H, room = a.pan[2] * w * FORMS.ROOM; let p = null;
  for (const t of opts) { const lw = Letters.width(t);
    if (lw) { const cap = Math.min(maxH, room / lw); p = { text: t, lt: true, px: cap * s, em: cap / em }; if (cap * s >= FORMS.MIN_CAP) return p; }
    else { const fs = Math.min(n[3] * h * .92, a.pan[2] * w * .94 / (Math.max(2, t.length) * .56)); p = { text: t, lt: false, px: fs * s, em: fs / em }; if (fs * s >= FORMS.MIN_PX) return p; } }
  const min = (p.lt ? FORMS.MIN_CAP : FORMS.MIN_PX) / s; p.em = Math.max(p.em, min / em); p.px = Math.max(p.px, min * s); return p; };
const FORMS_W = .98;
const formDice = seed => { let a = (seed >>> 0) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const stripPick = rnd => { const S0 = FORMS.STRIP, tot = Object.values(S0).reduce((a, b) => a + b, 0); let x = rnd() * tot; for (const k in S0) { x -= S0[k]; if (x < 0) return k; } return 'empty'; };
Board.spinForms = async function (cells, o) {
  const well = $('well'); let layer = $('creels'); if (!layer) { layer = el('div', '', well); layer.id = 'creels'; well.insertBefore(layer, $('cells')); }
  layer.innerHTML = ''; if (!cells.length) return { baits: 0 };
  const sp = S.speed, C = FORMS.SPIN, B = FORMS.BAIT, cw = Board.cw, ch = Board.ch, rnd = formDice(o.seed), fast = FAST || Time.ff;
  const plan = formsPlan(cells, { lastLife: o.lastLife, table: o.table, speed: sp }, rnd), baits = plan.miss;
  const tileHtml = k => (k === 'empty' ? formHtml('empty', '', 0) : formHtml(k, '', 0)), runs = [];
  const flashHtml = b => formHtml(formTier(b.form), Board.money(b.form.amount * b.form.mult), b.form.mult);
  cells.forEach((c, i) => {
    const box = el('div', 'creel', layer); box.style.cssText = `left:${c.reel * cw}px;top:${c.row * ch}px;width:${cw}px;height:${ch}px;font-size:${ch * .2}px;--ch:${ch}px`; box.dataset.reel = c.reel; box.dataset.row = c.row;
    const last = i === cells.length - 1, dur = fast ? 0 : C.first[sp] + i * C.step[sp] + (last && o.lastLife ? C.lastSlow[sp] : 0), n = Math.max(3, Math.round(dur / C.tile[sp]));
    const kinds = []; for (let j = 0; j < n; j++) kinds.push(stripPick(rnd));
    const stop = c.land ? formHtml(formTier(c.land), Board.money(c.land.amount * c.land.mult), c.land.mult) : tileHtml('empty');
    const b = c.bait, above = b && !b.hit && b.look === 'top' ? flashHtml(b) : tileHtml('empty'), below = b && !b.hit && b.look === 'bottom' ? flashHtml(b) : null;
    if (b) { kinds[0] = 'empty'; if (kinds[1] === 'gold' || kinds[1] === 'diamond') kinds[1] = 'paper'; }
    else if (!c.land) { if (kinds[0] === 'gold' || kinds[0] === 'diamond') kinds[0] = 'empty'; }
    if (b) b.toK = (b.hit ? b.look === 'top' : b.look === 'bottom') ? 1.5 : .5;
    const strip = el('div', 'cstrip', box); strip.innerHTML = `<div class="ctile${b && !b.hit && b.look === 'top' ? ' bait' : ''}">${above}</div><div class="ctile stop${b && b.hit ? ' bait' : ''}">${stop}</div>` + kinds.map((k, j) => `<div class="ctile${j === 0 && below ? ' bait' : ''}">${j === 0 && below ? below : tileHtml(k)}</div>`).join('');
    const y = k => `translateY(${-k * ch}px)`;
    strip.style.transform = y(n + 1);
    runs.push({ c, i, box, strip, dur, n, y, last });
  });
  const out = { baits, flashHit: plan.hit, flashMiss: plan.miss, flashes: cells.filter(c => c.bait).map(c => ({ reel: c.reel, row: c.row, hit: c.bait.hit, look: c.bait.look, tier: formTier(c.bait.form), amount: c.bait.form.amount })) };
  if (fast) { for (const r of runs) { r.strip.style.transform = r.y(1); if (r.c.land && o.onLand) o.onLand(r.c); } return out; }
  const hold = B.hold[sp];
  await Promise.all(runs.map(r => (async () => {
    const { c, strip, dur, n, y } = r, slow = r.last && o.lastLife;
    const bait = c.bait, toK = bait ? bait.toK : 1;
    const a = strip.animate([{ transform: y(n + 1) }, { transform: y(toK) }], { duration: dur, easing: slow ? 'cubic-bezier(.12,.6,.1,1)' : 'cubic-bezier(.2,.5,.3,1)', fill: 'forwards' }); r.anims = [a];
    await formsWait(dur, r);
    if (bait && !Time.slam) {
      r.box.classList.add('baiting'); r.box.dataset.look = bait.look; if (o.onBait) o.onBait(c, formTier(bait.form), bait.hit);
      await formsWait(hold, r);
      const b = strip.animate([{ transform: y(toK) }, { transform: y(1) }], { duration: 170, easing: 'cubic-bezier(.3,0,.6,1)', fill: 'forwards' }); r.anims.push(b); await formsWait(170, r); r.box.classList.remove('baiting');
    }
    for (const x of r.anims) { try { x.finish(); } catch (e) {   } } strip.style.transform = y(1);
    r.box.classList.add(c.land ? 'landed' : 'dead'); if (c.land && o.onLand) o.onLand(c); if (o.onStop) o.onStop(c, r.i);
  })()));
  return out;
};
function formsPlan(cells, o, rnd) {
  const B = FORMS.BAIT, on = B.hold[o.speed] > 0, T = o.table || GAME.cal.compound.std, flashP = f => { const t = formTier(f); return t === 'gold' || t === 'diamond' ? B.hitTop : B.hit; };
  let hit = 0, miss = 0; for (const c of cells) c.bait = null; if (!on) return { hit, miss };
  for (const c of cells) if (c.land && rnd() < flashP(c.land)) { c.bait = { hit: true, look: rnd() < .5 ? 'top' : 'bottom', form: { amount: c.land.amount, mult: c.land.mult } }; hit++; }
  const dead = cells.filter(c => !c.land), cap = Math.min(Math.max(0, dead.length - 1), Math.floor(cells.length * B.maxShare + .5)), rate = o.lastLife ? B.deadLastLife : B.dead;
  const faces = T.amtV.map((v, i) => ({ amount: Math.round(v * 100), mult: 1, w: T.amtW[i] })); for (const f of faces) f.w *= flashP(f); const tot = faces.reduce((a, f) => a + f.w, 0);
  for (const c of dead) if (miss < cap && rate > 0 && rnd() < rate) { let x = rnd() * tot, f = faces[faces.length - 1]; for (const g of faces) { x -= g.w; if (x < 0) { f = g; break; } }
    c.bait = { hit: false, look: rnd() < .5 ? 'top' : 'bottom', form: { amount: f.amount, mult: 1 } }; miss++; }
  return { hit, miss };
}
async function formsWait(ms, r) { await wait(ms); if (Time.slam) for (const x of (r.anims || [])) { try { x.finish(); } catch (e) {   } } }
Board.clearForms = function () { const l = $('creels'); if (l) l.innerHTML = ''; };
const Letters = {
  M: null,
  init() { const a = ART.letters_gold, M = a && a.letters; if (!M || !ART.letters_ink) return; Letters.M = M; const st = document.documentElement.style;
    st.setProperty('--lt-gold', `url(${artUrl('letters_gold')})`); st.setProperty('--lt-ink', `url(${artUrl('letters_ink')})`);
    st.setProperty('--lt-cw', M.cw + 'em'); st.setProperty('--lt-ch', M.ch + 'em'); st.setProperty('--lt-top', (1 - M.base) + 'em'); st.setProperty('--lt-size', `${M.cw * M.cols}em ${M.ch * M.rows}em`); },
  key(c) { return c === 'x' || c === '×' ? 'x' : c === ' ' || c === ' ' ? ' ' : c.toUpperCase(); },
  ok(text) { const M = Letters.M; if (!M || !text) return false; for (const c of String(text)) { const k = Letters.key(c); if (k !== ' ' && !M.g[k]) return false; } return true; },
  lay(text, tab) { const M = Letters.M, cell = tab ? Math.max(...'0123456789'.split('').map(d => (M.g[d] || [0, 0, 0])[2])) : 0, cs = [...String(text)], ks = cs.map((c, i) => c === 'x' && !/\d/.test((cs[i - 1] || '') + (cs[i + 1] || '')) ? 'X' : Letters.key(c)), out = []; let pen = 0, x0 = null, right = 0;
    ks.forEach((k, i) => { if (k === ' ') { pen += M.space; return; } const g = M.g[k], dig = tab && /\d/.test(k), x = pen + g[3] + (dig ? (cell - g[2]) / 2 : 0); if (x0 == null) x0 = x; out.push({ k, x }); right = x + g[1]; pen += (dig ? cell : g[2]) + (dig ? 0 : (M.kern[k + (ks[i + 1] || '')] || 0)); });
    for (const o of out) o.x -= x0; return { list: out, w: right - (x0 || 0) }; },
  width(text, tab) { text = paintText(text); return Letters.ok(text) ? Letters.lay(text, tab).w : 0; },
  html(text, ink, say, tab) { text = paintText(text); if (!Letters.ok(text)) return ''; const M = Letters.M, L = Letters.lay(text, tab);
    return `<span class="lt${ink === 'ink' ? ' ink' : ''}" style="width:${L.w.toFixed(3)}em" data-w="${L.w.toFixed(3)}"><span class="lt-t">${esc(say == null ? text : paintText(say))}</span>` +
      L.list.map(o => { const i = M.g[o.k][0]; return `<i style="left:${(o.x - M.pad).toFixed(3)}em;background-position:${(-(i % M.cols) * M.cw).toFixed(4)}em ${(-Math.floor(i / M.cols) * M.ch).toFixed(4)}em"></i>`; }).join('') + '</span>'; },
  set(e, text, o) { text = paintText(text); o = o || {}; const plain = () => { const t = o.plain == null ? text : paintText(o.plain); delete e.dataset.lt; e.classList.remove('has-lt'); if (e.textContent !== String(t) || e.firstElementChild) e.textContent = t; return false; };
    const h = Letters.html(text, o.ink, o.say, o.tab); if (!h) return plain();
    if (e.dataset.lt !== String(text) || !e.firstElementChild) { e.innerHTML = h; e.dataset.lt = String(text); e.classList.add('has-lt'); }
    const cap = Letters.fit(e, o); if (o.min && cap && cap < o.min) return plain(); return true; },
  metr(e, o) { const p = e.parentElement, card = $('card'), key = innerWidth + 'x' + innerHeight + (document.body.dataset.layout || '') + document.body.className + '|' + card.className + (card.dataset.tier || '') + '|' + e.id + e.className + e.style.cssText + '|' + (p ? p.id + p.className + p.style.cssText : '') + (o && o.room ? '' : 'p'), c = e._mt;
    if (c && c.key === key && (!(!o || !o.room) || c.pw != null)) return c;
    return e._mt = { key, fs: parseFloat(getComputedStyle(e).fontSize) || 16, pw: o && o.room ? null : (p ? p.clientWidth : 0) }; },
  fit(e, o) { o = o || {}; const lt = e.firstElementChild; if (!lt || !lt.classList.contains('lt')) return 0;
    const m = Letters.metr(e, o), fs = m.fs, room = o.room || m.pw, w = +lt.dataset.w, k = o.k || .74;
    const use = room > 0 && fs * k * w > room * .96 ? room * .96 / w / fs : k; lt.style.fontSize = use.toFixed(4) + 'em'; return fs * use; },
  clear(e) { delete e.dataset.lt; e.classList.remove('has-lt'); }
};
const Ticker = { tags: new Map() };
Ticker.tag = (t, r, h, pop) => {
  if (!t || t.mult <= 1 || t.symbol >= WILD || Board.covered(r, h) || +Board.at(r, h).dataset.s !== t.symbol) return;
  const key = cellKey(r, h);
  if (Ticker.tags.has(key)) return;
  const label = 'x' + t.mult, tag = el('span', 'ticker-tag', Board.cells[key]);
  tag.dataset.mult = t.mult;
  tag.innerHTML = Gold.html(label) || Letters.html(label) || esc(label);
  Ticker.tags.set(key, tag);
  Ticker.fitTag(tag);
  if (pop && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    tag.animate([{ transform: 'scale(.48)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1, offset: .56 },
      { transform: 'scale(1)' }], { duration: [220, 130, 85][S.speed], easing: 'ease-out' });
  }
  return tag;
};
Ticker.fitTag = tag => {
  const w = +tag.firstElementChild?.dataset.w || 3.2;
  const size = Layout.popout ? Math.min(9.4 / Layout.s, .4 * Board.ch)
    : Math.min(.38 * Board.ch, Math.max(16.5 / Layout.s, (Layout.port ? .35 : .285) * Board.ch));
  tag.style.fontSize = size + 'px';
  tag.style.scale = Math.min(1.08, .75 * Board.cw / (size * (w + .12))) + ' 1';
};
Ticker.clearTags = () => {
  for (const tag of Ticker.tags.values()) tag.remove();
  Ticker.tags.clear();
};
Ticker.focusTags = (hits, pulseMs) => {
  for (const [key, tag] of Ticker.tags) {
    const active = hits.has(key);
    tag.style.opacity = active ? '1' : '.38';
    if (active && pulseMs) tag.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.16)', offset: .4 },
      { transform: 'scale(1)' }], { duration: pulseMs, easing: 'ease-out' });
  }
};
Ticker.build = function () {
  const mults = LADDER.slice(1), items = [];
  for (let i = 0; i < 16; i++) { if (i % 8 === 0) items.push(`<span class="mx"><i class="pt">MAX WIN ${fmtX(GAME.cap)}</i></span>`); items.push(`<span><i class="pt">${symName(i % 8)} x${mults[(i * 5 + 3) % mults.length]}</i></span>`); }
  $('tape').innerHTML = items.join('') + items.join('');
};
Ticker.anim = () => { const t = $('tape'); return t.getAnimations ? t.getAnimations()[0] || null : null; };
Ticker.run = () => { delete $('ticker').dataset.paid; delete $('ticker').dataset.miss; $('ticker').className = 'fast'; const a = Ticker.anim(); if (a) a.playbackRate = 1; };
Ticker.idle = () => { $('ticker').className = ''; delete $('ticker').dataset.stop; delete $('ticker').dataset.paid; delete $('ticker').dataset.miss; const a = Ticker.anim(); if (a) a.playbackRate = 1; };
const tickerFit = box => { box.style.fontSize = ''; Paint.in(box); const room = box.clientWidth * ($('plaque').classList.contains('grown') ? .86 : .94)  , w = box.firstChild.offsetWidth; if (w > room) box.style.fontSize = (room / w) + 'em'; return parseFloat(getComputedStyle(box).fontSize) * (Layout.s || 1); };
const TICK_SHORT = { 'Compound Interest': 'COMPOUND', 'Hostile Takeover': 'TAKEOVER', 'Super Takeover': 'SUPER', 'Epic Takeover': 'EPIC', 'Bank Bailout': 'BAILOUT' };
Ticker.stop = (t, big) => {
  const box = $('tstop'); box.style.fontSize = '';
  box.innerHTML = `<span class="ts"><img alt="" src="${artUrl('sym' + t.symbol)}"><span class="pt">${symName(t.symbol)}</span><b class="pt">x${t.mult}</b></span>`;
  $('ticker').className = 'stop' + (big ? ' big' : ''); $('ticker').dataset.stop = symName(t.symbol) + ' x' + t.mult;
  if (tickerFit(box) < CFG.GROUP.TICK_PX - .05) { box.querySelector('.ts > span').remove(); box.classList.add('noname'); tickerFit(box); } else box.classList.remove('noname');
};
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
  if (t.mult >= 10) Ticker.punch(t); else Ticker.own(big);
  Sfx.play('stamp'); if (big) { Sfx.play('tickerBig'); Board.shake('shakebig'); SymFx.burst(Board.cw * 2.5, Board.ch * .1, 28, 'gold', 1.1); } else SymFx.burst(Board.cw * 2.5, Board.ch * .05, 8, 'gold', .7);
};
Ticker.miss = t => { const box = $('tstop'); if (t) { const pic = `<img alt="" src="${artUrl('sym' + t.symbol)}">`; box.classList.remove('noname');
    box.innerHTML = `<span class="ts">${pic}<span class="pt">NO ${esc(symName(t.symbol))} LINE</span></span>`; if (tickerFit(box) < CFG.GROUP.TICK_PX - .05) { box.innerHTML = `<span class="ts">${pic}<span class="pt">NO LINE</span></span>`; tickerFit(box); }
    $('ticker').dataset.miss = symName(t.symbol) + ' x' + t.mult; }
  $('ticker').classList.add('missed'); };
Ticker.paid = (t, h) => { const box = $('tstop'), ts = box.querySelector('.ts'); if (!ts || ts.querySelector('.tpay')) return; const e = document.createElement('em'); e.className = 'tpay pt'; e.textContent = 'PAYS ' + fmtX(h / 100); ts.appendChild(e);
  if (tickerFit(box) < CFG.GROUP.TICK_PX - .05) { const n = ts.querySelector(':scope > span'); if (n) { n.remove(); box.classList.add('noname'); tickerFit(box); } }
  $('ticker').dataset.paid = fmtX(h / 100); trace('tickerPaid', { symbol: symName(t.symbol), mult: t.mult, paysX: h / 100 }); };
Ticker.own = big => { const p = $('plaque'), ms = [900, 480, 0][S.speed] * (big ? 1.5 : 1); if (!ms || FAST) return; p.classList.remove('own'); void p.offsetWidth; p.style.setProperty('--own', ms + 'ms'); p.classList.add('own'); clearTimeout(Ticker.ownT); Ticker.ownT = setTimeout(() => p.classList.remove('own'), ms + 60); };
const PUNCH = [[250, 2.5], [100, 2.1], [50, 1.75], [25, 1.4], [10, 1.15]];
Ticker.punch = t => { const ms = [1250, 700, 360][S.speed] * (t.mult >= 50 ? 1.35 : 1); if (FAST || !Gold.ok('x' + t.mult)) return Ticker.own(t.mult >= 50);
  const pr = $('plaque').getBoundingClientRect(), fr = $('frame').getBoundingClientRect(), k = (PUNCH.find(a => t.mult >= a[0]) || PUNCH[4])[1]; let e = $('tpunch'); if (e) e.remove();
  e = document.createElement('div'); e.id = 'tpunch'; e.innerHTML = `<span class="tag9"><img alt="" src="${artUrl('sym' + t.symbol)}">${Gold.html('x' + t.mult)}</span>`;
  const fs = Math.max(16, Math.min(pr.height * k * .74, fr.width * .2, fr.height * .2)); e.style.fontSize = fs + 'px'; e.style.setProperty('--own', ms + 'ms'); e.dataset.mult = t.mult;
  document.body.appendChild(e); const pl = e.firstChild, w = pl.offsetWidth, h = pl.offsetHeight;
  const x = Math.max(4 + w / 2, Math.min(innerWidth - 4 - w / 2, pr.left + pr.width / 2)), y = Math.max(4, Math.min(innerHeight - 4 - h, pr.top - h * .12));
  e.style.left = x + 'px'; e.style.top = y + 'px';
  trace('tickerPunch', { mult: t.mult, px: Math.round(fs), box: [Math.round(x - w / 2), Math.round(y), Math.round(w), Math.round(h)] }); clearTimeout(Ticker.ownT); Ticker.ownT = setTimeout(() => e.remove(), ms + 80); };
Ticker.flash = (text, cls, short) => { Ticker.label(text, short); $('ticker').classList.add('flash', cls); };
Ticker.label = (text, short) => {
  const box = $('tstop'); box.style.fontSize = ''; box.innerHTML = `<span class="ts"><span class="pt">${esc(text)}</span></span>`; Paint.in(box);
  $('ticker').className = 'stop label'; delete $('ticker').dataset.stop; box.classList.remove('noname');
  if (tickerFit(box) < CFG.GROUP.TICK_PX - .05 && (short || TICK_SHORT[text])) { box.firstChild.firstChild.textContent = short || TICK_SHORT[text]; Paint.in(box); tickerFit(box); }
};
const PAINT = { K: .74, MIN_CAP: 8,
  SEL: '.pt, .ro .lab, .ro .val, .sb, .bb-row > span, .bb-row > b, .sheethd h2, .close, .chunk, #cfBetRow span, #cfBet, #cfPriceLab, #cfPrice, .b-price b, .set-row > span, .c-top, #cardPayLab, .c-btn, .switch.lab span, .lamt, #autoN',    
  INK: '.c-btn' };
const Paint = {
  on: false,
  scale: e => e.closest('#stage') ? (Layout.s || 1) : 1,
  now(e) { if (!Paint.on || !Letters.M || !e || e.nodeType !== 1 || e.closest('.lt') || e.dataset.cnt) return;
   const kid = e.firstElementChild; if (kid && !kid.classList.contains('lt')) return;
    const t = paintText(e.textContent), pt = t.replace(/[:()'!?-]/g, ' ').replace(/\s+/g, ' ').trim(), sc = Paint.scale(e), ink = e.matches(PAINT.INK) ? 'ink' : '', key = t + '|' + ink + '|' + sc.toFixed(3) + (e.dataset.mincap ? '|' + e.dataset.mincap : '');
    if (!t.trim()) { if (e.dataset.lt) Letters.clear(e); delete e.dataset.pk; return; }
    if (e.dataset.pk === key && (e.dataset.lt === pt ? kid : !kid)) return;
    if (!e.dataset.pd) { e.dataset.pd = getComputedStyle(e).display; e.classList.add('ptd'); if (/^inline/.test(e.dataset.pd)) e.classList.add('lt-inl'); }
    e.dataset.pk = key; if (e.dataset.lt !== pt) Letters.clear(e);
    Letters.set(e, pt, { say: t, ink, room: 1e6, k: +e.dataset.k || PAINT.K, tab: e.id === 'autoN', min: (+e.dataset.mincap || PAINT.MIN_CAP) / sc  , plain: t }); },
  in(root) { if (!Paint.on || !root) return; if (root.matches && root.matches(PAINT.SEL)) Paint.now(root); root.querySelectorAll(PAINT.SEL).forEach(Paint.now); },
  all() { if (!Paint.on) return; document.querySelectorAll(PAINT.SEL).forEach(e => { delete e.dataset.pk; Paint.now(e); }); },
  start() { if (!Letters.M || Paint.on) return; Paint.on = true; Paint.all();
    new MutationObserver(list => { const seen = new Set();
      for (const m of list) { const n = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!n || n.closest('#reels, #fx, #cells, #symfx')) continue; const host = n.closest(PAINT.SEL); if (host) seen.add(host);
        for (const a of m.addedNodes || []) if (a.nodeType === 1) { if (a.matches(PAINT.SEL)) seen.add(a); a.querySelectorAll(PAINT.SEL).forEach(x => seen.add(x)); } }
      seen.forEach(Paint.now); }).observe(document.body, { subtree: true, childList: true, characterData: true }); }
};
const Gold = {
  M: null,
  init() { const p = ART.ovPlate; if (!p || !p.gold) return; Gold.M = p.gold; const st = document.documentElement.style;
    st.setProperty('--plate9', `url(${artUrl('ovPlate')})`); st.setProperty('--tag9', `url(${artUrl('ovTag')})`); document.body.classList.add('gold-on'); },
  keys(text) { const cs = [...String(text)]; return cs.map((c, i) => c === ' ' || c === '\u00a0' ? ' ' : (c === 'x' || c === 'X' || c === '\u00d7') && /\d/.test((cs[i - 1] || '') + (cs[i + 1] || '')) ? 'x' : c.toUpperCase()); },
  ok(text) { const M = Gold.M; return !!M && text != null && String(text) !== '' && Gold.keys(text).every(k => k === ' ' || k === '+' || !!M.g[k]); },
  html(text, say) { text = paintText(text); if (!Gold.ok(text)) return ''; const M = Gold.M; let pen = 0, h = '';
    for (const k of Gold.keys(text)) { if (k === ' ') { pen += M.space; continue; }
      if (k === '+') { h += `<i class="gplus" style="left:${(pen + .05).toFixed(3)}em"><i></i></i>`; pen += .72; continue; }
      const g = M.g[k]; h += `<img alt="" draggable="false" src="${artUrl('ovG_' + g[0])}" style="left:${(pen + g[3]).toFixed(3)}em;width:${g[1].toFixed(3)}em">`; pen += g[2]; }
    return `<span class="gd" style="width:${pen.toFixed(3)}em" data-w="${pen.toFixed(3)}"><span class="lt-t">${esc(say == null ? text : paintText(say))}</span>${h}</span>`; },
  set(e, text, o) { text = paintText(text); o = o || {}; const h = Gold.html(text, o.say), back = () => { Gold.clear(e); return Letters.set(e, text, o); }; if (!h) return back();
    if (e.dataset.gd !== String(text) || !e.firstElementChild) { Letters.clear(e); e.innerHTML = h; e.dataset.gd = String(text); e.classList.add('has-lt', 'has-gd'); }
    const cap = Gold.fit(e, o); if (o.min && cap && cap < o.min) return back(); return true; },
  fit(e, o) { o = o || {}; const gd = e.firstElementChild; if (!gd || !gd.classList.contains('gd')) return 0;
    const m = Letters.metr(e, o), fs = m.fs, room = o.room || m.pw, w = +gd.dataset.w, k = o.k || .74;
    const use = room > 0 && fs * k * w > room * .96 ? room * .96 / w / fs : k; gd.style.fontSize = use.toFixed(4) + 'em'; return fs * use; },
  clear(e) { delete e.dataset.gd; e.classList.remove('has-gd'); Letters.clear(e); }
};
const TTL_CAP2 = [.466, .28, .22];
const titleOk = t => V5 && t >= 1 && t <= 3 && !!ART['ovLine' + t];
const titleHtml = (t, two, w, say) => `<span class="ttlw${two ? ' two' : ''} t${t}"><span class="lt-t">${esc(say == null ? tierName(t).toUpperCase() : say)}</span><img alt="" draggable="false" width="${ART[(two ? 'ovTitle' : 'ovLine') + t].w}" height="${ART[(two ? 'ovTitle' : 'ovLine') + t].h}" src="${artUrl((two ? 'ovTitle' : 'ovLine') + t)}"${w ? ` style="width:${w.toFixed(1)}px"` : ''}></span>`;
function titleSet(e, t, o) { o = o || {}; if (!titleOk(t)) return false; const prev = e.innerHTML;
  for (const two of (o.two ? [false, true] : [false])) { const a = ART[(two ? 'ovTitle' : 'ovLine') + t], share = two ? TTL_CAP2[t - 1] : 101.5 / a.h, room = o.room || e.clientWidth, mh = two ? o.maxH2 || o.maxH : o.maxH;
    const w = Math.min(room, (mh || 1e9) * a.w / a.h); if (!(w > 0)) continue; e.innerHTML = titleHtml(t, two, w, o.say);
    if (e.querySelector('img').getBoundingClientRect().width * a.h / a.w * share >= 12.95) { delete e.dataset.lt; delete e.dataset.gd; e.classList.remove('has-gd'); e.classList.add('has-lt', 'has-ttl'); e.dataset.ttl = t; return true; } }
  e.innerHTML = prev; e.classList.remove('has-ttl'); delete e.dataset.ttl; return false; }
const ROOM = { L: [[.135, .291, 0], [.17, .352, 1], [.197, .445, 0], [.14, .581, 2], [.195, .665, 0], [.226, .663, 1], [.166, .716, 0], [.214, .778, 2], [.007, .355, 0], [.02, .551, 1], [.02, .707, 0],
  [.775, .318, 0], [.795, .409, 2], [.81, .451, 0], [.783, .612, 1], [.804, .542, 0], [.926, .518, 1], [.926, .453, 0], [.977, .644, 2], [.932, .697, 0], [.991, .678, 1], [.282, .474, 0], [.337, .687, 1], [.708, .454, 0]],
  RIVETS: [[54,94],[170,63],[162,143],[41,189],[500,87],[500,143],[1000,87],[1000,143],[1328,63],[1445,94],[1338,143],[1456,189],
    [41,1024],[153,1075],[54,1118],[153,1148],[521,1122],[999,1122],[1347,1075],[1456,1024],[1445,1118],[1347,1148]],
  LAMPS: [[.054, .3774, 'o'], [.0645, .4335, 'r'], [.0641, .518, 'r'], [.0552, .5842, 'o'], [.947, .38, 'o'], [.9348, .4345, 'r'], [.9341, .5181, 'r'], [.9458, .5842, 'o']],
  CHAT: [520, 760, 1000, 1300] };
const Room = { el: null, lamps: null, mute: null,
  build() { const r = $('room'); if (!r) return; Room.el = r;
    r.innerHTML = ROOM.L.map((l, i) => `<i class="rl c${l[2]}" style="left:${(l[0] * 100).toFixed(2)}%;top:${(l[1] * 100).toFixed(2)}%;--d:${(4 + (i * 37 % 50) / 10).toFixed(1)}s;--w:${(-(i * 53 % 70) / 10).toFixed(1)}s;--q:${(l[0] * .45).toFixed(2)}s"></i>`).join('') + '<i class="rp"></i><i class="rs"></i><i class="floor-light"></i><canvas class="twk" id="rlc"></canvas>';
    const b = $('blamps'); if (b) { Room.lamps = b; b.innerHTML = ROOM.LAMPS.map((l, i) => `<i class="bl ${l[2]}" style="left:${(l[0] * 100).toFixed(2)}%;top:${(l[1] * 100).toFixed(2)}%;--d:${(3.2 + (i * 29 % 20) / 10).toFixed(1)}s;--w:${(-(i * 41 % 30) / 10).toFixed(1)}s;--q:${((i % 4) * .07).toFixed(2)}s"></i>`)
.join('') + '<canvas class="twk" id="blc"></canvas>'; } Twink.init(); Amb.start(); },
  splash() {
    const cards = $('splashCards'), boat = cards.querySelector('.tk-boat');
    if (!boat) return;
    const wake = el('img', 'tk-wake');
    wake.alt = ''; wake.draggable = false; wake.src = artUrl('part_yacht_wake');
    boat.after(wake);
    for (const frame of cards.querySelectorAll('.sc-i, .mx-bars')) {
      frame.style.setProperty('--face', 'url("' + frame.querySelector('img').getAttribute('src') + '")');
    }
  },
  place(x, y, w, h) { const r = Room.el; if (!r) return; r.style.left = x + 'px'; r.style.top = y + 'px'; r.style.width = w + 'px'; r.style.height = h + 'px'; },
  set(c) { for (const r of [Room.el, Room.lamps]) { if (!r) continue; r.classList.remove('run', 'hold', 'dead', 'won'); if (c && !FAST && !Time.ff) { void r.offsetWidth; r.classList.add(c); } } Twink.mute(c && !FAST && !Time.ff ? c : null); },
  spin() { Room.set('run'); },
  hold() { if (FAST) return; for (const r of [Room.el, Room.lamps]) if (r) { r.classList.remove('run'); r.classList.add('hold'); } Twink.mute('hold'); },
  won() { Room.set('won'); },
  dead(tape, streak) { Room.set('dead'); if (!tape || FAST || Time.ff) return; const a = Ticker.anim(), tk = $('ticker'); if (!a) return; a.playbackRate = 7; tk.classList.add('chat');
    const ms = ROOM.CHAT[Math.max(0, Math.min(ROOM.CHAT.length - 1, (streak || 1) - 1))] * [1, .6, .35][S.speed]; trace('tapeChat', Math.round(ms));
    clearTimeout(Room.chatT); Room.chatT = setTimeout(() => { tk.classList.remove('chat'); if (tk.className === '') a.playbackRate = 1; }, ms); }
};
const Twink = {
  fps: 5, timer: 0, k: [], mu: [], g: null,
  curve: { rl: [[0, .12], [.45, .95], [.6, .5], [.72, .9], [1, .12]], bl: [[0, .1], [.5, .8], [1, .1]] },
  at(c, p) { for (let i = 1; i < c.length; i++) if (p <= c[i][0]) { const a = c[i - 1], b = c[i], u = (p - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); } return c[c.length - 1][1]; },
  init() {
    if (Twink.g) return; Twink.g = [];
    ROOM.L.forEach((l, i) => Twink.k.push({ g: 0, i, x: l[0], y: l[1], col: l[2], d: 4 + (i * 37 % 50) / 10, w: -(i * 53 % 70) / 10, q: l[0] * .45 }));
    ROOM.LAMPS.forEach((l, i) => Twink.k.push({ g: 1, i, x: l[0], y: l[1], col: l[2], d: 3.2 + (i * 29 % 20) / 10, w: -(i * 41 % 30) / 10, q: (i % 4) * .07 }));
    for (const id of ['rlc', 'blc']) { const c = $(id); if (!c) continue; const g = { c, x: c.getContext('2d'), w: 0, h: 0, s: null }; Twink.g.push(g); }
    if (window.ResizeObserver) { const ro = new ResizeObserver(() => Twink.size()); for (const g of Twink.g) ro.observe(g.c); }
    Twink.size();
  },
  size() {
    for (const g of Twink.g) {
      const w = g.c.clientWidth, h = g.c.clientHeight;
      if (w === g.w && h === g.h) continue;
      const scale = Math.min(1, 720 / Math.max(w,h));
      g.w = w; g.h = h; g.c.width = Math.ceil(w * scale); g.c.height = Math.ceil(h * scale);
      g.x.setTransform(scale,0,0,scale,0,0); g.s = null;
    }
    Twink.kick();
  },
  sprites(g, gi) {
    const s = [];
    if (gi === 0) { const w = Math.max(4, g.w * .005), h = Math.max(4, g.h * .0072), COL = [['#8fefff', 'rgba(111,233,255,.75)'], ['#ff9be3', 'rgba(255,122,217,.75)'], ['#ffe3a3', 'rgba(255,217,138,.8)']];
      for (const [fill, glow] of COL) { const pad = 16, cw = Math.ceil(w + pad * 2), ch = Math.ceil(h + pad * 2), c = document.createElement('canvas'); c.width = cw; c.height = ch; const x = c.getContext('2d'), O = 1000;
        x.shadowColor = glow; x.shadowBlur = 10; x.shadowOffsetX = O; x.fillStyle = glow; x.fillRect(pad - 3 - O, pad - 3, w + 6, h + 6);
        x.shadowColor = 'transparent'; x.fillStyle = fill; x.fillRect(pad, pad, w, h); s.push({ c, ox: cw / 2, oy: ch / 2 }); } }
    else { const D = Math.max(8, g.w * .036); for (const [a, b, e] of [['rgba(255,226,170,.95)', 'rgba(255,160,60,.55)', 'rgba(255,160,60,0)'], ['rgba(255,190,190,.95)', 'rgba(255,50,70,.6)', 'rgba(255,50,70,0)']]) {
      const c = document.createElement('canvas'); c.width = c.height = Math.ceil(D); const x = c.getContext('2d'), r = D / 2, gr = x.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, a); gr.addColorStop(.55, b); gr.addColorStop(1, e); x.fillStyle = gr; x.fillRect(0, 0, D, D); s.push({ c, ox: D / 2, oy: D / 2 }); } }
    return s;
  },
  mute(c) { const now = performance.now(); for (const k of Twink.k) { const i = k.i; let ms = 0;
      if (c === 'hold') ms = 1e12; else if (c === 'run') ms = (k.g ? 500 : 700) + k.q * 1000; else if (c === 'won') ms = (k.g ? 420 : 450) * 3 + k.q * 1000; else if (c === 'dead') ms = k.g ? 1100 : (i % 3 === 2 ? 1700 : 0);
      Twink.mu[Twink.k.indexOf(k)] = now + ms + 80; } },
  loop() {
    if (Amb.off || Amb.still || document.hidden) return;
    const ms = performance.now(), now = ms / 1000, bonus = !!document.body.dataset.bonus;
    for (let gi = 0; gi < Twink.g.length; gi++) { const g = Twink.g[gi]; if (!g.w || !g.h) continue; g.x.clearRect(0, 0, g.w, g.h);
      if (!g.s) g.s = Twink.sprites(g, gi);
      for (let j = 0; j < Twink.k.length; j++) { const k = Twink.k[j]; if (k.g !== gi || ms < (Twink.mu[j] || 0)) continue;
        const a = (gi ? .76 : bonus ? .29 : .40) * Twink.at(gi ? Twink.curve.bl : Twink.curve.rl, (now - k.w) / k.d % 1);
        const sp = g.s[gi ? (k.col === 'r' ? 1 : 0) : k.col]; g.x.globalAlpha = a; g.x.drawImage(sp.c, k.x * g.w - sp.ox, k.y * g.h - sp.oy); }
      if (gi) {
        const t = (now % 8) / 8, d = g.w * .012;
        for (const [x,y] of ROOM.RIVETS) {
          const dx = t * 1.5 - .25 - x/1500 - .08*y/1223;
          if (Math.abs(dx) > .2) continue;
          g.x.globalAlpha = .53 * (1 - 25 * dx * dx);
          g.x.drawImage(g.s[0].c, g.w*x/1500 - d*.57, g.h*y/1223 - d*.75, d, d*.86);
        }
      }
      g.x.globalAlpha = 1; }
    Twink.timer = setTimeout(Twink.loop, 1000 / Twink.fps);
  },
  kick() { clearTimeout(Twink.timer); if (Twink.g) Twink.loop(); }
};
const Amb = {
  off: false, parked: false, still: false,
  tick() {
    const card = $('card'), sp = $('splash'), overlay = (sp && !sp.hidden) || !!document.querySelector('.modal.on, #fatal:not([hidden])');
    const still = SymFx.reduced.matches || document.body.classList.contains('qa-still');
    const covered = document.hidden || !!overlay, cardUp = !card.hidden;
    Amb.parked = covered || still || (cardUp && !card.classList.contains('star'));
    const off = covered || cardUp;
    if (off !== Amb.off || still !== Amb.still) {
      Amb.off = off; Amb.still = still;
      document.body.classList.toggle('amb-off', off);
      Twink.kick();
    }
  },
  start() {
    Amb.tick(); document.addEventListener('visibilitychange', Amb.tick);
    SymFx.reduced.addEventListener('change', Amb.tick);
    const surface = new MutationObserver(Amb.tick);
    for (const e of document.querySelectorAll('.modal, #splash, #fatal, #card, body')) {
      surface.observe(e, { attributes: true, attributeFilter: ['hidden','class'] });
    }
    const card = $('card');
    new MutationObserver(() => {
      if (!card.hidden && /^(tier|max)$/.test(card.dataset.kind) && Board.focus?.ms &&
          !FAST && !Time.ff && !Time.slam && !SymFx.reduced.matches) Board.paintWins();
    }).observe(card, { attributes: true, attributeFilter: ['hidden'] });
  }
};
const Count = {
  ok: false, bm: {}, sheet: null, ready: null, tracedSocialFallback: false,
  init() {
    const load = key => new Promise(res => { const im = new Image(); im.decoding = 'sync'; const done = () => (im.decode ? im.decode().catch(() => 0) : Promise.resolve()).then(() => window.createImageBitmap ? createImageBitmap(im) : null).then(res, () => res(null));
      im.onerror = () => res(null); im.src = artUrl(key); if (im.complete && im.naturalWidth) done(); else im.onload = done; });
    const jobs = [];
    if (Gold.M) for (const k of new Set(Object.values(Gold.M.g).map(g => g[0]))) if (/^([0-9]|dollar|comma|period|times)$/.test(k) || (STAKE.social && /^[SCG]$/.test(k))) jobs.push(load('ovG_' + k).then(b => { Count.bm[k] = b; }));
    if (Letters.M && ART.letters_gold) jobs.push(load('letters_gold').then(b => { Count.sheet = b; }));
    return Count.ready = Promise.all(jobs).then(() => { Count.ok = !!(window.createImageBitmap && Gold.M && Count.bm['0'] && Count.bm['9'] && Count.bm.dollar && Count.bm.comma && Count.bm.period); });
  },
  dpr: () => Math.min(2, window.devicePixelRatio || 1),
  step(range, q) { q = q || 1; const raw = Math.max(0, range) / WINCFG.count.values; if (raw <= q) return q; const p = 10 ** Math.floor(Math.log10(raw)), n = raw / p, nice = n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10; return Math.max(q, Math.round(nice * p / q) * q); },
  gold(e, text, o) {
    o = o || {}; text = paintText(String(text)); const fin = o.final == null ? text : paintText(String(o.final));
    if (!Count.ok || !Gold.ok(text) || !Gold.ok(fin)) return false;
    const ks = Gold.keys(text), kf = Gold.keys(fin); if (ks.includes('+') || kf.includes('+')) return false;
    const missing = STAKE.social && ks.find(k => k !== ' ' && !Count.bm[Gold.M.g[k][0]]);
    if (missing) {
      if (!Count.tracedSocialFallback) {
        Count.tracedSocialFallback = true;
        trace('socialCountFallback', { glyph: missing, reason: Gold.M.g[missing][0] in Count.bm ? 'bitmap decode failed' : 'bitmap not preloaded', fallback: 'Gold.set' });
      }
      return false;
    }
    const M = Gold.M, adv = a => a.reduce((p, k) => p + (k === ' ' ? M.space : M.g[k][2]), 0);
    let st = e._cnt; const W = Math.max(adv(kf), adv(ks));
    if (!st || st.kind !== 'gd' || !e.contains(st.cv) || st.fin !== fin || (st.W + .0005 < W)) {
      e.innerHTML = `<span class="gd cv" style="width:${W.toFixed(3)}em" data-w="${W.toFixed(3)}"><span class="lt-t"></span><canvas></canvas></span>`;
      Letters.clear(e); e.dataset.gd = '__count'; e.dataset.cnt = 'gd'; e.classList.add('has-lt', 'has-gd');
      const gd = e.firstElementChild, cap = Gold.fit(e, o);
      if (o.min && cap && cap < o.min) { delete e._cnt; delete e.dataset.cnt; return false; }
      const cv = gd.querySelector('canvas'), dpr = Count.dpr(); cv.width = Math.max(1, Math.ceil(W * cap * dpr)); cv.height = Math.max(1, Math.ceil(M.h * cap * dpr));
      st = e._cnt = { kind: 'gd', cv, ctx: cv.getContext('2d'), lt: gd.firstElementChild, cap, dpr, W, fin, say: null, shown: null };
    }
    if (st.shown === text) return true; st.shown = text;
    Count.drawGold(st, ks);
    if (st.lt.firstChild) st.lt.firstChild.nodeValue = text; else st.lt.textContent = text;
    return true;
  },
  bar(e, text) {
    text = paintText(String(text)); const fin = S.winTo != null ? stakeMoney(S.winTo, true) : text;
    if (!Count.ok || !Count.sheet || !Letters.M || !Letters.ok(text) || !Letters.ok(fin)) return false;
    const M = Letters.M; let st = e._cnt;
    const W = Math.max(Letters.lay(fin).w, Letters.lay(text).w);
    if (!st || st.kind !== 'lt' || !e.contains(st.cv) || st.fin !== fin || st.W + .0005 < W) {
      const lab = e.previousElementSibling, inl = !!(e.closest && e.closest('#panel.inl')), rf = typeof Layout !== 'undefined' && Layout.roFont; if (rf && e.dataset.f) e.style.fontSize = rf + 'px';
      const sc = Paint.scale(e), room = (e.parentElement ? e.parentElement.clientWidth : 0) - (inl && lab ? lab.offsetWidth + (rf || 0) * .3 : 0), fs = parseFloat(getComputedStyle(e).fontSize) || 16, k = +e.dataset.k || PAINT.K;
      const use = room > 0 && fs * k * W > room * .96 ? room * .96 / W / fs : k, cap = fs * use;
      if (cap * sc < PAINT.MIN_CAP) return false;
      e.innerHTML = `<span class="lt cnt" style="width:${W.toFixed(3)}em;font-size:${use.toFixed(4)}em" data-w="${W.toFixed(3)}"><span class="lt-t"></span><canvas></canvas></span>`;
      e.dataset.cnt = 'lt'; e.classList.add('has-lt'); delete e.dataset.pk;
      if (!e.dataset.pd) { e.dataset.pd = getComputedStyle(e).display; e.classList.add('ptd'); if (/^inline/.test(e.dataset.pd)) e.classList.add('lt-inl'); }
      const lt = e.firstElementChild, cv = lt.querySelector('canvas'), dpr = Count.dpr(), cw = W + M.cw;
      cv.style.cssText = `position:absolute;left:${(-M.pad).toFixed(4)}em;top:${(1 - M.base).toFixed(4)}em;width:${cw.toFixed(4)}em;height:${M.ch}em;pointer-events:none`;
      cv.width = Math.max(1, Math.ceil(cw * cap * dpr)); cv.height = Math.max(1, Math.ceil(M.ch * cap * dpr));
      st = e._cnt = { kind: 'lt', cv, ctx: cv.getContext('2d'), lt: lt.firstElementChild, cap, dpr, W, fin, shown: null };
    }
    if (st.shown === text) return true; st.shown = text;
    Count.drawBar(st, text);
    if (st.lt.firstChild) st.lt.firstChild.nodeValue = text; else st.lt.textContent = text;
    return true;
  },
  drawGold(st, ks) { const M = Gold.M, c = st.ctx, k = st.cap * st.dpr; c.clearRect(0, 0, st.cv.width, st.cv.height); c.imageSmoothingQuality = 'high';
    let pen = 0; for (const key of ks) { if (key === ' ') { pen += M.space; continue; } const g = M.g[key], b = Count.bm[g[0]]; if (b) c.drawImage(b, (pen + g[3]) * k, 0, g[1] * k, M.h * k); pen += g[2]; } },
  drawBar(st, text) { const M = Letters.M, c = st.ctx, k = st.cap * st.dpr, sw = Count.sheet.width / M.cols, sh = Count.sheet.height / M.rows; c.clearRect(0, 0, st.cv.width, st.cv.height); c.imageSmoothingQuality = 'high';
    for (const o of Letters.lay(text).list) { const i = M.g[o.k][0]; c.drawImage(Count.sheet, (i % M.cols) * sw, Math.floor(i / M.cols) * sh, sw, sh, o.x * k, 0, M.cw * k, M.ch * k); } },
  release(e) { if (!e || !e.dataset.cnt) return; const t = e._cnt && e._cnt.shown, kind = e.dataset.cnt; delete e._cnt; delete e.dataset.cnt;
    if (kind === 'lt') { delete e.dataset.pk; Letters.clear(e); e.textContent = t == null ? '' : t; } }
};
const S = { balance: 0, bet: 0, win: 0, speed: 0, busy: false, n: 0, log: [], errors: [], armed: null, sound: true, levels: [], inBonus: false, last: null, mismatch: [], step: 0, net: 0, t0: Date.now() };
const BONUS_PACE = { first: .7, step: .73, hold: .9, each: .8, antic: .8 }, PACED = [];
const spd = () => { const s = CFG.SPEED[S.speed]; if (!(V5 && S.inBonus)) return s; if (!PACED[S.speed]) { const v = Object.assign({}, s); for (const k in BONUS_PACE) v[k] = Math.round(s[k] * BONUS_PACE[k]); PACED[S.speed] = v; } return PACED[S.speed]; };
const BONUS_NOTE = {
  1: '10 free spins. Whisky glasses land on the board. A glass is a sticky wild with a multiplier and 3 ice cubes. One cube melts each spin.',
  2: '8 free spins. Every contract that lands strikes the cheapest symbol off the reels for the rest of the bonus.',
  3: 'Hold and respin with 3 lives. Cheques lock where they land. Every respin each cheque climbs one rung of the multiplier ladder.',
};
const BONUS_ART = { 1: WILD, 2: CONTRACT, 3: 'cheque' };
const mismatch = (what, data) => { S.mismatch.push({ what, data }); trace('bookMismatch', { what, data }); };
const LOUD_H = 1000;
const symImg = s => `<img alt="" draggable="false" src="${artUrl('sym' + s)}">`;
const tierOf = h => { let t = 0; for (const [x] of CFG.TIERS) if (h >= x * 100) t++; return t; };
async function countWin(to, ms, o) {
  if (FAST || Time.ff || ms <= 0) { S.win = to; S.winTo = null; UI.draw(); return; }
  const t0 = performance.now(), from = S.win, up = to > from, q = Count.step(Math.abs(to - from), typeof moneyStep === 'function' ? moneyStep() : 1), stopCount = o && o.quiet ? () => 0 : countSound(ms, up); let last = null;
  S.winTo = to;
  try { for (;;) { const now = performance.now(), k = Time.slam ? 1 : Math.min(1, (now - t0) / ms), v = k >= 1 || !up ? (k >= 1 ? to : Math.round(from + (to - from) * k)) : from + Math.floor((to - from) * k / q) * q; if (v !== last || k >= 1) { last = v; S.win = v; UI.draw(k < 1); } if (k >= 1) break; await new Promise(requestAnimationFrame); } }
  finally { stopCount(); S.winTo = null; }
}
const countSound = (ms, up) => up && ms >= 250 && !Time.slam ? Sfx.play('countLoop') : () => 0;
const reelSound = () => S.speed >= 2 ? () => 0 : Sfx.play('reelSpin');
const lineCue = h => h >= LOUD_H ? 'lineWinL' : h >= 200 ? 'lineWinM' : 'lineWin';
const CardFx = { size() {}, burst() {} };
const LOOT_ORDER = ['goldStack', 'cashPile', 'cashDuffel', 'safe', 'champagne', 'cashPallet', 'cashDuffelB', 'cashTower'], LOOT_H = [22, 20, 20, 26, 34, 34, 18, 46];
const LF = { calls: 0, rects: 0 }, lfR = e => (LF.rects++, e.getBoundingClientRect());
let lfTween = 0;
function lootFit(now) {
  const card = $('card'), box = $('cardLoot'), imgs = box ? [...box.children] : []; if (card.hidden || !imgs.length) return; LF.calls++;
  const live = e => e && !e.hidden && e.offsetHeight && (e.textContent.trim() || e.querySelector('canvas'));    
  let low = 0; for (const id of ['cardTop', 'cardName', 'cardPayLab', 'cardPay', 'cardSub', 'cardNote', 'cardBtn']) { const e = $(id); if (!live(e)) continue; const k = e.querySelector('.gd') || e.querySelector('.lt') || e.querySelector('canvas') || e; low = Math.max(low, lfR(k).bottom, lfR(e).bottom); }    
  const ink = e => lfR(e.querySelector('.gd') || e.querySelector('.lt') || e.querySelector('canvas') || e), sub = $('cardSub'), pay = $('cardPay'), cap = live(sub) ? ink(sub).height : (pay.offsetHeight ? ink(pay).height : 20) * .75;
  const cur = parseFloat(card.style.getPropertyValue('--lootk')) || 1, tall = Math.max(...imgs.map(i => i.offsetHeight)) / cur, vm = Math.min(innerWidth, innerHeight) / 100, allow = lfR(box).bottom + vm - low - cap * .5 - 2;
  const want = tall > 0 ? Math.max(.25, Math.min(1, allow / tall)) : 1; cancelAnimationFrame(lfTween);
  if (want < cur || now === 'snap') { card.style.setProperty('--lootk', want.toFixed(3)); return; }    
  if (want - cur < .004) return;
  const t0 = performance.now(), from = cur; const step = t => { const k = Math.min(1, (t - t0) / 350); card.style.setProperty('--lootk', (from + (want - from) * k).toFixed(3)); if (k < 1) lfTween = requestAnimationFrame(step); }; lfTween = requestAnimationFrame(step);    
}
let lfTimer = 0; const lootSoon = () => { clearTimeout(lfTimer); lfTimer = setTimeout(() => lootFit(), 60); };
window.addEventListener('resize', () => lootFit('snap')); if (window.ResizeObserver) new ResizeObserver(lootSoon).observe($('cardPanel')); $('cardPanel').addEventListener('animationend', lootSoon);
if (window.MutationObserver) { const mo = new MutationObserver(lootSoon); for (const id of ['cardTop', 'cardName', 'cardSub', 'cardNote', 'cardPayLab']) mo.observe($(id), { childList: true, attributes: true, attributeFilter: ['hidden', 'class'] }); }
function cardLoot(n) {
  const box = $('cardLoot'); while (box.children.length < Math.min(n, LOOT_ORDER.length)) { const i = box.children.length, im = el('img', 'loot ' + (i % 2 ? 'r' : 'l'), box); im.decoding = 'async'; im.src = artUrl('egg_' + LOOT_ORDER[i]); im.alt = ''; im.draggable = false;     im.style.setProperty('--i', (i >> 1)); im.style.setProperty('--h', LOOT_H[i] + 'vmin'); }
  lootFit('snap'); setTimeout(lootSoon, 700);
}
const cardRoom = () => { const card = $('card'), pf = parseFloat(getComputedStyle($('cardPanel')).fontSize) || 16; const upTier = card.classList.contains('tier') && card.classList.contains('full') && document.body.dataset.layout === 'port' && innerWidth <= 520;
  let room = upTier ? innerWidth * .9 : card.classList.contains('full') ? innerWidth * .94 - 5.4 * pf : Math.min(innerWidth * .94, 31 * pf) - 3.2 * pf;
  if (card.classList.contains('star') && document.body.dataset.layout !== 'port') { const h = Star.hole(); room = Math.min(room, h.cx - h.rx - STAR.PAD * 3 - 1.4 * pf); } return Math.max(80, room); };
const cardName = t => { const n = $('cardName'); n.classList.remove('has-ttl'); delete n.dataset.ttl; if (!t) { Gold.clear(n); n.textContent = ''; return; } Gold.set(n, String(t).toUpperCase(), { room: cardRoom(), min: 11.5, plain: t }); };
const cardTop = (t, o) => { const e = $('cardTop'); o = o || {}; Gold.clear(e); e.classList.remove('has-lt', 'has-ttl'); delete e.dataset.ttl; delete e.dataset.pk; e.textContent = t || ''; if (!t) return;
  if (o.topTitle && titleSet(e, o.topTitle, { room: cardRoom() * .9, maxH: parseFloat(getComputedStyle(e).fontSize) * 1.5 })) return;
  if (o.gold) Gold.set(e, t, { room: cardRoom(), k: .8, min: 13, plain: t }); };
const payLabW = () => { const l = $('cardPayLab'); return l.classList.contains('blk') ? 0 : l.offsetWidth; };
const payRoom = () => { const c = $('card'), r = cardRoom() - payLabW(); return c.classList.contains('tier') && c.classList.contains('full') && document.body.dataset.layout !== 'port' ? Math.min(r, innerWidth * .44) : r; };
let payRevision = 0;
const expirePayRoom = () => { payRevision++; };
window.addEventListener('resize', expirePayRoom);
window.addEventListener('orientationchange', expirePayRoom);
if (window.ResizeObserver) {
  const ro = new ResizeObserver(expirePayRoom);
  for (const id of ['cardPanel', 'cardPayLab']) ro.observe($(id));
}
const cardPay = (v, fin, room = payRoom()) => {
  const o = { room, min: 11.5 };
  if (fin != null && Count.gold($('cardPay'), fmtMoney(v), Object.assign({ final: fmtMoney(fin) }, o))) return;
  Gold.set($('cardPay'), fmtMoney(v), o);
};
async function tierCount(o) {
  const card = $('card'), num = $('cardPay'), name = $('cardName'), to = o.count.to, tiers = tierOf(o.count.h), f = [1, .55, .18][S.speed];
  const rollHud = S.win !== to;
  const STEP_Q = typeof moneyStep === 'function' ? moneyStep() : 1; let jump = false, cur = 0; tapResolve = () => { window.__SC.slam(); };
  const setTier = (i, quiet) => { card.dataset.tier = i + 1; if (!card.classList.contains('dry') && !card.classList.contains('warm')) manReact(CFG.TIERS[i][0] * 100); if (i === 4) { Letters.clear(name); name.innerHTML = `<img class="c-logo" alt="The 1 Percent" src="${artUrl('logo')}">`; } else cardName(CFG.TIERS[i][1]); name.classList.remove('slam'); void name.offsetWidth; name.classList.add('slam'); cardLoot((i + 1) * 2 - (i === 4 ? 2 : 0)); if (i >= 2 && !card.classList.contains('star')) { card.classList.add('star'); Star.place(); setMascotState('win_big', 6000); cardName(i === 4 ? '' : CFG.TIERS[i][1]); if (i === 4) name.innerHTML = `<img class="c-logo" alt="The 1 Percent" src="${artUrl('logo')}">`; } if (!quiet) { if (S.speed < 2 || i === tiers - 1) Sfx.tierSting(i + 1); CardFx.burst(12 + i * 12); if (S.speed < 2 || i === tiers - 1) { Sfx.play('champagnePop', { gain: i ? 1 : .6 }); Bells.bell(cn++); Bells.punch(num, 1.4, 340); Bells.flash(110, .3); Bells.coins(Bells.mid(), null, 12); } } trace('tier', { tier: i + 1, name: CFG.TIERS[i][1] }); };
  const T = WINCFG.tier, ease = (k, last) => last ? (k < .5 ? .5 * Math.pow(2 * k, T.landPow) : 1 - .5 * Math.pow(2 * (1 - k), T.landPow)) : Math.pow(k, T.pow);
  const bump = () => { num.classList.remove('bump'); void num.offsetWidth; num.classList.add('bump'); };
  let cn = 0, stopShower = () => 0;
  const jumpFx = (v, big) => { Bells.bell(cn++); Bells.punch(num, Math.min(1.45, 1.25 + .05 * cn), 300); if (!FAST) { Bells.flash(90, .2); Bells.coins(Bells.mid(), null, big ? 14 : 10); } };
  const roll = async (target, ms, last, band) => { const from = cur, q = Count.step(target - from, STEP_Q); let stopCount = jump || FAST ? () => 0 : countSound(ms, target > from), bent = 0, shown = null, room, revision = -1, layout, cardClass;
    await stagedRoll({ from, to: target, ms, q,
      draw: v => {
        if (revision !== payRevision || layout !== document.body.dataset.layout || cardClass !== $('card').className) { room = payRoom(); revision = payRevision; layout = document.body.dataset.layout; cardClass = $('card').className; }
        shown = v; cur = v; cardPay(cur, to, room); S.win = cur; if (rollHud) UI.draw(v < target); },
      skip: () => jump || Time.slam });
    stopCount(); };
  cardPay(0, to);
  if (tiers >= 2 && S.speed < 2 && !card.classList.contains('dry') && !card.classList.contains('warm')) Sfx.winStart();
  try {
  if (tiers >= 2 && S.speed < 2 && !card.classList.contains('dry') && !card.classList.contains('warm')) stopShower = Sfx.loopCue('coinShower', { gain: .8 });
  if (!tiers) { const band = Bells.band(o.count.h), pf = [1, .55, .25][S.speed], endc = /^end/.test(o.kind || '') && !card.classList.contains('dry') && !card.classList.contains('warm') && to > 0; if (!(endc && S.speed < 2)) Sfx.duck([.5, 1.1, 2.4][band], band ? .22 : .55);   if (band === 0) Sfx.play('smallWin', { rate: .9 }); else if (band === 1) Sfx.play('smallWin'); else Sfx.play('bellHit');
    if (endc && S.speed < 2) stopShower = Sfx.loopCue('coinShower', { gain: .7 });
    await roll(to, (/^end/.test(o.kind || '') ? Math.max(3000 * [1, .55, .25][S.speed], [400, 700, 2300][band] * pf) : [400, 700, 2300][band] * pf), true, band); if (band === 1) Sfx.play('bellHit'); if (band === 2 || endc) Sfx.play('cashRegister'); Bells.punch(num, [1.1, 1.18, 1.3][band], 360); }
  else for (let i = 0; i < tiers && !jump; i++) { if (i && !jump && S.speed < 2 && !card.classList.contains('dry') && !card.classList.contains('warm')) await Bells.umph([name, $('cardPay')], () => setTier(i), () => jump || Time.slam); else setTier(i); if (i) bump(); const last = i + 1 >= tiers, next = last ? to : Math.round(CFG.TIERS[i + 1][0] * o.count.bet); await roll(next, T.leg[Math.min(i, T.leg.length - 1)] * f, last); }
  if (jump && tiers) setTier(tiers - 1, true);
  } catch (e) { Sfx.winEnd(true, 'error'); stopShower(.1); throw e; }
  cur = to; cardPay(to, to); S.win = to; UI.draw(); num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop'); Sfx.play('countEnd', { note: tiers }); if (tiers) { Sfx.play('cashRegister'); if (tiers >= 3) Sfx.play('crowdCheer'); } stopShower(.3); Sfx.winEnd(jump); if (tiers) Bells.punch(num, 1.45, 420); if (tiers) CardFx.burst(20 + tiers * 10);
  if (!jump && !FAST && S.speed < 2 && !card.classList.contains('warm')) await Bells.sit((tiers ? 2000 : /^end/.test(o.kind || '') ? 1500 : 1200) * [1, .55][S.speed], () => jump || Time.slam);
  tapResolve = null;
}
async function warmCard() { const card = $('card'); if (!card.hidden) return; card.className = 'warm'; card.dataset.tier = 5; card.hidden = false; cardLoot(2);
  await Promise.race([new Promise(r => { let n = 0; const f = () => (++n >= 3 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), sleep(300)]);
  card.hidden = true; card.className = ''; delete card.dataset.tier; $('cardLoot').innerHTML = ''; }
const WARM={on:true,DECODE_MS:1500};
async function warmMore() { if (!WARM.on) return; const t0 = performance.now(), frames = n => Promise.race([new Promise(r => { let i = 0; const f = () => (++i >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), sleep(120 * n)]);
  const dec = k => { const im = new Image(); im.src = artUrl(k); (warmArt.keep = warmArt.keep || []).push(im); return im.decode ? im.decode().catch(() => 0) : 0; };
  const keys = Object.keys(ART).filter(k => /^form_|^wild_|^part_|^cashMachine$|^cashNote$/.test(k)), lett = Object.keys(ART).filter(k => /^letters_|^ov/.test(k));
  await Promise.all([Promise.race([Promise.all(keys.map(dec)), sleep(WARM.DECODE_MS)]), Promise.race([Promise.all(lett.map(dec)), sleep(10000)])]);
  const card = $('card');
  if (card.hidden) { for (const cls of ['warm full tier star', 'warm full intro star', 'warm full end dry']) { card.className = cls; card.dataset.tier = 3; card.hidden = false; Star.place(); await frames(2); }
    card.hidden = true; card.className = ''; delete card.dataset.tier; Star.clear(); }
  const box = document.createElement('div'); box.id = 'warmbox'; const pic = (k, st) => ART[k] ? `<img alt="" src="${artUrl(k)}" style="${st || ''}">` : '';
  box.innerHTML = Letters.html('0123456789', 'gold') + Letters.html('$1,234.50', 'ink') + keys.filter(k => !/^letters_/.test(k)).map(k => pic(k)).join('') +
    pic('sym0', 'filter:brightness(1.5)') + pic('sym1', 'filter:grayscale(.8) brightness(.8)') + pic('sym2', 'filter:drop-shadow(0 2px 0 #000)') + pic('sym3', 'clip-path:polygon(0 0,100% 0,50% 100%)') +
    pic('sym4', '-webkit-mask-image:linear-gradient(90deg,transparent,#000);mask-image:linear-gradient(90deg,transparent,#000)') + pic('sym5', 'transform:scale(1.2) rotate(5deg);will-change:transform');
  document.body.appendChild(box); await frames(3); box.remove(); trace('warm', { ms: Math.round(performance.now() - t0), pictures: keys.length }); }
const STAR = { HOLD: 7000, BEAT: 1200, CX: .6, CY: .4, R: .7, CLEAR: .82, FACE: [.6, 0, .82, .26], PAD: 8 };
const Star = {
  hole() { const m = $('man').getBoundingClientRect(); return { cx: m.left + m.width * STAR.CX, cy: m.top + m.height * STAR.CY, rx: m.width * STAR.R, ry: m.height * STAR.R }; },
  face() { const m = $('man').getBoundingClientRect(), F = STAR.FACE; return { left: m.left + m.width * F[0], top: m.top + m.height * F[1], right: m.left + m.width * F[2], bottom: m.top + m.height * F[3] }; },
  place() {
    const card = $('card'), p = $('cardPanel'); if (card.hidden || !card.classList.contains('star')) return; const h = Star.hole(), tallMax = card.classList.contains('max') && document.body.dataset.layout === 'port', bd = $('board').getBoundingClientRect();
    if (tallMax) { const m = $('man').getBoundingClientRect(); h.ry = (bd.bottom - m.top) / 2 * 1.3; h.cy = bd.bottom + 2 - h.ry; h.rx = innerWidth * 1.4; }
    else if (document.body.dataset.layout === 'port') { const m = $('man').getBoundingClientRect(), lim = Math.min(bd.top, $('plaque').getBoundingClientRect().top) - 2; h.cy = m.top + (lim - m.top) * .3; h.ry = Math.max(10, lim - h.cy); h.rx = innerWidth * 1.15; h.cx = innerWidth / 2; }    
    for (const [k, v] of [['--sx', h.cx], ['--sy', h.cy], ['--srx', h.rx], ['--sry', h.ry]]) card.style.setProperty(k, v + 'px'); card.style.setProperty('--sclear', (tallMax ? .93 : STAR.CLEAR) * 100 + '%');
    p.style.left = p.style.top = ''; const b = p.getBoundingClientRect(), mx = (b.left + b.right) / 2, my = (b.top + b.bottom) / 2, q = { left: mx - p.offsetWidth / 2, right: mx + p.offsetWidth / 2, top: my - p.offsetHeight / 2, bottom: my + p.offsetHeight / 2 }, port = document.body.dataset.layout === 'port';
    if (port) { const need = tallMax ? h.cy + h.ry + 2 - q.top : h.cy + h.ry + STAR.PAD - q.top; if (need > 0) p.style.top = Math.max(0, Math.min(need, innerHeight - STAR.PAD - q.bottom)) + 'px'; }
    else { const need = q.right - (h.cx - h.rx - STAR.PAD); if (need > 0) p.style.left = -Math.max(0, Math.min(need, q.left - STAR.PAD)) + 'px'; }
  },
  clear() { const card = $('card'), p = $('cardPanel'); for (const k of ['--sx', '--sy', '--srx', '--sry', '--sclear']) card.style.removeProperty(k); p.style.left = p.style.top = ''; },
};
window.addEventListener('resize', () => setTimeout(() => { if ($('card').classList.contains('cashShow')) return; Star.place(); if (!$('card').hidden) { cardPlace(); for (const P of [Letters, Gold]) { P.fit($('cardName'), { room: cardRoom() }); P.fit($('cardPay'), { room: payRoom() }); } } }, 60));
async function maxMoment(note, pay) {
  setMascotState('max_win'); trace('maxWake', STAR.BEAT); if (Mascot.rig) await wait(STAR.BEAT);
  const r = await showCard({ kind: 'max', cls: 'max star full', top: 'MAX WIN', gold: true, name: fmtX(GAME.cap), pay, tap: true, ms: Math.max(STAR.HOLD, spd().card * 1.6)  , sound: 'maxWin', loot: 8, pre: () => Star.place() });
  Star.clear(); setMascotState('idle'); return r;
}
function cardPlace() { const card = $('card'), p = $('cardPanel'); card.style.removeProperty('--py');
  if (card.hidden || document.body.dataset.layout !== 'port' || !(card.classList.contains('tier5') || card.classList.contains('votec'))) return;
  const r = p.getBoundingClientRect(), h = p.offsetHeight, mid = (r.top + r.bottom) / 2, w = $('well').getBoundingClientRect(), fr = $('board').getBoundingClientRect(), hud = $('hud').getBoundingClientRect();
  let top = (w.top + w.bottom) / 2 - h / 2; top = Math.min(top, hud.top - 4 - h); top = Math.max(top, fr.top + 2); top = Math.min(top, innerHeight - 4 - h);
  card.style.setProperty('--py', (top + h / 2 - mid).toFixed(1) + 'px'); }
function endScale(o) {
  const card = $('card'); if (!card.classList.contains('end') || !o.payLab || $('cardPayRow').hidden) return;
  const A = (parseFloat(getComputedStyle($('cardPay')).fontSize) || 0) * .745, room = cardRoom(); if (!(A > 0)) return;
  const put = (e, cap, k) => { e.style.fontSize = (cap / k).toFixed(2) + 'px'; return e.dataset.gd ? Gold.fit(e, { room, k }) : 0; };
  const top = $('cardTop'), nm = $('cardName'); top.style.fontSize = (A * .86 / .8).toFixed(2) + 'px'; if (o.top) Gold.set(top, o.top, { room, k: .8, min: 13, plain: o.top });
  const t = top.dataset.gd ? Gold.fit(top, { room, k: .8 }) : 0;
  nm.style.fontSize = (Math.min(A * .75, (t || A) * .88) / .74).toFixed(2) + 'px'; if (nm.dataset.gd) Gold.fit(nm, { room, k: .74 });
  const sub = $('cardSub'); if (!sub.hidden && sub.dataset.gd && parseFloat(getComputedStyle(sub).fontSize) * .8 > A * .64) put(sub, Math.max(A * .64, 13), .8);
}
function banknoteMotor() {
  const silent = { speed() {}, stop() {} };
  const c = Sfx.ctx;
  if (!c || c.state !== 'running' || !Sfx.sfxBus || !S.sound || FAST || Time.ff || document.hidden) return silent;
  let body, rotor, gate, drive, rec, dead = false, running = false, last = -1, next = 0, serial = 0;
  const active = new Set();
  function paper() {
    const b = c.createBuffer(1, Math.ceil(c.sampleRate * .053), c.sampleRate), a = b.getChannelData(0);
    let seed = 32771, low = 0, air = 0;
    for (let i = 0; i < a.length; i++) {
      const t = i / c.sampleRate, hit = Math.max(0, t - .012), pi = 2 * Math.PI;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const n = seed / 2147483648 - 1;
      low += .14 * (n - low); air += .62 * (n - air);
      const drag = .29 * Math.exp(-t * 95) + (hit ? .75 * Math.exp(-hit * 200) : 0);
      const slap = Math.sin(pi * hit * (395 - 1600 * hit)) * Math.exp(-hit * 115);
      const click = Math.sin(pi * t * 990) * Math.exp(-t * 225);
      a[i] = ((air - low) * drag + .46 * slap + .19 * click) * Math.min(1, 1250 * t, (.053 - t) * 420);
    }
    return b;
  }
  function finish() {
    if (rec) { rec.end = Math.round(performance.now()); Sfx.live.delete(rec); }
    for (const n of [body, rotor, gate, drive, ...active]) if (n) try { n.disconnect(); } catch (_) {}
    active.clear();
  }
  function stop(why) {
    if (dead) return;
    dead = true;
    if (rec) rec.why = typeof why === 'string' ? why : 'stopped';
    try {
      const t = c.currentTime;
      gate.gain.cancelScheduledValues(t); gate.gain.setTargetAtTime(0, t, .009);
      if (!why && serial && S.sound && !document.hidden && !FAST && !Time.ff && c.state === 'running') {
        tone(c, Sfx.sfxBus, t + .012, 'triangle', 790, 295, .044, .115, .001);
        tone(c, Sfx.sfxBus, t + .021, 'sine', 266, 149, .073, .14, .002);
      }
      if (body) body.stop(t + .061);
      rotor.stop(t + .065);
      if (c.state !== 'running') finish();
    } catch (_) { finish(); }
  }
  try {
    const t = c.currentTime, cue = AUDIO.cues.countLoop, stock = cue && Sfx.buf[cue.f];
    const flap = banknoteMotor.flap || (banknoteMotor.flap = paper());
    gate = c.createGain(); gate.gain.value = 0; gate.connect(Sfx.sfxBus);
    if (stock && stock.duration > 1.4) {
      body = c.createBufferSource(); body.buffer = stock; body.loop = true;
      body.loopStart = .64; body.loopEnd = 1.318;
      const filter = c.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 1760; filter.Q.value = .35;
      const level = c.createGain(); level.gain.value = .23;
      body.connect(filter); filter.connect(level); level.connect(gate); body.start(t, body.loopStart);
    }
    rotor = c.createOscillator(); rotor.type = 'triangle'; rotor.frequency.value = 115;
    drive = c.createGain(); drive.gain.value = .046;
    rotor.connect(drive); drive.connect(gate); rotor.onended = finish; rotor.start(t);
    rec = { cue: 'banknoteMotor', t: Math.round(performance.now()), hold: true, end: null, why: null, stop };
    Sfx.log.push(rec); Sfx.live.add(rec);
    function speed(rate) {
      if (dead) return;
      if (!S.sound || document.hidden || Time.ff || FAST || c.state !== 'running') return stop('interrupted');
      try {
        const now = c.currentTime, r = Math.max(0, Math.min(28, Number(rate) || 0));
        if (!r) {
          if (running) gate.gain.setTargetAtTime(0, now, .008);
          running = false; last = -1; return;
        }
        if (!running) {
          gate.gain.setTargetAtTime(1, now, .009); next = now; running = true;
        }
        if (Math.abs(r - last) > .2) {
          if (last > 0 && next > now) next = now + (next - now) * last / r;
          rotor.frequency.setTargetAtTime(108 + 5.4 * r, now, .04);
          if (body) body.playbackRate.setTargetAtTime(.59 + r * .024, now, .035);
          last = r;
        }
        if (next <= now + .013) {
          const n = c.createBufferSource(); n.buffer = flap; n.playbackRate.value = [1, .944, 1.035, .98, 1.058][serial++ % 5];
          n.connect(gate); active.add(n); n.onended = () => { active.delete(n); n.disconnect(); };
          n.start(Math.max(now, next)); next = Math.max(now, next) + 1 / r;
        }
      } catch (_) { stop('error'); }
    }
    return { speed, stop };
  } catch (_) { stop('error'); return silent; }
}
const Cash = (() => {
  const clamp = x => Math.max(0, Math.min(1, x));
  const motion = () => !SymFx.reduced.matches;
  const image = key => { const im = new Image(); im.src = artUrl(key); im.draggable = false; im.alt = ''; return im; };
  const ordinaryNote=image('cashNote'),machine=image('cashMachine'),tickets={};let bill=ordinaryNote;  function ticket(){    if(!STAKE.social)return ordinaryNote;    const label=STAKE.currency==='XGC'?'GC':'SC';if(tickets[label])return tickets[label];    const cv=document.createElement('canvas');cv.width=cv.naturalWidth=520;cv.height=cv.naturalHeight=216;cv.complete=true;    const c=cv.getContext('2d'),ink='#172438';    c.fillStyle=ink;c.fillRect(5,9,510,198);c.fillStyle=label==='GC'?'#f8cc65':'#c4dca6';c.fillRect(11,15,498,186);    c.lineWidth=5;c.strokeStyle=ink;c.strokeRect(23,26,474,164);    c.fillStyle=ink;for(const x of [104,416]){c.beginPath();c.arc(x,108,26,0,Math.PI*2);c.stroke();c.beginPath();c.arc(x,108,12,0,Math.PI*2);c.fill();}    c.beginPath();c.arc(260,108,72,0,Math.PI*2);c.stroke();c.font='bold 76px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(label,260,111,120);    tickets[label]=cv;return cv;  }
  const stop = () => Time.slam || Time.ff;
  const label = (p, cls, t) => { const b = el('div', cls, p); b.textContent = t; return b; };
  function display(e, target) {
    const cv = el('canvas', 'm-digits', e), context = cv.getContext('2d'), say = el('span','m-read',e);
    const M=Gold.M, digit=M ? Math.max(...Array.from('0123456789',k=>M.g[k][2])) : 1;
    const advance = k => k === ' ' ? M.space : /^[0-9]$/.test(k) ? digit : M.g[k][2];
    const keys = str => {
      if (!Count.ok || !Gold.ok(str)) return null;
      const seq = Gold.keys(str);
      return seq.every(k => k===' ' || M.g[k] && Count.bm[M.g[k][0]]) ? seq : null;
    };
    const measure = seq => seq.reduce((w,k)=>w+advance(k),0);
    const fin=keys(paintText(fmtMoney(target))), pad=fin ? measure(fin) : 1;
    let w,h,prev;
    function size(){
      const r=Count.dpr(); w=cv.width=Math.max(2,Math.round(e.clientWidth*r)); h=cv.height=Math.max(2,Math.round(e.clientHeight*r));prev=null;
    }
    size();
    return {resize:size, draw(v){
      v=Math.round(Math.max(0,Math.min(target,v)));
      e.dataset.value=v;
      const str=paintText(fmtMoney(v));
      if(prev===str) return;
      prev=str; say.textContent=str;
      const seq=fin && keys(str), c=context;
      c.clearRect(0,0,w,h);
      if(!seq) {
        c.font='bold '+Math.floor(h*.75)+'px OnePct, Georgia, serif'; c.textAlign='center'; c.textBaseline='middle';
        c.fillStyle='#ffe3a0'; c.fillText(str,w*.5,h*.51,w*.98); return;
      }
      const width=measure(seq), k=Math.min(w*.97/Math.max(width,pad),h*.77);
      let x=(w-width*k)*.5; c.imageSmoothingQuality='high';
      for(const ch of seq){
        const adv=advance(ch);
        if(ch!==' '){
          const g=M.g[ch];
          c.drawImage(Count.bm[g[0]], x+(g[3]+(adv-g[2])*.5)*k, h*.495-.6872*k, g[1]*k, M.h*k);
        }
        x+=adv*k;
      }
    }};
  }
  function feed(p, count){
    const art=machine.cloneNode(); art.className='m-box'; p.appendChild(art);
    const cv=el('canvas','m-notes',p), c=cv.getContext('2d');
    const scale=count<32 ? .52 : Math.min(1,Math.max(.64,innerWidth/1500));
    cv.width=Math.round(1561*scale); cv.height=Math.round(1220*scale);
    c.setTransform(cv.width/1561,0,0,cv.height/1220,0,180*cv.height/1220);
    const lamp=el('i','m-lamp',p);
    const texY=()=>bill.naturalHeight*.069, texH=()=>bill.naturalHeight*.866;
    function note(x,y,w,h,rot){
      c.save(); c.translate(x,y); c.rotate(rot);
      c.drawImage(bill,0,texY(),bill.naturalWidth,texH(),-w/2,0,w,h); c.restore();
    }
    function pile(x,bottom,w,depth,thick,phase,front){
      if(thick<=0) return;
      const top=bottom-thick, l=x-w*.482,r=x+w*.482;
      c.fillStyle='#121726'; c.fillRect(l-4,top+depth*.6,r-l+8,thick+depth*.41+4);
      const g=c.createLinearGradient(l,0,r,0);
      g.addColorStop(0,'#707f77');g.addColorStop(.26,'#c8d5ae');g.addColorStop(.88,'#8a9c8c');g.addColorStop(1,'#495969');
      c.fillStyle=g;c.fillRect(l,top+depth*.7,r-l,thick+depth*.3);
      for(let i=0;i<thick;i+=5){
        c.fillStyle=i%4===0?'#253642':'#455967b9';
        const d=Math.sin(i*5.7)*8;
        c.fillRect(l+d,bottom+depth-i-1,w*.964-d*1.6,2.2);
        if(i%3===0){c.fillStyle='#eff0c48c'; c.fillRect(l+d,bottom+depth-i-4,w*.7,1.5);}
      }
      for(let i=2;i>=0;i--)note(x+Math.sin(i*23+phase)*5,top+i*3,w,depth,front?-.009+i*.006:0);
    }
    function sheet(t,landing,x){
      const strips=14, airborne=Math.sin(Math.PI*t);
      const z=clamp(t*1.6), back=clamp((t-.48)/.52);
      const pose=u=>{
        const q=u+z-1;
        const y=693 + (landing-693)*back*back + q*(90+46*airborne) - Math.sin(q*Math.PI)*airborne*22;
        const w=744+q*86+back*74;
        return [780+x*airborne-w/2,y,w];
      };
      c.save(); c.beginPath(); c.rect(250,693,1060,242); c.clip();
      for(let i=0;i<strips;i++){
        const [left,y,w]=pose(i/strips),n=pose((i+1)/strips);
        if(n[1]<693)continue;
        c.drawImage(bill,0,texY()+texH()*i/strips,bill.naturalWidth,texH()/strips+.2,left,y,w,Math.max(1,n[1]-y+1.7));
      }
      c.restore();
    }
    let last=-1,lastStack=-1;
    return (f,stack=f)=>{
      if(!bill.naturalWidth || !bill.complete)return;
      const reduced=!motion(), fill=reduced ? (f===1?1:0) : f;
      const pileFill=reduced?fill:clamp(stack);
      if(last===fill&&lastStack===pileFill)return;
      last=fill;lastStack=pileFill;
      c.clearRect(0,-180,1561,1220);
      const pass=fill*count, part=pass%1;
      const incoming=(1-fill)*162, received=pileFill*94;
      if(incoming>0) pile(780,53,640,107,incoming,Math.floor(pass),false);
      if(received>0) pile(780,802,892,91,received,Math.floor(pass)*.65,true);
      if(fill>0 && fill<1 && pileFill>0){
        for(const x of [409,889]){
          c.fillStyle='rgba(199,214,252,.19)';
          c.fillRect(x,605+part*87,260,6);
        }
        sheet(part,802-received,Math.sin(Math.floor(pass)*5.71)*19);
      }
      lamp.style.opacity=fill===1?'1':String(.24+.5*part);
    };
  }
  function meter(parent,number,to,count,flat){
    const box=el('div',flat?'m-cabinet m-flat':'m-cabinet',parent);
    const paper=flat ? ()=>{} : feed(box,count);
    const glass=el('div','m-glass',box); glass.appendChild(number); number.className='m-amount'; number.textContent='';
    const digits=display(number,to); let current=0, then=performance.now(), motor, landed=false;
    let fraction=0;
    const advance=(f,stack=f)=>{
      const now=performance.now();
      f=clamp(f);
      if(!flat && !landed && f<1 && f>fraction){
        if(!motor) motor=banknoteMotor();
        motor.speed(Math.min(22,Math.max(4,count*1000*(f-fraction)/Math.max(10,now-then))));
      }
      then=now; fraction=f; paper(f,stack);
    };
    const draw=value=>{
      current=Math.min(to,Math.max(current,Math.round(value)));
      digits.draw(current);
    };
    const resize=()=>{digits.resize();draw(current);};
    window.addEventListener('resize',resize); draw(0);advance(0);
    const halt=()=>{if(motor){motor.stop(stop()?'skip':undefined);motor=null;}};
    return {box,draw,advance,eject(){paper(fraction,0);},pause(){if(motor)motor.speed(0);},land(){
      landed=true; halt(); draw(to); advance(1); box.classList.add('m-paid');
    },close(){halt();window.removeEventListener('resize',resize);}};
  }
  function mini(to,band,free){
    const flat=band<2, root=el('div','m-mini'+(flat?' m-slim':'')+(band>=3?' m-large':''),document.body);
    root.id=free?'spinReceipt':'baseReceipt';
    const set=()=>{
      const r=$('well').getBoundingClientRect();
      const side=Math.min(r.width*(flat?.42:band===2?.59:.81),r.height*(flat?.64:1.13),innerWidth*.93);
      root.style.setProperty('--mw',Math.round(Math.max(Math.min(innerWidth*.78,148),side))+'px');
      root.style.left=(r.left+r.width*.5)+'px'; root.style.top=(r.top+r.height*(flat?.53:.51))+'px';
    };
    set(); window.addEventListener('resize',set);
    label(root,'m-spin-label',free?'FREE SPIN WIN':'SPIN WIN');
    const number=el('div');number.id=free?'spinAmount':'baseAmount';
    const m=meter(root,number,to,Math.ceil((band>=3?36:20)*[1,.65,.34][S.speed]),flat);
    if(!free){const draw=m.draw;m.draw=v=>{draw(v);m.advance(v/to);};}
    return {...m,close(){window.removeEventListener('resize',set);m.close();root.remove();}};
  }
  async function freeSpin(s,C){
    const to=C.M(s.pay), band=Bells.band(s.pay), pace=[1,.55,.25][S.speed], fast=S.speed===2;
    if(to<=0)return;
    trace('spinCount',{spin:s.spin,pay:s.pay,total:s.total});
    if(band>=3 && !FAST && !Time.ff){
      const before=S.win;
      await card({kind:'spin',cls:'tier',tap:false,top:'FREE SPIN WIN',count:{to,h:s.pay,bet:C.bet}});
      trace('spinCounterEnd',{spin:s.spin,before,after:S.win,pay:s.pay});
      return;
    }
    const m=mini(to,band,true);
    const ms=(band<3?[400,700,1800][band]:Math.min(6200,4100+Math.max(0,tierOf(s.pay)-1)*540))*pace;
    try{
      if(!stop()){
        Sfx.duck(ms/1000+.1,band?.24:.55);
        if(band>=2) Bells.bell(0); else Sfx.play('smallWin',{rate:band?1:.9});
        if(band>=3 && !fast) Sfx.tierSting(tierOf(s.pay),{gain:.7});
      }
      const q=moneyStep();
      await stagedRoll({from:0,to,ms,q:Count.step(to*Math.min(1,1200/ms),q),feed:m.advance,draw:m.draw,skip:stop});
      m.land();
      if(band>=2)Sfx.play('cashRegister');else if(band)Bells.bell(1);
      if(band>=3)Sfx.play('countEnd');
      pulse(m.box,1.06);
      await Bells.sit(fast?(band>=2?215:105):[250,380,1200,1750][band]*pace,stop);
    }finally{m.close();}
  }
  function pulse(e,k){
    if(!motion())return;
    e.animate([{scale:'1'},{scale:String(k),offset:.39},{scale:'.99',offset:.78},{scale:'1'}],{duration:300,easing:'ease-out'});
  }
function countPlan(tiers,rank,to,bet,speed,step,end){
  const pace=[1,.55,.35][speed],fast=speed===2;
  const lines=tiers.map(t=>Math.round(t.at*bet));
  const lengths=[1500,2000,2000,2250,2250,2750];
  const stages=[];
  let start=0;
  if(rank>0){
    for(let i=0;i<rank&&lines[i]<to;i++){
      const v=lines[i];
      if(v<=start)continue;
      stages.push({lo:start,hi:v,rank:i+1,span:lengths[i]});
      start=v;
    }
  }
  const k=stages.length,ceiling=lines[k]||Math.max(to,33333*bet);
  const part=Math.min(1,(to-start)/Math.max(1,ceiling-start));
  let finish=rank?125*Math.round(lengths[k]*Math.sqrt(part)/125):(end?1800:1450);
  if(to<=step)finish=250;
  if(stages.length&&(finish*pace<360||to-start<step*4)){
    const prev=stages.pop();start=prev.lo;finish+=prev.span;
  }
  stages.push({lo:start,hi:to,rank,span:Math.max(125,finish),final:true});
  if(fast){
    const last=stages.pop();
    const ms=Math.min(2140,(stages.reduce((t,s)=>t+s.span,0)+last.span)*pace);
    stages.length=0;
    stages.push({lo:0,hi:to,rank,span:ms/pace,final:true});
  }
  let duration=0,prior=0;
  for(const s of stages){
    const units=(s.hi-s.lo)/step;
    s.ms=Math.round(Math.min(s.span*pace,Math.max(280,units*42)));
    s.opening=!duration&&rank&&!fast&&s.ms>=620?250:0;
    s.t0=duration+s.opening;duration+=s.ms;s.ms-=s.opening;
    const avg=(s.hi-s.lo)/s.ms;
    s.entry=prior&&avg>0?Math.min(.96,prior/avg):.74;
    s.exit=s.final?.40:.72;
    prior=avg*s.exit;
  }
  return {stages,duration};
}
function tender(root,scene,box,title,bill,allowed) {
  let w,h,u,ratio,px,py,items=[],live=0,stopped=false,colour='#ffce62',rank=0,last=0,keep=0;
  const cv=el('canvas','rise-field',root),c=cv.getContext('2d'),veil=el('i','m-curtain',root);
  const paint=allowed&&!SymFx.reduced.matches;
  const size=()=>{
    w=innerWidth;h=innerHeight;u=Math.min(w,h);ratio=Math.min(devicePixelRatio||1,1.35);
    cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio);
    c.setTransform(ratio,0,0,ratio,0,0);
    const r=box.getBoundingClientRect();px=w*.5;py=r.top+r.height*.51;
  };
  if(paint){size();addEventListener('resize',size);}
  const coin=document.createElement('canvas');coin.width=96;coin.height=96;
  const g=coin.getContext('2d'),ramp=g.createLinearGradient(14,4,66,88);
  ['#ffed9d','#ffc542','#fff5a4','#d77712','#ffcf45'].forEach((k,i)=>ramp.addColorStop(i*.25,k));
  for(const [r,col] of [[47,'#652c0d'],[44,ramp],[37,'#9b4b0d'],[33,ramp]]){
    g.fillStyle=col;g.beginPath();g.arc(48,48,r,0,Math.PI*2);g.fill();
  }
  g.font='bold 62px Georgia';g.textAlign='center';g.fillStyle='#8a3f0a';g.fillText(STAKE.social?'★':'$',48,69);g.fillStyle='#fff7ac';g.fillText(STAKE.social?'★':'$',47,65);
  let key=0x1afe461;
  const random=()=>{key=(Math.imul(1664525,key)+1013904223)>>>0;return key/4294967296;};
  function particle(type,sign,top){
    const flare=type===0,ember=type===3,notes=type===2;
    const edge=Math.min(w*.385,box.clientWidth*(ember?.48:flare?.31:.36));
    const offset=(random()-.5)*(flare?.45:.17);
    const len=ember?1.7:notes?2.5:flare?.8+random()*.65:1.4+random()*.7;
    const a=sign*(flare?.05+random()*.6:notes?.13+random()*.25:.14+random()*.36);
    const x=px+sign*edge+offset*u;
    const y=top?py-box.clientHeight*.68:py+box.clientHeight*(ember?.4:.12);
    const k=type===3?.004+random()*.005:flare?.003+random()*.011:notes?.083+random()*.045:.026+random()*.038;
    return {x,y,age:0,type,len,spin:random()*6.283,rot:random()*6.283,vx:ember?(random()-.5)*.06:a,
      vy:ember?-.2-random()*.15:flare?-.54+random()*.85:-.52-random()*.6,
      gravity:ember?-.03:notes?.86:flare?.7:1.65,angle:(random()-.5)*(notes?6:11),
      k,ink:random()<.3?'#fff5c5':colour};
  }
  function frame(now){
    if(stopped||!paint)return;
    const dt=Math.min(.055,(now-(last||now))/1000);last=now;
    c.clearRect(0,0,w,h);
    if(rank>=3&&keep<now&&!root.classList.contains('m-done')){
      keep=now+(w<600?165:88);
      for(const s of [-1,1])items.push(particle(3,s,false));
    }
    for(const f of items){
      const t=f.age+=dt;
      if(t>f.len)continue;
      const x=f.x+u*f.vx*t, y=f.y+u*(f.vy*t+.5*f.gravity*t*t);
      if(y>h+110||x< -100||x>w+100){f.age=f.len;continue;}
      const k=f.k*u,spin=Math.cos(t*10+f.spin);
      c.save();c.translate(x,y);c.rotate(f.rot+t*f.angle);
      c.globalAlpha=Math.min(1,(1-t/f.len)*3);
      if(f.type===1){
        const width=k*Math.max(.16,Math.abs(spin));
        c.fillStyle='#9c520d';c.beginPath();c.ellipse(1,1,width/2+k*.043,k/2,0,0,Math.PI*2);c.fill();
        c.drawImage(coin,-width/2,-k/2,width,k);
      }else if(f.type===2&&bill.complete&&bill.naturalWidth){
        const depth=k*(.14+.26*Math.abs(Math.cos(t*5+f.spin)));
        for(let i=0;i<7;i++)c.drawImage(bill,i*bill.naturalWidth/7,0,bill.naturalWidth/7,bill.naturalHeight,
          (i/7-.5)*k,Math.sin(f.spin+t*8+i*.63)*k*.057-depth*.5,k/7+.5,depth);
      }else{
        c.fillStyle=f.ink;c.beginPath();
        c.moveTo(0,-k);c.lineTo(k*.22,-k*.22);c.lineTo(k*.76,0);c.lineTo(k*.22,k*.22);
        c.lineTo(0,k);c.lineTo(-k*.22,k*.22);c.lineTo(-k*.76,0);c.lineTo(-k*.22,-k*.22);c.fill();
      }
      c.restore();
    }
    items=items.filter(f=>f.age<f.len).slice(-142);
    live=items.length||rank>=3&&!root.classList.contains('m-done')?requestAnimationFrame(frame):0;
  }
  function burst(n,kind){
    if(!paint)return;
    const top=kind==='tier', coins=kind==='land'?16:top?6+n*2:9+n, count=top?19+n*9:11;
    const fraction=w<520?.67:1;
    for(let i=0;i<count*fraction;i++)items.push(particle(0,(i%2?1:-1),top));
    for(let i=0;i<coins*fraction;i++)items.push(particle(1,(i%2?1:-1),false));
    for(let i=0;i<(top?2+n:kind==='land'?6:2);i++)items.push(particle(2,(i%2?1:-1),false));
    if(!live){last=0;live=requestAnimationFrame(frame);}
  }
  function animate(e,frames,duration){
    if(!paint||!e)return;
    return e.animate(frames,{duration,easing:'ease-out'});
  }
  function flash(strength){animate(veil,[{opacity:strength},{opacity:0}],360);}
  const digits=box.querySelector('.m-digits');
  function pulse(scale){
    animate(digits,[{scale:'1'},{scale:String(scale),offset:.16},{scale:'.988',offset:.68},{scale:'1'}],335);
  }
  function sweep(){
    if(!paint)return;
    box.classList.remove('shine');void box.offsetWidth;box.classList.add('shine');
  }
  return {
    open(){
      animate(box,[{scale:'.52',opacity:.3},{scale:'1.05',opacity:1,offset:.69},{scale:'1',opacity:1}],430);
    },
    lift(ms){
      const zoom=Math.min(1.35,innerWidth*.99/box.clientWidth,innerHeight*.92/box.clientHeight);
      animate(box,[{scale:'1',rotate:'0deg'},{scale:String(zoom),rotate:'2.3deg',offset:.66,easing:'ease-in'},{scale:'1',rotate:'0deg'}],ms);
      animate(title,[{scale:'1',opacity:1},{scale:'1.12',opacity:0,offset:.75},{opacity:0}],ms);
    },
    tier(n){
      rank=n;colour=getComputedStyle(root).getPropertyValue('--shine').trim();
      if(!paint)return;
      const titleZoom=Math.min(1.52,innerWidth*.97/(title.firstElementChild?.offsetWidth||innerWidth*.85));
      animate(title,[{opacity:.15,scale:String(titleZoom)},{opacity:1,scale:'.94',offset:.61},{scale:'1.04',offset:.79},{scale:'1'}],345);
      if(n>1){
        const p=Math.min(10,3+n)*(w<520?.55:1);
        animate(scene,[{translate:'0 0'},{translate:p+'px -'+p+'px'},{translate:-p+'px '+p+'px'},
          {translate:p*.6+'px -2px'},{translate:'-1px 1px'},{translate:'0 0'}],395);
        animate(box,[{scale:'1.085'},{scale:'.98',offset:.52},{scale:'1'}],368);flash(.55);
      }
      sweep();burst(n,'tier');
    },
    jump(){pulse(1.16);flash(.24);burst(rank,'jump');},
    finish(){pulse(1.19);flash(.45);sweep();burst(rank,'land');},
    close(){stopped=true;cancelAnimationFrame(live);removeEventListener('resize',size);cv.remove();veil.remove();}
  };
}
function trayFlight(scene,box,fast){
  const cv=el('canvas','m-ejection',scene), c=cv.getContext('2d');
  let sheets=[],frame=0,unit=0,half=0,top=0,pending,shock;
  function size(){
    const width=cv.clientWidth,height=cv.clientHeight;
    const d=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1340000/Math.max(1,width*height)));
    cv.width=Math.max(1,Math.round(width*d));cv.height=Math.max(1,Math.round(height*d));
    unit=box.offsetWidth;half=width/2;top=box.offsetTop;
    c.setTransform(d,0,0,d,half,top);
  }
  size();window.addEventListener('resize',size);
  let seed=0x15d101;
  const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  function draw(f,t){
    const open=1-Math.exp(-9*t),peel=1-Math.exp(-14*t);
    const x=f.sign*(t*f.vx+open*.04)+f.dx;
    const w=.568+open*(f.width-.568)+.07*Math.sin(open*Math.PI);
    if(Math.abs(x)>half/unit+w*.6)return;
    const roll=f.sign*(t*f.turn+.09*Math.sin(t*13+f.phase)*peel);
    const tilt=.245+f.tumble*t+.24*Math.sin(t*9+f.phase)*peel;
    const depth=w*(.028+.341*Math.abs(Math.sin(tilt)));
    const bend=w*.068*peel;
    let y=f.y+f.vy*t+.5*f.gravity*t*t;
    const radius=(w*Math.abs(Math.sin(roll))+depth*Math.abs(Math.cos(roll)))*.5+bend;
    y=Math.max(y,.348+radius-2.1*Math.max(0,Math.abs(x)-.36-w*.48));
    c.save();c.translate(x*unit,y*unit);c.rotate(roll);
    c.globalAlpha=clamp((f.life-t)*4.3);
    if(Math.sin(tilt)<0)c.scale(1,-1);
    const n=10,sw=bill.naturalWidth/n,dx=w*unit/n,h=depth*unit;
    const curl=i=>bend*unit*Math.sin(i*.53+f.phase-t*13);
    let a=curl(0);
    for(let i=0;i<n;i++){
      const b=curl(i+1);
      c.save();c.translate((i-n/2)*dx,a);c.transform(1,(b-a)/dx,0,1,0,0);
      c.drawImage(bill,i*sw,bill.naturalHeight*.069,sw,bill.naturalHeight*.866,0,-h/2,dx+.65,h);
      c.restore();a=b;
    }
    c.restore();
  }
  function paint(now){
    frame=0;
    c.clearRect(-half-1,-top-1,half*2+2,cv.height+top+1);
    if(!motion()||stop()||!bill.complete||!bill.naturalWidth||!unit){sheets=[];return;}
    sheets=sheets.filter(f=>(now-f.birth)*.001*f.speed<f.life);
    for(const f of sheets)draw(f,Math.max(0,(now-f.birth)*.001*f.speed));
    if(sheets.length)frame=requestAnimationFrame(paint);
  }
  function release(n,final){
    pending?.cancel();shock?.cancel();
    shock=box.animate([
      {translate:'0 2%',transform:'scale(1.016,.948)',offset:0},
      {translate:'0 3.1%',transform:'scale(1.037,.887)',offset:.11,easing:'ease-out'},
      {translate:'0 -3.2%',transform:'scale(.982,1.046)',offset:.37,easing:'ease-in-out'},
      {translate:'0 1.2%',transform:'scale(1.009,.978)',offset:.64,easing:'ease-out'},
      {translate:'0 -.42%',transform:'scale(.997,1.006)',offset:.81},
      {translate:'0 0',transform:'none'}
    ],fast?205:360);
    const stamp=performance.now(),small=half/unit<.75;
    const pairs=fast?3:Math.min(small?5:7,3+Math.max(1,n)+(final?1:0));
    for(let i=0;i<pairs;i++)for(const sign of [-1,1]){
      const lane=i/(pairs-1);
      sheets.push({
        sign,birth:stamp+i*8+rand()*6,speed:fast?1.6:1,life:.88+rand()*.25,
        y:.54-lane*.055,dx:(rand()-.5)*.025,
        width:.39-.18*lane+rand()*.035,vx:(.65+.71*lane+rand()*.21)*(small?.77:1.09),
        vy:.3-lane*1.26+rand()*.18,gravity:1.64+rand()*.62,
        phase:rand()*6.28,turn:(.95+rand()*2.8)*(i%2?1:-1),
        tumble:6+rand()*6.5
      });
    }
    if(!frame)paint(stamp);
    return pairs*2;
  }
  return {
    prepare(ms){
      if(ms<55)return;
      pending?.cancel();shock?.cancel();
      pending=box.animate([
        {translate:'0 0',offset:0,easing:'cubic-bezier(.19,.75,.23,1)'},
        {translate:'0 -10.5%',offset:.64,easing:'cubic-bezier(.63,0,.94,.55)'},
        {translate:'0 2%',offset:1}
      ],{duration:ms,fill:'forwards'});
    },
    release,
    close(){
      pending?.cancel();shock?.cancel();cancelAnimationFrame(frame);
      window.removeEventListener('resize',size);cv.remove();sheets=[];
    }
  };
}
  const TIERS=CFG.TIERS.map(([at,name])=>({at,name}));
  async function card(o){ bill=ticket();
    const root=$('card'),num=$('cardPay'),origin=num.parentNode;
    const end=/^end/.test(o.kind),spin=o.kind==='spin',dry=o.cls.includes('dry');
    const {to,h,bet}=o.count,tiers=dry?0:tierOf(h),fast=S.speed===2;
    const timed=!o.tap||Auto.left>0||TIMED(),pace=[1,.55,.35][S.speed];
    const step=moneyStep(),reduced=!motion();
    const {stages,duration}=countPlan(TIERS,tiers,to,bet,S.speed,step,end);
    let tier=0,skipped=false,last=0;
    const skip=()=>skipped||Time.slam||Time.ff;
    root.className=(end?'end':'tier')+' full cashShow rise'+(dry?' dry':'');
    root.dataset.kind=o.kind;delete root.dataset.tier;root.hidden=false;Card.shownAt=performance.now();
    Time.slam=false;tapResolve=()=>{window.__SC.slam();};
    const scene=el('div','m-scene',root);
    const caption=spin?'FREE SPIN WIN':end?(o.top==='TOTAL WIN'?'ROUND COMPLETE':o.top):o.top||'BIG WIN';
    const kicker=label(scene,'m-kicker',caption);
    const title=el('div','m-title',scene);
    const word=t=>{
      t=paintText(t); title.innerHTML=Gold.html(t.toUpperCase())||esc(t);
      const gd=title.firstElementChild;
      if(gd)gd.style.fontSize='min(calc(var(--mw) * .136),calc(var(--mw) * '+(1.095/+gd.dataset.w)+'),'+(85/+gd.dataset.w)+'vw)';
    };
    word(dry?'PAYOUT':end?'TOTAL WIN':'BIG WIN');
    Gold.clear(num);Count.release(num);
    const m=meter(scene,num,to,Math.max(14,Math.round(duration*.009)),false);
    const footer=el('div','m-info',scene);
    if(o.sub)for(const part of o.sub.split(/\s{2,}/))label(footer,'m-stat',part);
    if(o.price>bet&&!spin)label(el('div','m-result',scene),'m-cost','COST  '+fmtMoney(o.price));
    if(!timed)label(scene,'m-continue',o.btn||'TAP TO CONTINUE');
    trace('card',{kind:o.kind,name:o.name});
    const show=tender(root,scene,m.box,title,bill,!dry&&!fast&&tiers>0);
    const sound=Sfx.rise({dry,fast,tiers});
    const tray=!dry&&!reduced&&to>0?trayFlight(scene,m.box,fast):null;
    function discharge(final){
      if(!tray||skip())return;
      m.eject();
      const bills=tray.release(tier,final);
      sound.slam();
      trace('traySlam',{kind:o.kind,tier,value:final?to:last,final,bills});
    }
    function reveal(n,quiet=false){
      if(n<=tier||n>tiers)return;
      tier=n;root.dataset.tier=n;word(TIERS[n-1].name);
      if(end)kicker.textContent=(o.top==='TOTAL WIN'?'':o.top+'   ·   ')+'TOTAL WIN';
      if(!quiet){sound.tier(n);show.tier(n);}
      trace('tier',{tier:n,name:TIERS[n-1].name,kind:o.kind,quiet});
    }
    const put=(v,speed)=>{
      const d=Math.max(last,Math.min(to-step,Math.floor(v/step)*step));
      if(d>last){m.draw(d);last=d;sound.tick(speed);}
    };
    const frame=()=>new Promise(requestAnimationFrame);
    try{
      show.open();
      if(tiers)reveal(fast?tiers:1);
      const start=performance.now();
      for(const a of stages){
        if(skip())break;
        const endTime=a.t0+a.ms;
        if(a.opening){
          while(!skip()){
            const t=performance.now()-start;
            if(t>=a.opening)break;
            m.advance(t/duration,Math.min(.01,t/duration));
            await frame();
          }
        }
        const lift=Math.min(a.ms*.29,230*pace);
        let winding=false;
        while(!skip()){
          const t=performance.now()-start;
          if(t>=endTime)break;
          const {progress:p,speed}=countCurve((t-a.t0)/a.ms,a.entry,a.exit);
          put(a.lo+(a.hi-a.lo)*p,speed);
          m.advance((a.t0+p*a.ms)/duration,tray?(a.opening?.01+.99*p:p):undefined);
          if(!winding&&endTime-t<=lift){
            winding=true;
            const remaining=Math.max(1,endTime-t);
            tray?.prepare(remaining);
            if(a.rank>tier)show.lift(remaining);
          }
          await frame();
        }
        if(skip()||a.final)break;
        m.draw(a.hi);last=a.hi;
        m.advance(endTime/duration,1);
        if(a.rank>tier)reveal(a.rank);
        discharge(false);
        if(!dry){sound.jump();show.jump();}
        trace('counterMark',{value:last,tier,kind:o.kind,ms:Math.round(performance.now()-start)});
        await frame();
      }
      if(tiers>tier)reveal(tiers,skip());
      const jumped=skip();
      m.land();root.classList.add('m-done');
      if(!jumped)discharge(true);
      sound.land(jumped);
      if(!jumped)show.finish();
      if(!spin&&S.win!==to){S.win=to;UI.draw();}
      trace('counterLand',{kind:o.kind,to,skipped:jumped,tier,ms:Math.round(performance.now()-start)});
      if(!jumped)await Bells.sit(Math.round((tiers?2000:1350)*pace),skip);
      tapResolve=null;
      if(!spin)await holdOrTap(o.ms||spd().card*(o.tap?1.6:1),timed);
      if(o.cover)await o.cover();
      root.classList.add('out');if(!reduced)await sleep(190);
    }finally{
      tray?.close();show.close();sound.close();m.close();tapResolve=null;
      num.textContent='';num.className='';delete num.dataset.value;origin.appendChild(num);
      scene.remove();root.hidden=true;root.className='';beatStart(250);
    }
  }
  return {card,freeSpin,mini};
})();
async function showCard(o) {
  if (Time.ff) return;
  if (o.count && !FAST && /^(end|tier)/.test(o.kind)) return Cash.card(o);
  const card = $('card');
  $('card').style.removeProperty('--lootk'); for (const id of ['cardTop', 'cardName', 'cardSub']) $(id).style.fontSize = ''; cardTop(''); cardName(''); $('cardName').classList.remove('slam'); $('cardArt').innerHTML = o.art || ''; $('cardArt').hidden = !o.art;
  $('cardPayRow').hidden = o.pay == null && !o.count; { const l = $('cardPayLab'), g = o.payGold && Gold.html(o.payLab); l.classList.toggle('blk', !!g); delete l.dataset.pk; if (g) l.innerHTML = g; else l.textContent = o.payLab || ''; } Gold.clear($('cardPay')); $('cardPay').textContent = ''; $('cardPay').classList.remove('pop');
  Gold.clear($('cardSub')); $('cardSub').textContent = o.sub || ''; $('cardSub').hidden = !o.sub; if (o.subGold && o.sub) Gold.set($('cardSub'), o.sub, { room: cardRoom(), k: .8, min: 13, plain: o.sub });     $('cardNote').textContent = o.note || ''; $('cardNote').hidden = !o.note; $('cardNote').classList.toggle('np', !!(o.notePlate && o.note && Gold.M));
  const timed = !o.tap || Auto.left > 0 || TIMED();
  { const cb = $('cardBtn'), txt = timed ? '' : (o.btn || 'TAP TO CONTINUE'); Gold.clear(cb); cb.textContent = txt; cb.hidden = timed; cb.classList.toggle('tag9', !timed && Gold.ok(txt)); if (!timed && Gold.ok(txt)) { cb.innerHTML = Gold.html(txt); cb.classList.add('has-lt', 'has-gd'); } }
  card.dataset.pace = S.speed;
  $('cardLoot').innerHTML = ''; card.className = (o.cls || '') + (/^(intro|end|tier|vault|bait|resume)/.test(o.kind || '') ? ' full' : ''); card.dataset.kind = o.kind || ''; delete card.dataset.tier; card.hidden = false; Card.shownAt = performance.now(); cardTop(o.top, o); cardName(o.name); if (o.title && titleOk(o.title)) { const n = $('cardName'); n.innerHTML = titleHtml(o.title, true); n.classList.add('has-lt', 'has-ttl'); n.dataset.ttl = o.title; } if (o.pay != null) cardPay(o.pay); endScale(o); lootFit('snap'); trace('card', { kind: o.kind, name: o.name });
  Time.slam = false; if (o.sound) Sfx.play(o.sound); if (o.loot) cardLoot(o.loot);
  if (card.classList.contains('star') && !o.pre) Star.place();
  cardPlace();
  if (o.pre) { Card.pre = true; try { await o.pre(card); } finally { Card.pre = false; Time.slam = false; } }
  if (o.count) { await tierCount(o); lootSoon(); }
  await holdOrTap(o.ms || spd().card * (o.tap ? 1.6 : 1), timed);
  if (o.cover) await o.cover();
  const starred = card.classList.contains('star') && o.kind !== 'max';
  card.classList.add('out'); if (!FAST) await sleep(200); card.hidden = true; card.className = ''; if (starred) Star.clear();
  beatStart(250);
}
const Card = { pre: false, shownAt: 0 };
function callGlasses(L) { let i = 0; for (const [r, h] of L.cells) { const g = Board.glasses.get(cellKey(r, h)); if (g && g.value > 1) { Board.callGlass(r, h); Sfx.play('glassCall', { note: i++ }); } } }
const MAN_SMALL_H = 500, MAN_BIG_H = CFG.TIERS[2][0] * 100, MAN_HUGE_H = CFG.TIERS[3][0] * 100;
const MAN_ONE_HUGE_H = 10000;
const manReact = (h, one) => { const n = h >= MAN_HUGE_H || (one && h >= MAN_ONE_HUGE_H) ? 'win_huge' : h >= MAN_BIG_H ? 'win_big' : h >= MAN_SMALL_H ? 'win_small' : one && h > 0 ? 'win_tiny' : ''; if (n) setMascotState(n, MASCOT.HOLD[n]); };
const lineBase = L => L.pay / (L.mult || 1);
const lineOrder = (a, b) => b.pay - a.pay || lineBase(b) - lineBase(a) || a.line - b.line;
function lineBeat(n, sp) {
  const many = n > 6;
  if (n === 1) return Math.round(sp.hold * .6);
  if (S.speed) return Math.round((many ? 170 : 260) / (S.speed === 2 ? 3.2 : 2.2));
  return Math.round((many ? 240 : 380) * (S.inBonus && V5 ? BONUS_PACE.each : 1));
}
async function showWin(s, C, defer = false) {
  defer = defer && !FAST && !Time.ff;
  const sp = spd(), loud = s.pay >= LOUD_H, total = C.M(s.total);
  if (s.lines.length && !Time.ff) {
    $('roWin').classList.add('hit');
    const count = s.lines.length, start = S.win;
    const each = defer ? Math.min(lineBeat(count, sp), (S.speed === 2 ? 140 : S.speed ? 265 : 430) / count) : lineBeat(count, sp);
    const motion = !FAST && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const walk = !FAST && !Time.slam && s.kind !== 'max';
    const band = Bells.band(s.pay), banded = !defer && walk && !(V5 && (s.kind === 'takeover' || s.kind === 'link')) && band < 3 && s.kind !== 'max' && !Time.ff;
    const staged = banded ? Bells.baseCount(start, total, band, s.lines.length ? Bells.lineCells(s.lines) : null, s.kind === 'base' && !S.inBonus && !start) : null;
    if (walk) {
      let paid = 0, i = 0;
      for (const L of s.lines.slice().sort(lineOrder)) {
        if (Time.slam) break;
        const tk = s.ticker, boosted = tk && tk.symbol === L.symbol && tk.mult > 1 && L.mult === tk.mult;
        const lead = boosted ? Math.min(240, Math.round(each * .6)) : 0;
        Board.highlight([L], loud, motion ? Math.min(560, each + lead) : 0, motion && lead);
        callGlasses(L);
        Sfx.play('symbolPop');
        if (count > 1) Sfx.play(L.pay >= 200 ? 'lineWinM' : 'lineWin', { note: Math.min(i, 7) });
        else Sfx.play(lineCue(s.pay));
        if (boosted) {
          const base = C.M(lineBase(L)), exact = base > 0 && base % moneyStep() === 0 && base * tk.mult === C.M(L.pay);
          Board.amount(L, (exact ? fmtMoney(base) + ' ' : '') + 'x' + tk.mult, motion ? lead * .65 : 0);
          await wait(lead);
          if (Time.slam) break;
        }
        if (count > 1) Board.amount(L, fmtMoney(C.M(L.pay)), 0);
        paid += L.pay;
        i++;
        const to = i === count ? total : Math.min(total, start + C.M(paid));
        if (!banded && !defer) await countWin(to, each * WINCFG.barShare, { quiet: count > 1 });
        if (Time.slam) break;
        await wait(each * (banded || defer ? 1 : 1 - WINCFG.barShare));
      }
    }
    if (staged) await staged;
    if (walk && count === 1 && !Time.slam) Board.clearAmount();
    else Board.highlight(s.lines, loud, motion && !Time.slam ? Math.min(sp.hold, 440) : 0);
    if (!walk) Sfx.play('symbolPop');
    if (!walk || count > 1) Sfx.play(lineCue(s.pay));
    if (loud && motion && !Time.slam) Board.shake();
    manReact(s.pay, true);
    if (!defer && S.win !== total) await countWin(total, s.kind === 'max' && !Time.slam ? sp.hold * .6 : 0);
    if (!defer && !Time.slam) await wait(sp.hold * (s.kind === 'max' ? .4 : .46));
  } else if (!defer && total !== S.win) { S.win = total; UI.draw(); }
  if (s.lines.reduce((a, l) => a + l.pay, 0) !== s.rawPay) mismatch('lines do not add up to rawPay', { kind: s.kind, spin: s.spin });
}
function reelSounds(ticker) {
  let risers = [], lit = 0; const stopRiser = upTo => { risers = risers.filter(x => { if (upTo == null || x.r <= upTo) { x.stop(); return false; } return true; }); };
  return { stopRiser: () => stopRiser(),
    onSlow: (r, n) => { risers.push({ r, stop: Sfx.play('riser', { dur: (spd().antic * (1 + .3 * (n - 1)) + spd().bounce) / 1000, note: n * 2 }) }); if (r === R - 1) Sfx.play('heart'); trace('anticipation', { reel: r, nth: n }); },
    onStop: (r, before, after, slammed) => {
      stopRiser(slammed ? null : r); if (slammed) return; Sfx.play('reelStop', { rate: 1.06 - r * .04, gain: after > before ? .46 : 1 });
      for (let h = 0; h < H; h++) { const e = Board.at(r, h), s = +e.dataset.s;
        if (s === SCAT && after > before) { SymFx.burst(...SymFx.cell(r, h), 5, 'gold', .7); SymFx.win(r, h, SCAT, false); }
        if (ticker && Ticker.tag(ticker, r, h, true)) Sfx.play('lineWin', { note: lit++, gain: .7 }); }
    } };
}
async function baseStep(s, C, round) {
  if (Board.glasses.size) Board.resetFx();
  const sp = spd(), tk = s.ticker, big = !!tk && tk.mult >= 50, snd = reelSounds(tk);
  Board.unmark('miss'); if(!Time.slam) Sfx.play('spin'); const stopReels = Time.slam ? ()=>{} : reelSound(); Ticker.run(); Room.spin();
  const spun = Board.spin(s.grid, sp, { hold: tk ? sp.tick * (big ? 1.7 : 1) : 0, scat: round.mode === 'BAILOUT' ? 'every' : round.mode === 'BULL' ? null : 'three', onSlow: (r, n) => { Room.hold(); snd.onSlow(r, n); }, onStop: snd.onStop });
  spun.then(stopReels, stopReels);
  if (tk) await Ticker.slowStop(tk, sp, big);
  await spun; snd.stopRiser();
  if (s.glasses && s.glasses.length) await baseGlasses(s);
  if (!tk) Ticker.idle();
  else {
    for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) Ticker.tag(tk, r, h, false);
  }
  const scats = Board.count(SCAT), tkWon = !!tk && s.lines.some(l => l.symbol === tk.symbol);
  if (s.kind === 'trigger' || scats >= 3) { beatStart(250); setMascotState('bonus_trigger', MASCOT.HOLD.bonus_trigger); Board.mark(SCAT, 'pulse').forEach(([r, h]) => SymFx.win(r, h, SCAT, true)); if (!FAST) for (let i = 0; i < scats; i++) setTimeout(() => Sfx.play('scatter3', { rate: 1 + i * .06 }), i * 90);
    if (V5 && s.kind === 'trigger' && !tkWon && !s.bought) Ticker.flash(`${s.buttons || scats} SCATTERS`, 'gold');
    await wait(sp.beat * (1.6 + (V5 ? Math.max(0, scats - 3) * .25 : 0))); }
  else if (scats === 2 && round.mode !== 'BAILOUT') {
    Board.mark(SCAT, 'miss'); Sfx.play('nearMiss', { gain: .6 }); trace('nearMiss', 'buttons');
    await wait(sp.beat * .7);
  }
  if (tk && !tkWon && s.kind !== 'max' && !(V5 && s.kind === 'trigger' && !s.bought)  ) { Ticker.miss(tk); Board.mark(tk.symbol, 'miss'); Sfx.play('nearMiss'); trace('nearMiss', 'ticker ' + symName(tk.symbol) + ' x' + tk.mult); await wait(sp.beat * 1.1); }
  const tier = s.pay >= LOUD_H && s.kind !== 'max', price0 = (MODE[round.mode] || {}).cost || 1;
  if (!s.total) { S.dead = (S.dead || 0) + 1; Room.dead(!tk && $('ticker').className === '', S.dead); if (price0 === 1 && Mascot.fidget(Math.min(1, .2 + .2 * S.dead))) trace('deadStir', S.dead); } else { S.dead = 0; Room.won(); }
  if (tkWon && s.kind !== 'max') Ticker.paid(tk, s.lines.filter(l => l.symbol === tk.symbol).reduce((a, l) => a + l.pay, 0));
  const price = (MODE[round.mode] || {}).cost || 1, dry = price > 1 && !round.ev.bonus && s.total < price * 100;
  await showWin(s, C, tier);
  if (tier) { $('well').classList.add('counting');
    await showCard({ kind: 'tier', cls: 'tier star' + (dry ? ' dry' : ''), price: Math.round(price*C.bet), top: dry ? `PAID ON A ${fmtPlain(price)}x BUY` : tkWon ? `${symName(tk.symbol)} x${tk.mult}` : 'BIG WIN', gold: !dry, count: { to: C.M(s.total), h: dry ? 0 : s.total, bet: C.bet }, tap: !round.ev.bonus, ms: sp.card * .8 });
    $('well').classList.remove('counting'); }
}
async function retrigger(n, sp, note) { Bells.event({ n: 14 }); Sfx.play('airHorn', { gain: .7 }); Board.mark(SCAT, 'pulse'); Board.banner(`+${n} SPINS`, 'gold'); Sfx.play('tier2'); if (!FAST && !Time.ff) { Board.shake(); SymFx.burst(Board.cw * 2.5, Board.ch * 2, 26, 'gold', 1.2); } Bonus.set({ note }); await wait(sp.beat * 2.6); Board.banner(null); }
async function rocksBonus(steps, C) {
  const HEAD = !!(GAME.cal.rocks.nat.open && GAME.cal.rocks.nat.open.p >= 1);
  let last = null, of = steps.length ? steps[0].of - (steps[0].retrigger ? GAME.cal.rocks.nat.retSpins : 0) : 0, melted = [], i = 0;
  for (const s of steps) {
    C.gate(1 + i); const sp = spd(), snd = reelSounds(null); beatStart(); last = s; Board.clearWins(); $('roWin').classList.remove('hit');
    if (JSON.stringify(melted) !== JSON.stringify(s.carried)) mismatch('glasses carried', { spin: s.spin });
    Board.setGlasses(s.carried);
    Bonus.set({ lab1: s.extra ? 'EXTRA SPIN' : 'SPIN', val1: s.extra ? String(s.spin) : `${s.spin} OF ${Math.max(of, s.spin)}`, total: C.M(s.total - s.pay), lab3: 'GLASSES', val3: String(s.carried.length), glasses: s.carried, note: s.extra ? 'The round keeps spinning until it has paid its price back.' : '' });
    const opener = i === 0 && s.spin === 1 && s.rich === undefined && HEAD && s.landed.length ? s.landed[0] : null, have0 = [];
    if (opener) {
      have0.push({ reel: opener.reel, row: opener.row, value: opener.value, ice: GAME.cal.rocks.nat.ice }); trace('rocksHeadStart', opener);
      Board.banner('HEAD START', 'gold'); Bonus.set({ note: 'A spun-in round opens with one whisky glass on the board.' }); await wait(sp.beat * 1.5); Board.banner(null);
      Board.setGlasses(have0); Sfx.play('glassLand', { rate: opener.value >= 25 ? .8 : 1 });
      if (!Time.ff && !FAST) { setTimeout(() => SymFx.burst(...SymFx.cell(opener.reel, opener.row), opener.value >= 25 ? 26 : 14, 'ice', 1.1), 240); if (opener.value >= 25) Board.shake(); }
      Bonus.set({ val3: '1', glasses: have0, note: opener.value > 1 ? `Head start: an x${opener.value} glass on ${GAME.cal.rocks.nat.ice} ice cubes.` : `Head start: a plain glass on ${GAME.cal.rocks.nat.ice} ice cubes.` }); await wait(sp.beat * 2.4);
    }
    beatStart(); { const stopReels = reelSound(); try { await Board.spin(s.grid, sp, { scat: 'three', onSlow: snd.onSlow, onStop: snd.onStop }); } finally { stopReels(); } } snd.stopRiser(); beatStart();
    if (s.landed.length > have0.length) {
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
    C.done(1 + i++); if (!s.lines.length && !s.glasses.length) await wait(sp.beat * .7);
    if (s.total >= CAP_H) break;
    melted = s.glasses.map(g => Object.assign({}, g, { ice: g.ice - 1 })).filter(g => g.ice > 0);
    if (s.glasses.length) { const lastCube = melted.some(g => g.ice === 1), gone = melted.length < s.glasses.length;
      Board.clearWins(); Board.setGlasses(melted); Sfx.play(lastCube ? 'lastIce' : 'iceMelt');
      Bonus.set({ val3: String(melted.length), glasses: melted, note: gone ? 'A glass ran out of ice and is cleared.' : lastCube ? 'One ice cube melts in every glass. A glass is on its last cube.' : 'One ice cube melts in every glass.' }); await wait(sp.beat * (lastCube ? 1.7 : 1.2)); }
  }
  return last;
}
async function takeoverBonus(steps, C) {
  let last = null, struck = steps.length && steps[0].opened ? steps[0].opened : 0, of = steps.length ? steps[0].of - (steps[0].retrigger ? GAME.cal.takeover.retSpins : 0) : 0, glasses = [], i = 0;
  Bonus.strikes(struck);
  for (const s of steps) {
    C.gate(1 + i); const sp = spd(), snd = reelSounds(null), show = !Time.ff && !FAST; beatStart(); last = s; Board.clearWins(); $('roWin').classList.remove('hit');
    Bonus.set({ lab1: s.extra ? 'EXTRA SPIN' : 'SPIN', val1: s.extra ? String(s.spin) : `${s.spin} OF ${Math.max(of, s.spin)}`, total: C.M(s.total - s.pay), lab3: 'STRUCK', val3: `${struck} OF 7`, note: s.extra ? 'The round keeps spinning until it has paid its price back.' : '' });
    { const stopReels = reelSound(); try { await Board.spin(s.landedGrid || s.grid, sp, { scat: 'three', onSlow: snd.onSlow, onStop: snd.onStop }); } finally { stopReels(); } } snd.stopRiser(); beatStart();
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
    if (s.deals && s.deals.length) for (const d of s.deals) {
      glasses = glasses.concat([{ reel: d.reel, row: d.row, value: d.value }]); Board.banner('SEALED DEAL', 'seal'); Sfx.play('stamp'); Sfx.play('tier1', { rate: 1.2, gain: .8 }); if (show) Board.shake('shakebig');
      await wait(sp.beat * .9); Board.setGlasses(glasses); Sfx.play('glassLand', { rate: .8 }); if (show) SymFx.burst(...SymFx.cell(d.reel, d.row), 26, 'gold', 1.2);
      Bonus.set({ note: `Sealed deal: an x${d.value} glass that stays for the rest of the bonus.` }); await wait(sp.beat * 1.8); Board.banner(null);
    }
    if (s.glasses) { glasses = s.glasses.map(g => ({ reel: g.reel, row: g.row, value: g.value })); Board.setGlasses(glasses); }
    C.spins++; if (s.pay > C.best) C.best = s.pay;
    beatStart(); Bonus.set({ total: C.M(s.total) }); await showWin(s, C);
    C.done(1 + i++); if (!s.lines.length && !s.contracts) await wait(sp.beat * .7);
    if (s.total >= CAP_H) break;
  }
  return last;
}
async function compoundBonus(steps, C) {
  const start = steps[0]; let last = start, lives = start.lives, i = 1; const sp0 = spd();
  C.gate(1); Board.clearWins(); Board.hold = true; Board.setCheques(start.cheques); if (!Time.ff && !FAST) start.cheques.forEach((c, j) => setTimeout(() => Sfx.play('chequeLand'), j * 70));
  const biggest = list => list.reduce((m, c) => Math.max(m, c.amount * c.mult), 0), topRung = list => list.reduce((m, c) => Math.max(m, LADDER.indexOf(c.mult)), 0);
  const show = (s, note) => Bonus.set({ lab1: 'LIVES', val1: String(lives), lives, total: C.M(s.total), lab3: 'CHEQUES', val3: `${s.cheques.length} OF ${R * H}`, note, rung: topRung(s.cheques) });
  S.win = C.M(start.total); UI.draw(); show(start, 'The Penthouse buttons turn into the first cheques.'); await wait(sp0.beat * 2.2); C.done(1);
  for (const s of steps.slice(1)) {
    C.gate(1 + i); const sp = spd(), empty = R * H - last.cheques.length, tense = empty <= 4 || lives === 1, fx = !Time.ff && !FAST; beatStart();
    $('well').classList.add('respin'); $('well').classList.toggle('tension', tense && fx); let stopR = null; if (tense) { Sfx.play('heart'); stopR = Sfx.play('riser', { dur: sp.beat * 1.5 / 1000, note: 4 }); }
    const lastLife = lives === 1; $('well').classList.toggle('lastlife', lastLife);
    if (lastLife && fx) { Ticker.flash('LAST LIFE', 'red'); await wait(sp.beat * 2.4); } else await wait(sp.beat * .5);
    { const taken = new Set(last.cheques.map(c => cellKey(c.reel, c.row))), cells = [];
      for (let h = 0; h < H; h++) for (let r = 0; r < R; r++) if (!taken.has(cellKey(r, h))) cells.push({ reel: r, row: h, land: s.landed.some(c => c.reel === r && c.row === h) ? s.cheques.find(c => c.reel === r && c.row === h) : null });
      if (cells.filter(c => c.land).length !== s.landed.length) mismatch('a landed form has no place', { respin: s.respin });
      const stopReels = reelSound(); let spin;
      try { spin = await Board.spinForms(cells, { lastLife, seed: (s.total | 0) + s.respin * 7919 + cells.length * 31, table: GAME.cal.compound[C.mode === 'BAILOUT' ? 'bailout' : 'std'],    
        onLand: c => { if (fx) { Sfx.play('chequeLand'); SymFx.burst(...SymFx.cell(c.reel, c.row), 8, 'gold', .8); } },
        onBait: (c, kind, hit) => { Sfx.play('formTease', { note: kind === 'gold' || kind === 'diamond' ? 14 : kind === 'bronze' ? 11 : 8 }); trace('formTease', { reel: c.reel, row: c.row, kind, hit }); } }); }    
      finally { stopReels(); }
      trace('formsSpin', { respin: s.respin, cells: cells.length, landed: s.landed.length, baits: spin.baits, flashHit: spin.flashHit || 0, flashMiss: spin.flashMiss || 0, flashes: spin.flashes || [], lands: cells.filter(c => c.land).map(c => ({ reel: c.reel, row: c.row, amount: c.land.amount })), lastLife }); }
    beatStart();
    if (stopR) stopR(); $('well').classList.remove('respin', 'tension', 'lastlife'); if (lastLife) Ticker.label(BONUS_NAMES[3]);
    const lost = s.lives < lives && !s.landed.length, ups = last.cheques.length; last = s; lives = s.lives; Board.setCheques(s.cheques, true); Board.clearForms();
    if (fx) { const n = Math.min(ups, 10), top = topRung(s.cheques); for (let j = 0; j < n; j++) setTimeout(() => Sfx.play('rung', { note: Math.max(0, Math.min(14, top - n + j + 2)) }), j * 55); }
    C.spins++; C.best = Math.max(C.best, biggest(s.cheques));
    const news = (text, cls) => { Ticker.flash(text, cls); const w = $('well'); w.classList.remove('edge-red', 'edge-gold'); void w.offsetWidth; w.classList.add('edge-' + cls); };
    if (s.full) { news('FULL BOARD', 'gold'); Sfx.play('tier4'); if (fx) Board.shake('shakebig'); } else if (lost) { news(s.lives ? 'LIFE LOST' : 'OUT OF LIVES', 'red'); Sfx.play('lifeLost'); }
    show(s, s.full ? 'A full board.' : s.landed.length ? `${s.landed.length === 1 ? 'A new cheque lands' : s.landed.length + ' new cheques land'}. Lives back to ${s.lives}. Every older cheque climbs one rung.` : `No new cheque: one life lost. Every cheque climbs one rung.`);
    await countWin(C.M(s.total), sp.beat);
    if (!s.full) { const sum = Math.min(CAP_H, s.cheques.reduce((a, c) => a + c.amount * c.mult, 0) + C.start); if (sum !== s.total) mismatch('cheques do not add up', { respin: s.respin, sum, total: s.total }); }
    await wait(sp.beat * (s.full || lost ? 1.8 : 1)); if (s.full || lost) { Ticker.label(BONUS_NAMES[3]); $('well').classList.remove('edge-red', 'edge-gold'); } C.done(1 + i++);
  }
  beatStart();
  if (!Time.ff && !FAST && last.cheques.length && !last.full) {
    const sp = spd(), list = last.cheques.slice().sort((a, b) => a.amount * a.mult - b.amount * b.mult), gap = Math.max(40, Math.min(170, sp.beat * 4.5 / list.length));
    Bonus.set({ note: 'The forms are cashed.' }); Ticker.flash('CASHING IN', 'gold');
    for (let j = 0; j < list.length; j++) { const c = list[j], e = document.querySelector(`#fx > .chq[data-reel="${c.reel}"][data-row="${c.row}"]`); if (e) { const old = e.querySelector('.fs s'); if (old) old.remove(); e.classList.add('tally'); }
      Sfx.play('rung', { note: Math.min(14, 2 + Math.round(12 * j / Math.max(1, list.length - 1))) }); await wait(gap); }    
    await wait(sp.beat * 2); Ticker.label(BONUS_NAMES[3]);
  }
  return last;
}
const ENVELOPE = '<div class="env"><i class="env-back"></i><div class="env-letter"><span></span></div><i class="env-front"></i><i class="env-flap"></i><i class="env-seal"></i></div>';
const bonusArt = t => BONUS_ART[t] === 'cheque' ? '<i class="mini-chq"><u>x250</u></i>' : BONUS_ART[t] === WILD ? glassHtml(3)   : symImg(BONUS_ART[t]);
async function envelopeReveal(card, t, inner) {
  card.querySelector('.env-letter span').innerHTML = inner || bonusArt(t); if (FAST) { card.classList.add('opened', 'named'); return; }
  const sp = spd(), stop = Sfx.play('riser', { dur: sp.beat * 3.4 / 1000, note: 3 });
  card.classList.add('shaking'); await wait(sp.beat * 3.2); stop(); Sfx.play('envelope'); card.classList.remove('shaking'); card.classList.add('opened'); await wait(sp.beat * 1.4);
  Sfx.play('bonusTrigger'); CardFx.burst(30); card.classList.add('named'); trace('envelope', V5 ? 'tier ' + t : BONUS_NAMES[t]);
}
const SPOT = { DIM: .84, BACK: 1.5, YES_CLIP: 'win_huge', NO_CLIP: 'brick_react',
  MAN: { CX: .6, CY: .3, RX: .4, RY: .5 },
  T: [{ in: 140, moves: [360, 360, 340], snap: 280, hold: 140, yes: 620, no: 820 }, { in: 80, moves: [210, 210, 200], snap: 170, hold: 80, yes: 380, no: 480 }, { in: 0, moves: [], snap: 180, hold: 40, yes: 200, no: 240 }],
  WORDS: { yes: 'BAILOUT APPROVED', max: 'PAID IN FULL' }, SHORT: { yes: 'APPROVED', max: 'PAID IN FULL' },
  PATH: { land: [[.86, .16], 'logo'], port: [[.3, .74], 'logo'] } };
const Spot = {
  el: null,
  plan() { const m = $('man').getBoundingClientRect(), M = SPOT.MAN, rx = Math.min(m.width * M.RX, innerWidth * .45), ry = Math.min(m.height * M.RY, innerHeight * .45), mid = id => { const r = $(id).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    const inside = ([x, y]) => [Math.max(rx, Math.min(innerWidth - rx, x)), Math.max(ry, Math.min(innerHeight - ry, y))];
    const pts = [mid('well')].concat(SPOT.PATH[Layout.port ? 'port' : 'land'].map(p => p === 'logo' ? mid('logo') : [p[0] * innerWidth, p[1] * innerHeight]), [[m.left + m.width * M.CX, m.top + m.height * M.CY]]).map(inside);
    return { rx, ry, pts, far: Math.hypot(innerWidth, innerHeight) / Math.min(rx, ry) }; },
  make(P) { Spot.clear(); const e = Spot.el = el('div', '', document.body); e.id = 'spot'; e.innerHTML = '<i></i><b></b><em></em>'; Spot.P = P;
    e.style.setProperty('--rx', P.rx + 'px'); e.style.setProperty('--ry', P.ry + 'px'); return e; },
  draw(x, y, k, a) { const P = Spot.P; Spot.el.firstChild.style.background = `radial-gradient(ellipse ${Math.max(.5, P.rx * k).toFixed(1)}px ${Math.max(.5, P.ry * k).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px, rgba(4,6,18,0) 0, rgba(4,6,18,0) calc(100% - 1.5px), rgba(4,6,18,${(SPOT.DIM * a).toFixed(3)}) 100%)`; Spot.now = [x, y, k, a]; },
  clear() { if (Spot.el) { Spot.el.remove(); Spot.el = null; } },
  async tween(ms, fn) { let t = 0, last = performance.now(); while (t < ms && !Time.slam) { await new Promise(r => requestAnimationFrame(r)); const now = performance.now(); t += now - last; last = now; fn(Math.min(1, t / ms)); } fn(1); },
  back: t => { const c = SPOT.BACK, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; },
  ease: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
};
async function bailoutSpot(outcome, cover) {
  const ok = outcome !== 'no', words = SPOT.WORDS[outcome], clip = ok ? SPOT.YES_CLIP : SPOT.NO_CLIP, t0 = performance.now();
  const react = () => { setMascotState(clip, MASCOT.HOLD[clip]); Ticker.flash(words, ok ? 'gold' : 'red', SPOT.SHORT[outcome]); };
  if (FAST || Time.ff) { react(); if (cover) await cover(); trace('spot', { outcome, clip, words, ms: 0, shown: false }); return; }
  const T = SPOT.T[S.speed] || SPOT.T[0], P = Spot.plan(), e = Spot.make(P), man = P.pts[P.pts.length - 1], move = (a, b, f) => t => Spot.draw(a[0] + (b[0] - a[0]) * f(t), a[1] + (b[1] - a[1]) * f(t), 1, 1);
  e.dataset.outcome = ''; beatStart(); const roll = Sfx.play('bailout'), plan = T.in + T.moves.reduce((a, b) => a + b, 0) + T.snap + T.hold;
  trace('spotStart', { speed: S.speed, plan, path: P.pts.map(p => p.map(Math.round)), rx: Math.round(P.rx), ry: Math.round(P.ry) });
  let at = T.moves.length ? P.pts[0] : man; Spot.draw(at[0], at[1], 1, T.in ? 0 : 1);
  if (T.in) await Spot.tween(T.in, t => Spot.draw(at[0], at[1], 1, t));
  for (let i = 0; i < T.moves.length; i++) { const to = P.pts[Math.min(i + 1, P.pts.length - 2)]; await Spot.tween(T.moves[i], move(at, to, Spot.back)); at = to; }
  await Spot.tween(T.snap, move(at, man, Spot.ease)); const skipped = Time.slam; Spot.draw(man[0], man[1], 1, 1); beatStart();
  e.classList.add('on'); const landed = performance.now() - t0; trace('spotLand', { ms: Math.round(landed), skipped, x: Math.round(man[0]), y: Math.round(man[1]) });
  await wait(T.hold);
  if (S.speed > 0 || skipped) roll(); e.lastChild.textContent = SPOT.SHORT[outcome]; if (ok && Gold.M) Spot.free(e, SPOT.SHORT[outcome]); else if (Gold.M) { e.lastChild.className = 'plate9 ' + (ok ? 'yes' : 'no'); e.lastChild.innerHTML = outcome === 'max' ? Gold.html(SPOT.SHORT.max) : `<span class="ttlw"><span class="lt-t">${SPOT.SHORT[outcome]}</span><img alt="" width="${ART[ok ? 'ovYes' : 'ovNo'].w}" height="${ART[ok ? 'ovYes' : 'ovNo'].h}" src="${artUrl(ok ? 'ovYes' : 'ovNo')}"></span>`; } if (!ok || !Gold.M) Spot.words(e, P, man);   e.dataset.outcome = ok ? 'yes' : 'no'; react(); Sfx.play(ok ? (outcome === 'max' ? 'vault' : 'bonusTrigger') : 'brick');
  trace('spotResult', { outcome, clip, words, ms: Math.round(performance.now() - t0) }); if (ok) Bells.bailoutYes();
  if (ok) {
    await Spot.tween(T.yes * .5, t => Spot.draw(man[0], man[1], 1 + .2 * Spot.back(t), 1));
    if (cover) await cover();    
    await Spot.tween(T.yes * .5, t => Spot.draw(man[0], man[1], 1.2 + (P.far - 1.2) * t * t, 1 - .6 * t)); }
  else { await wait(T.no * .42); await Spot.tween(T.no * .36, t => Spot.draw(man[0], man[1], 1 - t * t, 1));
    await wait(T.no * .1); await Spot.tween(T.no * .12, t => Spot.draw(man[0], man[1], 0, 1 - t)); }
  Spot.clear(); beatStart(); trace('spot', { outcome, clip, words, ms: Math.round(performance.now() - t0), landed: Math.round(landed), skipped, shown: true });
}
Spot.free = function (e, text) { const w = e.lastChild, wr = $('well').getBoundingClientRect(); w.className = 'free'; w.textContent = ''; w.style.fontSize = (wr.height / H * 1.1 / .8).toFixed(1) + 'px'; const sp = el('span', 'bn-w', w); Gold.set(sp, text, { k: .8, room: wr.width * .88, plain: text });
  const r = w.getBoundingClientRect(); w.style.left = (wr.left + wr.width / 2 - r.width / 2).toFixed(1) + 'px'; w.style.top = (wr.top + wr.height / 2 - r.height / 2).toFixed(1) + 'px'; };
Spot.words = function (e, P, man) { const w = e.lastChild, r = w.getBoundingClientRect(), below = man[1] + P.ry + 8 + r.height <= innerHeight - 4, y = below ? man[1] + P.ry + 8 : Math.max(4, man[1] - P.ry - 8 - r.height);
  w.style.left = Math.max(4, Math.min(innerWidth - r.width - 4, man[0] - r.width / 2)) + 'px'; w.style.top = y + 'px';
  const ring = e.children[1]; ring.style.left = man[0] - P.rx + 'px'; ring.style.top = man[1] - P.ry + 'px'; };
async function playRound(round, from) {
  const ev = round.ev, steps = ev.steps, s0 = steps[0], bet = round.amount, M = h => Math.round(h * bet / 100);
  from = Math.max(0, Math.min(steps.length - 1, from | 0)); if (!ev.bonus) from = 0;
  const C = { M, bet, spins: 0, best: 0, start: s0.total || 0, from, mode: round.mode,
    gate(i) { if (Time.ff && i >= from) { Time.ff = false; trace('resumedAt', i); } },
    done(i) { S.step = i + 1; if (!STAKE.replay && !Time.ff && round.active && ev.bonus && Server.event) Server.event(String(i + 1)).catch(e => trace('eventFailed', e.code || String(e))); } };
  Board.money = h => fmtMoney(M(h));
  Time.slam = !!Time.slam && from===0; Time.guard = 0; Time.ff = from > 0; S.step = 0; S.win = 0; $('roWin').classList.remove('hit'); Board.clearWins(); Board.resetFx(); SymFx.clear(); Bonus.hide(); UI.draw();
  setMascotState('idle'); trace('round', { mode: round.mode, branch: ev.branch, bonus: ev.bonus, steps: steps.length, from });
  const bail = round.mode === 'BAILOUT', blind = round.mode === 'BLIND';
  if (Time.ff) { Board.show(s0.grid); Ticker.idle(); } else { await baseStep(s0, C, round); C.done(0); }
  let last = s0;
  if (V5 && !ev.bonus && steps.length > 1 && steps[1].kind === 'road') last = await roadRespins(steps.slice(1), C, s0);
  const maxCard = note => maxMoment(note, M(CAP_H));
  if (s0.kind === 'max') {
    if (bail) await bailoutSpot('max');
    await maxCard('The executive wakes. A full board and the Ticker on ' + symName(0) + ' x250.');
  } else if (s0.kind === 'bait') {
    trace('bailoutMiss', {});
  } else if (ev.bonus) {
    const t = ev.bonus, name = V5 ? tierName(ev.tier || (steps[0] && steps[0].tier) || 1) : BONUS_NAMES[t], rest = steps.slice(1);
    const dress = () => { Ticker.label(name); Bonus.show(t, name); Board.clearWins(); Board.unmark('miss'); if (t === 3) { Board.hold = true; Board.drawFx(); } };
    Auto.stop(); S.inBonus = true; UI.draw();
    if (V5 && !bail && from === 0) await Bells.trigger(ev.tier || (steps[0] && steps[0].tier) || 1);
    Sfx.music(t === 3 ? 'musicCompound' : 'musicBonus');
    if (V5) last = await v5Bonus(round, C, from, dress);
    else if (from > 0) { dress(); Time.ff = false; await showCard({ kind: 'resume', cls: 'intro', top: 'YOUR ROUND GOES ON', name, art: `<span class="c-big">${bonusArt(t)}</span>`, note: 'This bonus was open when the game closed. It picks up where it was.', tap: true }); Time.ff = true; }
    else {
      if (bail) await bailoutSpot('yes', async () => dress());
      else await showCard({ kind: 'intro' + t, cls: 'intro star' + (blind ? ' blind' : ''), top: blind ? 'BLIND TRUST OPENS' : bail ? 'BAILOUT APPROVED' : `${t + 2} PENTHOUSE BUTTONS`, name, note: BONUS_NOTE[t], sub: 'WINS UP TO ' + fmtX(GAME.cap), tap: true, btn: 'TAP TO START',
        art: blind ? ENVELOPE : `<span class="c-ph">${symImg(SCAT).repeat(t + 2)}</span><span class="c-big">${bonusArt(t)}</span>`, sound: blind ? null : 'bonusTrigger', burst: blind ? 0 : 24,
        pre: blind ? c => { Star.place(); return envelopeReveal(c, t); } : null, cover: async () => dress() });
    }
    if (!V5) last = t === 1 ? await rocksBonus(rest, C) : t === 2 ? await takeoverBonus(rest, C) : await compoundBonus(rest, C);
    Time.ff = false; Time.slam = false;
    if (!last) { last = s0; mismatch('a bonus with no steps', {}); }
    if (last.total >= CAP_H) await maxCard(t === 3 && last.full ? 'A full board of cheques.' : 'The round stops the moment it reaches the max win.');
    else if (!(((MODE[round.mode] || {}).cost || 1) > 1 && last.total < MODE[round.mode].cost * 100)) manReact(last.total);
    const sub = C.floor ? `ROUND ${fmtMoney(M(C.floor.round))}   ${V5CFG.FLOOR.name.toUpperCase()} ${fmtMoney(M(C.floor.pay))}`   : t === 3 ? `RESPINS ${C.spins}   BIGGEST CHEQUE ${fmtMoney(M(C.best))}` : `SPINS ${C.spins}   BEST SPIN ${fmtMoney(M(C.best))}`;
    const price = (MODE[round.mode] || {}).cost || 1, dry = price > 1 && last.total < price * 100; if (dry) trace('dryEnd', { mode: round.mode, price, totalX: last.total / 100 });
    const alreadyCounted = V5 && last.total > 0 && steps.some(s => s.pay === last.total && s.kind !== V5CFG.FLOOR.kind);
    const zero = !last.total; if (zero) trace('zeroEnd', { mode: round.mode });
    const tier5 = V5 ? ev.tier || (steps[0] && steps[0].tier) || 0 : 0, tt = titleOk(tier5) ? tier5 : 0, full5 = tt ? tierName(tt).toUpperCase() : '';
    await showCard({ kind: 'end' + t, cls: 'end star' + (dry ? ' dry' : ''),     top: zero ? 'NO WIN' : tt ? full5 : bail ? 'BANK BAILOUT' : 'TOTAL WIN', gold: true, name: zero || !(tt || bail) ? name : '', payLab: (tt || bail) && !zero ? 'TOTAL WIN' : '', payGold: true, subGold: !!C.floor && !zero, tap: true, sub: zero ? '' : alreadyCounted && price > 1 ? sub + '   COST ' + fmtMoney(Math.round(price * bet)) : sub, note: zero ? 'The market was closed. This round won nothing.' : '', sound: zero ? 'lifeLost' : alreadyCounted || last.total >= LOUD_H ? null : 'tier1',
      price: Math.round(price*bet), count: zero || alreadyCounted || last.total >= CAP_H ? null : { to: M(last.total), h: dry ? 0 : last.total  , bet }, pay: zero ? null : M(last.total),
      cover: async () => { Board.clearWins(); Board.resetFx(); SymFx.clear(); Bonus.hide(); Ticker.idle(); S.inBonus = false; Sfx.music('musicBase'); UI.draw(); } });
    if (!dry && last.total < CAP_H) setMascotState('bonus_end', MASCOT.HOLD.bonus_end + Mascot.left());
  }
  Time.slam = false; Time.ff = false;
  const shownH = last.total, shown = M(shownH);
  if (round.finalH != null && round.finalH !== shownH) mismatch('finalWin', { shownH, finalH: round.finalH });
  if (round.payout !== shown) mismatch('payout', { shown, payout: round.payout });
  S.win = round.payout; UI.draw();
  { const price = (MODE[round.mode] || {}).cost || 1; if (price > 1 && !ARMABLE.has(round.mode) && shownH < price * 100) setMascotState('brick_react', MASCOT.HOLD.brick_react); }
  S.last = { mode: round.mode, betID: round.betID, shownH, finalH: round.finalH, shown, payout: round.payout, spins: C.spins, bestH: C.best, branch: ev.branch, bonus: ev.bonus, from };
  return S.last;
}
const glassSet = list => list.map(g => g.reel + ',' + g.row + ',' + g.value).sort().join(' ');
const shownGlasses = () => glassSet([...Board.glasses.values()]);
const glassNext = v => { const i = LADDER.indexOf(v); return i < 0 || i + 1 >= LADDER.length ? v : LADDER[i + 1]; };
async function baseGlasses(s) {
  const list = s.glasses.map(g => ({ reel: g.reel, row: g.row, value: g.value, held: true, gold: true }));
  for (const g of list) if (!s.grid[g.reel] || s.grid[g.reel][g.row] !== WILD) mismatch('a glass on a cell that is not a whisky', { reel: g.reel, row: g.row });
  Board.setGlasses(list); if (shownGlasses() !== glassSet(list)) mismatch('glasses shown differ from the book', { kind: s.kind }); trace('baseGlasses', list);
  if (!Time.ff && !FAST) { Sfx.play('glassLand', { rate: .9 }); Ticker.flash(list.length > 1 ? 'GOLD GLASSES' : 'GOLD GLASS X' + list[0].value, 'gold'); await wait(spd().beat * 1.3); }
}
async function roadRespins(steps, C, s0) {
  const goldAt = new Set((s0.glasses || []).map(b => b.reel + ',' + b.row));
  const roadTotal = steps[steps.length-1].total;
  const roadOnly = !s0.total && roadTotal >= LOUD_H && steps.some(s => s.pay === roadTotal);
  const B = V5CFG.ROAD_BEAT; let last = s0, n = 0; trace('road', { respins: steps.length });
  if (!Time.ff) {
    beatStart(); Board.clearWins();
    const first = steps[0].glasses.map(g => { const own = (s0.glasses || []).find(b => b.reel === g.reel && b.row === g.row); return { reel: g.reel, row: g.row, value: own ? own.value : 1, held: true, gold: !!own }; }), had = Board.glasses.size;
    if (first.length > had) { Board.setGlasses(first); Sfx.play('glassLand', { rate: .9 }); }
    Ticker.flash(V5CFG.ROAD.toUpperCase(), 'gold', 'THE ROAD'); Sfx.play('tier1');
    Board.banner(V5CFG.ROAD.toUpperCase(), 'gold'); await wait(spd().beat * B.held); Board.banner(null);
  }
  for (const s of steps) {
    const sp = spd(), snd = reelSounds(null); beatStart(); Board.clearWins(); $('roWin').classList.remove('hit'); n++;
    for (const g of Board.glasses.values()) { const n = s.glasses.find(x => x.reel === g.reel && x.row === g.row); if (!n || n.value !== glassNext(g.value)) mismatch('a held glass did not climb one rung', { respin: s.respin, reel: g.reel, row: g.row, was: g.value, book: n ? n.value : null }); }
    Board.setGlasses(s.glasses.map(g => ({ reel: g.reel, row: g.row, value: g.value, held: true, gold: goldAt.has(g.reel + ',' + g.row) })));
    if (s.glasses.some(g => g.value > 1)) { Sfx.play('rung', { note: 4 + n * 2 }); for (const g of s.glasses) Board.callGlass(g.reel, g.row); }
    Ticker.flash(`RESPIN ${s.respin} OF ${s.of}`, 'gold'); await wait(sp.beat * B.step);
    { const stop = reelSound(); try { await Board.spin(s.grid, sp, { onStop: snd.onStop }); } finally { stop(); } } beatStart();
    if (s.held.length > s.glasses.length) { Board.setGlasses(s.held.map(g => ({ reel: g.reel, row: g.row, value: g.value, held: true, gold: goldAt.has(g.reel + ',' + g.row) }))); Sfx.play('glassLand'); await wait(sp.beat * .6); }
    if (shownGlasses() !== glassSet(s.held)) mismatch('glasses shown differ from the book', { respin: s.respin });
    await showWin(s, C, roadOnly); last = s; if (s.pay > C.best) C.best = s.pay;
    if (!s.lines.length && s.held.length === s.glasses.length) { Ticker.flash('LAST ORDERS', 'red'); await wait(sp.beat * B.dead); }
  }
  Ticker.idle(); await wait(spd().beat * B.dead); Board.resetFx();
  if (!Time.ff && last.total >= LOUD_H && last.total > s0.total) { $('well').classList.add('counting');
    await showCard({ kind: 'tier', cls: 'tier star', top: V5CFG.ROAD.toUpperCase(), count: { to: C.M(last.total), h: last.total, bet: C.bet }, tap: true, ms: spd().card * .8 }); $('well').classList.remove('counting'); }
  return last;
}
const romanOf = t => (V5CFG.TIERS[t] || {}).roman || String(t);
const tierName = t => (V5CFG.TIERS[t] || {}).name || V5CFG.NAME;
const pctTxt = p => (p * 100).toFixed(p < .1 ? 1 : 0).replace(/\.0$/, '') + '%';
const inkX = () => '<svg class="x5" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="M14,18 C38,40 62,62 88,84"/><path pathLength="1" d="M86,14 C62,40 40,62 12,86"/></svg>';
const stripHtml = open => `<span class="t5strip">${V5CFG.STRIKE_ORDER.concat([0]).map((s, i) => `<i class="${i < open ? 'x' : ''}${s === 0 ? ' top' : ''}">${symImg(s)}${i < open ? inkX() : ''}</i>`).join('')}</span>`;
const tierNote = T => {
  const names = V5CFG.STRIKE_ORDER.slice(0, T.open).map(s => symName(s)), spins = T.spins;
  const tail = 'A contract strikes the cheapest symbol left: every copy leaves, the cells refill, and the refill can bring another contract.';
  const least = T.least, fl = least ? ` This round always pays at least ${fmtPlain(least)}x your bet.` : '';
  if (T.t === 4) { const left = [0].concat(V5CFG.STRIKE_ORDER.slice(T.open).reverse()).map(s => symName(s)); return `Opens with only ${left.join(' and ')} left. When only ${symName(0)} is left, every contract is a sealed deal: a sticky whisky glass with a multiplier. ${spins} free spins.${fl}`; }
  if (!T.open) return `${spins} free spins with every symbol in play. ${tail}${fl}`;
  return `Opens with ${names.slice(0, -1).join(', ')} and ${names[names.length - 1]} already struck${T.open >= 4 ? `. ${symName(3)} is still in play` : ''}. ${spins} free spins. ${tail}${fl}`;
};
const introArt = (T, n, spins) => `<span class="t5art in5art"><span class="c-ph">${symImg(SCAT).repeat(n || T.buttons)}</span><span class="fs5">${Gold.html(spins + ' FREE SPINS') || esc(spins + ' FREE SPINS')}</span>${stripHtml(T.open)}</span>`;
const introNote = T => { const names = V5CFG.STRIKE_ORDER.slice(0, T.open).map(s => symName(s)), fl = T.least ? ` Pays at least ${fmtPlain(T.least)}x your bet.` : ''; return (T.open ? `${names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0]} already struck.` : 'Every symbol in play.') + ' Each contract strikes the cheapest symbol left.' + fl; };
const tierArt = (T, n) => `<span class="t5art"><span class="c-ph">${symImg(SCAT).repeat(n || T.buttons)}</span>${stripHtml(T.open)}</span>`;
const voteHtml = v => `<div class="vote5" style="--n:${v.odds.filter(p => p > 0).length}">${v.odds.map((p, i) => !p ? '' : `<div class="v-row" data-t="${i + 1}"><span class="v-name">${titleOk(i + 1) ? titleHtml(i + 1) : esc(tierName(i + 1).toUpperCase())}</span><span class="v-bar"><i style="--p:${p}"></i></span><b class="v-pct">${pctTxt(p)}</b><u class="v-stamp">CARRIED</u></div>`).join('')}</div>`;
async function voteReveal(card, v) {
  const B = V5CFG.VOTE_BEAT, sp = spd(); trace('vote', { odds: v.odds, tier: v.tier });
  if (FAST) { card.classList.add('filled', 'carried'); card.querySelector(`.v-row[data-t="${v.tier}"]`).classList.add('won'); return; }
  await wait(60); card.classList.add('filled'); const stop = Sfx.play('riser', { dur: sp.beat * B.fill / 1000, note: 2 }); await wait(sp.beat * B.fill); stop(); await wait(sp.beat * B.hold);
  card.classList.add('carried'); const won = card.querySelector(`.v-row[data-t="${v.tier}"]`); won.classList.add('won'); Sfx.play('stamp');
  await wait(sp.beat * B.carry);
}
async function v5Bonus(round, C, from, dress) {
  const ev = round.ev, steps = ev.steps, s0 = steps[0], tier = ev.tier || s0.tier || 1, bought = !!s0.bought, T = tierInfo(tier, bought), name = V5CFG.NAME, bail = round.mode === 'BAILOUT';
  const n = s0.buttons || T.buttons, v = s0.vote, lifted = !!v && v.tier > v.from, of0 = steps[1] && steps[1].of ? steps[1].of - (steps[1].retrigger ? V5M.round.retSpins : 0) : T.spins;
  trace('trigger5', { buttons: n, tier, bought, vote: v ? { from: v.from, tier: v.tier } : null });
  const full = tierName(tier).toUpperCase();
  if (from > 0) { dress(); Bonus.tierTag(tier); Time.ff = false; await showCard({ kind: 'resume', cls: 'intro tier5', top: 'YOUR ROUND GOES ON', name: full, art: tierArt(T, n), note: 'This bonus was open when the game closed. It picks up where it was.', tap: true }); Time.ff = true; }
  else {
    if (bail) await bailoutSpot('yes', async () => { dress(); Bonus.tierTag(tier); strikes5(T.open); readouts5({ lab1: 'SPIN', val1: `0 OF ${of0}`, lab3: 'STRUCK', val3: `${T.open} OF 7`, note: `${of0} free spins.${T.least ? ` Pays at least ${fmtPlain(T.least)}x.` : ''}` }); });
    else {
      if (v) await showCard({ kind: 'introVote', cls: 'intro votec', top: `${n} SCATTERS`, name: 'THE BOARD VOTES', art: voteHtml(v), note: 'Each bar is its true chance.', tap: false, ms: spd().card * .4, sound: 'bonusTrigger', pre: c => voteReveal(c, v) });    
      dress(); Bonus.tierTag(tier);
      strikes5(T.open); readouts5({ lab1: 'SPIN', val1: `0 OF ${of0}`, lab3: 'STRUCK', val3: `${T.open} OF 7`, note: '' });
      await showCard({ kind: 'intro2', cls: 'intro star in5', top: bought ? 'BOUGHT' : lifted ? `${n} SCATTERS, UPGRADED TO` : `${n} SCATTERS`, name: full, title: tier, note: introNote(T), sub: 'WINS UP TO ' + fmtX(GAME.cap), tap: true, btn: 'TAP TO START', ms: spd().card * 1.2,
        art: introArt(T, n, of0), sound: v ? null : 'bonusTrigger' });
    }
  }
  return takeover5Bonus(steps.slice(1), C, T);
}
function tickReadout5(e) {
  if (!e || Time.ff || Time.slam || FAST || S.speed > 1 || SymFx.reduced.matches) return;
  e.animate([
    { transform: 'translateY(-9%) scale(.93)', opacity: .64 },
    { transform: 'translateY(3%) scale(1,.96)', opacity: 1, offset: .6 },
    { transform: 'none', opacity: 1 }
  ], { duration: S.speed ? 125 : 245, easing: 'ease-out', id: 'readout-step' });
}
function readouts5(o) {
  const slots = [];
  if (o.val1 != null) slots.push($('bbVal1'));
  if (o.val3 != null) slots.push($('bbVal3'));
  if (o.total != null) slots.push($('bbTotal'));
  const old = slots.map(e => e.textContent);
  Bonus.set(o);
  slots.forEach((e, i) => { if (e.textContent !== old[i]) tickReadout5(e); });
}
function strikes5(struck, just) {
  const order = [0, 1, 2, 3, 4, 5, 6, 7], next = struck < 7 ? 7 - struck : -1;
  $('bbList').innerHTML = order.map(s => { const out = s >= 8 - struck; return `<span class="k k5${out ? ' out' : ''}${s === just ? ' just' : ''}${s === next ? ' next' : ''}${s === 0 ? ' top' : ''}" data-s="${s}"><img alt="" src="${artUrl('sym' + s)}"><em>${esc(symName(s))}</em>${s === 0 ? '<b class="keep">NEVER STRUCK</b>' : out ? `<b>OUT</b>${inkStroke(s)}` : s === next ? '<b class="nx">NEXT</b>' : ''}</span>`; }).join('');
  if (just != null) tickReadout5($('bbList').querySelector('.k5.next img'));
  Board.left = order.filter(s => s < 8 - struck);
  $('bonusBox').dataset.struck = struck; $('bbList').style.setProperty('--ink-ms', (S.speed === 1 ? 170 : 300) + 'ms');
}
const sxLayer = () => $('sx') || (() => { const d = el('div', '', $('well')); d.id = 'sx'; return d; })();
const sxAt = (cls, r, h, html) => { const e = el('div', cls, sxLayer()); e.style.cssText = `left:${r * Board.cw}px;top:${h * Board.ch}px;width:${Board.cw}px;height:${Board.ch}px;font-size:${Board.ch * .135}px`; e.innerHTML = html || ''; return e; };
const sxClear = () => { const l = $('sx'); if (l) l.innerHTML = ''; };
Board.refill = function (grid) {
  for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (Board.grid[r][h] !== grid[r][h]) { const e = SymFx.dress(Board.symEl(grid[r][h]), r, h); e.classList.add('dropin'); e.style.animationDelay = ((H - 1 - h) * 45 + r * 25) + 'ms'; Board.reels[r].strip.replaceChild(e, Board.at(r, h)); }
  Board.grid = grid; Board.syncUnder();
};
async function floorStep(s, C, prev) {
  const F = V5CFG.FLOOR, f = F.f, sp = spd(), pay = s[f.pay], total = s[f.total], least = s[f.floor], own = s[f.round], before = prev ? prev.total : total - pay, show = !Time.ff && !FAST;
  if (before + pay !== total) mismatch('the floor step does not add up', { before, pay, total });
  trace('floor', { tier: s.tier, least, round: own, pay, total }); C.floor = { round: own, pay, least };
  beatStart(); Board.clearWins(); sxClear(); $('roWin').classList.remove('hit');
  readouts5({ total: C.M(before), note: `Round ${fmtMoney(C.M(own))}. Pays ${fmtPlain(least / 100)}x at least.` }); Ticker.flash(`ROUND ${fmtMoney(C.M(own))}`, 'gold', 'THE ROUND');
  await wait(sp.beat * F.beat.say);
  Board.banner(F.name.toUpperCase(), 'seal'); Sfx.play('stamp'); if (show) Board.shake();
  Ticker.flash(`${F.name.toUpperCase()} +${fmtMoney(C.M(pay))}`, 'gold', F.name.toUpperCase()); S.win = C.M(total); UI.draw(); $('roWin').classList.add('hit'); Sfx.play('tier1');
  readouts5({ total: C.M(total), note: `${F.name} +${fmtMoney(C.M(pay))}` });
  await wait(sp.beat * F.beat.pay); Board.banner(null);
  return Object.assign({}, prev || {}, s, { lines: [], links: [] });
}
async function takeover5Bonus(steps, C, T) {
  const K = V5CFG.STRIKE; let last = null, struck = steps.length && steps[0].struckBefore != null ? steps[0].struckBefore : T.open, glasses = [], i = 0, of = steps.length && steps[0].of ? steps[0].of : V5CFG.SPINS;
  if (steps.length && steps[0].retrigger) of -= (V5M && V5M.round && V5M.round.retSpins) || V5CFG.RET_SPINS;
  strikes5(struck); sxClear(); tickReadout5($('bbName')); Bells.n = 0;
  if (steps.length && steps[0].opening) { const nOpen = steps[0].opening.length; if (!Time.ff && !FAST) { beatStart(); Board.banner(nOpen > 1 ? nOpen + ' GOLD GLASSES' : 'GOLD GLASS', 'gold'); Sfx.play('tier1'); await wait(spd().beat * 1.1); Board.banner(null); } glasses = steps[0].opening.map(g => ({ reel: g.reel, row: g.row, value: g.value, gold: true })); Board.setGlasses(glasses); trace('openingGlasses', glasses); if (!Time.ff && !FAST) { Sfx.play('glassLand', { rate: .9 }); Bells.event({ at: Bells.cells(glasses.map(g => [g.reel, g.row])), n: 10 }); await wait(spd().beat * 1.1); } }
  else if (Board.glasses.size) Board.setGlasses([]);
  for (const s of steps) {
    if (s.kind === V5CFG.FLOOR.kind) { C.gate(1 + i); last = await floorStep(s, C, last); C.done(1 + i++); continue; }
    C.gate(1 + i); const sp = spd(), snd = reelSounds(null), show = !Time.ff && !FAST; beatStart(); last = s; Board.clearWins(); $('roWin').classList.remove('hit'); sxClear();
    if (s.struckBefore !== struck) mismatch('strikes carried', { spin: s.spin, struck, book: s.struckBefore });
    let run = s.total - s.pay;
    readouts5({ lab1: 'SPIN', val1: `${s.spin} OF ${Math.max(of, s.spin)}`, total: C.M(run), lab3: 'STRUCK', val3: `${struck} OF 7`, note: '' });
    const landing = s.links.length ? s.links[0].grid : s.grid;
    { const stop = reelSound(); try { await Board.spin(landing, sp, { scat: 'three', onSlow: snd.onSlow, onStop: snd.onStop }); } finally { stop(); } } snd.stopRiser(); beatStart();
    if (s.retrigger) await retrigger((V5M && V5M.round && V5M.round.retSpins) || V5CFG.RET_SPINS, sp, `3 scatters: +${(V5M && V5M.round && V5M.round.retSpins) || V5CFG.RET_SPINS} spins.`);
    of = s.of; readouts5({ val1: `${s.spin} OF ${s.of}`, left: s.of - s.spin });
    if (s.drops && s.drops.length) {
      glasses = glasses.concat(s.drops.map(g => ({ reel: g.reel, row: g.row, value: g.value, gold: true }))); Board.setGlasses(glasses); trace('dropGlass', s.drops); if (show) Ticker.flash('GOLD GLASS X' + s.drops[0].value, 'gold');
      if (show) { Sfx.play('glassLand'); for (const g of s.drops) SymFx.burst(...SymFx.cell(g.reel, g.row), 14, 'gold', 1); Bells.event({ at: Bells.cells(s.drops.map(g => [g.reel, g.row])), n: 10, text: 'GOLD GLASS X' + s.drops[0].value, ms: 800, y: .4 }); }
      Bonus.set({ note: s.drops.length > 1 ? 'More glasses land.' : `A x${s.drops[0].value} glass lands and stays for the rest of the bonus.` }); await wait(sp.beat * .9);
    }
    for (let j = 0; j < s.links.length; j++) {
      const L = s.links[j], [cr, chh] = L.at; beatStart();
      if (Board.grid[cr][chh] !== CONTRACT) mismatch('a contract the board does not show', { spin: s.spin, link: j });
      Board.mark(CONTRACT, 'slam'); if (show) { Sfx.play('contract'); Board.shake(); SymFx.burst(...SymFx.cell(cr, chh), 10, 'red', .9); }
      const stamp = sxAt('stamp5', cr, chh, L.strike >= 0 ? `<b${Gold.M ? ' class="tag9"' : ''}>${Gold.html('BOUGHT OUT') || 'BOUGHT OUT'}</b><i>${esc(symName(L.strike))}</i>` : Gold.M ? `<b class="tag9">${Gold.html('SEALED DEAL')}</b>` : '<b>SEALED</b><i>DEAL</i>');
      if (show) Sfx.play('stamp'); Bonus.set({ note: j ? `Another contract (${j + 1} in a row).` : 'A contract lands.' }); await wait(sp.beat * K.stamp);
      if (L.lines.length) { run += L.pay; stamp.classList.add('dim'); await showWin({ kind: 'link', lines: L.lines, pay: L.pay, total: run, rawPay: L.pay }, C, true); Board.clearWins(); stamp.classList.remove('dim'); }
      if (L.strike >= 0) {
        struck++; if (show) await Bells.deal(L.strike, struck, struck >= 7); const hit = []; for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (Board.grid[r][h] === L.strike && !Board.glasses.has(cellKey(r, h))) hit.push([r, h]);
        hit.forEach(([r, h], k) => { const x = sxAt('cross5', r, h, inkX()); x.style.setProperty('--d', k * 35 + 'ms'); });
        Sfx.play('strike'); await wait(sp.beat * K.cross);
        hit.forEach(([r, h]) => { Board.at(r, h).classList.add('shred'); if (show) SymFx.burst(...SymFx.cell(r, h), 5, 'red', .7); }); Board.at(cr, chh).classList.add('shred');
        strikes5(struck, L.strike); readouts5({ val3: `${struck} OF 7`, note: `${symName(L.strike)} is struck for the bonus.` }); trace('strike', { spin: s.spin, link: j, symbol: L.strike, cells: hit.length });
        await wait(sp.beat * (K.shred + K.tick));
      } else if (L.deal) {
        glasses = glasses.concat([{ reel: L.deal.reel, row: L.deal.row, value: L.deal.value }]); Board.banner('SEALED DEAL', 'seal'); Sfx.play('tier1', { rate: 1.2, gain: .8 }); if (show) { Board.shake('shakebig'); Sfx.play('airHorn'); Sfx.play('champagnePop'); Bells.event({ n: 16 }); }
        await wait(sp.beat * .9); Board.setGlasses(glasses); Sfx.play('glassLand', { rate: .8 }); if (show) SymFx.burst(...SymFx.cell(L.deal.reel, L.deal.row), 26, 'gold', 1.2);
        Bonus.set({ note: `Sealed deal: an x${L.deal.value} glass stays.` }); trace('sealedDeal', L.deal); await wait(sp.beat * (K.deal - .9)); Board.banner(null);
      }
      sxClear(); Board.unmark('shred'); Board.unmark('slam');
      Board.refill(j + 1 < s.links.length ? s.links[j + 1].grid : s.grid); Sfx.play('reelStop', { rate: 1.15 }); await wait(sp.beat * K.tumble);
    }
    if (struck !== s.struck) mismatch('strike count', { spin: s.spin, struck, book: s.struck });
    if (s.glasses) { if (shownGlasses() !== glassSet(s.glasses)) mismatch('glasses carried', { spin: s.spin, shown: shownGlasses(), book: glassSet(s.glasses) }); const wasGold = new Set(glasses.filter(g => g.gold).map(g => g.reel + ',' + g.row)); glasses = s.glasses.map(g => ({ reel: g.reel, row: g.row, value: g.value, gold: wasGold.has(g.reel + ',' + g.row) })); Board.setGlasses(glasses); }
    const linkPay = s.links.reduce((a, L) => a + L.pay, 0); if (linkPay + s.rawPay !== s.pay && s.total < CAP_H) mismatch('a spin does not add up', { spin: s.spin, links: linkPay, rawPay: s.rawPay, pay: s.pay });
    C.spins++; if (s.pay > C.best) C.best = s.pay;
    beatStart(); readouts5({ note: '' }); await showWin(s, C, true);
    if (show && s.pay > 0 && s.total < CAP_H) await Cash.freeSpin(s, C);
    S.win = C.M(s.total); UI.draw(); readouts5({ total: S.win });
    C.done(1 + i++); if (!s.lines.length && !s.links.length) await wait(sp.beat * .25);
    if (s.total >= CAP_H) break;
  }
  sxClear();
  return last;
}
const Bells = {
  n: 0,
  LADDER: [1, 1.12, 1.26, 1.33, 1.5, 1.68, 1.89, 2],
  rate: n => Bells.LADDER[Math.max(0, Math.min(7, n | 0))],
  slow:1,
  show: () => !Time.ff && !FAST,
  bell(n, gain) { Sfx.play('bellHit', { rate: Bells.rate(n), gain }); },
  punch(e, k, ms) { if (!e || !Bells.show() || SymFx.reduced.matches) return; e.animate([{ transform: 'scale(1)' }, { transform: `scale(${k})`, offset: .3 }, { transform: 'scale(1)' }], { duration: ms || 320, easing: 'cubic-bezier(.3,1.5,.5,1)' }); },
  flash(ms, a) { if (!Bells.show()) return; const f = el('div', 'bflash', document.body); f.style.opacity = a == null ? .55 : a; f.animate([{ opacity: a == null ? .55 : a }, { opacity: 0 }], { duration: ms || 150, easing: 'ease-out' }).onfinish = () => f.remove(); },
  coins(from, to, n, ms) {
    if (!Bells.show() || SymFx.reduced.matches) return; n = n || 10; ms = ms || 650; const tr = to ? to.getBoundingClientRect() : null, tx = tr ? tr.left + tr.width / 2 : null, ty = tr ? tr.top + tr.height / 2 : null;
    const pts = Array.isArray(from) ? from : [from]; if (!pts.length || !pts[0]) return;
    for (let i = 0; i < n; i++) {
      const p = pts[i % pts.length], c = el('i', 'coin5', document.body), x0 = p.x, y0 = p.y, ex = tx == null ? x0 + (Math.random() - .5) * innerWidth * .5 : tx + (Math.random() - .5) * 20, ey = ty == null ? y0 + innerHeight * .25 : ty + (Math.random() - .5) * 10;
      const mx = (x0 + ex) / 2 + (Math.random() - .5) * 120, my = Math.min(y0, ey) - 40 - Math.random() * 80, d = ms * (.8 + Math.random() * .3), delay = i * 25;
      c.style.left = c.style.top = '0'; const a = c.animate(tx == null
        ? [{ transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 1 }, { transform: `translate(${mx}px,${my}px) scale(1)`, opacity: 1, offset: .35 }, { transform: `translate(${ex}px,${ey}px) scale(.8) rotate(360deg)`, opacity: 0 }]
        : [{ transform: `translate(${x0}px,${y0}px) scale(.6)`, opacity: 1 }, { transform: `translate(${mx}px,${my}px) scale(1)`, opacity: 1, offset: .4 }, { transform: `translate(${ex}px,${ey}px) scale(.5)`, opacity: .9 }], { duration: d, delay, easing: 'cubic-bezier(.4,.1,.6,1)', fill: 'both' });
      a.onfinish = () => c.remove();
    }
  },
  lineCells(lines) { const m = new Map(); for (const L of lines) for (const [r, h] of L.cells) m.set(r + ',' + h, [r, h]); return [...m.values()]; },
  cells(list) { return list.map(([r, h]) => { const b = Board.at(r, h).getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }); },
  mid() { const b = $('well').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
  slam(text, sub, o) {
    o = o || {}; const w = $('well').getBoundingClientRect(), e = el('div', 'slam5' + (o.cls ? ' ' + o.cls : ''), document.body); e.style.left = (w.left + w.width / 2) + 'px'; e.style.top = (w.top + w.height * (o.y || .5)) + 'px'; e.style.fontSize = Math.max(14, w.height / 9) + 'px';
    e.innerHTML = (o.html || `<b>${Gold.html(text) || esc(text)}</b>`) + (sub ? `<i>${Gold.html(sub) || esc(sub)}</i>` : ''); const stay = o.ms || 900;
    e.style.setProperty('--ww', w.width + 'px'); const cap = w.width * .88; for (let k = 0; k < 6; k++) { const bw = Math.max(0, ...[...e.children].filter(c => c.tagName === 'B' || c.tagName === 'I').map(c => c.getBoundingClientRect().width)); if (bw <= cap + .5) break; e.style.fontSize = (parseFloat(e.style.fontSize) * cap / bw) + 'px'; }
    const well = $('well'); well.classList.add('slamdim'); Bells.dimN = (Bells.dimN || 0) + 1;
    e.animate([{ transform: 'translate(-50%,-50%) scale(2.6)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(.94)', opacity: 1, offset: .16 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .22 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .84 }, { transform: 'translate(-50%,-50%) scale(1.15)', opacity: 0 }], { duration: stay * Bells.slow, easing: 'ease-out' }).onfinish = () => { e.remove(); if (--Bells.dimN <= 0) { Bells.dimN = 0; well.classList.remove('slamdim'); } };
    return e;
  },
  async sit(ms, stop) { const t0 = performance.now(); while (performance.now() - t0 < ms && !(stop && stop())) await new Promise(r => setTimeout(r, 30)); },
  async umph(els, fx, stop) {
    if (!Bells.show() || SymFx.reduced.matches) { fx(); return; }
    const cap = e => { const r = document.createRange(); r.selectNodeContents(e); return Math.max(1.05, Math.min(1.35, innerWidth * .95 / Math.max(1, r.getBoundingClientRect().width))); }, ks = els.map(cap);
    const out = els.map((e, i) => e.animate([{ scale: '1', rotate: '0deg' }, { scale: ks[i], rotate: '-2deg' }], { duration: 180 * Bells.slow, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }));
    await Bells.sit(180 * Bells.slow, stop); fx(); const c = $('card');
    els.forEach((e, i) => { out[i].cancel(); e.animate([{ scale: Math.min(ks[i], cap(e)), rotate: '-2deg' }, { scale: '1', rotate: '0deg' }], { duration: 90 * Bells.slow, easing: 'cubic-bezier(.6,0,1,.5)' }); });
    c.animate([{ translate: '0 0' }, { translate: '-.9vmin .7vmin', offset: .2 }, { translate: '.8vmin -.6vmin', offset: .45 }, { translate: '-.4vmin .3vmin', offset: .7 }, { translate: '0 0' }], { duration: 260 * Bells.slow });
    Bells.flash(110 * Bells.slow, .45); await Bells.sit(90 * Bells.slow, stop);
  },
  band: pay => pay >= LOUD_H ? 3 : pay >= 300 ? 2 : pay >= 100 ? 1 : 0,
  async baseCount(from, to, band, winCells, display) {
    const mini = display && S.speed < 2 ? Cash.mini(to, band, false) : null;
    try {
    const f = [1, .55, .25][S.speed], ms = [400, 700, 1800][band] * f, ro = $('roWin'), pk = [1.10, 1.18, 1.30][band];
    if (band === 0) Sfx.duck(.5, .55); else if (band === 1) Sfx.duck(1.1); else Sfx.duck(2.4);
    if (band === 0) Sfx.play('smallWin', { rate: .9 }); else if (band === 1) Sfx.play('smallWin'); else Sfx.play('bellHit');
    const q=Count.step(Math.abs(to-from),moneyStep());
    await stagedRoll({from,to,ms,q,
      draw:v=>{if(mini)mini.draw(v);else{S.win=v;UI.draw(true);}},
      skip: () => Time.slam });
    S.win = to; UI.draw();
    if (band === 1) Sfx.play('bellHit'); if (band === 2) Sfx.play('cashRegister');
    Bells.punch(ro, pk, 360); if (band) { ro.classList.remove('flash5'); void ro.offsetWidth; ro.classList.add('flash5'); }
    if (band === 2 && winCells && winCells.length) Bells.coins(Bells.cells(winCells), ro, 10);
    if (mini) mini.land();
    if (band === 2 && S.speed < 2 && !Time.ff) await Bells.sit(1200 * f, () => Time.slam);
    } finally { if (mini) mini.close(); }
  },
  event(o) {
    o = o || {}; if (!Bells.show()) return; Bells.bell(Bells.n++); if (o.flash !== false) Bells.flash(110, .35); if (o.coins !== false) Bells.coins(o.at || Bells.mid(), $('bbTotal') || $('roWin'), o.n || 12);
    if (o.text) Bells.slam(o.text, o.sub, { ms: o.ms || 800, y: o.y });
  },
  async trigger(tier) {
    if (!Bells.show()) return; beatStart(); Bells.n = 0; const sp = spd(), k = [1, .55, .3][S.speed];
    const scat = []; for (let r = 0; r < R; r++) for (let h = 0; h < H; h++) if (Board.grid[r][h] === SCAT) scat.push([r, h]);
    await wait(250 * k);
    const stopBell = S.speed < 2 ? Sfx.loopCue('jackpotBell', { gain: 1 }) : (Sfx.play('jackpotBell'), () => 0);
    const pos = Bells.cells(scat);
    for (let i = 0; i < scat.length; i++) {
      const e = Board.at(scat[i][0], scat[i][1]); Bells.bell(i); if (e && !SymFx.reduced.matches) e.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)', offset: .4 }, { transform: 'scale(1.08)' }], { duration: 380, easing: 'cubic-bezier(.3,1.5,.5,1)', fill: 'forwards' });
      Bells.coins(pos[i], null, 4, 520); await wait(220 * k);
    }
    Bells.flash(180, .8); Board.shake('shakebig'); Bells.coins(pos, null, 14, 800);
    Sfx.play('airHorn'); const name = (tierName(tier) || '').toUpperCase();
    const sl = titleOk(tier) ? Bells.slam('', null, { html: `<b class="ttl5">${titleHtml(tier)}</b>`, ms: 1500, cls: 'big' }) : Bells.slam(name, null, { ms: 1500, cls: 'big' });
    await wait(450 * k); Sfx.play('crowdCheer'); await wait(Math.max(300, 1500 - 450) * k * .8);
    stopBell(.3); await wait(200 * k);
  },
  bailoutYes() { if (!Bells.show()) return; Bells.n = 0; Sfx.play('airHorn'); Bells.bell(0); Bells.bell(2); Sfx.play('crowdCheer'); Bells.flash(160, .6); Bells.coins(Bells.mid(), null, 14, 900); },
};
function countCurve(u,entry,exit){
  if(u<=0)return {progress:0,speed:entry};
  if(u>=1)return {progress:1,speed:exit};
  const up=.18,down=.22,gain=.33;
  const base=(1-up*.5*entry-down*.5*exit-gain*(1-down)*.5)/(1-(up+down)*.5);
  const integral=x=>x<=0?0:x>=1?x-.5:x*x*x*(1-.5*x);
  const blend=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const a=u/up,b=(u-1+down)/down,rise=base-entry,brake=base+gain-exit;
  return {progress:entry*u+.5*gain*u*u+rise*up*integral(a)-brake*down*integral(b),
    speed:entry+gain*u+rise*blend(a)-brake*blend(b)};
}
async function stagedRoll(o){
  const {from,to,ms,draw,feed,skip}=o,q=o.q||1;
  if(!(to>from)||FAST||Time.ff||ms<=0){draw(to);return;}
  const start=performance.now();
  let last=-1;
  while(!(skip&&skip())){
    const u=(performance.now()-start)/ms;
    if(u>=1)break;
    const p=countCurve(u,.76,.45).progress;
    if(feed)feed(p);
    const d=from+Math.floor((to-from)*p/q)*q;
    if(d!==last){draw(d);last=d;}
    await new Promise(requestAnimationFrame);
  }
  draw(to);
}
function dealScene(panel, port, K, turbo) {
  const placeArt = (key, cls, parent) => {
    const image = el('img', cls, parent);
    image.src = artUrl(key); image.alt = ''; image.draggable = false;
    return image;
  };
  const len = (turbo ? 1000 : 2100)*K;
  const city = placeArt('bg','deal5-img',panel);
  el('i','deal5-depth',panel);
  const desk = el('div','deal5-desk',panel);
  placeArt('bg','deal5-reflection',desk);
  const paper = placeArt('dealContract','deal5-paper',panel);
  const rig = el('div','deal5-rig',panel);
  const wrists = el('div','deal5-wrists',rig);
  const left = placeArt('dealGrip','deal5-sleeve left',wrists);
  const right = placeArt('dealGrip','deal5-sleeve right',wrists);
  const grip = el('div','deal5-grip',wrists);
  placeArt('dealGrip','deal5-clasp',grip);
  const gold = el('i','deal5-glint',wrists);
  city.animate([{transform:'scale(1.016)'},{transform:'scale(1.056)'}],{duration:len,fill:'both',easing:'ease-out'});
  paper.animate([{transform:'translate(-42%,8%) rotate(1deg)'},{transform:'translate(-50%,0) rotate(-1.2deg)'}],
    {duration:(turbo?180:310)*K,easing:'cubic-bezier(.25,.8,.2,1)',fill:'both'});
  gold.animate([{opacity:0,transform:'translateX(-20%) rotate(-15deg)'},{opacity:1,offset:.31},
    {opacity:0,transform:'translateX(73%) rotate(-15deg)'}],
    {duration:340*K,delay:(turbo?205:525)*K,fill:'both'});
  let pumps = 0;
  return () => {
    const amp = pumps++ ? .56 : 1, len = (turbo?215:pumps===1?220:302)*K;
    const positions = [0,-.48,1,-.16,0], times = [0,.19,.53,.81,1];
    const run = (layer,axis)=>layer.animate(positions.map((d,i)=>({
      transform:axis(d*amp),offset:times[i],easing:'cubic-bezier(.36,.04,.46,.96)'
    })),{duration:len});
    run(wrists,t=>'translateY('+(t*3.9)+'%)');
    run(left,t=>'rotate('+(t*4.7)+'deg)');
    run(right,t=>'rotate('+(-t*5.1)+'deg)');
  };
}
Bells.deal = async function (sym, n, last) {
  if (!Bells.show()) return;
  const step = Math.max(Bells.n, n - 1); Bells.n = step + 1;
  const fast = S.speed >= 2; if (fast) { Sfx.play('bellHit', { rate: Bells.rate(step) }); Sfx.play('cashRegister'); Bells.out(sym, n, last); return; }
  const turbo = S.speed === 1, K = Bells.slow, port = innerHeight > innerWidth * 1.05, w = $('well').getBoundingClientRect();
  beatStart(); let skipped = false; const t0 = performance.now(), at = ms => new Promise(res => { const tick = () => { if (Time.slam) skipped = true; if (skipped || performance.now() - t0 >= ms * K) return res(); setTimeout(tick, 12); }; tick(); });
  const root = el('div', 'deal5', document.body), pw = port ? innerWidth * .94 : Math.min(innerWidth * .78, innerHeight * .8 * 1.75), ph = pw / (port ? 1.3 : 1.75); if (port) root.classList.add('port');
  root.style.setProperty('--ph', ph + 'px'); root.style.setProperty('--k', K);
  const panel = el('div', 'deal5-panel', root); panel.style.width = pw + 'px'; panel.style.height = ph + 'px';
  panel.style.left = (innerWidth - pw) / 2 + 'px'; panel.style.top = (port ? Math.max(8, Math.min(innerHeight - ph - 8, w.top + w.height / 2 - ph / 2)) : innerHeight / 2 - ph / 2) + 'px';
  const pump=dealScene(panel,port,K,turbo);
  el('i', 'deal5-key', panel);
  const flash = el('b', 'deal5-flash', panel);
  const cap = el('div', 'deal5-cap', panel); cap.style.fontSize = ph * .06 + 'px'; Letters.set(cap, `DEAL ${n} OF 7`, { ink: 'ink', k: .8, plain: `DEAL ${n} OF 7` });
  const card = el('div', 'deal5-card', panel); card.style.fontSize = ph * .06 + 'px'; card.style.setProperty('--sh', ph * (port ? .27 : .30) + 'px'); card.style.setProperty('--cw', ph * (port ? .33 : .385) + 'px'); card.style.setProperty('--dx', pw * .12 + 'px'); card.style.setProperty('--dy', ph * .13 + 'px');
  card.innerHTML = `<img alt="" src="${artUrl('sym' + sym)}"><span class="deal5-name"></span>`; Letters.set(card.querySelector('.deal5-name'), symName(sym), { ink: 'ink', k: .8, plain: symName(sym), room: ph * (port ? .33 : .385) - ph * .06 * 1.4 - 8 });
  if (turbo) card.classList.add('mid');
  root.dataset.beat = '0'; const beat = b => { root.dataset.beat = String(b); };
  Sfx.play('whoosh'); root.classList.add('on'); beat(1);
  if (turbo) {
    await at(160); beat(2); pump(); Bells.bell(step); flash.animate([{ opacity: .9 }, { opacity: 0 }], { duration: 80 * K });
    await at(420); beat(4); Bells.stamp(card, ph); await at(640); beat(5); await Bells.cross(card, K, last); await at(1000); beat(6); Bells.rip(card, panel, root, K);
  } else {
    await at(350); beat(2); pump(); Bells.bell(step); flash.animate([{ opacity: .9 }, { opacity: 0 }], { duration: 80 * K }); await at(570); pump();
    await at(900); beat(3); card.classList.add('mid');
    await at(1150); beat(4); Bells.stamp(card, ph);
    await at(1450); beat(5); await Bells.cross(card, K, last);
    await at(1900); beat(6); Bells.rip(card, panel, root, K);
    await at(2100);
  }
  const ms = performance.now() - t0; trace('deal', { sym, n, ms: Math.round(ms / K), skipped });
  root.remove(); beat(7); Bells.out(sym, n, last); Bells.dealMs = Math.round(ms / K);
};
Bells.stamp = function (card, ph) {
  const st = el('div', 'deal5-stamp', card); st.style.fontSize = ph * .055 + 'px'; st.innerHTML = `<b>${Letters.html('BOUGHT OUT', 'ink') || 'BOUGHT OUT'}</b>`;
  { const cw = card.offsetWidth * .96, sw = st.offsetWidth; if (sw > cw) st.style.fontSize = (parseFloat(st.style.fontSize) * cw / sw) + 'px'; }
  st.animate([{ transform: 'translate(-50%,-50%) rotate(-9deg) scale(1.6)', opacity: 0 }, { transform: 'translate(-50%,-50%) rotate(-9deg) scale(1)', opacity: 1 }], { duration: 90 * Bells.slow, easing: 'cubic-bezier(.2,0,.3,1)', fill: 'forwards' });
  Sfx.play('stamp'); Board.shake();
};
Bells.cross = async function (card, K, last) {
  const svg = el('div', 'deal5-x', card); svg.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="1" d="M8,12 C34,40 62,64 94,90"/><path pathLength="1" d="M92,10 C62,38 36,66 6,92"/></svg>';
  const ps = svg.querySelectorAll('path'); for (let i = 0; i < 2; i++) { ps[i].style.strokeDasharray = '1 3'; ps[i].style.strokeDashoffset = 1.12; ps[i].animate([{ strokeDashoffset: 1.12 },{ strokeDashoffset: 0 }], { duration: 120 * K, delay: i * 130 * K, fill: 'forwards', easing: 'cubic-bezier(.35,0,.4,1)' }); setTimeout(() => Sfx.play('strike'), i * 130 * K); }
  await new Promise(r => setTimeout(r, 270 * K)); Sfx.play('cashRegister');
  if (last) { Sfx.play('jackpotBell'); Sfx.play('airHorn'); Sfx.play('crowdCheer'); Bells.flash(160, .6); }
};
Bells.rip = function (card, panel, root, K) {
  const b = card.getBoundingClientRect(), c = [{ x: b.left + b.width / 2, y: b.top + b.height / 2 }]; card.classList.add('shred'); Bells.coins(c, null, 14, 900);
  panel.animate([{ transform: 'translateX(0) rotate(-1.5deg)' }, { transform: 'translateX(-115vw) rotate(-4deg)' }], { duration: 160 * K, delay: 60 * K, easing: 'ease-in', fill: 'forwards' });
  root.animate([{ background: 'rgba(5,6,15,.7)' }, { background: 'rgba(5,6,15,0)' }], { duration: 200 * K, delay: 40 * K, fill: 'forwards' });
};
Bells.out = function (sym, n, last) {
  const left = 8 - n;
  Bells.slam(`${symName(sym)} IS OUT`, last ? 'ONLY THE YACHT IS LEFT' : `${left} SYMBOL${left === 1 ? '' : 'S'} LEFT`, { ms: 1100, y: .46 });
};
const UI = { ready: false, config: null, flags: {} };
const BOLT = '<svg viewBox="0 0 20 24"><path d="M12.5 1 3 13.5h5.6L6.4 23 17 9.6h-5.8z" fill="#F2A93B" stroke="#05060f" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const nextGap = () => FAST ? 0 : spd().gap + (S.speed === 0 ? Mascot.left() : 0);
const Auto={left:0,timer:0,
  start(n) {
    if (STAKE.replay || UI.flags.disabledAutoplay || S.busy || S.buy || this.left || !AUTO_COUNTS.includes(n) || document.hidden || !UI.config || UI.isOpen() || !$('fatal').hidden) return;
    this.left=n-1; Sfx.play('autoplayStart'); UI.draw(); startRound();
  },
  stop(){clearTimeout(this.timer);if(this.left){this.left=0;UI.draw();}},
  next(){clearTimeout(this.timer);this.timer=setTimeout(()=>{
    if(!this.left)return;
    if(document.hidden || UI.isOpen() || S.busy || UI.flags.disabledAutoplay || !$('fatal').hidden) {this.stop();return;}
    if(UI.priceOf(S.armed||'BASE')>S.balance){this.stop(); toast(ERR_TEXT.ERR_IPB); return;}
    this.left--;startRound();
  },nextGap());}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)Auto.stop();});
UI.fit = function (e, txt) {
  const lab = e.previousElementSibling, inl = $('panel').classList.contains('inl') && (e.id === 'vBal' || !$('panel').classList.contains('touch-deck')), key = Layout.roFont + (inl ? 'i' : '') + lab.textContent;
  if (Layout.popout && e.id === 'vWin' && !e.dataset.pk) delete e.dataset.f;
  if (e.dataset.f === key && e.dataset.tight !== '1' && e.textContent.length === txt.length) { if (e.textContent !== txt) e.textContent = txt; return; }
  if (e.textContent !== txt || e.dataset.f !== key) {
    e.style.transform = e.style.pointerEvents = '';
    e.textContent = txt; e.dataset.f = key; e.style.fontSize = Layout.roFont + 'px'; lab.classList.remove('off'); lab.style.top = e.style.top = ''; if (Layout.labFont) lab.style.fontSize = Layout.labFont + 'px'; Paint.now(lab); Paint.now(e);
    const pcs = getComputedStyle(e.parentNode), all = e.parentNode.clientWidth - (parseFloat(pcs.paddingLeft) || 0) - (parseFloat(pcs.paddingRight) || 0)    , w = e.offsetWidth, s = Layout.s || 1; let room = inl ? all - lab.offsetWidth - Layout.roFont * .3 : all;
    if (Layout.popout) {
      if (w > room) {
        e.style.pointerEvents = 'none';
        (e.firstElementChild || e).style.transform = 'scaleX(' + room / w + ')';
      }
      e.dataset.tight = '1'; return;
    }
    if (!Layout.small && e.id === 'vBet' && lab.textContent === 'PRICE') {
      const available = e.parentNode.clientWidth - 9 / s, fit = Math.min(1, available / Math.max(1, w));
      if (fit < 1) e.style.transform = 'scale(' + fit + ',' + Math.max(.9, fit) + ')';
      e.dataset.tight = '1'; return;
    }
    if (inl && e.id === 'vBet' && lab.textContent === 'PRICE' && Layout.labFont) {    
      const gap = Layout.roFont * .3, cs = getComputedStyle(e.parentNode), inner = e.parentNode.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0); let k = 1;
      for (let i = 0; i < 5; i++) { const need = lab.offsetWidth + e.offsetWidth + gap; if (need <= inner - 1) break; k *= (inner - 1 - gap) / (need - gap) * .99; lab.style.fontSize = Layout.labFont * k + 'px'; e.style.fontSize = Layout.roFont * k + 'px'; Paint.now(lab); Paint.now(e); }
      if (k < 1) { const wl = $('vWin').querySelector('.lt'), vl = e.querySelector('.lt'), bx = e.parentNode, sc = bx.getBoundingClientRect().width / (bx.offsetWidth || 1) || 1; if (wl && vl) { const d = (wl.getBoundingClientRect().bottom - vl.getBoundingClientRect().bottom) / sc; lab.style.position = e.style.position = 'relative'; lab.style.top = e.style.top = d.toFixed(2) + 'px'; } }
      e.dataset.tight = '1'; return; }
    if (inl && w > room && Layout.roFont * room / w * s < 11) {
      lab.classList.add('off'); room = all; }
    e.dataset.tight = w > room * .9 ? '1' : '';    
    if (w > room) e.style.fontSize = Math.floor(Layout.roFont * room / w * 10) / 10 + 'px';
  }
};
UI.priceOf = mode => Math.round(S.bet * MODE[mode].cost);
UI.autoSize = function () { const k = $('bAuto'), e = $('autoN'), fh = +k.dataset.fh, fw = +k.dataset.fw, t = e.textContent; if (!fh || !fw || !t || !Letters.M) return; const w = Letters.width(t, true) || t.length * .7, cap = Math.min(fh * .57, fw * .8 / w), fs = (cap / (PAINT.K || .74)).toFixed(2) + 'px'; e.dataset.mincap = '4.5'; if (e.style.fontSize !== fs) { e.style.fontSize = fs; delete e.dataset.pk; Paint.now(e); } };
UI.fitReplay = function () {
  const e = $('replayInfo');
  if (e.hidden) return;
  if (!document.body.classList.contains('popout')) {
    if (e.parentElement !== $('side')) { e.textContent = paintText(replayLine(RP.played?true:null)); $('side').append(e); }
    return;
  }
  if (e.firstElementChild && +e.dataset.fitWidth === innerWidth) return;
  const line = paintText(replayLine(RP.played?true:null)), cut = line.indexOf('. ', 'Replay. '.length) + 2;
  if (e.parentElement !== document.body) document.body.append(e);
  e.replaceChildren();
  for (const part of [line.slice(0, cut), line.slice(cut)]) {
    const row = document.createElement('span'); row.textContent = part; e.append(row);
    if (row.offsetWidth > e.clientWidth - 16) row.style.transform = 'scaleX(' + (e.clientWidth - 16) / row.offsetWidth + ')';
  }
  e.dataset.fitWidth = innerWidth;
};
UI.draw = function (rolling) {
  if (!UI.ready) return;
  if (STAKE.replay) UI.fitReplay();
  UI.fit($('vBal'), stakeBalance(S.balance));
  const armed = S.buy || S.armed;
  { const lb = $('labBet'), t = armed ? 'PRICE' : paintText('BET'); if (lb.textContent !== t) lb.textContent = t; }
  UI.fit($('vBet'), fmtMoney(armed ? UI.priceOf(armed) : S.bet));
  { const e = $('vWin'), t = rolling ? stakeMoney(S.win, true) : fmtMoney(S.win); if (!(rolling && Count.bar(e, t))) { Count.release(e); UI.fit(e, t); } }
  const turbo = $('bTurbo'), speed = String(S.speed);
  if (turbo.dataset.speed !== speed) {
    $('bolts').innerHTML = BOLT.repeat(S.speed);
    turbo.dataset.speed = document.body.dataset.speed = speed;
    turbo.setAttribute('aria-label', 'Speed: ' + CFG.SPEED[S.speed].name);
  }
  const auto = Auto.left > 0, lock = S.busy || auto;
  const count = $('autoN'), next = auto ? String(Auto.left) : '';
  if (count.textContent !== next) count.textContent = next;
  if (count.dataset.left !== next) {
    count.dataset.left = next;
    count.classList.toggle('step', auto && !count.classList.contains('step'));
  }
  $('bAuto').classList.toggle('on', auto); UI.autoSize(); $('hud').classList.toggle('busy', S.busy);
  const replayLabel = STAKE.replay && (S.busy ? 'Playing this round' : RP.played ? 'Play this round again (Spin)' : 'Play this round (Spin)');
  const spin = $('bSpin'), label = replayLabel || (auto ? 'Stop autoplay' : S.busy ? 'Skip' : S.buy ? `Spin: buy ${MODE[S.buy].label} for ${fmtMoney(UI.priceOf(S.buy))}` : 'Spin');
  if (spin.getAttribute('aria-label') !== label) spin.setAttribute('aria-label', label);
  document.body.classList.toggle('busy', lock); document.body.classList.toggle('in-bonus', S.inBonus); document.body.classList.toggle('buy-ready', !!(S.buy || S.armed));
  { const bi = S.levels.indexOf(S.bet), down = $('bBet'), up = $('bBetUp'), buy = $('bBuy');
    const atMin = lock || bi <= 0, atMax = lock || bi >= S.levels.length - 1;
    if (down.disabled !== atMin) down.disabled = atMin;
    if (up.disabled !== atMax) up.disabled = atMax;
    if (buy.disabled !== lock) buy.disabled = lock; }
  { const t = S.sound ? 'SOUND ON' : 'SOUND OFF', key = $('bSound'), option = $('setSound'), state = String(S.sound);
    if ($('bSoundT').textContent !== t) $('bSoundT').textContent = t;
    key.classList.toggle('off', !S.sound);
    if (key.getAttribute('aria-pressed') !== state) key.setAttribute('aria-pressed', state);
    if (option.getAttribute('aria-checked') !== state) option.setAttribute('aria-checked', state); }
};
UI.noteAt = function (e) { const f = $('frame').getBoundingClientRect(), ok = f.width > 0, cx = ok ? f.left + f.width / 2 : innerWidth / 2, maxW = Math.min(ok ? f.width * 1.04 : innerWidth, innerWidth - 8); e.style.maxWidth = maxW + 'px';
  const keysTop = Math.min(...['hud', 'bBuy', 'bSpin', 'bAuto', 'bTurbo', 'panel'].map(id => $(id)).filter(Boolean).map(k => k.getBoundingClientRect()).filter(r => r.width > 0 && r.top > f.top + f.height * .5).map(r => r.top), 1e9), y = !ok ? innerHeight * .5 : Math.min(f.bottom - 2, keysTop - 3);
  e.style.left = cx + 'px'; e.style.top = y + 'px'; const h = e.offsetHeight, w = e.offsetWidth; if (y - h < 4) e.style.top = y + (4 - (y - h)) + 'px';
  const l = cx - w / 2; if (l < 4) e.style.left = cx + (4 - l) + 'px'; else if (l + w > innerWidth - 4) e.style.left = cx - (l + w - innerWidth + 4) + 'px'; };
UI.setSound = function (on) { S.sound = !!on; store.set(SOUND_KEY, S.sound ? '1' : '0'); trace('sound', S.sound); if (!S.sound) Sfx.stopHeld('soundOff'); Sfx.levels(); UI.draw(); };
UI.sess = function () {
  const f = UI.flags || {}, e = $('sess'), t = f.displaySessionTimer, n = f.displayNetPosition; e.hidden = !(t || n) || STAKE.replay; if (e.hidden) return;
  const sec = Math.floor((Date.now() - S.t0) / 1000), p = v => String(v).padStart(2, '0'), parts = [];
  if (t) parts.push(`SESSION ${p(Math.floor(sec / 3600))}:${p(Math.floor(sec / 60) % 60)}:${p(sec % 60)}`);
  if (n) parts.push('NET ' + (S.net < 0 ? '-' : '') + fmtMoney(Math.abs(S.net)));
  const txt = parts.join('   '); if (e.textContent !== txt) e.textContent = txt;
};
UI.bet = function (d) {
  if (S.busy || Auto.left > 0 || STAKE.replay) return; const L = S.levels, n = L.length; if (!n) return;
  const i = Math.max(0, L.indexOf(S.bet)), j = Math.max(0, Math.min(n - 1, i + d)); if (j === i) return;
  S.bet = L[j]; UI.draw(); UI.syncPanels();
};
UI.openBet = function () { if (S.busy || Auto.left > 0 || STAKE.replay || !S.levels.length) return; UI.renderBet(); UI.open('modalBet'); };
UI.renderBet = function () { $('betBal').textContent = stakeBalance(S.balance); $('betPick').innerHTML = S.levels.map((v, i) => `<button class="chunk${v === S.bet ? ' go' : ''}" data-bet="${i}" aria-pressed="${v === S.bet}">${esc(fmtMoney(v))}</button>`).join(''); };
UI.setSpeed = function (v) { S.speed = v; if (UI.flags.disabledTurbo) S.speed = 0; else if (UI.flags.disabledSuperTurbo && S.speed > 1) S.speed = 0; store.set(SPEED_KEY, S.speed); UI.draw(); };
UI.open = function (id) { UI.closeAll(); UI.zoom(); $(id).classList.add('on'); trace('open', id); };
UI.closeAll = function () { document.querySelectorAll('.modal.on').forEach(m => m.classList.remove('on')); };
UI.isOpen = () => !!document.querySelector('.modal.on');
UI.openBuy = function () {
  if (S.busy || Auto.left > 0 || STAKE.replay || UI.flags.disabledBuyFeature) return;
  if (S.buy) { UI.cancelBuy(); return; }
  UI.renderBuy(); UI.open('modalBuy'); UI.fitBuy();
};
const BUY_PIC = { TIP: 'sym1',      BULL: 'sym0', ROCKS: 'sym8', BLIND: 'sym9', TAKEOVER: 'sym10', COMPOUND: 'form_gold', BAILOUT: 'egg_safe' };
const tierBuyPic = t => { const T = tierInfo(t); return `<span class="b-pic b-tier"><span class="bt-ph">${`<img alt="" draggable="false" src="${artUrl('sym' + SCAT)}">`.repeat(T.buttons)}</span></span>`; };
UI.renderBuy = function () {
  $('buyBet').textContent = fmtMoney(S.bet); $('buyBal').textContent = stakeBalance(S.balance);
  $('buyList').innerHTML = BUY_ORDER.map(k => { const m = MODE[k], on = S.armed === k, price = UI.priceOf(k), poor = price > S.balance && !on, stay = ARMABLE.has(k);
    const action = on ? 'CANCEL' : 'BUY';
    const rate = stay ? `<i>Stays on.</i> <i>${fmtPlain(m.cost)}x a spin</i>` : `${fmtPlain(m.cost)}x the bet`;
    const btn = `<button class="chunk go" data-buy="${k}" aria-label="${action} ${esc(m.label)}" aria-describedby="price-${k}"${poor ? ' disabled' : ''}>${action}</button>`;
    return `<div class="buy stone${on ? ' on' : ''}${stay ? ' stay' : ''}${poor ? ' poor' : ''}" data-mode="${k}"><div class="st-in"><div class="b-plate"><div class="b-name">${esc(m.label)}</div></div>
      ${V5 && /^T\d$/.test(k) ? tierBuyPic(+k[1]) : k === 'ROCKS' ? `<span class="b-pic b-glass">${glassHtml(3)}</span>` : BUY_PIC[k] && ART[BUY_PIC[k]] ? `<span class="b-pic b-object"><img alt="" draggable="false" src="${artUrl(BUY_PIC[k])}"></span>` : '<i class="b-pic"></i>'}
      <div class="b-foot"><div class="b-price" id="price-${k}"><b>${esc(fmtMoney(price))}</b><span>${rate}</span></div>${btn}</div>${poor ? '<div class="b-poor" hidden>Not enough balance for this bet.</div>' : ''}</div></div>`; }).join('');
  UI.fitBuy();
};
const BUYFIT = { minW: [138, 100], minH: [150, 130], maxH: 300, gap: [8, 6], cols: 5, shortH: 460 };
UI.zoom = function () { const z = Math.max(1, Math.min(1.75, innerWidth / 1280, innerHeight / 720)); if (UI.mz !== z) { UI.mz = z; document.documentElement.style.setProperty('--mz', z.toFixed(4)); } return z; };
let rest0 = 0;
UI.fitBuy = function () { const list = $('buyList'), n = list.children.length; if (!n || !$('modalBuy').classList.contains('on')) return;
  const compact = document.body.classList.contains('popout');
  const z = UI.zoom(), vh = innerHeight / z, B = BUYFIT, sh = vh < B.shortH ? 1 : 0, gap = compact ? 1 : B.gap[sh], sheet = list.closest('.sheet'), cs = getComputedStyle(sheet), ms = getComputedStyle($('modalBuy'));
  list.style.height = ''; const W = list.offsetWidth, fitCols = compact ? 1 : Math.max(1, Math.min(B.cols, Math.floor((W + gap) / (B.minW[sh] + gap)))), rows = Math.ceil(n / fitCols), cols = Math.ceil(n / rows);
  { const rest = n % cols, kids = list.children; rest0 = rest; for (const e of kids) e.style.gridColumn = ''; if (rest && n > 1) kids[n - 1].style.gridColumn = 'span ' + (cols - rest + 1); }
  const avail = Math.max(B.minH[1], vh - (parseFloat(ms.paddingTop) + parseFloat(ms.paddingBottom) + (list.getBoundingClientRect().top - sheet.getBoundingClientRect().top)) / z - parseFloat(cs.paddingBottom) - parseFloat(cs.borderBottomWidth) - 4);
  let h;
  if (compact) h = Math.max(34, (list.clientHeight - (rows - 1) * gap) / rows);
  else if (rows * B.minH[sh] + (rows - 1) * gap <= avail) h = Math.min(B.maxH, (avail - (rows - 1) * gap) / rows);
  else { const vis = Math.max(1, Math.floor((avail + gap) / (B.minH[sh] + gap))); h = (avail - (vis - 1) * gap) / vis; list.style.height = avail + 'px'; }
  list.style.gridTemplateRows = ''; const lastWide = !!(rest0 && n > 1 && cols - rest0 + 1 > 1); list.children[n - 1].classList.toggle('bwide', lastWide);
  if (lastWide && rows > 1 && !list.style.height && !sh) { const g2 = Math.min(h, Math.max(150, h * .75)), h1 = Math.floor((h * rows - g2) / (rows - 1)); list.style.gridTemplateRows = `repeat(${rows - 1}, ${h1}px) ${Math.floor(g2)}px`; }    
  list.style.setProperty('--bcols', cols); list.style.setProperty('--bh', Math.floor(h) + 'px'); list.style.setProperty('--bgap', gap + 'px'); list.classList.toggle('low', !!sh || h < 156); list.classList.toggle('narrow', (W - (cols - 1) * gap) / cols < 182); list.classList.toggle('slim', (W - (cols - 1) * gap) / cols < 216);
  list.classList.remove('nopic', 'two');
  Paint.in(list);
  const plates = [...list.children].map(c => ({ c, e: c.querySelector('.b-name'), pl: c.querySelector('.b-plate'), label: MODE[c.dataset.mode].label, U: MODE[c.dataset.mode].label.toUpperCase() }));
  for (const P of plates) { Gold.clear(P.e); P.e.classList.remove('has-ttl', 'g2'); P.e.textContent = P.label; }
  const low = list.classList.contains('low'), room = P => low ? P.pl.clientWidth - 2 : P.pl.clientWidth * .86 - 4, fsz = P => parseFloat(getComputedStyle(P.e).fontSize) || 16;
  const one = P => { P.e.innerHTML = Gold.html(P.U, P.label); P.e.classList.add('has-lt', 'has-gd'); return Gold.fit(P.e, { room: room(P), k: .7 }) * z; };
  const two = P => { const w = P.U.split(' '), h = Math.ceil(w.length / 2), ls = [w.slice(0, h).join(' '), w.slice(h).join(' ')].filter(Boolean); P.e.innerHTML = `<span class="lt-t">${esc(P.label)}</span>` + ls.map(l => Gold.html(l, '')).join(''); P.e.classList.add('has-lt', 'has-gd', 'g2');
    const f = fsz(P), wmax = Math.max(...[...P.e.querySelectorAll('.gd')].map(g => +g.dataset.w)), use = Math.min(low ? .56 : .62, room(P) * .96 / wmax / f); P.e.querySelectorAll('.gd').forEach(g => { g.style.fontSize = use.toFixed(4) + 'em'; }); return f * use * z; };
  const plain = P => { Gold.clear(P.e); P.e.classList.remove('g2'); P.e.textContent = P.label; Letters.clear(P.e); };
  if (plates.length && Gold.M && plates.every(P => Gold.ok(P.U))) {
    if (compact) { for (const P of plates) if (one(P) < 9.5) two(P); }
    else if (plates.some(P => one(P) < (low ? 11.5 : 12.95))) {
      list.classList.add('two');
      if (plates.some(P => two(P) < 11.45)) { list.classList.remove('two'); plates.forEach(plain); }
    }
  } else plates.forEach(plain);
  if (!compact && [...list.querySelectorAll('.b-pic')].some(e => e.getBoundingClientRect().height < 30 * z)) list.classList.add('nopic');
};
addEventListener('resize', () => setTimeout(() => { UI.zoom(); UI.fitBuy(); }, 120));
const buyPic = k => V5 && /^T\d$/.test(k) ? tierBuyPic(+k[1]) : BUY_PIC[k] && ART[BUY_PIC[k]] ? `<span class="b-pic b-object"><img alt="" draggable="false" src="${artUrl(BUY_PIC[k])}"></span>` : '';
let confirmMode = null;
UI.openConfirm = function (k) {
  if (S.armed === k) { S.armed = null; UI.draw(); UI.renderBuy(); return; }
  confirmMode = k; UI.renderConfirm(); UI.open('modalConfirm'); $('cfWhat').scrollTop = 0;
};
UI.renderConfirm = function () {
  const k = confirmMode; if (!k) return; const m = MODE[k], price = UI.priceOf(k), arm = ARMABLE.has(k), poor = price > S.balance;
  $('cfName').textContent = m.label;
  const pic = V7 ? buyPic(k) : '';
  $('modalConfirm').classList.toggle('cf-art', !!pic); $('cfPic').innerHTML = pic; $('cfWhat').hidden = !!pic; $('cfWhat').textContent = pic ? '' : buyText(k);
  $('cfBet').textContent = fmtMoney(S.bet); $('cfPrice').textContent = fmtMoney(price); $('cfPriceLab').textContent = arm ? 'PRICE PER SPIN' : 'PRICE, PAID ON SPIN';    
  $('cfYes').textContent = arm ? 'Switch On' : `Buy for ${fmtMoney(price)}`; $('cfYes').disabled = poor; $('cfWarn').hidden = !poor;
  $('cfDown').disabled = S.levels.indexOf(S.bet) <= 0; $('cfUp').disabled = S.levels.indexOf(S.bet) >= S.levels.length - 1;
};
UI.syncPanels = function () { if ($('modalBuy').classList.contains('on')) UI.renderBuy(); if ($('modalConfirm').classList.contains('on')) UI.renderConfirm(); if ($('modalRules').classList.contains('on')) UI.renderRules(); };
UI.confirmYes = function () {
  const k = confirmMode; if (!k || UI.priceOf(k) > S.balance) return;
  UI.closeAll(); confirmMode = null; setMascotState('buy_react', 1500); Sfx.play('buyConfirm');
  if (ARMABLE.has(k)) { S.armed = k; UI.draw(); return; }
  S.buy = k; Auto.stop(); UI.draw(); trace('buyReady', { mode: k, price: UI.priceOf(k) });
};
UI.cancelBuy = function () { const k = S.buy; if (!k || S.busy) return; S.buy = null; UI.draw(); trace('buyCancelled', k); };
UI.openAuto = function () {
  if (STAKE.replay || UI.flags.disabledAutoplay) return;
  if (Auto.left > 0) { Auto.stop(); return; }
  if (S.busy) return;
  if (S.buy) { trace('autoRefused', 'a buy is ready'); return; }
  $('autoCost').textContent = fmtMoney(UI.priceOf(S.armed || 'BASE')); UI.open('modalAuto');
};
UI.renderRules = function () { $('rules').innerHTML = rulesHtml();
  for (const h of $('rules').querySelectorAll('h3')) for (const n of [...h.childNodes]) if (n.nodeType === 3 && n.textContent.trim()) {
    const line = document.createElement('span'); line.className = 'r-heading';
    for (const word of n.textContent.trim().split(/\s+/)) {
      const part = document.createElement('span'); part.className = 'pt'; part.textContent = word;
      if (line.firstChild) line.append(' ');
      line.append(part);
    }
    h.replaceChild(line, n);
  }
  Paint.in($('rules')); $('setMusic').value = Math.round(Sfx.musicVol * 100); $('setSfx').value = Math.round(Sfx.sfxVol * 100);
  $('setFullRow').hidden = !document.fullscreenEnabled || !!UI.flags.disabledFullscreen; $('setFull').setAttribute('aria-checked', !!document.fullscreenElement); };
UI.fullscreen = function () {
  try { const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (p && p.catch) p.catch(e => trace('fullscreenRefused', String(e && e.message || e).slice(0, 80))); }
  catch (e) { trace('fullscreenRefused', String(e && e.message || e).slice(0, 80)); }
};
UI.fatal = function (msg) { $('fatalText').textContent = msg; $('fatal').hidden = false; trace('fatal', msg); };
UI.init = function () {
  for (const id of ['setSound', 'setFull']) {
    const key = $(id);
    key.innerHTML = ['ON', 'OFF'].map(t => `<i aria-hidden="true" class="opt-${t.toLowerCase()}">${Letters.html(t) || t}</i>`).join('');
  }
  $('cfDown').querySelector('img').src = artUrl('iconMinus');
  $('cfUp').querySelector('img').src = artUrl('iconPlus');
  $('bSpin').addEventListener('click',pressSpin);
  const space={down:false};
  const liftSpace=()=>{space.down=false;$('bSpin').classList.remove('space-down');};
  document.addEventListener('visibilitychange', () => { if (document.hidden) liftSpace(); });
  addEventListener('blur', liftSpace); addEventListener('keyup', e => { if (e.code === 'Space') liftSpace(); });
  $('bBet').addEventListener('click', () => UI.bet(-1));
  $('bBetUp').addEventListener('click', () => UI.bet(1));
  $('roBet').addEventListener('click', () => UI.openBet()); $('roBet').addEventListener('keydown', e => { if (e.code === 'Enter') UI.openBet(); });
  $('betPick').addEventListener('click', e => { const b = e.target.closest('[data-bet]'); if (!b || S.busy || Auto.left > 0) return; S.bet = S.levels[+b.dataset.bet]; UI.closeAll(); UI.draw(); });
  $('bTurbo').addEventListener('click', () => UI.setSpeed((S.speed + 1) % 3));
  $('bAuto').addEventListener('click', () => UI.openAuto());
  $('bBuy').addEventListener('click', () => UI.openBuy());
  $('bInfo').addEventListener('click', () => { UI.renderRules(); UI.open('modalRules'); });
  { const pop = el('div', null, document.body); pop.id = 'volPop'; pop.hidden = true; pop.innerHTML = '<button id="vpMute" type="button" aria-label="Mute"></button><input id="vpRange" type="range" min="0" max="100" step="5" aria-label="Volume">';
    const rng = pop.querySelector('input'), mute = pop.querySelector('button');
    const icon = () => { mute.innerHTML = ''; const src = $(S.sound ? 'kSound' : 'kMuted'); if (src) { const i = src.cloneNode(); i.className = 'ki'; i.style.display = 'block'; mute.appendChild(i); } rng.value = S.sound ? Math.round(Sfx.vol * 100) : 0; rng.style.opacity = S.sound ? 1 : .55; };
    UI.volIcon = icon;
    const close = () => { pop.hidden = true; }, open = () => { icon(); pop.hidden = false;   const b = $('bSound').getBoundingClientRect(), rw = $('roWin').getBoundingClientRect(), w = innerWidth < 600 ? Math.max(180, Math.min(220, b.width * 1.6)) : Math.max(220, b.width * 1.6); pop.style.width = w + 'px'; const H = pop.offsetHeight; let left = Math.max(6, Math.min(innerWidth - w - 6, b.left + b.width / 2 - w / 2)), top = b.top - H - 8; const hit = (l, t) => l < rw.right + 6 && l + w > rw.left - 6 && t < rw.bottom + 6 && t + H > rw.top - 6; if (hit(left, top)) { if (rw.left - 6 - w >= 6 && rw.left - 6 > b.left) left = rw.left - 6 - w; else if (rw.right + 6 + w <= innerWidth - 6 && rw.right + 6 < b.right) left = rw.right + 6;   else top = rw.top - H - 12; } top = Math.max(6, top); pop.style.left = left + 'px'; pop.style.top = top + 'px'; rng.focus({ preventScroll: true }); };
    $('bSound').addEventListener('click', e => { e.stopPropagation(); pop.hidden ? open() : close(); });
    rng.addEventListener('input', () => { const v = +rng.value / 100; if (!S.sound && v > 0) UI.setSound(true); Sfx.setVol(v); if (v === 0) UI.setSound(false); icon(); });
    mute.addEventListener('click', () => { UI.setSound(!S.sound); if (S.sound && Sfx.vol === 0) Sfx.setVol(.7); icon(); });
    addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target) && !$('bSound').contains(e.target)) close(); }, true);
    addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) close(); }, true); }
 $('setSound').addEventListener('click', () => UI.setSound(!S.sound));
  $('setMusic').addEventListener('input', e => Sfx.setMusic(+e.target.value / 100)); $('setSfx').addEventListener('input', e => Sfx.setSfx(+e.target.value / 100));
  $('setSfx').addEventListener('change', () => Sfx.play('click')); $('setFull').addEventListener('click', () => UI.fullscreen());
  document.addEventListener('fullscreenchange', () => $('setFull').setAttribute('aria-checked', !!document.fullscreenElement));
  document.addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.id !== 'bSpin' && b.id !== 'cfYes' && !b.closest('#autoPick')) Sfx.play('click'); }, true);
  setInterval(() => UI.sess(), 1000);
  $('buyList').addEventListener('click', e => {
    const b = e.target.closest('[data-buy]'); if (b && !b.disabled) UI.openConfirm(b.dataset.buy); });
  $('cfDown').addEventListener('click', () => UI.bet(-1)); $('cfUp').addEventListener('click', () => UI.bet(1));
  $('cfYes').addEventListener('click', () => UI.confirmYes());
  $('autoPick').innerHTML = AUTO_COUNTS.map((n, i) => `<button class="chunk${i ? '' : ' go'}" data-n="${n}">${n}</button>`).join('');
  $('autoPick').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; UI.closeAll(); Auto.start(+b.dataset.n); });
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) UI.closeAll(); else if (e.target.classList && e.target.classList.contains('modal')) UI.closeAll(); });
  { let downAt = 0; addEventListener('pointerdown', () => { downAt = performance.now(); }, true);
    $('card').addEventListener('click', () => { if (downAt < Card.shownAt) { trace('cardTapStale'); return; } cardTap(); }); }
  { let touch = false; $('well').addEventListener('pointerdown', e => { touch = e.pointerType === 'touch' || e.pointerType === 'pen'; });
    $('well').addEventListener('click', () => { if (!S.busy) return; if (touch) { trace('wellTouch'); return; } skip(); }); }
  $('fatalBtn').addEventListener('click', () => location.reload());
  addEventListener('keydown', e => {
    if (e.code === 'Escape') { UI.closeAll(); return; }
    if (e.code !== 'Space' || UI.flags.disabledSpacebar) return;
    const a = document.activeElement; if (a && (/^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName) || a.isContentEditable)) return;
    e.preventDefault();
    if (space.down || e.repeat || document.hidden || $('loader') || UI.isOpen() || !UI.config || !$('fatal').hidden) return;
    space.down = true;
    $('bSpin').classList.add('space-down');
    pressSpin();
  });
  UI.ready = true; UI.draw();
};
const Bonus = { t: 0 };
Bonus.show = function (t, name) {
  Bonus.t = t; Bonus.rungKey = null; Bonus.rungAt = -1; $('bonusBox').hidden = false; Bonus.name = name;
  Bonus.title(); $('bbNote').textContent = ''; $('bbList').innerHTML = ''; $('bbList').className = 't' + t;
  $('bonusBox').dataset.bonus = t; document.body.dataset.bonus = t;
  if (t === 2) { if (V5) strikes5(0); else Bonus.strikes(0); }
  if (Layout.port) { Layout.apply(); Bonus.title(); }
};
Bonus.title = function () { const e = $('bbName'); if (!Bonus.t) return; e.classList.remove('has-ttl'); const t5 = +$('bonusBox').dataset.tier; if (V5 && Bonus.name === tierName(t5) && titleSet(e, t5, Layout.port ? { room: e.clientWidth, two: true, maxH2: e.clientWidth * .5, say: Bonus.name } : { room: e.clientWidth, maxH: parseFloat(getComputedStyle(e).fontSize) * .8, say: Bonus.name }  )) {   } else if (Gold.M && Gold.ok(String(Bonus.name).toUpperCase()) && (Letters.clear(e), Gold.set(e, String(Bonus.name).toUpperCase(), { room: e.clientWidth * .96, k: .7, min: 13 / (Layout.s || 1), plain: Bonus.name }))) {   } else Letters.set(e, String(Bonus.name).toUpperCase(), { room: e.clientWidth, k: Layout.port ? .78 : .64  , min: PAINT.MIN_CAP / (Layout.s || 1), plain: Bonus.name });
  const b = $('bgBonus'), k = 'bgBonus' + Bonus.t; if (b && ART[k] && b.dataset.k !== k) { b.dataset.k = k; b.style.backgroundImage = `url(${artUrl(k)})`; } };
addEventListener('resize', () => setTimeout(() => { if (Bonus.t) { Letters.clear($('bbName')); Bonus.title(); } }, 90));
Bonus.tierTag = function (t) { Bonus.name = tierName(t); $('bonusBox').dataset.tier = t; Letters.clear($('bbName')); Bonus.title(); };
Bonus.hide = function () { const was = Bonus.t; Bonus.t = 0; Board.left = null; $('bonusBox').hidden = true; delete document.body.dataset.bonus; if (was && Layout.port) Layout.apply(); };
Bonus.set = function (o) {
  if (o.lab1 != null) $('bbLab1').textContent = o.lab1; if (o.val1 != null) $('bbVal1').textContent = o.val1;
  if (o.total != null) {
    const b = $('bbTotal'), row = b.parentNode, tight = $('side').classList.contains('tight'); b.textContent = fmtMoney(o.total); b.style.fontSize = '';
    const lab = tight ? 'TOTAL' : 'TOTAL WIN';     if (row.firstElementChild.dataset.t !== lab) { row.firstElementChild.dataset.t = lab; row.firstElementChild.textContent = lab; }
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
  if (o.rung != null) { const tight = $('side').classList.contains('tight') && !Layout.port, lo = tight ? Math.max(0, Math.min(LADDER.length - 4, o.rung - 1)) : 0, hi = tight ? lo + 3 : LADDER.length - 1, key = o.rung + (tight ? 't' : 'f') + (Layout.port ? 'p' : '');
    if (Bonus.rungKey !== key) { const was = Bonus.rungAt, live = was != null && was >= 0 && o.rung > was && !FAST && !Time.ff && !Time.slam && S.speed < 2; let nth = 0;
      $('bbList').style.setProperty('--ink-ms', (S.speed === 1 ? 170 : 300) + 'ms');
      $('bbList').innerHTML = LADDER.map((v, i) => i < lo || i > hi ? '' : `<span class="rg${i < o.rung ? ' past' : i === o.rung ? ' on top' : ''}${!tight && i === LADDER.length - 1 ? ' cap' : ''}${live && i >= was && i < o.rung ? ' draw' : ''}"${live && i >= was && i < o.rung ? ` style="--ink-d:${nth++ * 90}ms"` : ''}><b>x${v}</b>${i < o.rung ? inkStroke(i) : ''}</span>`).join('');
      if (live) { Sfx.play('strike', { gain: .45 }); trace('rungCrossed', { from: was, to: o.rung }); }
      Bonus.rungKey = key; Bonus.rungAt = o.rung; }
    $('bonusBox').dataset.rung = o.rung; }
  if (o.glasses) $('bbList').innerHTML = o.glasses.map(g => `<span class="g"><b>${g.value > 1 ? 'x' + g.value : 'PLAIN'}</b><i class="ice">${[0, 1, 2].map(i => `<u class="${i < g.ice ? 'on' : ''}"></u>`).join('')}</i></span>`).join('');
};
Bonus.fit = function () { const box = $('bonusBox'); if (box.hidden) return;
  { const mov = box.getAnimations ? box.getAnimations({ subtree: true }).filter(a => a.playState === 'running' && !(a.effect && a.effect.getComputedTiming && a.effect.getComputedTiming().iterations === Infinity)) : [];
    if (mov.length) { clearTimeout(Bonus.fitT); Bonus.fitT = setTimeout(Bonus.fit, 140); Promise.all(mov.map(a => a.finished.catch(() => 0))).then(() => { clearTimeout(Bonus.fitT); Bonus.fit(); }); return; } }
  box.classList.remove('nonote', 'nototal', 'smalllist', 'tinylist');
  const over = () => box.scrollHeight > box.clientHeight + 1 || box.getBoundingClientRect().bottom > innerHeight - 2;
  for (const c of ['nonote', 'nototal', 'smalllist', 'tinylist']) { if (!over()) break; box.classList.add(c); } };
{ const rest0 = Bonus.rest, show0 = Bonus.show, set0 = Bonus.set; Bonus.rest = function (o) { rest0(o); Bonus.fit(); }; Bonus.show = function (t, name) { show0(t, name); Bonus.fit(); }; Bonus.set = function (o) { set0(o); Bonus.fit(); }; }
addEventListener('resize', () => setTimeout(() => { if (Bonus.t) Bonus.fit(); }, 160));
if (window.MutationObserver) new MutationObserver(() => { if (Bonus.t) Bonus.fit(); }).observe($('bonusBox'), { childList: true, characterData: true, subtree: true });
const inkStroke = i => { const a = (i * 37) % 11, b = (i * 53) % 9, c = (i * 29) % 13, y1 = 33 + a * .8, y2 = 12 + b * .9;
  return `<svg class="ink" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M${5 + c * .3},${y1.toFixed(1)} C${26 + a},${(y1 - 9 + c * .9).toFixed(1)} ${58 + b},${(y2 + 13 - a * .8).toFixed(1)} ${95 - b * .4},${y2.toFixed(1)}"/></svg>`; };
Bonus.strikes = function (struck, just) {
  $('bbList').innerHTML = [0, 1, 2, 3, 4, 5, 6, 7].map(s => `<span class="k${s >= 8 - struck ? ' out' : ''}${s === just ? ' just' : ''}" data-s="${s}"><img alt="" src="${artUrl('sym' + s)}"><em>${esc(symName(s))}</em>${s >= 8 - struck ? '<b>OUT</b>' : ''}</span>`).join('');
  $('bonusBox').dataset.struck = struck;
};
const pctOf = (w, d = 1) => { const s = w.reduce((a, b) => a + b, 0); return w.map(x => (x / s * 100).toFixed(d).replace(/\.0+$/, '') + '%'); };
const pc = (p, d = 1) => (p * 100).toFixed(d).replace(/\.0+$/, '') + '%';
const oneIn = p => '1 in ' + fmtPlain(Math.round(1 / p));
const ladderText = () => LADDER.map(v => v === 1 ? 'plain' : 'x' + v).join(', ');
const FACTS = (() => {
  if (V5) return { c: GAME.cal, B: GAME.cal.base, wsum: GAME.cfg.weights.reduce((a, b) => a + b, 0) };
  const c = GAME.cal, B = c.base, sc = B.scat, any = sc[0] + sc[1] + sc[2];
  const ts = c.tip.scat;
  return { c, B, sc, any, tipAny: ts[0] + ts[1] + ts[2], tipRocks: ts[0] / sc[0], tipTake: ts[1] / sc[1], tipComp: ts[2] / sc[2], wsum: GAME.cfg.weights.reduce((a, b) => a + b, 0) };
})();
const tipLean = F => { const a = F.tipTake.toFixed(1), b = F.tipComp.toFixed(1); return (a === b ? `Hostile Takeover and Compound Interest are each ${a} times as likely as on a normal spin` : `Hostile Takeover is ${a} times as likely as on a normal spin, Compound Interest ${b} times`) + `, On The Rocks ${F.tipRocks.toFixed(1)} times`; };
const recurringBuyText = k => `Stays on and costs ${fmtPlain(MODE[k].cost)}x your bet every spin. To turn it off, open Buy Bonus and press Cancel on its card.`;
function buyButtonRules() {
  if (UI.flags?.disabledBuyFeature) return '';
  const recurring = [...ARMABLE].map(k => esc(MODE[k].label)).join(' or ');
  return `<li>Open <b>Buy Bonus</b> and press <b>Buy</b> on a card to review the price. Use the minus and plus keys to change the bet or <b>Never Mind</b> to go back. Confirming costs nothing and starts no spin.</li>
  <li>For <b>${recurring}</b>, confirm with <b>Switch On</b>. The card lights up in gold. Each spin costs the price shown until you press <b>Cancel</b> on that card.${ARMABLE.size > 1 ? ' Only one of these modes can be on at a time. Turning one on turns the other off.' : ''} Cancel takes effect immediately. If your balance is too low, the spin cannot start.</li>
  <li>For all other cards, confirm the price, then press <b>Spin</b> to spend that amount and play one round. Press <b>Buy Bonus</b> again before spinning to cancel at no cost. Autoplay cannot start a ready buy.</li>`;
}
function buyText(k, short) {
  if (V5) return buyText5(k, short);
  const F = FACTS, c = F.c, bl = c.blind, bo = c.bailout;
  if (short && k === 'TIP') return `A bonus about ${oneIn(F.tipAny)} spins.\nLine wins pay on your bet. ${recurringBuyText(k)}`;
  if (short && k === 'BULL') return `One spin where the Ticker always stops.\nNo bonus can start on this spin.`;
  return {
    TIP: `${recurringBuyText('TIP')} The same three bonuses are available. A bonus comes about ${oneIn(F.tipAny)} spins instead of ${oneIn(F.any)}. ${tipLean(F)}. Line wins still pay on your bet.`,
    BULL: `One spin where the Ticker always stops. The named symbol is ${c.bull.tick.boost} times as likely and symbols run along the rows. No Penthouse buttons on this spin.`,
    ROCKS: `Straight into On The Rocks: ${c.rocks.buy.spins} free spins with sticky whisky glasses on ice.`,
    BLIND: `A sealed envelope: On The Rocks ${pc(bl.rocks)}, Hostile Takeover ${pc(bl.takeover)}, Compound Interest ${pc(bl.compound)}.`,
    TAKEOVER: `Straight into Hostile Takeover: ${c.takeoverBuy.spins} free spins where contracts strike the cheap symbols off the reels.`,
    COMPOUND: `Straight into Compound Interest: hold and respin with ${c.compound.std.lives} lives, every cheque climbs the ladder.`,
    BAILOUT: `All or nothing. ${pc(1 - bo.max - bo.top)}: two Penthouse buttons and nothing. ${pc(bo.top)}: Compound Interest with bigger cheques that start at x${LADDER[c.compound.bailout.startRung]}. ${pc(bo.max)}: the max win.`,
  }[k];
}
function rulesHtml() {
  if (V5) return rulesHtml5();
  const F = FACTS, c = F.c, cfg = GAME.cfg, B = F.B, rk = c.rocks, tk = c.takeover, tb = c.takeoverBuy, ci = c.compound, FL = UI.flags || {};
  const money = x => fmtMoney(Math.round(x * S.bet)), sym = s => `<img class="r-sym" alt="" src="${artUrl('sym' + s)}">`;
  const tier = k => cfg.tiers[k].v.map((v, i) => `${v === 1 ? 'plain' : 'x' + v} ${pctOf(cfg.tiers[k].w, 0)[i]}`).join(', ');
  const list = (vals, w, f) => vals.map((v, i) => `${f(v)} ${pctOf(w)[i]}`).join(', ');
  const share = cfg.weights.map(w => pc(w / (F.wsum + B.wildW)));
  const rich = rk.buy.alt, trich = tb.alt, nopen = rk.nat.open;
  const sizes = w => `Small ${pctOf(w, 0)[0]}, Medium ${pctOf(w, 0)[1]}, Large ${pctOf(w, 0)[2]}`;
  const reelRule = st => st > 0 ? `each position copies the symbol to its left on the same row with a chance of ${pc(st, 0)}, so symbols run along the rows` : st < 0 ? `a symbol that already shows on the reel to its left is redrawn once with a chance of ${pc(-st, 0)}` : 'every position is drawn on its own';
  const whisky = t => pc(t.wildW / (F.wsum + t.wildW)), cons = w => `0: ${pctOf(w, 0)[0]}, 1: ${pctOf(w, 0)[1]}, 2: ${pctOf(w, 0)[2]}`;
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
  <li>Winning symbols light up one line at a time. Each line shows its win as the total counts up.</li>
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
  <li>On the other spins the board shows 0 buttons (${pctOf(B.scatLow, 0)[0]}), 1 (${pctOf(B.scatLow, 0)[1]}) or 2 (${pctOf(B.scatLow, 0)[2]}). Two buttons shake briefly on the reels but do not start a bonus.</li></ul>
  <h3>The Ticker</h3>
  <ul><li>A stock ticker scrolls symbols and multipliers through the plaque above the reels on every spin.</li>
  <li>On ${oneIn(B.tick.p)} spins it stops and names one symbol and one multiplier, for example ${esc(symName(1))} x10.</li>
  <li>Matching symbols show the Ticker's multiplier when they land. It applies once to each line win made with the named symbol. Wins with other symbols pay as normal. A line of five whiskies is not multiplied.</li>
  <li>On ${pc(B.tick.pin, 0)} of stops the Ticker pins its symbol: the named symbol lands on reels 1, 2 and 3 along one of the 25 lines, so that line pays at least three of a kind, times the multiplier.</li>
  <li>A stop where the named symbol makes no win pays nothing extra.</li>
  <li>Which symbol: ${list([0, 1, 2, 3, 4, 5, 6, 7], B.tick.symW, s => esc(symName(s)))}.</li>
  <li>Which multiplier: ${list(LADDER.slice(1), B.tick.multW, v => 'x' + v)}.</li>
  <li>The Ticker does not run inside a bonus.</li>
  <li>The wake event: about ${oneIn(B.eventP)} spins the executive wakes. The board fills with ${esc(symName(0))} and the Ticker stops on ${esc(symName(0))} x250. This pays the max win, ${fmtPlain(GAME.cap)}x.</li></ul>
  <h3>Bonus 1: On The Rocks (3 Penthouse buttons)</h3>
  <ul><li>${rk.nat.spins} free spins. The reels hold no neat whisky and the Ticker does not run.</li>
  <li>On each free spin whisky glasses may land on the board. Each glass lands on a random cell that has no glass.</li>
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
  <li>Each respin, every empty cell has a chance to land a new cheque: ${pc((ci.nat || ci.std).pLand)} in a spun-in round (5 Penthouse buttons), ${pc(ci.std.pLand)} in a bought round (${fmtPlain(MODE.COMPOUND.cost)}x, also inside Blind Trust), ${pc(ci.bailout.pLand)} inside Bank Bailout. Cheques lock where they land. The forms that travel past in a spinning cell are for show only: they do not show the chances, and only the form a cell stops on counts. A cell may hold a form half in view for a moment before it stops: sometimes that form lands and sometimes it slips away. That is for show too and changes nothing.</li>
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
  <li><b>Spin</b> (the wide stone with the gold arrows): plays one round. Press it while a spin plays to speed that spin up: everything still plays, only faster. The next spin of a bonus plays at its own speed again. The result does not change.${FL.disabledSpacebar ? '' : ' The space bar does the same.'} With a mouse, a click on the reels also speeds it up.${FL.disabledAutoplay ? '' : ' Hold Spin' + (FL.disabledSpacebar ? '' : ' or the space bar') + ' down to keep spinning until you let go. A bonus stops it.'}</li>
  <li><b>Bet</b>: the minus and plus keys on the bar lower and raise the bet. A tap on the bet amount opens the list of bets. On a phone held upright the minus and plus keys stand in the row under the bar. On a phone held sideways there is no minus and plus: tap the bet amount, the gold arrow marks it. Every price in the game is a multiple of this bet.</li>
  ${FL.disabledAutoplay ? '' : '<li><b>Autoplay</b> (the small stone with the gold square): pick 10, 25, 50 or 100 spins. While it runs, press it or Spin to stop it. It also stops when a bonus starts or the balance runs low.</li>'}
  ${FL.disabledTurbo ? '' : '<li><b>Speed</b> (the small stone with the double arrow): press once for Turbo (one bolt), again for Super Turbo (two bolts), a third time for normal speed. The game says the speed when you change it. Your speed is kept for your next visit. Results do not change.</li>'}
  ${buyButtonRules()}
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
const v5r = () => { const V = GAME.cal.v5, T = GAME.cal.takeover; return { V, T, R5: V.round, spins: V.round.spins, ret: V.round.retSpins }; };
const tierWord = t => tierName(t);
const oddsList = mix => mix.map((p, i) => p > 0 ? `${tierWord(i + 1)} ${pc(p, 2)}` : '').filter(Boolean).join(', ');
const leftNames = t => [0].concat(V5CFG.STRIKE_ORDER.slice(tierInfo(t).open).reverse()).map(s => symName(s)).join(' and ');
const struckNames = (t, b) => V5CFG.STRIKE_ORDER.slice(0, tierInfo(t, b).open).map(s => symName(s)).join(', ');
const V6FIG = {
  spun: { 1: { avg: '78.2x', mid: '50x', onFloor: '72%' }, 2: { avg: '161.1x', mid: '100x', onFloor: '74%' }, 3: { avg: '1,389.6x', mid: '602x', onFloor: '35%' } },
  bought: { 1: { avg: '96.4x', mid: '60.75x', priceUp: '22.9%', onFloor: '38.5%', k1: '1 in 363' }, 2: { avg: '193.1x', mid: '120.1x', priceUp: '19.7%', onFloor: '37.2%', k1: '1 in 107' } },
  epicBig: '1,000x or more 1 round in 4, 5,000x or more 1 round in 21',
  cost: { BASE: '7.9%', TIP: '5.3%', BULL: '18.6%', T1: '22.9%', T2: '19.7%', BAILOUT: '32.0%' },
  maxOne: { BASE: '1 in 2.86 million', TIP: '1 in 1.05 million', BULL: '1 in 429,000', T1: '1 in 135,000', T2: '1 in 45,800', BAILOUT: '1 in 261' },
  bail: { none: '67.97%', round: '31.68%', max: '0.35%' },
};
const modeFig = k => GAME.modes.find(m => m.name === k) || {};
const V7FIG = !V7 ? null : {
  spun: { 1: { avg: '51.4x', mid: '24.4x', onFloor: '42.1%' }, 2: { avg: '88.5x', mid: '50x', onFloor: '53.3%' }, 3: { avg: '1,149.7x', mid: '591.1x', onFloor: '7.6%' } },
  bought: { 1: { avg: '96.5x', mid: '61x', onFloor: '39.1%' }, 2: { avg: '193.0x', mid: '123.8x', onFloor: '36.6%' } },
  epicBig: '500x or more 59.9% of the time, 1,000x or more 24.1% (about 1 round in 4), 5,000x or more 3.2% (about 1 in 31), and 1 round in 655 reaches 33,333x',
  paysPrice: 'A spun-in Hostile Takeover pays 100x or more 7.6% of the time, a Super Takeover 200x or more 4.7%, an Epic Takeover 500x or more 59.9%. No spun-in round pays under 5x. A Hostile Takeover pays under 25x 50.9% of the time',
  bonusOne: { BASE: 146, TIP: 49 }, roadOne: { BASE: 97, TIP: 98 }, glassSpin: { BASE: [32, 138], TIP: [33, 143] },
  arrive: { BASE: [164, 1464, 14636], TIP: [60, 383, 890] },
  bailRound: { avg: '1,413.8x', mid: '1,174.6x', k1: '63.9%', k5: '1.8%', onFloor: '8.9%' },
  bailRoundB: { avg: '6,237.0x', mid: '4,450.2x', k5: '35.1%', k10: '3.9%', low: '3,000x' },
};
const FIG = V7 ? { spun: V7FIG.spun, epicBig: V7FIG.epicBig,
  bought: { 1: Object.assign({ priceUp: pc(modeFig('T1').paysCost, 2), k1: '1 in ' + fmtPlain(Math.round(1 / modeFig('T1').p1000)) }, V7FIG.bought[1]), 2: Object.assign({ priceUp: pc(modeFig('T2').paysCost, 2), k1: '1 in ' + fmtPlain(Math.round(1 / modeFig('T2').p1000)) }, V7FIG.bought[2]) },
  cost: Object.fromEntries(GAME.modes.map(m => [m.name, pc(m.paysCost, 2)])), maxOne: Object.fromEntries(GAME.modes.map(m => [m.name, '1 in ' + fmtPlain(m.maxOneIn)])),
  bail: { none: pc(1 - modeFig('BAILOUT').hit, 2), round: pc(modeFig('BAILOUT').hit - GAME.cal.v5.bailout.max, 2), max: pc(GAME.cal.v5.bailout.max, 2) } } : V6FIG;
const ARRIVE = V7 ? V7FIG.arrive : { BASE: [223, 1892, 20408], TIP: [80, 518, 1211] };
const anyOne = k => V7 ? '1 in ' + fmtPlain(V7FIG.bonusOne[k]) : oneIn(GAME.cal.v5[k === 'TIP' ? 'tip' : 'spin'].p);
const roadStart = A => (A.win || [[1, A.reels, A.min]]).map(([a, b, n]) => `${n} or more whiskies on reel${b > a ? 's' : ''} ${a}${b > a ? ' and ' + b : ''}`).join(', or ');
const glOf = (t, bought) => { const m = tierMath(t, bought); return m && m.gl ? m.gl : null; };
const glN = g => Math.max(...g.openN);
const glOpenTxt = (t, bought) => { const g = glOf(t, bought); return g ? ` and ${glN(g)} gold glass${glN(g) > 1 ? 'es' : ''} already on the board` : ''; };
const glLandTxt = (t, bought) => { const g = glOf(t, bought); return g && g.p ? ` A gold glass can also land on a free spin (${pc(g.p, 2)} a spin).` : ''; };
const gcTxt = n => n + (n === 1 ? ' guaranteed contract' : ' guaranteed contracts');
const spreadOf = t => (((tierMath(t, true) || {}).guarW) || []).length || tierInfo(t).spins;
const spreadTxt = w => new Set(w).size === 1 ? `evenly over its ${w.length} free spins` : `on spin 1 to ${w.length} with ${pctOf(w).join(' / ')}`;
function buyText5(k) {
  const { V } = v5r(), B = t => tierInfo(t, true), N = t => tierInfo(t, false);
  const flo = t => B(t).least ? ` It always pays at least ${fmtPlain(B(t).least)}x your bet. If the free spins pay less, ${V5CFG.FLOOR.name} makes up the difference.` : '';
  const buyTier = t => `Starts ${tierName(t)} at once${N(t).open ? `, with ${struckNames(t, true)} already struck` : ', with every symbol in play'}${glOpenTxt(t, true)}. ${B(t).spins} free spins (a round the scatters start gets ${N(t).spins}) and ${gcTxt(B(t).guar)} in the first ${spreadOf(t)}.${flo(t)}${glLandTxt(t, true)}`;
  const bailFig = FIG.bail;
  return {
    TIP: `${recurringBuyText('TIP')} A Takeover round comes about ${anyOne('TIP')} spins instead of ${anyOne('BASE')}. More of these rounds are Super and Epic (${oddsList(V.tip.mix)}). Line wins still pay on your bet.`,
    BULL: `One spin where the Ticker always stops. The named symbol is about ${Math.round(GAME.cal.bull.tick.boost)} times as likely and symbols run along the rows. No scatters on this spin.`,
    T1: buyTier(1), T2: buyTier(2),
    BAILOUT: V7 ? `${recurringBuyText('BAILOUT')} All or nothing. ${bailFig.none}: nothing. ${bailFig.round}: a ${tierInfo(4).spins} free spin Takeover round, only ${leftNames(4)} left, ${glN(glOf(4))} gold glasses on the board, at least ${fmtPlain(floorOf(4))}x your bet. ${bailFig.max} (1 in ${Math.round(1 / V.bailout.max)}): the max win, ${fmtPlain(GAME.cap)}x.`  
      : `${recurringBuyText('BAILOUT')} All or nothing. ${bailFig.none}: nothing. ${bailFig.round}: a Takeover round that opens with only ${leftNames(4)} left${floorOf(4) ? ` and always pays at least ${fmtPlain(floorOf(4))}x your bet` : ''}. ${bailFig.max}: the max win, ${fmtPlain(GAME.cap)}x.`,
  }[k] || '';
}
function rulesHtml5() {
  const F = FACTS, c = F.c, cfg = GAME.cfg, B = c.base, { V, T, R5, spins, ret } = v5r(), FL = UI.flags || {};
  const money = x => fmtMoney(Math.round(x * S.bet)), sym = s => `<img class="r-sym" alt="" src="${artUrl('sym' + s)}">`;
  const list = (vals, w, f) => vals.map((v, i) => `${f(v)} ${pctOf(w)[i]}`).join(', ');
  const payRows = cfg.pay.map((p, s) => `<tr><td>${sym(s)}<span>${esc(symName(s))}</span></td>${p.map(v => `<td><b>${fmtPlain(v)}x</b><i>${esc(money(v))}</i></td>`).join('')}</tr>`).join('')
    + `<tr><td>${sym(WILD)}<span>${esc(symName(WILD))} (wild)</span></td><td></td><td></td><td><b>${fmtPlain(cfg.wild5)}x</b><i>${esc(money(cfg.wild5))}</i></td></tr>`
    + `<tr class="r-special"><td>${sym(SCAT)}<span>FS (scatter)</span></td><td colspan="3">Pays nothing by itself. 3, 4 or 5 start a Takeover round.</td></tr>`
    + `<tr class="r-special"><td>${sym(CONTRACT)}<span>CONTRACT</span></td><td colspan="3">Only in a Takeover round. Strikes the cheapest symbol left.</td></tr>`;
  const modeRows = GAME.modes.map(m => `<tr><td><b>${esc(m.label)}</b></td><td>${fmtPlain(m.cost)}x<i>${esc(fmtMoney(UI.priceOf(m.name)))}</i></td><td>${(m.rtp * 100).toFixed(1)}%</td><td>${fmtPlain(m.maxWin)}x</td></tr>`).join('');
  const lineSvg = L => `<svg class="r-line" viewBox="0 0 50 40">${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(h => `<rect x="${r * 10 + 1}" y="${h * 10 + 1}" width="8" height="8" class="${L[r] === h ? 'on' : ''}"/>`).join('')).join('')}</svg>`;
  const order = V5CFG.STRIKE_ORDER.map(s => esc(symName(s))).join(', '), A = V.A, gold = T.gold, top = esc(symName(0));
  const p3 = a => a.map(p => pc(p, 2)).join(' / ');
  const tierCol = f => [1, 2, 3].map(t => `<td>${f(tierInfo(t, false), tierInfo(t, true), t)}</td>`).join('');
  const struckTxt = I => I.open ? V5CFG.STRIKE_ORDER.slice(0, I.open).map(s => esc(symName(s))).join(', ') : 'none';
  const leastTxt = x => x ? fmtPlain(x) + 'x' : 'no minimum';
  const bullMult = list(LADDER.slice(1), GAME.cal.bull.tick.multW, v => 'x' + v);
  const boughtTxt = t => { const N = tierInfo(t, false), Bt = tierInfo(t, true); return `${Bt.spins} free spins, ${Bt.guar === N.guar ? 'the same ' : ''}${gcTxt(Bt.guar)}, ${Bt.least === N.least ? 'the same minimum of' : 'a minimum of'} ${leastTxt(Bt.least)}`; };
  const glassVals = g => { const sum = g.w.reduce((a, b) => a + b, 0); return g.v.map((v, i) => `x${v} ${(g.w[i] / sum * 100).toFixed(2).replace(/\.?0+$/, '')}%`).join(', '); };
  return `
  <p class="r-lead">${esc(GAME.name)} by ${esc(GAME.studio)}. 5 reels, 4 rows, 25 fixed lines. Return to player ${(GAME.modes[0].rtp * 100).toFixed(1)}% in every mode. The most a round can pay is ${fmtPlain(GAME.cap)}x the bet.</p>
  <h3>Paytable</h3>
  <p>Wins per line, as a multiple of the bet and at your bet of ${esc(fmtMoney(S.bet))}.</p>
  <table class="r-pay"><tr><th>Symbol</th><th>3</th><th>4</th><th>5</th></tr>${payRows}</table>
  <ul><li>Lines pay left to right, starting on reel 1, for 3, 4 or 5 of a kind. Only the highest win on a line is paid. Wins on different lines add up.</li>
  <li>Winning symbols light up one line at a time. Each line shows its win as the total counts up.</li>
  <li>${top} is the top symbol, ${esc(symName(7))} the lowest.</li>
  <li>A round can never pay more than ${fmtPlain(GAME.cap)}x. When the running total reaches it the round stops and pays exactly that.</li>
  <li>Nothing carries from one bet to the next. Every round stands alone.</li></ul>
  <h3>The 25 lines</h3><div class="r-lines">${cfg.lines.map((L, i) => `<span>${lineSvg(L)}<em>${i + 1}</em></span>`).join('')}</div>
  <h3>${sym(WILD)} Whisky (wild)</h3>
  <ul><li>The whisky stands in for any pay symbol. It does not stand in for the scatter or for a contract.</li>
  <li>Five whiskies on a line pay ${fmtPlain(cfg.wild5)}x. Three or four whiskies from reel 1 also count as ${top}. The line pays whichever is more: the ${top} win, or the longer line they make with the symbol that follows.</li>
  ${V7 ? `<li><b>Gold glass.</b> A whisky can carry a multiplier: a gold whisky glass. A glass is wild. When glasses sit on a winning line their multipliers are added together and multiply that line (a plain whisky adds nothing). A line of five whiskies is multiplied by its glasses too.</li>
  <li>Where gold glasses come from: the base game (a whisky that lands on a Spin or an Insider Tip spin is a gold glass ${pc(GAME.cal.v7.baseGl.p, 0)} of the time: ${list(GAME.cal.v7.baseGl.v, GAME.cal.v7.baseGl.w, v => 'x' + v)}; a spin shows a gold glass about 1 in ${V7FIG.glassSpin.BASE[0]} on Spin and 1 in ${V7FIG.glassSpin.TIP[0]} on Insider Tip, and one sits on a winning line about 1 in ${V7FIG.glassSpin.BASE[1]} and 1 in ${V7FIG.glassSpin.TIP[1]}), the glasses every Takeover round opens with, a glass that lands on a free spin, sealed deals, and ${esc(V5CFG.ROAD)} (every whisky holds as a glass).</li>
  <li>A glass keeps its value for the rest of the round. It is never struck and never replaced, and a contract never lands on a glass. At most ${gold.maxG} glasses on the board. Bull Run has no gold glasses.</li>` : `<li>A whisky glass with a multiplier (${esc(V5CFG.ROAD)}, sealed deals) is wild too. When glasses sit on a winning line their multipliers are added together and multiply that line.</li>`}</ul>
  <h3>The Ticker</h3>
  <ul><li>A stock ticker scrolls symbols and multipliers above the reels on every spin. On ${oneIn(B.tick.p)} spins it stops and names one symbol and one multiplier.</li>
  <li>On ${pc(B.tick.pin, 0)} of stops the Ticker pins its symbol: the named symbol lands on reels 1, 2 and 3 along one of the 25 lines, so that line pays at least three of a kind, times the multiplier.</li>
  <li>Matching symbols show the Ticker's multiplier when they land. It applies once to each line win made with the named symbol. Wins with other symbols pay as normal. ${V7 ? 'A line of five whiskies is not multiplied by the Ticker. A gold glass on a Ticker line multiplies as well: the glass multipliers are added together first, then the Ticker\'s.' : 'A line of five whiskies is not multiplied.'} A stop where the named symbol makes no win pays nothing extra.</li>
  <li>Which symbol: ${list([0, 1, 2, 3, 4, 5, 6, 7], B.tick.symW, s => esc(symName(s)))}.</li>
  <li>Which multiplier: ${list(LADDER.slice(1), B.tick.multW, v => 'x' + v)}.</li>
  <li>The Ticker does not run during ${esc(V5CFG.ROAD)} respins or inside a bonus.</li></ul>
  <h3>${esc(V5CFG.ROAD)}</h3>
  <ul><li>Starts when a normal spin shows ${roadStart(A)}. ${V7 ? `About 1 spin in ${V7FIG.roadOne.BASE} on Spin and 1 in ${V7FIG.roadOne.TIP} on Insider Tip.` : `About 1 spin in ${fmtPlain(V5CFG.ROAD_ONE_IN)}.`}</li>
  <li>The spin pays first. Then every whisky on the board holds as a glass and the other cells respin.</li>
  <li>${V7 ? 'A plain whisky holds at x1. ' : ''}${Array.from({ length: A.cap }, (_, i) => `Respin ${i + 1}: held glasses are x${LADDER[i + 1 - (A.lag || 0)] || 1}.`).join(' ')}</li>
  ${V7 ? `<li>A gold glass from the spin holds at its own value and climbs from there along the ladder, one step per respin: ${[3, 5, 10].map(v => { let x = v; return `an x${v} glass shows ${Array.from({ length: A.cap }, () => 'x' + (x = glassNext(x))).join(', ')}`; }).join('; ')}.</li>` : ''}
  <li>A new whisky that lands holds too: it is plain on the respin it lands, then climbs one step on each later respin.</li>
  <li>A respin that neither wins nor lands a new whisky ends the feature. At most ${A.cap} respins. No Ticker and no scatters during the respins.</li></ul>
  <h3>${sym(SCAT)} The scatter and the Board Vote</h3>
  <ul><li>At most one scatter per reel. It pays nothing by itself and breaks a line that runs through it.</li>
  <li>3, 4 or 5 scatters start a Takeover round. The trigger spin's own line wins are paid first.</li>
  <li>3 scatters: ${tierName(1)}. 4 scatters: ${tierName(2)}. 5 scatters: ${tierName(3)}. ${tierName(3)} can only be spun in this way: it is not sold in the buy menu.</li>
  <li><b>The Board Vote.</b> On a 3 scatter trigger the board votes: ${pc(V.vote[0], 0)} of the time the round is upgraded to ${tierName(2)}. On a 4 scatter trigger: ${pc(V.vote[1], 0)} of the time it is upgraded to ${tierName(3)}. The vote runs on every 3 and 4 scatter trigger, and the bars on screen are its true chances.</li>
  <li>A bonus comes about ${anyOne('BASE')} spins. With Insider Tip about ${anyOne('TIP')}.</li>
  <li>How often each round arrives. On Spin: ${[1, 2, 3].map(t => `${tierName(t)} about 1 in ${fmtPlain(ARRIVE.BASE[t - 1])}`).join(', ')}. On Insider Tip: ${[1, 2, 3].map(t => `${tierName(t)} about 1 in ${fmtPlain(ARRIVE.TIP[t - 1])}`).join(', ')}.</li></ul>
  <table class="r-modes r-tiers"><tr><th></th><th>Lands 3 / 4 / 5 scatters</th><th>Plays Hostile / Super / Epic</th></tr>
  <tr><td><b>Spin</b></td><td>${p3(V.spin.land)}</td><td>${p3(V.spin.mix)}</td></tr>
  <tr><td><b>Insider Tip</b></td><td>${p3(V.tip.land)}</td><td>${p3(V.tip.mix)}</td></tr></table>
  <ul><li>On other spins 0, 1 or 2 scatters can show. Two scatters shake briefly on the reels but do not start a Takeover round.</li></ul>
  <h3>${sym(CONTRACT)} The Takeover rounds</h3>
  <table class="r-modes r-tiers"><tr><th></th><th>${tierName(1)}</th><th>${tierName(2)}</th><th>${tierName(3)}</th></tr>
  <tr><td>Already struck when it opens</td>${tierCol(N => struckTxt(N))}</tr>
  <tr><td>Guaranteed contracts</td>${tierCol(N => N.guar)}</tr>
  ${V7 ? `<tr><td>Extra contract chance on every free spin</td>${tierCol(N => N.pC ? pc(N.pC, 2) : 'none')}</tr>
  <tr><td>Gold glasses on the board when free spin 1 starts</td>${tierCol(N => N.gl ? N.gl.open : 'none')}</tr>
  <tr><td>Chance one more gold glass lands on a free spin</td>${tierCol(N => N.gl && N.gl.p ? pc(N.gl.p, 2) : 'none')}</tr>` : ''}
  <tr><td>Free spins, spun in</td>${tierCol(N => N.spins)}</tr>
  <tr><td>Pays at least, spun in</td>${tierCol(N => leastTxt(N.least))}</tr>
  <tr><td>Free spins, bought</td>${tierCol((N, Bt, t) => t === 3 ? 'cannot be bought' : Bt.spins)}</tr>
  <tr><td>Pays at least, bought</td>${tierCol((N, Bt, t) => t === 3 ? 'cannot be bought' : leastTxt(Bt.least))}</tr></table>
  <ul><li><b>${tierName(1)}</b> (3 scatters): every symbol in play. Spun in: ${tierInfo(1).spins} free spins, ${gcTxt(tierInfo(1).guar)}, pays at least ${leastTxt(tierInfo(1).least)}. Bought (${fmtPlain(MODE.T1.cost)}x): ${boughtTxt(1)}.</li>
  <li><b>${tierName(2)}</b> (4 scatters): opens with ${struckTxt(tierInfo(2))} already struck. Spun in: ${tierInfo(2).spins} free spins, ${gcTxt(tierInfo(2).guar)}, pays at least ${leastTxt(tierInfo(2).least)}. Bought (${fmtPlain(MODE.T2.cost)}x): ${boughtTxt(2)}.</li>
  <li><b>${tierName(3)}</b> (5 scatters, or a 4 scatter trigger lifted by the Board Vote): <b>it can only be spun in. There is no ${tierName(3)} buy.</b> It opens with ${struckTxt(tierInfo(3))} already struck. It has ${tierInfo(3).spins} free spins and ${gcTxt(tierInfo(3).guar)}, and always pays at least ${leastTxt(tierInfo(3).least)}.</li>
  <li>The strike-off list beside the board shows the strike order, from the bottom up: ${order}. ${top} is never struck.</li>
  ${V7 ? `<li><b>Gold glasses in a Takeover round.</b> Before free spin 1 the board already carries gold glasses on random cells: ${[1, 2, 3].map(t => `${tierName(t)} ${glN(glOf(t))}`).join(', ')}; a bought ${tierName(1)} ${glN(glOf(1, true))} and a bought ${tierName(2)} ${glN(glOf(2, true))}; Bank Bailout's round ${glN(glOf(4))}. They stay for the whole round. A glass is wild, is never struck and never replaced, and a contract never lands on a glass.</li>
  <li><b>Landing glass.</b> On each free spin, before the board pays, one more gold glass can land on a random free cell (no glass, no scatter): ${[2, 3].map(t => `${tierName(t)} ${pc(glOf(t).p, 2)}`).join(', ')}, a bought ${tierName(2)} ${pc(glOf(2, true).p, 2)} a spin. ${tierName(1)}, a bought ${tierName(1)} and Bank Bailout's round have only their opening glasses.</li>
  <li><b>Value of an opening or landing glass.</b> ${tierName(1)}: ${glassVals(glOf(1))}. ${tierName(2)} (and a bought ${tierName(2)}): ${glassVals(glOf(2))}. ${tierName(3)}: ${glassVals(glOf(3))}. A bought ${tierName(1)}: ${glassVals(glOf(1, true))}. Bank Bailout's round: ${glassVals(glOf(4))}.</li>` : ''}
  <li><b>Contracts.</b> When a contract lands, the board first pays its lines as it stands. Then the lowest symbol still in play is struck: every copy of it, and the contract, leave the board and the cells refill from the symbols that are left. The refill can bring another contract (${pc(R5.chainP, 0)} chance each time), up to ${R5.maxChain} contracts on one spin. After the last one the board pays again.</li>
  <li><b>Guaranteed contracts.</b> Every round has its guaranteed contracts (${[1, 2, 3].map(t => tierInfo(t).guar + ' in ' + tierName(t)).join(', ')}). ${V7 ? `Each one falls on one of the free spins of its round: ${[1, 2, 3].map(t => `${tierName(t)} ${spreadTxt(tierMath(t, false).guarW)}`).join('; ')}. A bought round: ${[1, 2].map(t => `${tierName(t)} ${spreadTxt(tierMath(t, true).guarW)}`).join('; ')}.` : `Each one falls on one of the first ${spins} free spins, most often in the middle of the round.`} Two can fall on the same spin.</li>
  <li><b>Extra contracts.</b> ${V7 ? `None in a spun-in round: only the ${pc(R5.chainP, 0)} refill chain can bring one.` : `On every free spin one more contract can land: ${[1, 2].map(t => `${tierName(t)} ${pc(tierInfo(t).pC, 2)} of spins`).join(', ')}, ${tierName(3)} none (only the ${pc(R5.chainP, 0)} refill chain can bring one).`} In a bought round: ${[1, 2].map(t => `${tierName(t)} ${pc(tierInfo(t, true).pC, 3)}`).join(', ')}.</li>
  <li><b>Sealed deal.</b> When only ${top} is left, a contract becomes a gold whisky glass that stays on its cell for the rest of the round, with a multiplier: ${list(gold.v, gold.w, v => 'x' + v)}. At most ${gold.maxG} glasses.</li>
  <li><b>More spins.</b> ${pc(R5.pRet, 0)} of free spins land 3 scatters: +${ret} free spins, at most ${R5.maxRet} times a round.</li>
  <li><b>${esc(V5CFG.FLOOR.name)} (the minimum).</b> A spun-in round always pays at least its minimum: ${leastTxt(tierInfo(1).least)} for ${tierName(1)}, ${leastTxt(tierInfo(2).least)} for ${tierName(2)}, ${leastTxt(tierInfo(3).least)} for ${tierName(3)}. ${[1, 2].every(t => floorOf(t, true) === floorOf(t, false)) ? 'A bought round has the same minimum as the spun-in round of its kind' : `A bought round has its own minimum: ${leastTxt(floorOf(1, true))} for ${tierName(1)}, ${leastTxt(floorOf(2, true))} for ${tierName(2)}`}, and Bank Bailout's round has ${leastTxt(floorOf(4))}. The minimum counts the round's own free spins; the trigger spin's line wins are paid on top. If the free spins paid less, the difference is paid as one last step when the round ends, with its own line in the win summary.</li>
<li><b>Takeover results.</b> These figures cover the full round, including any line wins on the triggering spin. Each group uses only the rounds that reached that Takeover.</li><li><b>Spin.</b> Hostile Takeover averaged 51.8x. Its median was 25x and 36.0% ended at the minimum. Super Takeover averaged 88.9x. Its median was 50.75x and 45.6% ended at the minimum. Epic Takeover averaged 1,150.0x. Its median was 591.30x and 6.6% ended at the minimum.</li><li><b>Insider Tip.</b> Hostile Takeover averaged 51.4x. Its median was 24.90x and 36.4% ended at the minimum. Super Takeover averaged 88.6x. Its median was 50.60x and 45.7% ended at the minimum. Epic Takeover averaged 1,156.1x. Its median was 586.80x and 6.5% ended at the minimum.</li><li><b>Direct entries.</b> Hostile Takeover averaged 96.5x. Its median was 61x and 39.2% ended at the minimum. Super Takeover averaged 193.0x. Its median was 123.80x and 36.6% ended at the minimum.</li>
  <li><b>Bank Bailout's round</b> opens with only ${esc(leftNames(4))} left, with ${tierInfo(4).guar} guaranteed contract${tierInfo(4).guar === 1 ? '' : 's'}${floorOf(4) ? `, and always pays at least ${fmtPlain(floorOf(4))}x` : ''}. It has no extra contract chance; a refill can still bring one (${pc(R5.chainP, 0)}).${V7 ? ` It has ${tierInfo(4).spins} free spins (${pc(R5.pRet, 0)} of free spins can still add ${ret} more, as anywhere), with ${glN(glOf(4))} gold glasses already on the board (${V7B ? glOf(4).v.map(v => 'x' + v).join(' or ') + ' each' : glassVals(glOf(4))}) and no landing glass. Its guaranteed contract falls on spin 1 or spin 2${V7B ? '' : ` (${pctOf(tierMath(4).guarW).join(' / ')})`}. ${V7B ? `In this branch the round pays ${V7FIG.bailRoundB.avg} on average and ${V7FIG.bailRoundB.mid} in the middle, 5,000x or more ${V7FIG.bailRoundB.k5} of the time and 10,000x or more ${V7FIG.bailRoundB.k10}. A round under ${V7FIG.bailRoundB.low} can still be drawn, but so rarely that it rounds to 0%.` : `What it pays: ${V7FIG.bailRound.avg} on average and ${V7FIG.bailRound.mid} in the middle, 1,000x or more ${V7FIG.bailRound.k1} of the time, 5,000x or more ${V7FIG.bailRound.k5}, and it ends on its minimum ${V7FIG.bailRound.onFloor} of the time.`} A Bank Bailout buy pays 1,000x or more about 1 time in ${Math.round(1 / modeFig('BAILOUT').p1000)} (${pc(modeFig('BAILOUT').p1000, 2)}).` : ''}</li>
  <li>The round stops at ${fmtPlain(GAME.cap)}x.</li></ul>
  <h3>Multipliers</h3>
  <p>Only these multipliers exist anywhere in the game: ${ladderText()}.</p>
  <h3>The max win, ${fmtPlain(GAME.cap)}x</h3>
  <ul><li>The wake event: about ${oneIn(V.eventP)} spins the executive wakes, the board fills with ${top} and the Ticker stops on ${top} x250.</li>
  <li>Any Takeover round that reaches ${fmtPlain(GAME.cap)}x.</li>
  <li>Bull Run.</li>
  <li>Bank Bailout: the straight max win${V7 ? ` (${pc(V.bailout.max, 2)} of buys, exactly 1 in ${Math.round(1 / V.bailout.max)})` : ''}, or its round.</li>
  <li>On a normal spin the max win comes about ${V7 ? FIG.maxOne.BASE : '1 in 2.9 million'} spins.</li></ul>
  <h3>Bet modes</h3>
  <table class="r-modes"><tr><th>Mode</th><th>Price</th><th>RTP</th><th>Max win</th></tr>${modeRows}</table>
  <ul class="r-modes-what">
  <li><b>Spin</b>: the base game.</li>
  ${BUY_ORDER.map(k => `<li><b>${esc(MODE[k].label)}</b> (${fmtPlain(MODE[k].cost)}x the bet): ${esc(buyText(k))}${k === 'BULL' ? ` Its own multiplier table: ${bullMult}.` : ''}</li>`).join('')}
  <li>A direct Takeover entry starts with a non-paying scatter board. The price of a mode never multiplies the symbol awards.</li>
  <li>How often a mode pays its cost or more, and how often it reaches the max win: ${[['BASE', 'Spin'], ['TIP', 'Insider Tip'], ['BULL', 'Bull Run'], ['T1', 'Hostile Takeover buy'], ['T2', 'Super Takeover buy'], ['BAILOUT', 'Bank Bailout']].filter(([k]) => FIG.cost[k]).map(([k, n]) => `${n} ${FIG.cost[k]}, max win ${FIG.maxOne[k]}`).join('; ')}.</li>
  ${V7 ? `<li>How often a mode pays anything, and how often it pays 1,000x or more: ${GAME.modes.map(m => `${esc(m.label)}${m.name === 'T1' ? ' buy' : m.name === 'T2' ? ' buy' : ''} ${pc(m.hit, 2)} and ${oneIn(m.p1000)}`).join('; ')}.</li>` : ''}</ul>
  <h3>Buttons</h3>
  <ul>
  <li><b>Spin</b>: plays one round. ${FL.disabledSlamstop ? '' : 'Press it during a spin to speed that spin up.'} The result does not change.${FL.disabledSpacebar ? '' : ' The space bar does the same.'}</li>
  <li><b>Bet</b>: the minus and plus keys lower and raise the bet. A tap on the bet amount opens the list of bets.</li>
  ${FL.disabledAutoplay ? '' : '<li><b>Autoplay</b>: choose 10, 25, 50 or 100 spins to start. The price shown applies to each spin, including any active Insider Tip or Bank Bailout. Press Stop to cancel remaining spins. It stops when a bonus starts or the balance runs low.</li>'}
  ${FL.disabledTurbo ? '' : '<li><b>Speed</b>: Turbo (one bolt).'+(FL.disabledSuperTurbo?'':' Press again for Super Turbo (two bolts).')+' Results do not change.</li>'}
  ${buyButtonRules()}
  <li><b>Menu</b>: this panel, with the settings on top and the rules under them. <b>Close</b> closes any panel.</li>
  <li><b>Sound</b>: one switch for all sound, on or off. <b>Menu</b> has the same switch, a volume slider for the music and a volume slider for the effects${FL.disabledFullscreen ? '' : ', and a full screen switch'}.</li>
  <li><b>Big wins</b>: a win of 10 times the bet or more is counted up on its own screen: ${CFG.TIERS.map(t => `${esc(t[1])} (${fmtPlain(t[0])}x and up)`).join(', ')}.</li>
  <li><b>Open rounds</b>: if the game closes during a bonus, it picks the bonus up where it was when you come back.</li></ul>
  <h3>Fair play</h3>
  <p>Each round is independent of every other round. Nothing carries over between rounds. The biggest possible win is ${fmtPlain(GAME.cap)}x the bet, and a round stops the moment it reaches it.</p>
  <h3>Disclaimer</h3>
  <p class="stake-disc" id="engineDisclaimer">Malfunction voids all wins and plays. A consistent internet connection is required. In the event of a disconnection, reload the game to finish any uncompleted rounds. The expected return is calculated over many plays. The game display is not representative of any physical device and is for illustrative purposes only. Winnings are settled according to the amount received from the Remote Game Server and not from events within the web browser. TM and &copy; 2026 Engine.</p>
  <p class="stake-disc">${STAKE_COPYRIGHT}</p>
  <p class="r-ver">Math v${esc(GAME.ver)} ${esc(GAME.hash)}</p>`;
}
addEventListener('error', e => { S.errors.push(String(e.message)); trace('error', String(e.message)); });
addEventListener('unhandledrejection', e => { S.errors.push(String(e.reason)); trace('rejection', String(e.reason)); });
async function endRoundSafely() {
  for (let i = 0; ; i++) {
    try { const r = await Server.endRound(); toastClear(); return r; }
    catch (e) {
      if (e.code === 'ERR_VAL') { trace('endRoundGone', e.code); let b = null; try { b = await Server.balance(); } catch (e2) {   } if(!b?.balance) throw new ApiError('ERR_NET',0); toastClear(); return b; }
      if(i>=3 || !['ERR_NET','ERR_HTTP','ERR_GEN','ERR_ACT'].includes(e.code)) throw e;
      trace('endRoundRetry', { code: e.code, i });
      toast('Lost the server for a moment. Your win is safe. Retrying...', 0, true);
      await sleep(Math.min(5000, 600 + i * 800));
    }
  }
}
async function runRound(round, from) {
  if (!round || !round.ev || !Array.isArray(round.ev.steps) || !round.ev.steps.length) throw new ApiError('ERR_VAL', 0, 'no round data');
  let out; try { out = await playRound(round, from); } finally { Sfx.stopHeld('roundEnd'); }
  if (!STAKE.replay && (round.active===true || (round.active==null && round.payout>0))) { const r=await endRoundSafely(); if(r && r.balance) S.balance=r.balance.amount; }
  S.n++;
  UI.draw();
}
async function resumeFromServer(reason) {
  const a=await Server.auth(); if(a.round?.active&&(!a.round.ev?.steps?.length || !MODE[a.round.mode])) throw new ApiError('ERR_VAL',400); UI.config=stakeConfig(a); S.levels=UI.config.betLevels; if(!S.levels.includes(S.bet))S.bet=UI.config.defaultBetLevel; S.balance=a.balance.amount; UI.draw();
  if (a.round && a.round.active && a.round.ev) { trace('resume', { reason, betID: a.round.betID }); if (S.levels.includes(a.round.amount)) S.bet = a.round.amount; await runRound(a.round, +a.round.event || 0); return true; }
  return false;
}
async function refreshAfterFault() {
  Board.clearWins(); Board.resetFx(); Bonus.hide(); Ticker.idle(); S.inBonus = false; $('card').hidden = true; Time.ff = false; Time.slam = false; Sfx.music('musicBase'); setMascotState('idle');
  try {const a=await Server.auth();S.balance=a.balance.amount;if(a.round?.active) UI.fatal('Please reload the game to finish your open round.');}catch(e){UI.fatal(errText(e));}
}
const FATAL = new Set(['ERR_IS', 'ERR_ATE', 'ERR_LOC', 'ERR_MAINTENANCE', 'ERR_LAUNCH']);
async function startRound(mode) {
  if (STAKE.replay || S.busy || document.hidden || !UI.config || !$('fatal').hidden || UI.isOpen()) return;
  const m = mode || S.armed || 'BASE', amount = S.bet;
  if(!MODE[m] || !S.levels.includes(amount) || (m!=='BASE' && UI.flags.disabledBuyFeature)) {Auto.stop(); toast(ERR_TEXT.ERR_VAL); return;}
  if (UI.priceOf(m) > S.balance) { Auto.stop(); toast(ERR_TEXT.ERR_IPB); return; }
  if (S.buy && m === S.buy) { S.buy = null; trace('buySpin', { mode: m, price: UI.priceOf(m) }); }
  S.busy = true; Time.slam = false; Time.guard = 0; S.win = 0; $('roWin').classList.remove('hit'); UI.closeAll(); UI.draw();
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
      toast(errText(e));
      try { const had = await resumeFromServer(e.code); if (!had && e.code === 'ERR_VAL') toast('That spin was refused. Check your bet.'); }
      catch(e2){ UI.fatal(errText(e2)); }
    } else toast(errText(e));
  } finally {
    S.busy = false; Time.slam = false; UI.draw();
    trace('roundDone', { balance: S.balance });
    if(Auto.left>0)Auto.next();
  }
}
function cardTap() { if (tapResolve) tapped(); else if (Card.pre) window.__SC.slam(); }
window.__SC.game = { state: () => !UI.config || $('loader') || UI.isOpen() || !$('fatal').hidden || Auto.left > 0 ? 'blocked' : window.__waiting ? 'wait' : S.busy || S.inBonus ? 'busy' : 'idle', spin: () => {}, disabled: () => !!(UI.flags.disabledSpacebar || (UI.flags.disabledSlamstop && S.busy)) };
function skip() { if (!$('card').hidden) { cardTap(); return; } if (UI.flags.disabledSlamstop || Time.slam) return; if (performance.now() < Time.guard) { trace('skipGuarded'); return; } window.__SC.slam(); trace('speedUp'); }
function pressSpin() {
  if (!UI.config || UI.isOpen() || !$('fatal').hidden) return;
  if (STAKE.replay) { if(S.busy)skip();else stakeReplayPlay(); return; }
  if (Auto.left > 0) { Auto.stop(); return; }
  if (S.busy) { skip(); return; }
  startRound(S.buy || undefined);
}
async function boot() {
  if(STAKE.social)startSocial();
  Sfx.init();
  { const v = +store.get(SPEED_KEY); if (v >= 0 && v <= 2) S.speed = v | 0; }
  const ident = window.Hld;
  const loadFailed = e => {
    S.errors.push(String(e));
    $('loaderMsg').textContent = 'Could not load the game. Check your connection and reload.';
    if (ident && ident.up()) ident.fail('Could not load the game. Check your connection and tap to reload.');
    else $('loader').addEventListener('click', () => location.reload(), { once: true });
  };
  const connecting = STAKE.replay ? stakeReplayLoad() : Server.auth();
  connecting.then(a => {
    if (ident && (a.replay || (a.round && a.round.active))) ident.skip();
  }, e => { if (ident) ident.fail(errText(e)); });
  { const lg = $('loaderLogo'); lg.onload = () => $('loader').classList.add('art'); if (lg.complete && lg.naturalWidth) lg.onload(); else if (!lg.getAttribute('src')) lg.src = artUrl('logo'); }
  try {
    const office = await loadArt(p => {
      $('loaderFill').style.width = Math.round(p * 100) + '%';
      if (ident) ident.prog(.90 * p);
    });
    $('loader').prepend(office);
    if (ident) ident.prog(.92);
  } catch (e) { loadFailed(e); return; }
  const showOffice = () => $('bg').prepend($('office'));
  Letters.init(); Gold.init(); Count.init();
  document.documentElement.style.setProperty('--stone', `url(${artUrl('hudPanelM')})`); document.documentElement.style.setProperty('--tile', `url(${artUrl('hudBuy')})`); document.documentElement.style.setProperty('--slab', `url(${artUrl('stoneCard')})`);
  $('frame').src = artUrl('frame'); $('logo').src = artUrl('logo'); $('ledge').src = artUrl('ledge'); $('iAuto').src = $('iTurbo').src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; $('chairGround').src = artUrl('chairGround'); Mascot.init();
  for (const [id, k] of [['iArrow', 'hudBuy'], ['kMenu', 'iconMenu'], ['kMinus', 'iconMinus'], ['kPlus', 'iconPlus'], ['kSound', 'iconSound'], ['kMuted', 'iconMuted'], ['iSpin', 'hudSpin']]) $(id).src = artUrl(k);
  Board.grid = [[4, 1, 6, 3], [7, 5, 0, 2], [3, 6, 4, 1], [5, 2, 7, 0], [6, 0, 3, 5]];
  Ticker.build(); Room.build(); Layout.apply(); UI.init(); Paint.start();
  let lw = innerWidth, lh = innerHeight; const relay = () => { if (innerWidth === lw && innerHeight === lh) return; lw = innerWidth; lh = innerHeight; Layout.apply(); };
  addEventListener('resize', relay); addEventListener('orientationchange', () => setTimeout(relay, 60));
  if (window.ResizeObserver) new ResizeObserver(relay).observe(document.documentElement);
  let a;
  try { a=await connecting; if(a.round?.active&&(!a.round.ev?.steps?.length || !MODE[a.round.mode])) throw new ApiError('ERR_VAL',400); UI.config=a.replay?a.config:stakeConfig(a); }
  catch (e) { showOffice(); $('loader').remove(); document.body.classList.add('ready'); UI.fatal(errText(e)); return; }
  Layout.apply();
  S.levels = UI.config.betLevels; S.bet = UI.config.defaultBetLevel; S.balance = a.balance.amount;
  if (a.round && a.round.active) {
    const amt = a.round.amount, m = MODE[a.round.mode], base = m && m.cost > 1 ? Math.round(amt / m.cost) : 0;
    if (S.levels.includes(amt)) S.bet = amt; else if (base && S.levels.includes(base)) S.bet = base;
  }
  UI.draw(); CardFx.size();
  if (ident) ident.prog(.94);
  const setup = [warmCard().then(warmMore), Count.ready, Promise.race([Mascot.mounted || 0, sleep(20000)])];
  const showSplash = !a.replay && !(a.round && a.round.active);
  const splash = showSplash ? new Promise(done => {
    const lad = LADDER.filter(v => v > 1), top = Math.max(...LADDER), W = s => s.split(' ').map(w => `<span class="pt">${w}</span>`).join(' ');
    const lbox = lad.map((v, i) => `<span class="pt${i === lad.length - 1 ? ' hold' : ''}" style="--k:${i}">x${v}</span>`).join('');
    const card = (src, title, hero, line, num) => `<div class="sp-card"><img class="sp-bg" alt="" src="${artUrl(src)}" draggable="false"><div class="sp-glow"></div><b class="sp-title">${W(title)}</b>${hero}${line ? `<p class="sp-line">${line}</p>` : ''}${num || ''}</div>`;
    $('splashCards').innerHTML = card('cardTicker', 'THE TICKER', `<div class="sp-hero"><img class="tk-boat" alt="" src="${artUrl('sym0')}"><span class="tk-box">${lbox}</span></div>`, `Multipliers up to x${top}`)
      + card('cardTakeover', 'TAKEOVER ROUNDS', `<div class="sp-hero sc">${[0, 1, 2].map(() => `<span class="sc-i"><img alt="" src="${artUrl('sym' + SCAT)}"></span>`).join('')}</div>`, '3, 4 or 5 scatters start a Takeover')
      + card('cardMaxwin', 'MAX WIN', `<div class="sp-hero"><span class="mx-bars"><img alt="" src="${artUrl('egg_goldStack')}"><i class="mx-star"></i><i class="mx-star"></i><i class="mx-star"></i></span></div>`, '', `<b id="splashMax" class="sp-num pt">${fmtX(GAME.cap)}</b>`);
    const NOINTRO = 'onepct.nointro', lean = store.get(NOINTRO) === '1', ld = $('loader'), go = $('splashGo');
    if (!lean) Room.splash();
    if (lean) { $('splashCards').innerHTML = ''; ld.classList.add('lean'); }
    go.firstElementChild.textContent = matchMedia('(hover: none) and (pointer: coarse)').matches ? 'TAP TO CONTINUE' : 'CLICK TO CONTINUE';
    if (ident && ident.up()) {
      ld.inert = true; ld.classList.add('wait');
      addEventListener('hld:gone', () => { ld.inert = false; ld.classList.remove('wait');  }, { once: true });
    }
    ld.classList.add('splash'); $('splash').hidden = false; Paint.in($('splash'));
    const box = $('splashSkipBox'); box.checked = false; box.onchange = () => { store.set(NOINTRO, box.checked ? '1' : '0'); Sfx.init(); Sfx.play('click'); };
    let went = false; const start = () => { if (went) return; went = true; document.removeEventListener('click', anyTap, true); removeEventListener('keydown', anyKey, true); done(); };
    const anyTap = e => { if (e.target === go || go.contains(e.target) || (e.target.closest && e.target.closest('#splashSkip, a, input'))) return; if (!(ld.contains(e.target))) return; go.click(); };
    const anyKey = e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(Tab|Escape|Shift|Control|Alt|Meta|CapsLock|F\d+)$/.test(e.key) || (window.Hld && Hld.up())) return; const a = document.activeElement; if (a === box || a === go) return; e.preventDefault(); go.click(); };
    document.addEventListener('click', anyTap, true); addEventListener('keydown', anyKey, true);
    go.addEventListener('click', start, { once: true });
  }) : null;
  try {
    let finished = 0;
    await Promise.all(setup.map(async job => {
      await job;
      if (ident && ++finished < setup.length) ident.prog((94 + finished * 2) / 100);
    }));
  } catch (e) { loadFailed(e); return; }
  if (ident && ident.up()) {
    if (!splash) { showOffice(); $('loader').hidden = true; }
    await new Promise(resolve => {
      addEventListener('hld:gone', resolve, { once: true });
      ident.done();
    });
  }
  if (splash) await splash;
  if (!$('bg').contains($('office'))) showOffice();
  $('loader').remove(); document.body.classList.add('ready');
  Sfx.load(); Sfx.music('musicBase');
  if (a.replay) { stakeReplayReady(); return; }
  if (a.round && a.round.active && a.round.ev) {
    S.busy = true; UI.draw();
    try { await runRound(a.round, +a.round.event || 0); } catch (e) { S.errors.push('resume: ' + String(e && e.stack || e)); toast('Your open round could not be shown. Your balance is safe.'); await refreshAfterFault(); }
    finally { S.busy = false; UI.draw(); }
  }
}
function stakeConfig(a) {
  const c = Object.assign({}, a.config || {});
  if (!a.balance || !Number.isSafeInteger(a.balance.amount) || a.balance.amount<0 || !Array.isArray(c.betLevels)) throw new ApiError('ERR_VAL',400);
  const code=String(a.balance.currency || STAKE.currency).toUpperCase(); if(!/^[A-Z]{3,6}$/.test(code)) throw new ApiError('ERR_VAL',400);
  STAKE.currency=code;
  const ok=c.betLevels.map(Number).filter(l=>Number.isSafeInteger(l)&&l>0&&l>=0.01*API&&l<=500*API&&(!c.minBet||l>=c.minBet)&&(!c.maxBet||l<=c.maxBet)&&(!c.stepBet||l%c.stepBet===0));
  if(!ok.length)throw new ApiError('ERR_VAL',400);
  c.betLevels=[...new Set(ok)].sort((a,b)=>a-b);
  c.defaultBetLevel=ok.includes(+c.defaultBetLevel)?+c.defaultBetLevel:c.betLevels[0];
  const f=STAKE.flags={...c.jurisdiction};
  f.disabledAutoplay=!!(f.disabledAutoplay||f.disabledAutoPlay);
  f.disabledSlamstop=!!(f.disabledSlamstop||f.disabledSlamStop);
  f.disabledSpacebar=!!(f.disabledSpacebar||f.disabledSpaceBar);
  if(f.socialCasino||/^X(SC|GC|EC)$/.test(code))STAKE.social=true;
  stakeApplyFlags();
  return c;
}
function stakeApplyFlags() {
  const f = UI.flags = STAKE.flags;
  if (f.disabledTurbo) { S.speed = 0; $('bTurbo').hidden = true; } else if (f.disabledSuperTurbo && S.speed > 1) S.speed = 1;
  if (f.disabledAutoplay) $('bAuto').hidden = true;
  if (f.disabledBuyFeature) { $('bBuy').hidden = true; S.buy=S.armed=null; }
  document.documentElement.classList.toggle('stake-nobuy', !!f.disabledBuyFeature);
  if (STAKE.social) startSocial();
}
async function stakeMinRound(t0) { const min = +STAKE.flags.minimumRoundDuration || 0, gone = performance.now() - t0; if (min > gone && !FAST) await sleep(min - gone); }
setInterval(async () => { if (STAKE.replay || document.hidden || !UI.config || S.busy || Auto.left > 0 || !STAKE.sid || !$('fatal').hidden) return; try { const roundBefore=S.n, b = await Server.balance(); if (!S.busy && roundBefore===S.n) { S.balance = b.balance.amount; UI.draw(); } } catch (e) { trace('balancePoll', e.code); } }, 60000);
const RP = { round: null, cost: 0, label: '', played: false };
async function stakeReplayLoad() {
  const mode=(Q.get('mode') || 'BASE').toUpperCase(), rawAmount=Number(Q.get('amount')), amount=Number.isSafeInteger(rawAmount)&&rawAmount>0&&rawAmount<=Number.MAX_SAFE_INTEGER/GAME.cap?rawAmount:API;
  const complete=['game','version','event'].every(k=>{const v=Q.get(k)||'';return v && !/^\.{1,2}$/.test(v) && !/[\x00-\x1f]/.test(v);});
  if(!complete || !Number.isSafeInteger(amount) || amount<=0 || !MODE[mode]) throw new ApiError('ERR_VAL',400);
  const d = await Server.replay(Q.get('game') || '', Q.get('version') || '', mode, Q.get('event') || '');
  const r = normRound({ state: d.state, payoutMultiplier: d.payoutMultiplier, mode, amount, active: false, betID: 'Replay' }, mode, amount);
  if (!r.ev || !Array.isArray(r.ev.steps) || !r.ev.steps.length) throw new ApiError('ERR_VAL', 404, 'no replay data');
  const def = MODE[mode]; if (!def) throw new ApiError('ERR_VAL', 404, 'unknown mode');
  const costMult = +d.costMultiplier || def.cost;
  if (r.finalH != null) r.payout = Math.round(r.finalH * amount / 100);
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
  S.busy = true; Time.slam = false; Time.guard = 0; UI.draw();
  try { await playRound(Object.assign({}, RP.round)); trace('replayDone', { payout: RP.round.payout }); }
  catch (e) { S.errors.push('replay: ' + String(e && e.stack || e)); trace('replayError', String(e && e.message)); toast('This replay could not be shown.'); }
  finally { Sfx.stopHeld('roundEnd'); S.busy = false; Time.slam = false; RP.played = true; $('replayInfo').textContent = replayLine(true); UI.draw(); }
}
boot();
})();
