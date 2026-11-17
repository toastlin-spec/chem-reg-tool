/* 化學品法規速查表：法規清單資料
 * PEL：勞工作業場所容許暴露標準 附表一（114.04.11 修正，116.01.01 施行版本）
 *   欄位：編號|中文名稱|英文名稱|CAS|符號|ppm|mg/m3|備註（O1~O3=第一~三種有機溶劑；S甲/S乙/S丙1/S丙2/S丙3/S丁=特定化學物質；其餘為原備註文字，以;分隔）
 * TOX：列管毒性化學物質及其運作管理事項 附表一（115.04.27 修正）
 *   欄位：列管編號|序號|中文名稱|英文名稱|CAS|管制濃度%|分級運作量kg（-為無）|毒性分類
 * CC：列管關注化學物質及其運作管理事項 附表一~三
 *   欄位：列管編號|序號|中文名稱|英文名稱|CAS|管制濃度%|具危害性(Y/N)|運送分級運作量kg|運作分級運作量kg|類別
  * PM2／PM3：優先管理化學品指定名單（見檔案後段說明）
 * MON_SC：勞工作業環境監測實施辦法 附表二（特定化學物質）對應之容許暴露標準編號
 */
window.CHEM_DATA = {
PEL: `1|乙醛|Acetaldehyde|75-07-0||100|180|
2|醋酸|Acetic acid|64-19-7||10|25|
3|乙酸酐|Acetic anhydride|108-24-7||5|21|
4|丙酮|Acetone|67-64-1||200|475|O2
5|乙腈|Acetonitrile|75-05-8||40|67|
6|四溴化乙炔（1,1,2,2-四溴乙烷）|Acetylene tetrabromide|79-27-6||1|14|
7|丙烯醛|Acrolein|107-02-8|皮|0.1|0.23|
8|丙烯醯胺|Acrylamide|79-06-1|皮||0.03|S丙1
9|丙烯酸|Acrylic acid|79-10-7|皮|10|30|
10|丙烯腈|Acrylonitrile|107-13-1|皮|2|4.3|S丙1
11|阿特靈|Aldrin|309-00-2|皮|||禁止製造、輸入、販賣及使用之毒性化學物質
12|2-丙烯-1-醇|Allyl alcohol|107-18-6|皮|2|4.8|
13|3-氯丙烯|Allyl chloride|107-05-1||1|3|
14|丙烯基縮水甘油醚|Allyl glycidyl ether (AGE)|106-92-3|高|5|23|
15|鋁及其不溶性化合物（以鋁計）|Aluminum and its insoluble compounds (as Al)|7429-90-5|||5|可呼吸性粉塵
16|4-胺基聯苯及其鹽類|4-Aminodiphenyl and its salts|92-67-1|皮瘤|||S甲;禁止製造、輸入、販賣及使用之毒性化學物質
17|2-胺吡啶|2-Aminopyridine|504-29-0||0.5|1.9|
18|氨|Ammonia|7664-41-7||50|35|S丁
19|氯化銨（燻煙）|Ammonium chloride (fume)|12125-02-9|||10|
20|乙酸正戊酯|n-Amyl acetate|628-63-7||100|532|O2
21|乙酸第二戊酯|sec-Amyl acetate|626-38-0||125|665|
22|苯胺|Aniline|62-53-3|皮|2|7.6|
23|甲氧苯胺（鄰、對異構物）|Anisidine (o-, p-isomers)|29191-52-4|皮|0.1|0.5|
24|銻及其化合物（以銻計）|Antimony and its compounds (as Sb)|7440-36-0|||0.5|
25|安妥（α-萘硫脲）|ANTU (α-Naphthyl thiourea)|86-88-4|||0.3|
26|砷及其無機化合物（以砷計）|Arsenic and its inorganic compounds (as As)|7440-38-2|瘤||0.01|S丙3
27|有機砷化合物（以砷計）|Arsenic organic compounds (as As)|7440-38-2|||0.5|S丙3
28|砷化氫|Arsine|7784-42-1||0.05|0.16|S丙3
29|奧黃|Auramine|2465-27-2|瘤|||S丙2
30|谷速松|Azinphos-methyl|86-50-0|皮||0.2|
31|鋇及其可溶性化合物（以鋇計）|Barium and its soluble compounds (as Ba)|7440-39-3|||0.5|
32|苯|Benzene|71-43-2|皮瘤|1|3.2|S丙1
33|聯苯胺及其鹽類|Benzidine and its salts|92-87-5|皮瘤|||S甲;禁止製造、輸入、販賣及使用之毒性化學物質
34|過氧苯醯|Benzoyl peroxide|94-36-0|||5|
35|氯化甲基苯|Benzyl chloride|100-44-7||1|5.2|
36|鈹及其化合物（以鈹計）|Beryllium and its compounds (as Be)|7440-41-7|瘤||0.002|S乙
37|聯苯|Biphenyl|92-52-4||0.2|1.3|
38|聯吡啶|Bipyridine (Dipyridyl)|553-26-4|瘤|||
39|三溴化硼|Boron tribromide|10294-33-4|高|1|10|
40|三氟化硼|Boron trifluoride|7637-07-2|高|1|2.8|
41|溴|Bromine|7726-95-6||0.1|0.66|
42|五氟化溴|Bromine pentafluoride|7789-30-2||0.1|0.72|
43|三溴甲烷|Bromoform|75-25-2|皮|0.5|5.2|
44|1-溴丙烷|1-Bromopropane|106-94-5|皮|0.5|2.6|O2
45|1,3-丁二烯|1,3-Butadiene|106-99-0|瘤|5|11|S丙1
46|正丁烷|n-Butane|106-97-8||800|1900|
47|1-丁硫醇|1-Butanethiol|109-79-5||0.5|1.8|
48|1-丁醇|1-Butanol|71-36-3||100|303|O2
49|2-丁醇|2-Butanol|78-92-2||150|454|O2
50|乙酸正丁酯|n-Butyl acetate|123-86-4||150|712|O2
51|乙酸第二丁酯|sec-Butyl acetate|105-46-4||200|950|
52|乙酸第三丁酯|tert-Butyl acetate|540-88-5||200|950|
53|第三丁醇|tert-Butyl alcohol|75-65-0||100|303|
54|正丁胺|n-Butylamine|109-73-9|皮高|5|15|
55|正丁基縮水甘油醚|n-Butyl glycidyl ether (BGE)|2426-08-6||25|133|
56|乳酸正丁酯|n-Butyl lactate|138-22-7||5|30|
57|鄰-第二丁酚|o-sec-Butylphenol|89-72-5|皮|5|31|
58|對-第三丁基甲苯|p-tert-Butyltoluene|98-51-1||10|61|
59|鎘及其化合物（以鎘計）|Cadmium and its compounds (as Cd)|7440-43-9|瘤||0.05|S丙3
60|砷酸鈣|Calcium arsenate|7778-44-1|||1|S丙3
61|氰胺化鈣|Calcium cyanamide|156-62-7|||0.5|
62|氫氧化鈣|Calcium hydroxide|1305-62-0|||5|
63|氧化鈣|Calcium oxide|1305-78-8|||5|
64|合成樟腦|Camphor (Synthetic)|76-22-2||2|12|
65|己內醯胺（粉塵）|Caprolactam, dust|105-60-2|||1|
66|己內醯胺（蒸氣）|Caprolactam, vapor|105-60-2||5|23|
67|加保利|Carbaryl (Sevin)|63-25-2|||5|
68|加保扶|Carbofuran|1563-66-2|||0.1|
69|碳黑|Carbon black|1333-86-4|||3.5|
70|二氧化碳|Carbon dioxide|124-38-9||5000|9000|煤礦坑內10,000 ppm
71|二硫化碳|Carbon disulfide|75-15-0|皮|10|31|O1
72|一氧化碳|Carbon monoxide|630-08-0||35|40|S丁
73|四氯化碳|Carbon tetrachloride|56-23-5|皮|2|13|O1
74|氫氧化銫|Cesium hydroxide|21351-79-1|||2|
75|氯丹|Chlordane|57-74-9|皮||0.5|禁止製造、輸入、販賣及使用之毒性化學物質
76|氧化氯二苯|Chlorinated diphenyl oxide|55720-99-5|||0.5|
77|氯|Chlorine|7782-50-5|高|0.5|1.5|S丙1
78|二氧化氯|Chlorine dioxide|10049-04-4||0.1|0.28|
79|三氟化氯|Chlorine trifluoride|7790-91-2|高|0.1|0.38|S丙1
80|一氯乙醛|Chloroacetaldehyde|107-20-0|高|1|3.2|
81|α-苯氯乙酮（ω-苯氯乙酮）|α-Chloroacetophenone|532-27-4||0.05|0.32|
82|氯乙醯氯|Chloroacetyl chloride|79-04-9||0.05|0.23|
83|氯苯|Chlorobenzene|108-90-7||75|345|O2
84|溴氯甲烷|Chlorobromomethane|74-97-5||200|1060|
85|2-氯-1,3-丁二烯|2-Chloro-1,3-butadiene|126-99-8|皮|10|36|
86|氯二氟甲烷|Chlorodifluoromethane|75-45-6||1000|3540|
87|氯乙烷|Chloroethane|75-00-3||1000|2640|
88|2-氯乙醇|2-Chloroethanol|107-07-3|皮|1|3.3|
89|二氯甲醚|Bis-Chloromethyl ether|542-88-1|瘤|0.001|0.0047|S甲;禁止製造、輸入、販賣及使用之毒性化學物質
90|氯甲基甲基醚|Chloromethyl methyl ether|107-30-2|瘤|||S甲;禁止製造、輸入、販賣及使用之毒性化學物質
91|1-氯-1-硝基丙烷|1-Chloro-1-nitropropane|600-25-9||2|10|
92|氯五氟乙烷|Chloropentafluoroethane|76-15-3||1000|6320|
93|氯化苦（三氯硝甲烷）|Chloropicrin|76-06-2||0.1|0.67|
94|鄰-氯苯乙烯|o-Chlorostyrene|2039-87-4||50|283|
95|鄰-氯甲苯|o-Chlorotoluene|95-49-8||50|259|
96|鉻金屬（以鉻計）|Chromium metal (as Cr)|7440-47-3|||1|
97|六價鉻化合物（以鉻計）|Chromium (VI) compounds (as Cr)||瘤||0.05|S丙3;鉻酸為丙類第三種特定化學物質
98|二價鉻化合物（以鉻計）|Chromium (II) compounds (as Cr)||||0.5|
99|三價鉻化合物（以鉻計）|Chromium (III) compounds (as Cr)||||0.5|
100|煤焦油瀝青揮發物|Coal tar pitch volatiles|65996-93-2|瘤||0.2|S丙3
101|鈷，金屬燻煙及粉塵（以鈷計）|Cobalt, metal fume and dust (as Co)|7440-48-4|||0.05|S丙3;鈷及其無機化合物為丙類第三種特定化學物質
102|煉焦爐逸散物|Coke-oven emissions||瘤||0.15|
103|銅，燻煙|Copper, fume|7440-50-8|||0.2|
104|銅，粉塵和霧滴（以銅計）|Copper, dust and mist (as Cu)|7440-50-8|||1|
105|棉塵|Cotton dust||||0.2|棉絮除外
106|巴豆醛|Crotonaldehyde|4170-30-3||2|5.7|
107|異丙苯|Cumene (Isopropyl benzene)|98-82-8|皮|50|246|
108|甲酚（包括所有異構物）|Cresol (all isomers)|1319-77-3|皮|5|22|O2
109|氰胺（氰滿素）|Cyanamide|420-04-2|||2|
110|氰化物（以氰根計）|Cyanides (as CN)||皮||5|氰化鉀、氰化鈉為丙類第三種特定化學物質
111|環己胺|Cyclohexylamine|108-91-8||10|41|
112|環己烷|Cyclohexane|110-82-7||300|1030|
113|環己醇|Cyclohexanol|108-93-0|皮|50|206|O2
114|環己酮|Cyclohexanone|108-94-1|皮|25|100|O2
115|1,3-環戊二烯|1,3-Cyclopentadiene|542-92-7||75|203|
116|環戊烷|Cyclopentane|287-92-3||600|1720|
117|2,4-地（2,4-二氯苯氧乙酸）|2,4-D|94-75-7|||10|
118|十硼烷|Decaborane|17702-41-9|皮|0.05|0.25|
119|滅賜松|Demeton|8065-48-3|皮|0.01|0.11|
120|二丙酮醇|Diacetone alcohol|123-42-2||50|238|
121|大利松|Diazinon|333-41-5|皮||0.01|
122|重氮甲烷|Diazomethane|334-88-3|瘤|0.2|0.34|
123|二硼烷|Diborane|19287-45-7||0.1|0.11|
124|磷酸二丁酯|Dibutyl phosphate|107-66-4||1|8.6|
125|鄰苯二甲酸二丁酯|Dibutyl phthalate|84-74-2|||5|
126|鄰-二甲氧基聯苯胺及其鹽類|Dianisidine and its salts|119-90-4|瘤|||S乙
127|二氯乙炔|Dichloroacetylene|7572-29-4|高|0.1|0.39|
128|鄰-二氯苯|o-Dichlorobenzene|95-50-1|高|50|301|O2
129|對-二氯苯|p-Dichlorobenzene|106-46-7||75|450|
130|3,3'-二氯聯苯胺及其鹽類|3,3'-Dichlorobenzidine and its salts|91-94-1|皮瘤|||S乙
131|二氯二氟甲烷|Dichlorodifluoromethane|75-71-8||1000|4950|
132|1,3-二氯-5,5-二甲基乙內醯脲|1,3-Dichloro-5,5-dimethylhydantoin|118-52-5|||0.2|
133|1,1-二氯乙烷|1,1-Dichloroethane|75-34-3||100|405|
134|1,2-二氯乙烷|1,2-Dichloroethane|107-06-2||10|40|O1
135|1,2-二氯乙烯|1,2-Dichloroethylene|540-59-0||200|793|O1
136|二氯乙醚|Dichloroethyl ether|111-44-4|高皮|5|29|
137|二氯甲烷|Dichloromethane (Methylene chloride)|75-09-2|瘤|50|174|O2
138|二氯氟甲烷|Dichloromonofluoromethane|75-43-4||10|42|
139|1,1-二氯-1-硝基乙烷|1,1-Dichloro-1-nitroethane|594-72-9|高|2|12|
140|1,2-二氯丙烷|1,2-Dichloropropane|78-87-5||75|347|
141|1,3-二氯丙烯|1,3-Dichloropropene|542-75-6|皮|1|4.5|
142|2,2-二氯丙酸|2,2-Dichloropropionic acid|75-99-0||1|5.8|
143|1,1,2,2-四氟-1,2-二氯乙烷|1,2-Dichloro-1,1,2,2-tetrafluoroethane|76-14-2||1000|6990|
144|雙特松|Dicrotophos|141-66-2|皮||0.25|
145|二環戊二烯|Dicyclopentadiene|77-73-6||5|27|
146|地特靈|Dieldrin|60-57-1|皮|||禁止製造、輸入、販賣及使用之毒性化學物質
147|二乙醇胺|Diethanolamine|111-42-2||3|13|
148|二乙胺|Diethylamine|109-89-7||10|30|
149|2-二乙胺基乙醇|2-Diethylaminoethanol|100-37-8|皮|10|48|
150|二次乙基三胺|Diethylenetriamine|111-40-0|皮|1|4.2|
151|二乙酮|Diethyl ketone|96-22-0||200|705|
152|鄰苯二甲酸二乙酯|Diethyl phthalate|84-66-2|||5|
153|二溴二氟甲烷|Difluorodibromomethane|75-61-6||100|858|
154|縮水甘油醚|Diglycidyl ether (DGE)|2238-07-5|高|0.1|0.53|
155|二異丁酮|Diisobutyl ketone|108-83-8||25|145|
156|二異丙胺|Diisopropylamine|108-18-9|皮|5|21|
157|N,N-二甲基乙醯胺|N,N-Dimethylacetamide|127-19-5|皮|10|36|
158|二甲胺|Dimethylamine|124-40-3||10|18|
159|N,N-二甲基苯胺|N,N-Dimethylaniline|121-69-7|皮|5|25|
160|二氯松|DDVP (Dichlorvos)|62-73-7|皮|0.1|1|
161|N,N-二甲基甲醯胺|N,N-Dimethylformamide (DMF)|68-12-2|皮|10|30|O2
162|鄰苯二甲酸二甲酯|Dimethyl phthalate|131-11-3|||5|
163|硫酸二甲酯|Dimethyl sulfate|77-78-1|皮|0.1|0.52|S丙1
164|二硝基苯（含異構物）|Dinitrobenzene (all isomers)|25154-54-5|皮|0.15|1|
165|4,6-二硝基-鄰-甲酚|4,6-Dinitro-o-cresol|534-52-1|皮||0.2|
166|2,4-二硝基甲苯|2,4-Dinitrotoluene|25321-14-6|皮||1.5|
167|鄰-苯二甲酸二辛酯|o-Dioctyl phthalate|117-81-7|||5|
168|1,4-二氧陸圜|1,4-Dioxane|123-91-1|皮|25|90|O2
169|大克松|Dioxathion|78-34-2|皮||0.2|
170|二苯胺|Diphenylamine|122-39-4|||10|
171|二丙二醇甲醚|Dipropylene glycol methyl ether|34590-94-8|皮|100|606|
172|二丙基酮|Dipropyl ketone|123-19-3||50|233|
173|二硫松|Disulfoton|298-04-4|皮||0.1|
174|二乙烯苯|Divinylbenzene (DVB)|1321-74-0||10|53|
175|安殺番|Endosulfan|115-29-7|皮||0.1|安殺番35%乳劑為禁用農藥
176|安特靈|Endrin|72-20-8|皮|||禁止製造、輸入、販賣及使用之毒性化學物質
177|一品松|EPN|2104-64-5|皮||0.5|
178|環氧氯丙烷|Epichlorohydrin|106-89-8|皮|2|7.6|
179|1,2-環氧丙烷|1,2-Epoxypropane|75-56-9||20|48|S丙1
180|2,3-環氧丙醇|2,3-Epoxy-1-propanol (Glycidol)|556-52-5||25|76|
181|乙醇胺|Ethanolamine|141-43-5||3|7.5|
182|愛殺松|Ethion|563-12-2|皮||0.4|
183|乙胺|Ethylamine|75-04-7||10|18|
184|乙酸乙酯|Ethyl acetate|141-78-6||400|1440|O2
185|丙烯酸乙酯|Ethyl acrylate|140-88-5||25|102|
186|乙醇|Ethyl alcohol|64-17-5||1000|1880|
187|5-甲基-3-庚酮|Ethyl amyl ketone|541-85-5||25|131|
188|溴乙烷|Ethyl bromide|74-96-4|皮|200|892|
189|3-庚酮|Ethyl butyl ketone|106-35-4||50|234|
190|乙醚|Ethyl ether|60-29-7||400|1210|O2
191|乙二胺（伸乙二胺）|Ethylenediamine|107-15-3|皮|10|25|
192|二溴乙烷|Ethylene dibromide|106-93-4|皮|20|154|禁用農藥
193|乙二醇（霧滴）|Ethylene glycol (mist)|107-21-1|||10|
194|乙二醇（蒸氣）|Ethylene glycol (vapor)|107-21-1|高|50|127|
195|次乙亞胺|Ethylenimine|151-56-4|皮|0.5|0.88|S丙1
196|乙二醇丁醚|Ethylene glycol monobutyl ether|111-76-2|皮|25|121|O2
197|乙二醇乙醚|Ethylene glycol monoethyl ether|110-80-5|皮|5|18|O2
198|乙二醇乙醚醋酸酯|Ethylene glycol monoethyl ether acetate|111-15-9|皮|5|27|O2
199|乙二醇甲醚|Ethylene glycol monomethyl ether|109-86-4|皮|5|16|O2
200|乙二醇甲醚醋酸酯|Ethylene glycol monomethyl ether acetate|110-49-6|皮|5|24|
201|環氧乙烷|Ethylene oxide|75-21-8|瘤|1|1.8|S丙1
202|甲酸乙酯|Ethyl formate|109-94-4||100|303|
203|乙硫醇|Ethyl mercaptan|75-08-1|高|10|25|
204|N-乙基-1,4-氧氮陸圜|N-Ethylmorpholine|100-74-3|皮|5|24|
205|樂乃松|Fenchlorphos (Ronnel)|299-84-3|||10|禁止製造、輸入、販賣及使用之毒性化學物質
206|釩亞鐵合金（粉塵）|Ferrovanadium (dust)|12604-58-9|||1|
207|氟化物（以氟計）|Fluorides (as F)||||2.5|
208|氟|Fluorine|7782-41-4||1|1.6|
209|氟三氯甲烷|Fluorotrichloromethane|75-69-4||1000|5620|
210|甲醯胺|Formamide|75-12-7|皮|20|37|
211|甲醛|Formaldehyde|50-00-0|瘤|0.75|0.9|S丙1
212|甲酸|Formic acid|64-18-6||5|9.4|
213|呋喃甲醛|Furfural|98-01-1|皮|2|7.9|
214|呋喃甲醇|Furfuryl alcohol|98-00-0|皮|10|40|
215|汽油|Gasoline|8006-61-9||300|890|O3;含苯體積比1%以上之汽油為丙類第一種特定化學物質
216|四氫化鍺|Germanium tetrahydride|7782-65-2||0.2|0.63|
217|戊二醛|Glutaraldehyde|111-30-8|高|0.2|0.82|
218|穀粉|Grain dust||||10|
219|鉿|Hafnium|7440-58-6|||0.5|
220|飛佈達|Heptachlor|76-44-8|皮||0.5|禁止製造、輸入、販賣及使用之毒性化學物質
221|正庚烷|n-Heptane|142-82-5||400|1640|
222|六氯丁二烯|Hexachlorobutadiene|87-68-3|皮|0.02|0.21|
223|六氯環戊二烯|Hexachlorocyclopentadiene|77-47-4||0.01|0.11|
224|六氯乙烷|Hexachloroethane|67-72-1|皮|1|9.7|
225|六氯萘|Hexachloronaphthalene|1335-87-1|皮||0.2|
226|六氟丙酮|Hexafluoroacetone|684-16-2|皮|0.1|0.68|
227|六亞甲基二異氰酸酯|Hexamethylene diisocyanate (HDI)|822-06-0||0.005|0.034|
228|正己烷|n-Hexane|110-54-3|皮|50|176|O2
229|己烷異構物|Hexane isomers|||500|1760|
230|乙酸第二己酯|sec-Hexyl acetate|108-84-9||50|295|
231|2-甲基-2,4-戊二醇|Hexylene glycol|107-41-5|高|25|121|
232|溴化氫|Hydrogen bromide|10035-10-6|高|3|9.9|S丙1
233|氯化氫|Hydrogen chloride|7647-01-0|高|5|7.5|S丁
234|聯胺|Hydrazine|302-01-2|皮|0.1|0.13|
235|氰化氫|Hydrogen cyanide|74-90-8|皮|10|11|S丙1
236|氟化氫|Hydrogen fluoride|7664-39-3||3|2.6|S丙1;禁止用於化武
237|過氧化氫|Hydrogen peroxide|7722-84-1||1|1.4|
238|硒化氫|Hydrogen selenide|7783-07-5||0.05|0.16|
239|硫化氫|Hydrogen sulfide|7783-06-4|高|10|14|S丙1
240|氫醌|Hydroquinone|123-31-9|||2|
241|銦及其化合物（以銦計）|Indium and its compounds (as In)|7440-74-6|||0.1|S丙3
242|碘|Iodine|7553-56-2|高|0.1|1|
243|五羰鐵（以鐵計）|Iron pentacarbonyl (as Fe)|13463-40-6||0.1|0.23|
244|氧化鐵（燻煙）|Iron oxide (fume)|1309-37-1|||10|
245|乙酸異戊酯|Isoamyl acetate|123-92-2||100|532|O2
246|異戊醇|Isoamyl alcohol|123-51-3||100|361|O2
247|乙酸異丁酯|Isobutyl acetate|110-19-0||150|713|O2
248|異丁醇|Isobutyl alcohol|78-83-1||50|152|O2
249|異辛醇|Isooctyl alcohol|26952-21-6|皮|50|266|
250|異佛爾酮|Isophorone|78-59-1||5|28|
251|二異氰酸異佛爾酮|Isophorone diisocyanate (IPDI)|4098-71-9||0.005|0.045|S丙1
252|2-異丙氧基乙醇|2-Isopropoxyethanol|109-59-1|皮|25|106|
253|乙酸異丙酯|Isopropyl acetate|108-21-4||250|1040|O2
254|異丙胺|Isopropylamine|75-31-0||5|12|
255|異丙醇|Isopropyl alcohol|67-63-0||400|983|O2
256|異丙苯胺|N-Isopropylaniline|768-52-5|皮|2|11|
257|異丙醚|Isopropyl ether|108-20-3||250|1040|
258|異丙基縮水甘油醚|Isopropyl glycidyl ether (IGE)|4016-14-2||50|238|
259|乙烯酮|Ketene|463-51-4||0.5|0.86|
260|鉛及其無機化合物（以鉛計）|Lead and its inorganic compounds (as Pb)|7439-92-1|||0.05|
261|砷酸鉛|Lead arsenate|7784-40-9|||0.15|S丙3
262|鉻酸鉛（以鉻計）|Lead chromate (as Cr)|7758-97-6|瘤||0.05|S丙3
263|靈丹|Lindane|58-89-9|皮|||禁用農藥;禁止製造、輸入、販賣及使用之毒性化學物質
264|亞麻|Linen||||0.2|
265|液化石油氣|L.P.G. (Liquified petroleum gas)|68476-85-7||1000|1800|
266|氫化鋰|Lithium hydride|7580-67-8|||0.025|
267|苯胺紅（一品紅）|Magenta|632-99-5|瘤|||S丙2
268|氧化鎂（燻煙）|Magnesium oxide (fume)|1309-48-4|||10|
269|馬拉松|Malathion|121-75-5|皮||10|
270|順-丁烯二酐|Maleic anhydride|108-31-6||0.25|1|
271|錳，燻煙（以錳計）|Manganese, fume (as Mn)|7439-96-5|||1|S丙3
272|錳及其無機化合物（以錳計）|Manganese and its inorganic compounds (as Mn)|7439-96-5|高||5|S丙3
273|環戊二烯三羰基錳（以錳計）|Manganese cyclopentadienyl tricarbonyl (as Mn)|12079-65-1|皮||0.1|S丙3
274|汞及其無機化合物（以汞計）|Mercury (Metal and its inorganic compounds) (as Hg)|7439-97-6|皮||0.05|S丙3
275|汞有機化合物（以汞計）|Mercury (Organic compounds) (as Hg)|7439-97-6|皮||0.01|禁用農藥
276|亞異丙基丙酮|Mesityl oxide|141-79-7||15|60|
277|甲基丙烯酸|Methacrylic acid|79-41-4||20|70|
278|4-甲氧苯酚|4-Methoxyphenol|150-76-5|||5|
279|乙酸甲酯|Methyl acetate|79-20-9||200|606|O2
280|丙炔|Methyl acetylene|74-99-7||1000|1640|
281|丙烯酸甲酯|Methyl acrylate|96-33-3|皮|10|35|
282|甲基丙烯腈|Methylacrylonitrile|126-98-7|皮|1|2.7|
283|二甲氧甲烷|Methylal|109-87-5||1000|3110|
284|甲醇|Methyl alcohol|67-56-1|皮|200|262|O2
285|甲胺|Methylamine|74-89-5||10|13|
286|甲基正戊酮|Methyl n-amyl ketone|110-43-0||50|233|
287|N-甲苯胺|N-Methylaniline|100-61-8|皮|0.5|2.2|
288|溴甲烷|Methyl bromide|74-83-9|高皮|5|19|S丙1
289|甲基正丁酮|Methyl n-butyl ketone|591-78-6|皮|5|20|O2
290|氯甲烷|Methyl chloride|74-87-3|皮|50|103|
291|2-氰基丙烯酸甲酯|Methyl 2-cyanoacrylate|137-05-3||2|9.1|
292|甲基環己烷|Methylcyclohexane|108-87-2||400|1610|
293|甲基環己醇|Methylcyclohexanol|25639-42-3||50|234|O2
294|甲基環己酮|Methylcyclohexanone|583-60-8|皮|50|229|O2
295|甲基環戊二烯三羰基錳（以錳計）|Methylcyclopentadienyl manganese tricarbonyl (as Mn)|12108-13-3|皮||0.2|S丙3
296|3,3'-二氯-4,4'-二胺基苯化甲烷|4,4'-Methylene bis(2-chloroaniline) (MOCA)|101-14-4|皮瘤|0.02|0.218|S丙1
297|4,4'-二異氰酸二苯甲烷|Methylene bisphenyl isocyanate (MDI)|101-68-8|高|0.02|0.2|S丙1
298|丁酮|Methyl ethyl ketone|78-93-3||200|590|O2
299|過氧化丁酮|Methyl ethyl ketone peroxide (MEKPO)|1338-23-4|高|0.2|1.5|
300|甲酸甲酯|Methyl formate|107-31-3||100|246|
301|甲基聯胺|Methylhydrazine|60-34-4|皮高|0.2|0.38|
302|碘甲烷|Methyl iodide|74-88-4|皮|2|12|S丙1
303|甲基異戊酮|Methyl isoamyl ketone|110-12-3||50|234|
304|4-甲基-2-戊醇|Methyl isobutyl carbinol|108-11-2|皮|25|104|
305|甲基異丁酮|Methyl isobutyl ketone|108-10-1||50|205|O2
306|異氰酸甲酯|Methyl isocyanate|624-83-9|皮|0.02|0.05|S丙1
307|甲基異丙酮|Methyl isopropyl ketone|563-80-4||200|705|
308|甲硫醇|Methyl mercaptan|74-93-1|高|10|20|
309|甲基丙烯酸甲酯|Methyl methacrylate|80-62-6||100|410|
310|甲基巴拉松|Methyl parathion|298-00-0|皮||0.2|
311|甲丙酮|Methyl propyl ketone|107-87-9||200|705|
312|甲基第三丁基醚|Methyl tert-butyl ether|1634-04-4||40|144|
313|α-甲基苯乙烯|α-Methylstyrene|98-83-9||50|242|
314|雲母石|Mica|12001-26-2|||3|可呼吸性粉塵
315|鉬，可溶性化合物（以鉬計）|Molybdenum (as Mo) soluble compounds|7439-98-7|||5|
316|嗎啉|Morpholine|110-91-8|皮|20|71|
317|石油精（煤溚）|Naphtha (Coal tar)|8030-30-6||100|400|O3
318|萘|Naphthalene|91-20-3||10|52|S丙3
319|α-萘胺|α-Naphthylamine|134-32-7|瘤|||S乙
320|β-萘胺|β-Naphthylamine|91-59-8|瘤|||S甲;禁止製造、輸入、販賣及使用之毒性化學物質
321|鎳，金屬及非溶性化合物（以鎳計）|Nickel, metal and insoluble compounds (as Ni)|7440-02-0|||1|S丙3
322|鎳，可溶性化合物（以鎳計）|Nickel, soluble compounds (as Ni)|7440-02-0|||0.1|S丙3
323|四羰化鎳|Nickel carbonyl|13463-39-3||0.001|0.007|S丙1
324|菸鹼（尼古丁）|Nicotine|54-11-5|皮||0.5|
325|硝酸|Nitric acid|7697-37-2||2|5.2|S丁
326|一氧化氮|Nitric oxide|10102-43-9||25|31|
327|對硝基苯胺|p-Nitroaniline|100-01-6|皮||3|
328|硝基苯|Nitrobenzene|98-95-3|皮|1|5|
329|對-硝基氯苯|p-Nitrochlorobenzene|100-00-5|皮||1|S丙1
330|4-硝基聯苯及其鹽類|4-Nitrodiphenyl and its salts|92-93-3|皮瘤|||S甲;禁止製造、輸入、販賣及使用之毒性化學物質
331|硝乙烷|Nitroethane|79-24-3||100|307|
332|二氧化氮|Nitrogen dioxide|10102-44-0|高|5|9|
333|三氟化氮|Nitrogen trifluoride|7783-54-2||10|29|
334|硝化甘油|Nitroglycerin|55-63-0|高皮|0.2|2|
335|硝基乙二醇|Nitroglycol|628-96-6|皮|0.02|0.12|S丙3
336|硝甲烷|Nitromethane|75-52-5||100|250|
337|1-硝丙烷|1-Nitropropane|108-03-2||25|91|
338|2-硝丙烷|2-Nitropropane|79-46-9||10|36|
339|硝基甲苯|Nitrotoluene|88-72-2|皮|2|11|
340|一氧化二氮|Nitrous oxide|10024-97-2||50|90|
341|正壬烷|n-Nonane|111-84-2||200|1050|
342|八氯萘|Octachloronaphthalene|2234-13-1|皮||0.1|
343|辛烷|Octane|111-65-9||300|1400|
344|油霧滴（礦物性）|Oil mist (Mineral)|8012-95-1|||5|
345|四氧化鋨（以鋨計）|Osmium tetroxide (as Os)|20816-12-0||0.0002|0.0016|
346|草酸|Oxalic acid|144-62-7|||1|
347|氟化氧|Oxygen difluoride|7783-41-7||0.05|0.11|
348|臭氧|Ozone|10028-15-6||0.1|0.2|
349|石蠟，燻煙|Paraffin wax, fume|8002-74-2|||2|
350|巴拉刈|Paraquat|4685-14-7|||0.1|
351|巴拉松|Parathion|56-38-2|皮||0.1|
352|五硼烷|Pentaborane|19624-22-7||0.005|0.013|
353|五氯萘|Pentachloronaphthalene|1321-64-8|皮||0.5|禁止製造、輸入、販賣及使用之毒性化學物質
354|五氯酚及其鈉鹽|Pentachlorophenol and its sodium salts|87-86-5|皮||0.5|S甲;禁止製造、輸入、販賣及使用之毒性化學物質
355|戊烷|Pentane|109-66-0||600|1770|
356|過氯甲基硫醇|Perchloromethyl mercaptan|594-42-3||0.1|0.76|
357|過氯酸氟|Perchloryl fluoride|7616-94-6||3|13|
358|酚|Phenol|108-95-2|皮|5|19|S丁
359|吩噻嗪|Phenothiazine|92-84-2|皮||5|
360|對-苯二胺|p-Phenylenediamine|106-50-3|||0.1|
361|苯乙烷|Phenylethane (Ethylbenzene)|100-41-4||100|434|
362|苯醚，蒸氣|Phenyl ether, vapor|101-84-8||1|7|
363|苯基縮水甘油醚|Phenyl glycidyl ether (PGE)|122-60-1||1|6.1|
364|苯肼|Phenylhydrazine|100-63-0|皮|5|22|
365|苯硫醇|Phenyl mercaptan|108-98-5||0.5|2.3|
366|苯膦|Phenylphosphine|638-21-1|高|0.05|0.23|
367|福瑞松|Phorate|298-02-2|皮||0.05|
368|美文松|Phosdrin (Mevinphos)|7786-34-7|皮|0.01|0.092|
369|光氣|Phosgene|75-44-5||0.1|0.4|S丁
370|磷化氫|Phosphine|7803-51-2||0.3|0.4|
371|磷酸|Phosphoric acid|7664-38-2|||1|
372|黃磷|Phosphorus (yellow)|7723-14-0|||0.1|甲類特定化學物質黃磷火柴
373|氧氯化磷|Phosphorus oxychloride|10025-87-3||0.1|0.63|S丙1
374|五氯化磷|Phosphorus pentachloride|10026-13-8|||1|
375|五硫化磷|Phosphorus pentasulfide|1314-80-3|||1|
376|三氯化磷|Phosphorus trichloride|7719-12-2||0.2|1.1|
377|鄰苯二甲酐|Phthalic anhydride|85-44-9||1|6.1|
378|二腈苯|Phthalodinitrile|626-17-5|||5|
379|苦味酸|Picric acid|88-89-1|||0.1|
380|1,4-二氮環己烷二鹽酸鹽|Piperazine dihydrochloride|142-64-3|||5|
381|鉑（以鉑計）金屬|Platinum (as Pt) Metal|7440-06-4|||1|
382|鉑，可溶性鹽類（以鉑計）|Platinum (as Pt) Soluble salts|7440-06-4|||0.002|
383|多氯聯苯|Polychlorobiphenyls|1336-36-3|皮||0.01|S甲;禁止製造、輸入、販賣及使用之毒性化學物質
384|丙烷|Propane|74-98-6||1000|1800|
385|丙酸|Propionic acid|79-09-4||10|30|
386|1-丙醇|1-Propanol|71-23-8|皮|200|491|
387|β-丙內酯|β-Propiolactone|57-57-8||||S丙1
388|乙酸正丙酯|n-Propyl acetate|109-60-4||200|835|O2
389|硝酸正丙酯|n-Propyl nitrate (NPN)|627-13-4||25|107|
390|丙二醇二硝酸酯|Propylene glycol dinitrate|6423-43-4|皮|0.05|0.34|
391|丙二醇甲醚|Propylene glycol monomethyl ether|107-98-2||100|369|
392|丙烯亞胺|Propyleneimine|75-55-8|皮|2|4.7|
393|除蟲菊|Pyrethrum|8003-34-7|||5|
394|吡啶|Pyridine|110-86-1||5|16|
395|醌|Quinone|106-51-4||0.1|0.44|
396|間苯二酚（雷瑣辛）|Resorcinol|108-46-3||10|45|
397|銠（以銠計）金屬燻煙及非溶性化合物|Rhodium (as Rh), metal fume and insoluble compounds|7440-16-6|||0.1|
398|銠（以銠計）可溶性化合物|Rhodium (as Rh), soluble compounds|7440-16-6|||0.01|
399|魚籐精|Rotenone|83-79-4|||5|
400|硒化合物（以硒計）|Selenium compounds (as Se)|7782-49-2|||0.2|
401|六氟化硒|Selenium hexafluoride (as Se)|7783-79-1||0.05|0.16|
402|四氫化矽|Silicon hydride (Silane)|7803-62-5||5|6.6|
403|銀，金屬粉塵、燻煙及可溶性化合物（以銀計）|Silver, metal dust, fume and soluble compounds (as Ag)|7440-22-4|||0.01|
404|疊氮化鈉|Sodium azide (as HN3)|26628-22-8|高|0.11|0.29|
405|亞硫酸氫鈉|Sodium bisulfite|7631-90-5|||5|
406|氟乙酸鈉|Sodium fluoroacetate|62-74-8|皮||0.05|
407|氫氧化鈉|Sodium hydroxide|1310-73-2|||2|
408|氫化銻|Stibine (antimony hydride)|7803-52-3||0.1|0.51|
409|斯多德爾溶劑|Stoddard solvent (White spirits)|8052-41-3||100|525|
410|苯乙烯|Styrene|100-42-5||50|213|O2
411|二氧化硫|Sulfur dioxide|7446-09-5||2|5.2|S丁
412|六氟化硫|Sulfur hexafluoride|2551-62-4||1000|5970|
413|一氯化硫|Sulfur monochloride|10025-67-9||1|5.5|
414|硫酸|Sulfuric acid|7664-93-9|||1|S丁
415|五氟化硫|Sulfur pentafluoride|5714-22-7||0.01|0.1|
416|四氟化硫|Sulfur tetrafluoride|7783-60-0|高|0.1|0.44|
417|氟化硫醯|Sulfuryl fluoride|2699-79-8||5|21|
418|滑石（不含石綿纖維）|Talc (containing no asbestos fibers)|14807-96-6|||2|可呼吸性粉塵
419|鉭，金屬及氧化性粉塵|Tantalum, metal and oxide dust|7440-25-7|||5|
420|碲及其化合物（以碲計）|Tellurium and compounds (as Te)|13494-80-9|||0.1|
421|帖普|TEPP|107-49-3|皮|0.004|0.047|
422|聯三苯|Terphenyls|26140-60-3|高|0.53|5|
423|1,1,1,2-四氯-2,2-二氟乙烷|1,1,1,2-Tetrachloro-2,2-difluoroethane|76-11-9||500|4170|
424|1,1,2,2-四氯-1,2-二氟乙烷|1,1,2,2-Tetrachloro-1,2-difluoroethane|76-12-0||500|4170|
425|1,1,2,2-四氯乙烷|1,1,2,2-Tetrachloroethane|79-34-5|皮|1|6.9|O1
426|四氯乙烯|Tetrachloroethylene|127-18-4||50|339|O2
427|四氯萘|Tetrachloronaphthalene|1335-88-2|||2|
428|四乙基鉛|Tetraethyl lead (as Pb)|78-00-2|皮||0.075|
429|四甲基鉛（以鉛計）|Tetramethyl lead (as Pb)|75-74-1|皮||0.075|
430|四氫呋喃|Tetrahydrofuran (THF)|109-99-9||200|590|O2
431|四甲基琥珀腈|Tetramethyl succinonitrile|3333-52-6|皮|0.5|2.8|
432|四硝甲烷|Tetranitromethane|509-14-8||1|8|
433|焦磷酸四鈉|Tetrasodium pyrophosphate|7722-88-5|||5|
434|乙硫醇酸|Thioglycolic acid|68-11-1|皮|1|3.8|
435|亞硫醯氯|Thionyl chloride|7719-09-7|高|1|4.9|
436|得恩地|Thiram|137-26-8|||5|
437|錫及錫無機化合物（以錫計）|Tin and its inorganic compounds (as Sn)|7440-31-5|||2|除氫化錫及二氧化錫外含錫量
438|錫有機化合物（以錫計）|Tin organic compounds (as Sn)||皮||0.1|含錫量
439|氧化錫（以錫計）|Tin oxide (as Sn)||||2|
440|二氧化鈦|Titanium dioxide|13463-67-7|||10|
441|鄰-二甲基聯苯胺及其鹽類|o-Tolidine and its salts|119-93-7|皮|||S乙
442|鄰-甲苯胺|o-Toluidine|95-53-4|皮|5|22|
443|間-甲苯胺|m-Toluidine|108-44-1|皮|2|8.8|
444|對-甲苯胺|p-Toluidine|106-49-0|皮|2|8.8|
445|甲苯|Toluene|108-88-3|皮|50|188|O2
446|2,4-二異氰酸甲苯或2,6-二異氰酸甲苯|Toluene-2,4/2,6-diisocyanate (TDI)|584-84-9|高|0.005|0.036|S丙1
447|毒殺芬|Toxaphene|8001-35-2|皮||0.5|禁止輸入、製造、使用及販賣之毒性化學物質
448|磷酸三丁酯|Tributyl phosphate (TBP)|126-73-8||0.2|2.2|
449|三氯乙酸|Trichloroacetic acid (TCA)|76-03-9||1|6.7|
450|1,2,4-三氯苯|1,2,4-Trichlorobenzene|120-82-1|高|5|37|
451|1,1,1-三氯乙烷|1,1,1-Trichloroethane (Methylchloroform)|71-55-6||350|1910|O2
452|1,1,2-三氯乙烷|1,1,2-Trichloroethane|79-00-5|皮|10|55|O2
453|三氯乙烯|Trichloroethylene|79-01-6||50|269|O1
454|三氯甲烷（氯仿）|Trichloromethane (Chloroform)|67-66-3|高|10|49|O1
455|三氯萘|Trichloronaphthalene|1321-65-9|皮||5|
456|1,2,3-三氯丙烷|1,2,3-Trichloropropane|96-18-4||50|302|
457|1,1,2-三氯-1,2,2-三氟乙烷|1,1,2-Trichloro-1,2,2-trifluoroethane|76-13-1||1000|7670|
458|三乙胺|Triethylamine|121-44-8||10|41|
459|三氟溴甲烷|Trifluorobromomethane|75-63-8||1000|6090|
460|1,2,4-偏苯三酸酐|Trimellitic anhydride|552-30-7||0.005|0.04|
461|三甲胺|Trimethylamine|75-50-3||10|24|
462|三甲苯|Trimethylbenzene|25551-13-7||25|123|
463|亞磷酸三甲酯|Trimethyl phosphite|121-45-9||2|10|
464|2,4,6-三硝基甲苯|2,4,6-Trinitrotoluene (TNT)|118-96-7|皮||0.5|
465|三鄰甲苯基磷酸酯|Triorthocresyl phosphate (TOCP)|78-30-8|皮||0.1|
466|三苯基胺|Triphenylamine|603-34-9|||5|
467|磷酸三苯酯|Triphenyl phosphate|115-86-6|||3|
468|鎢，非溶性化合物（以鎢計）|Tungsten (as W) insoluble compounds|7440-33-7|||5|
469|鎢，可溶性化合物（以鎢計）|Tungsten (as W) soluble compounds|7440-33-7|||1|
470|松節油|Turpentine|8006-64-2||100|556|O3
471|鈾，可溶性化合物（以鈾計）|Uranium (as U) soluble compounds|7440-61-1|瘤||0.2|
472|鈾，非溶性化合物（以鈾計）|Uranium (as U) insoluble compounds|7440-61-1|||0.2|
473|正戊醛|n-Valeraldehyde|110-62-3||50|176|
474|五氧化二釩粉塵|Vanadium pentaoxide dust|1314-62-1|高||0.5|S丙3
475|五氧化二釩燻煙|Vanadium pentaoxide fume|1314-62-1|高||0.1|S丙3
476|醋酸乙烯酯|Vinyl acetate|108-05-4||10|35|
477|溴乙烯|Vinyl bromide|593-60-2|瘤|5|22|
478|氯乙烯|Vinyl chloride|75-01-4|瘤|1|2.6|S丙1
479|二氧化環己烯乙烯|Vinylcyclohexene dioxide|106-87-6|皮瘤|10|57|
480|乙烯基甲苯|Vinyltoluene|25013-15-4||100|482|
481|殺鼠靈|Warfarin|81-81-2|||0.1|
482|木粉|Wood dust||||5|
483|二甲苯（含鄰、間、對異構物）|Xylenes (o-, m-, p-isomer)|1330-20-7||100|434|O2
484|二甲苯胺|Xylidine|1300-73-8|皮瘤|2|10|
485|釔，金屬及其化合物（以釔計）|Yttrium, metal and its compounds (as Y)|7440-65-5|||1|
486|氯化鋅（燻煙）|Zinc chloride (fume)|7646-85-7|||1|
487|鉻酸鋅（以鉻酸計）|Zinc chromates (as CrO3)|13530-65-9|高瘤||0.05|S丙3
488|氧化鋅（燻煙）|Zinc oxide (fume)|1314-13-2|||5|
489|鋯化合物（以鋯計）|Zirconium compounds (as Zr)|7440-67-7|||5|`,

TOX: `001|01|多氯聯苯|Polychlorinated biphenyls|1336-36-3|0.1|50|1,2
002|01|可氯丹|Chlordane|57-74-9|1|50|1,3
003|01|石綿|Asbestos|1332-21-4|1|500|2
004|01|地特靈|Dieldrin|60-57-1|1|50|1,3
005|01|滴滴涕|DDT|50-29-3|1|50|1,3
005|02|甲氧滴滴涕|Methoxychlor|72-43-5|0.1|50|1,3,4
006|01|毒殺芬|Toxaphene|8001-35-2|1|50|1
007|01|五氯酚|Pentachlorophenol|87-86-5|0.01|50|1,3
007|02|月桂酸五氯苯酯|Pentachlorophenyl laurate|3772-94-9|0.01|50|1,3
008|01|五氯酚鈉|Sodium pentachlorophenate|131-52-2|0.01|50|3
009|01|甲基汞|Methylmercury|22967-92-6|1|50|1
010|01|安特靈|Endrin|72-20-8|1|50|1,3
011|01|飛佈達|Heptachlor|76-44-8|1|50|1,3
012|01|蟲必死|Hexachlorocyclohexane|319-84-6|1|50|1,3
013|01|阿特靈|Aldrin|309-00-2|1|50|1,3
014|01|二溴氯丙烷|1,2-Dibromo-3-chloropropane (DBCP)|96-12-8|1|50|1,2,3
015|01|福賜松|Leptophos|21609-90-5|1|50|1,3
016|01|克氯苯|Chlorobenzilate|510-15-6|1|50|1,3
017|01|護谷|Nitrofen|1836-75-5|1|50|2
018|01|達諾殺|Dinoseb|88-85-7|1|50|1,3
019|01|靈丹|Lindane|58-89-9|1|50|1,3
022|01|汞|Mercury|7439-97-6|95|50|1
023|01|五氯硝苯|Pentachloronitrobenzene|82-68-8|1|50|1
024|01|亞拉生長素|Daminozide|1596-84-5|1|50|1
025|01|氰乃淨|Cyanazine|21725-46-2|1|50|2
026|01|樂乃松|Fenchlorphos|299-84-3|1|50|1
027|01|四氯丹|Captafol|2425-06-1|1|50|2,3
028|01|蓋普丹|Captan|133-06-2|1|50|1,3
029|01|福爾培|Folpet|133-07-3|1|50|3
030|01|錫蟎丹|Cyhexatin|13121-70-5|1|50|3
031|01|α-氰溴甲苯|α-Bromobenzyl cyanide|5798-79-8|1|50|3
032|01|二氯甲醚|Bis-Chloromethyl ether|542-88-1|1|50|2,3
033|01|對-硝基聯苯|p-Nitrobiphenyl|92-93-3|1|50|1,2
034|01|對-胺基聯苯|p-Aminobiphenyl|92-67-1|1|50|2
034|02|對-胺基聯苯鹽酸鹽|p-Aminobiphenyl hydrochloride|2113-61-3|1|50|2
035|01|2-萘胺|2-Naphthylamine|91-59-8|1|50|1,2
035|02|2-萘胺醋酸鹽|2-Naphthylamine acetate|553-00-4|1|50|1,2
035|03|2-萘胺鹽酸鹽|2-Naphthylamine hydrochloride|612-52-2|1|50|1,2
036|01|聯苯胺|Benzidine|92-87-5|1|50|2
036|02|聯苯胺醋酸鹽|Benzidine acetate|36341-27-2|1|50|2
036|03|聯苯胺硫酸鹽|Benzidine sulfate|531-86-2|1|50|2
036|04|聯苯胺二鹽酸鹽|Benzidine dihydrochloride|531-85-1|1|50|2
036|05|聯苯胺二氫氟酸鹽|Benzidine dihydrofluoride|41766-73-8|1|50|2
036|06|聯苯胺過氯酸鹽（一）|Benzidine perchlorate|29806-76-6|1|50|2
036|07|聯苯胺過氯酸鹽（二）|Benzidine perchlorate|38668-12-1|1|50|2
036|08|聯苯胺二過氯酸鹽|Benzidine diperchlorate|41195-21-5|1|50|2
037|01|鎘|Cadmium|7440-43-9|95|500|2,3
037|02|氧化鎘|Cadmium oxide|1306-19-0|1|500|2,3
037|03|碳酸鎘|Cadmium carbonate|513-78-0|1|500|2,3
037|04|硫化鎘|Cadmium sulfide|1306-23-6|1|500|2,3
037|05|硫酸鎘|Cadmium sulfate|10124-36-4|1|500|2,3
037|06|硝酸鎘|Cadmium nitrate|10325-94-7|1|500|2,3
037|07|氯化鎘|Cadmium chloride|10108-64-2|1|500|2,3
038|01|苯胺|Aniline|62-53-3|1|50|3
039|01|鄰-甲苯胺|o-Aminotoluene|95-53-4|1|50|1
039|02|間-甲苯胺|m-Aminotoluene|108-44-1|1|50|1
039|03|對-甲苯胺|p-Aminotoluene|106-49-0|1|50|1
040|01|1-萘胺|1-Naphthylamine|134-32-7|1|50|1
041|01|二甲氧基聯苯胺|3,3'-Dimethoxybenzidine|119-90-4|1|50|1
042|01|二氯聯苯胺|3,3'-Dichlorobenzidine|91-94-1|1|50|1,2
043|01|鄰-二甲基聯苯胺|3,3'-Dimethylbenzidine (o-Tolidine)|119-93-7|1|50|1
044|01|三氯甲苯|Trichloromethyl benzene|98-07-7|1|50|1,3
045|01|三氧化二砷|Arsenic trioxide|1327-53-3|1|50|1,2,3
045|02|五氧化二砷|Arsenic pentoxide|1303-28-2|1|50|2,3
046|01|氰化鈉|Sodium cyanide|143-33-9|1（氰離子）|500|3
046|02|氰化鉀|Potassium cyanide|151-50-8|1（氰離子）|500|3
046|03|氰化銀|Silver cyanide|506-64-9|1（氰離子）|500|3
046|04|氰化亞銅|Copper(I) cyanide|544-92-3|1（氰離子）|500|3
046|05|氰化鉀銅|Copper(I) potassium cyanide|13682-73-0|1（氰離子）|500|3
046|06|氰化鎘|Cadmium cyanide|542-83-6|1（氰離子）|500|3
046|07|氰化鋅|Zinc cyanide|557-21-1|1（氰離子）|500|3
046|08|氰化銅|Copper(II) cyanide|14763-77-0|1（氰離子）|500|3
046|09|氰化銅鈉|Copper sodium cyanide|14264-31-4|1（氰離子）|500|3
047|01|光氣|Phosgene|75-44-5|1|5|1,3
048|01|異氰酸甲酯|Methyl isocyanate|624-83-9|1|5|3
049|01|氯|Chlorine|7782-50-5|1|50|3
050|01|丙烯醯胺|Acrylamide|79-06-1|30|50|2,3
051|01|丙烯腈|Acrylonitrile|107-13-1|50|50|1,2
052|01|苯|Benzene|71-43-2|70|50|1,2
053|01|四氯化碳|Carbon tetrachloride|56-23-5|50|50|1
054|01|三氯甲烷|Chloroform|67-66-3|50|50|1
055|01|三氧化鉻（鉻酸）|Chromium(VI) trioxide|1333-82-0|1（六價鉻）|500|2
055|02|重鉻酸鉀|Potassium dichromate|7778-50-9|1（六價鉻）|500|2
055|03|重鉻酸鈉|Sodium dichromate|10588-01-9|1（六價鉻）|500|2
055|04|重鉻酸銨|Ammonium dichromate|7789-09-5|1（六價鉻）|500|2
055|05|重鉻酸鈣|Calcium dichromate|14307-33-6|1（六價鉻）|500|2
055|06|重鉻酸銅|Cupric dichromate|13675-47-3|1（六價鉻）|500|2
055|07|重鉻酸鋰|Lithium dichromate|13843-81-7|1（六價鉻）|500|2
055|08|重鉻酸汞|Mercuric dichromate|7789-10-8|1（六價鉻）|500|2
055|09|重鉻酸鋅|Zinc dichromate|14018-95-2|1（六價鉻）|500|2
055|10|鉻酸銨|Ammonium chromate|7788-98-9|1（六價鉻）|500|2
055|11|鉻酸鋇|Barium chromate|10294-40-3|1（六價鉻）|500|2
055|12|鉻酸鈣|Calcium chromate|13765-19-0|1（六價鉻）|500|2
055|13|鉻酸銅|Cupric chromate|13548-42-0|1（六價鉻）|500|2
055|14|鉻酸鐵|Ferric chromate|10294-52-7|1（六價鉻）|500|2
055|15|鉻酸鉛|Lead chromate|7758-97-6|1（六價鉻）|500|2
055|16|鉻酸氧鉛|Lead chromate oxide|18454-12-1|1（六價鉻）|500|2
055|17|鉻酸鋰|Lithium chromate|14307-35-8|1（六價鉻）|500|2
055|18|鉻酸鉀|Potassium chromate|7789-00-6|1（六價鉻）|500|2
055|19|鉻酸銀|Silver chromate|7784-01-2|1（六價鉻）|500|2
055|20|鉻酸鈉|Sodium chromate|7775-11-3|1（六價鉻）|500|2
055|21|鉻酸錫|Stannic chromate|38455-77-5|1（六價鉻）|500|2
055|22|鉻酸鍶|Strontium chromate|7789-06-2|1（六價鉻）|500|2
055|23|鉻酸鋅（鉻酸鋅氫氧化合物）|Zinc chromate|13530-65-9|1（六價鉻）|500|2
055|24|六羰鉻|Chromium carbonyl|13007-92-6|1（鉻）|500|2
055|25|鉻化砷酸銅|Chromated Copper Arsenate|37337-13-6|1|500|2
055|26|鉬鉻紅|Lead chromate molybdate sulphate red|12656-85-8|1（六價鉻）|500|2
055|27|硫鉻酸鉛|Lead sulfochromate yellow|1344-37-2|1（六價鉻）|500|2
056|01|2,4,6-三氯酚|2,4,6-Trichlorophenol|88-06-2|1|50|1,2
056|02|2,4,5-三氯酚|2,4,5-Trichlorophenol|95-95-4|1|50|1,2
057|01|氯甲基甲基醚|Chloromethyl methyl ether|107-30-2|1|50|1,2,3
058|01|六氯苯|Hexachlorobenzene|118-74-1|1|50|1
059|01|次硫化鎳|Trinickel disulfide|12035-72-2|1|50|2
060|01|二溴乙烷（二溴乙烯）|Ethylene dibromide|106-93-4|10|50|1,2
061|01|環氧乙烷|Ethylene oxide|75-21-8|1|50|1,2
062|01|1,3-丁二烯|1,3-Butadiene|106-99-0|50|50|2
063|01|四氯乙烯|Tetrachloroethylene|127-18-4|10|350|1,2
064|01|三氯乙烯|Trichloroethylene|79-01-6|10|50|1,2
065|01|氯乙烯|Vinyl chloride|75-01-4|50|50|2
066|01|甲醛|Formaldehyde|50-00-0|15|50|2,3
067|01|4,4'-亞甲雙(2-氯苯胺)|4,4'-Methylenebis(2-chloroaniline)|101-14-4|1|500|1,2
068|01|鄰苯二甲酸二(2-乙基己基)酯|DEHP|117-81-7|10|50|1,2
068|02|鄰苯二甲酸二辛酯|DNOP|117-84-0|10|50|1
068|03|鄰苯二甲酸丁基苯甲酯|BBP|85-68-7|10|50|1,2
068|04|鄰苯二甲酸二異壬酯|DINP|28553-12-0|10|50|1
068|05|鄰苯二甲酸二異癸酯|DIDP|26761-40-0|10|50|1
068|06|鄰苯二甲酸二乙酯|DEP|84-66-2|10|50|1
068|07|鄰苯二甲酸二烷基酯（C7-11支鏈及直鏈）|DHNUP|68515-42-4|10|-|4
068|08|鄰苯二甲酸二烷基酯（C6-8支鏈，富含C7）|DIHP|71888-89-6|10|-|4
068|09|鄰苯二甲酸二丙酯|DPP|131-16-8|10|-|4
068|10|鄰苯二甲酸二異丁酯|DIBP|84-69-5|10|50|1,2
068|11|鄰苯二甲酸二戊酯|DNPP|131-18-0|10|-|4
068|12|鄰苯二甲酸二己酯|DNHP|84-75-3|10|-|4
068|13|鄰苯二甲酸二環己酯|DCHP|84-61-7|10|-|4
068|14|鄰苯二甲酸二異辛酯|DIOP|27554-26-3|10|-|4
068|15|鄰苯二甲酸二正壬酯|DNP|84-76-4|10|-|4
068|16|鄰苯二甲酸二（4-甲基-2-戊基）酯|BMPP|146-50-9|10|-|4
068|17|鄰苯二甲酸二甲氧乙酯|BMEP|117-82-8|10|-|4
068|18|鄰苯二甲酸雙-2-乙氧基乙酯|BEEP|605-54-9|10|-|4
068|19|鄰苯二甲酸己基2-乙基己基酯|HEHP|75673-16-4|10|-|4
068|20|鄰苯二甲酸二丁氧基乙酯|BBEP|117-83-9|10|-|4
068|21|鄰苯二甲酸二苯酯|Diphenyl phthalate|84-62-8|10|-|4
068|22|鄰苯二甲酸二苄酯|Dibenzyl phthalate|523-31-9|10|-|4
068|23|鄰苯二甲酸單(2-乙基己基)酯|MEHP|4376-20-9|10|-|4
068|24|鄰苯二甲酸單丁酯|MNBP|131-70-4|10|-|4
069|01|1,3-二氯苯|1,3-Dichlorobenzene|541-73-1|1|50|1
069|02|鄰-二氯苯|o-Dichlorobenzene|95-50-1|1|50|1
070|01|1,2,4-三氯苯|1,2,4-Trichlorobenzene|120-82-1|1|50|1
071|01|乙二醇乙醚|2-Ethoxyethanol|110-80-5|1|50|2
071|02|乙二醇甲醚|2-Methoxyethanol|109-86-4|1|50|2
072|01|環氧氯丙烷|Epichlorohydrin|106-89-8|1|50|2
073|01|鄰苯二甲酐|Phthalic anhydride|85-44-9|1|50|3
074|01|二異氰酸甲苯|Toluene diisocyanate|26471-62-5|1|500|3
075|01|1,2-二氯乙烷|1,2-Dichloroethane|107-06-2|15|-|4
076|01|1,1,2,2-四氯乙烷|1,1,2,2-Tetrachloroethane|79-34-5|1|-|4
077|01|1,2-二氯乙烯|1,2-Dichloroethylene|540-59-0|25|-|4
077|02|1,1-二氯乙烯|1,1-Dichloroethylene|75-35-4|25|-|4
078|01|氯甲烷|Chloromethane|74-87-3|25|-|4
079|01|二氯甲烷|Dichloromethane|75-09-2|25|-|4
080|01|鄰苯二甲酸二甲酯|DMP|131-11-3|10|50|1
080|02|鄰苯二甲酸二丁酯|DBP|84-74-2|10|50|1,2
081|01|異丙苯|Cumene|98-82-8|1|-|4
082|01|環己烷|Cyclohexane|110-82-7|1|-|4
083|01|氯乙酸|Chloroacetic acid|79-11-8|1|-|4
084|01|氯甲酸乙酯|Ethyl chloroformate|541-41-3|1|-|4
085|01|2,4-二硝基酚|2,4-Dinitrophenol|51-28-5|1|50|1,3
086|01|硫酸二甲酯|Dimethyl sulfate|77-78-1|1|50|2,3
087|01|次乙亞胺|Ethyleneimine|151-56-4|1|50|2,3
088|01|二氯異丙醚|Bis(2-chloro-1-methylethyl) ether|108-60-1|1|50|1
089|01|二硫化碳|Carbon disulfide|75-15-0|1|50|1
090|01|氯苯|Chlorobenzene|108-90-7|1|50|1
091|01|十溴二苯醚|Decabromodiphenyl ether|1163-19-5|1|50|1,2
091|02|八溴二苯醚|Octabromodiphenyl ether|32536-52-0|1|50|1
091|03|五溴二苯醚|Pentabromodiphenyl ether|32534-81-9|1|50|1
091|04|四溴二苯醚|Tetrabromodiphenyl ether (BDE-47)|40088-47-9|1|50|1
091|05|2,2',4,4',5,5'-六溴二苯醚|BDE-153|68631-49-2|1|50|1
091|06|2,2',4,4',5,6'-六溴二苯醚|BDE-154|207122-15-4|1|50|1
091|07|2,2',3,3',4,5',6-七溴二苯醚|BDE-175|446255-22-7|1|50|1
091|08|2,2',3,4,4',5',6-七溴二苯醚|BDE-183|207122-16-5|1|50|1
092|01|二苯駢呋喃|Dibenzofuran|132-64-9|70|50|1
093|01|1,4-二氧陸圜|1,4-Dioxane|123-91-1|1|50|1
094|01|二氯萘|Dichloronaphthalene|1825-31-6|1|50|1
094|02|三氯萘|Trichloronaphthalene|1321-65-9|1|50|1
094|03|四氯萘|Tetrachloronaphthalene|1335-88-2|1|50|1
094|04|五氯萘|Pentachloronaphthalene|1321-64-8|1|50|1
094|05|六氯萘|Hexachloronaphthalene|1335-87-1|1|50|1
094|06|七氯萘|Heptachloronaphthalene|32241-08-0|1|50|1
094|07|八氯萘|Octachloronaphthalene|2234-13-1|1|50|1
095|01|碘甲烷|Methyl iodide|74-88-4|1|50|1
096|01|β-丙內酯|β-Propiolactone|57-57-8|1|50|1
097|01|吡啶|Pyridine|110-86-1|1|50|1
098|01|二甲基甲醯胺|N,N-Dimethylformamide|68-12-2|30|50|2
098|02|甲醯胺|Formamide|75-12-7|10|50|1,2
099|01|四羰化鎳|Nickel carbonyl|13463-39-3|1|50|2
100|01|丙烯醛|Acrolein|107-02-8|1|50|3
101|01|丙烯醇|Allyl alcohol|107-18-6|1|50|3
102|01|1,2-二苯基聯胺|1,2-Diphenylhydrazine|122-66-7|1|50|3
103|01|氰化氫|Hydrogen cyanide|74-90-8|1|50|3
104|01|乙醛|Acetaldehyde|75-07-0|1|-|4
105|01|乙腈|Acetonitrile|75-05-8|1|-|4
106|01|苯甲氯|Benzyl chloride|100-44-7|1|-|4
107|01|丙烯酸丁酯|Butyl acrylate|141-32-2|1|-|4
108|01|丁醛|Butyraldehyde|123-72-8|1|-|4
109|01|氰胺化鈣|Calcium cyanamide|156-62-7|1|-|4
110|01|六氯內-甲烯基四氫苯二甲酸|Chlorendic acid|115-28-6|1|-|4
111|01|氯丁二烯|Chloroprene|126-99-8|1|-|4
112|01|間-甲酚|m-Cresol|108-39-4|1|-|4
113|01|1,3-二氯丙烯|1,3-Dichloropropene|542-75-6|50|-|4
114|01|二乙醇胺|Diethanolamine|111-42-2|50|-|4
115|01|二苯胺|Diphenylamine|122-39-4|1|-|4
116|01|乙苯|Ethylbenzene|100-41-4|70|-|4
117|01|甲基異丁酮|Methyl isobutyl ketone|108-10-1|1|-|4
118|01|4,4'-二胺基二苯甲烷|4,4'-Methylenedianiline|101-77-9|1|-|4
119|01|三乙酸基氨|Nitrilotriacetic acid|139-13-9|1|-|4
120|01|1,3-丙烷磺內酯|Propane sultone|1120-71-4|1|-|4
121|01|三乙胺|Triethylamine|121-44-8|1|-|4
122|01|α-苯氯乙酮（ω-苯氯乙酮）|α-Chloroacetophenone|532-27-4|1|50|1,3
123|01|蒽|Anthracene|120-12-7|10|50|1
124|01|二溴甲烷|Dibromomethane|74-95-3|1|50|1
125|01|三溴甲烷（溴仿）|Bromoform|75-25-2|1|50|1
126|01|氯乙烷|Chloroethane|75-00-3|1|50|1
128|01|六氯芬|Hexachlorophene|70-30-4|10|50|1
129|01|硝苯|Nitrobenzene|98-95-3|10|50|1
131|01|硫酸乙酯（硫酸二乙酯）|Diethyl sulfate|64-67-5|1|50|2
132|01|六甲基磷酸三胺|Hexamethylphosphoramide (HMPA)|680-31-9|1|50|2
133|01|N-亞硝-正-甲脲|N-Nitroso-N-methylurea|684-93-5|1|50|2
134|01|N-亞硝二甲胺（二甲亞硝胺）|N-Nitrosodimethylamine|62-75-9|1|50|2
134|02|N-亞硝二乙胺（二乙亞硝胺）|N-Nitrosodiethylamine|55-18-5|1|50|2
135|01|三(2,3-二溴丙基)-磷酸酯|Tris(2,3-dibromopropyl) phosphate|126-72-7|1|50|2
136|01|溴乙烯|Vinyl bromide|593-60-2|1|50|2
137|01|4,6-二硝基-鄰-甲酚|4,6-Dinitro-o-cresol|534-52-1|1|50|3
138|01|甲基聯胺|Methyl hydrazine|60-34-4|1|50|3
139|01|氟乙醯胺|Monofluoroacetamide|640-19-7|1|50|3
140|01|炔丙醇（2-丙炔-1-醇）|Propargyl alcohol|107-19-7|1|50|3
141|01|丙烯亞胺|Propyleneimine|75-55-8|1|50|3
142|01|三氟化硼|Boron trifluoride|7637-07-2|1|-|4
143|01|巴豆醛（2-丁烯醛）|Crotonaldehyde|4170-30-3|1|-|4
144|01|硫脲|Thiourea|62-56-6|1|-|4
145|01|2,4-甲苯二胺|Toluene-2,4-diamine|95-80-7|1|-|4
145|02|甲苯二胺（同分異構物混合物）|Toluenediamines (mixed isomers)|25376-45-8|1|-|4
146|01|醋酸乙烯酯|Vinyl acetate|108-05-4|1|-|4
147|01|1,2-二氯丙烷|1,2-Dichloropropane|78-87-5|1|50|1
148|01|氧化三丁錫|Tributyltin oxide|56-35-9|1|50|1,3,4
148|02|氫氧化三苯錫|Triphenyltin hydroxide|76-87-9|1|50|1,3,4
148|03|醋酸三丁錫|Tributyltin acetate|56-36-0|1|50|1,3
148|04|溴化三丁錫|Tributyltin bromide|1461-23-0|1|50|1,3
148|05|氯化三丁錫|Tributyltin chloride|1461-22-9|1|50|1,3
148|06|氟化三丁錫|Tributyltin fluoride|1983-10-4|1|50|1,3,4
148|07|氫化三丁錫|Tributyltin hydride|688-73-3|1|50|1,4
148|08|月桂酸三丁錫|Tributyltin laurate|3090-36-6|1|-|4
148|09|順丁烯二酸三丁錫|Tributyltin maleate|4027-18-3|1|-|4
148|10|三正丙基乙錫|Tri-n-propylethyltin|3440-79-7|1|-|4
148|11|三正丙基異丁錫|Tri-n-propylisobutyltin|92154-74-0|1|-|4
148|12|三正丙基正丁錫|Tri-n-propyl-n-butyltin|3634-62-6|1|-|4
148|13|碘化三正丙錫|Tri-n-propyltin iodide|7342-45-2|1|-|4
148|14|三苯基苄錫|Triphenylbenzyltin|2847-58-7|1|-|4
148|15|三苯基甲錫|Triphenylmethyltin|1089-59-4|1|-|4
148|16|三苯基-對-甲苯錫|Triphenyl-p-tolyltin|15807-28-0|1|-|4
148|17|溴化三苯錫|Triphenyltin bromide|962-89-0|1|50|1
148|18|氟化三苯錫|Triphenyltin fluoride|379-52-2|1|-|4
148|19|碘化三苯錫|Triphenyltin iodide|894-09-7|1|-|4
148|20|醋酸三苯錫|Triphenyltin acetate|900-95-8|1|50|1,3,4
148|21|氯化三苯錫|Triphenyltin chloride|639-58-7|1|50|1,3
148|22|三苯基-α-萘錫|Triphenyl-α-naphthyltin|81134-67-0|1|-|4
148|23|溴化三丙錫|Tripropyltin bromide|2767-61-5|1|-|4
148|24|氯化三丙錫|Tripropyltin chloride|2279-76-7|1|-|4
148|25|氟化三丙錫|Tripropyltin fluoride|682-32-6|1|-|4
148|26|溴化三甲苯錫|Tritolyltin bromide|58436-46-7|1|-|4
148|27|氯化三甲苯錫|Tritolyltin chloride|353747-42-9|1|-|4
148|28|氟化三甲苯錫|Tritolyltin fluoride|353747-43-0|1|-|4
148|29|氫氧化三甲苯錫|Tritolyltin hydroxide|228262-76-8|1|-|4
148|30|碘化三甲苯錫|Tritolyltin iodide|353747-44-1|1|-|4
148|31|參(三苯錫)甲烷|Tritriphenylstannylmethane|50485-45-5|1|-|4
148|32|溴化三茬錫|Trixylyltin bromide|353747-45-2|1|-|4
148|33|氯化三茬錫|Trixylyltin chloride|353747-46-3|1|-|4
148|34|氟化三茬錫|Trixylyltin fluoride|353747-47-4|1|-|4
148|35|碘化三茬錫|Trixylyltin iodide|353747-48-5|1|-|4
149|01|六氯乙烷|Hexachloroethane|67-72-1|1|50|1
150|01|六氯-1,3-丁二烯|Hexachloro-1,3-butadiene|87-68-3|1|50|1
151|01|鈹|Beryllium|7440-41-7|95|50|2
152|01|對-氯-鄰-甲苯胺|p-Chloro-o-toluidine|95-69-2|1|50|2
153|01|二甲基胺甲醯氯|Dimethylcarbamyl chloride|79-44-7|1|50|2
154|01|氧化苯乙烯|Styrene oxide|96-09-3|1|50|2
155|01|1,2,3-三氯丙烷|1,2,3-Trichloropropane|96-18-4|1|50|2
156|01|氟|Fluorine|7782-41-4|1|50|3
157|01|磷化氫|Phosphine|7803-51-2|1|50|3
158|01|三氯化磷|Phosphorus trichloride|7719-12-2|1|50|3
159|01|胺基硫脲|Thiosemicarbazide|79-19-6|1|50|3
160|01|甲基第三丁基醚|Methyl tert-butyl ether|1634-04-4|20|-|4
161|01|2,4-二氯酚|2,4-Dichlorophenol|120-83-2|1|-|4
162|01|二氯溴甲烷|Dichlorobromomethane|75-27-4|1|-|4
163|01|二環戊二烯|Dicyclopentadiene|77-73-6|1|-|4
164|01|聯胺|Hydrazine|302-01-2|1|-|4
165|01|壬基酚（壬酚）|Nonylphenol|25154-52-3|0.1|50|1,3,4
165|02|壬基酚聚乙氧基醇|Nonylphenol polyethylene glycol ether|9016-45-9|0.1|50|1,4
166|01|雙酚A|Bisphenol A|80-05-7|30|-|4
167|01|滅蟻樂|Mirex|2385-85-5|1|50|1,3
168|01|十氯酮|Chlordecone|143-50-0|1|50|1,3
169|01|全氟辛烷磺酸及其鹽類與相關化合物（PFOS）|PFOS, its salts and related compounds|1763-23-1|全濃度|50|1,2,4
169|04|全氟辛酸及其鹽類與相關化合物（PFOA）|PFOA, its salts and related compounds|335-67-1|全濃度|50|1,2,4
169|05|全氟己烷磺酸及其鹽類與相關化合物（PFHxS）|PFHxS, its salts and related compounds|355-46-4|全濃度|50|1
170|01|五氯苯|Pentachlorobenzene|608-93-5|1|50|1,3
171|01|六溴聯苯|Hexabromobiphenyl|36355-01-8|1|50|1
172|01|安殺番（工業級安殺番）|Endosulfan|115-29-7|1|50|1,3
172|02|α-安殺番|α-Endosulfan|959-98-8|1|50|1,3
172|03|β-安殺番|β-Endosulfan|33213-65-9|1|50|1,3
172|04|安殺番硫酸鹽|Endosulfan sulfate|1031-07-8|1|50|1,3
173|01|三(2-氯乙基)磷酸酯|Tris(2-chloroethyl) phosphate (TCEP)|115-96-8|1|50|2
174|01|六溴環十二烷|Hexabromocyclododecane (HBCD)|25637-99-4|1|50|1
174|02|α-六溴環十二烷|α-HBCD|134237-50-6|1|50|1
174|03|β-六溴環十二烷|β-HBCD|134237-51-7|1|50|1
174|04|γ-六溴環十二烷|γ-HBCD|134237-52-8|1|50|1
175|01|孔雀綠|Malachite green|569-64-2|1|-|4
176|01|順丁烯二酸（馬來酸）|Maleic acid|110-16-7|1|-|4
176|02|順丁烯二酸酐|Maleic anhydride|108-31-6|1|-|4
177|01|對位乙氧基苯脲（甘精）|Dulcin|150-69-6|1|-|4
178|01|溴酸鉀|Potassium bromate|7758-01-2|1|-|4
179|01|富馬酸二甲酯|Dimethyl fumarate|624-49-7|1|-|4
180|01|芐基紫|Benzyl violet 4B|1694-09-3|1|-|4
181|01|皂黃|Metanil yellow|587-98-4|1|-|4
182|01|玫瑰紅B|Rhodamine B|81-88-9|1|-|4
183|01|二甲基黃|Butter yellow|60-11-7|1|-|4
184|01|甲醛次硫酸氫鈉（吊白塊）|Sodium hydroxymethanesulfinate|149-44-0|1|-|4
185|01|三聚氰胺|Melamine|108-78-1|1|-|4
186|01|α-苯並吡喃酮（香豆素）|Coumarin|91-64-5|1|-|4
187|01|蘇丹1號|Sudan 1|842-07-9|1|-|4
187|02|蘇丹2號|Sudan 2|3118-97-6|1|-|4
187|03|蘇丹3號|Sudan 3|85-86-9|1|-|4
187|04|蘇丹4號|Sudan 4|85-83-6|1|-|4
187|05|蘇丹紅G|Sudan Red G|1229-55-6|1|-|4
187|06|蘇丹橙G|Sudan Orange G|2051-85-6|1|-|4
187|07|蘇丹黑B|Sudan Black B|4197-25-5|1|-|4
187|08|蘇丹紅7B|Sudan Red 7B|6368-72-5|1|-|4
188|01|二乙基黃|Diethyl yellow|2481-94-9|1|-|4
189|01|王金黃（塊黃）|Basic orange 2|532-82-1|1|-|4
190|01|鹽基性芥黃|Auramine|2465-27-2|1|-|4
191|01|紅色2號|Red No.2|915-67-3|1|-|4
192|01|氮紅|Azorubine|3567-69-9|1|-|4
193|01|橘色2號|Orange 2|633-96-5|1|-|4
194|01|短鏈氯化石蠟|Short-chain chlorinated paraffins (SCCPs)|85535-84-8|1|100|1
195|01|大克蟎|Dicofol|115-32-2|1|50|1,3
196|01|十氯三環十八碳二烯（得克隆）|Dechlorane Plus|13560-89-9|0.1|50|1,4
197|01|UV-328|2-(2H-Benzotriazol-2-yl)-4,6-ditertpentylphenol|25973-55-1|全濃度|50|1,4`,

CC: `L001|01|一氧化二氮（笑氣）|Nitrous oxide|10024-97-2|全濃度|N|-|-|民生議題類
L002|01|氟化氫（氫氟酸）|Hydrogen fluoride|7664-39-3|0.1|Y|100|300|民生議題類
L003|01|1,4-丁二醇|1,4-Butanediol|110-63-4|95|N|-|-|民生議題類
L004|01|海罌粟鹼|Glaucine|475-81-0|全濃度|N|-|-|民生議題類
L005|01|環丁烴|Cybutryne|28159-98-0|全濃度|N|-|-|民生議題類
F001|01|一氧化鉛|Lead monoxide|1317-36-8|90|N|-|-|具食安風險疑慮類
F001|02|四氧化三鉛|Lead tetroxide|1314-41-6|95|N|-|-|具食安風險疑慮類
F002|01|硫化鈉|Sodium sulfide|1313-82-2|50|N|-|-|具食安風險疑慮類
F003|01|硫氰酸鈉|Sodium thiocyanate|540-72-7|90|N|-|-|具食安風險疑慮類
F004|01|β-萘酚|β-Naphthol|135-19-3|95|N|-|-|具食安風險疑慮類
E001|01|硝酸銨|Ammonium nitrate|6484-52-2|80|Y|200|20000|爆裂物先驅化學物質類
E001|02|硝酸鈣|Calcium nitrate|10124-37-5|95|Y|200|20000|爆裂物先驅化學物質類
E001|03|硝酸鈉|Sodium nitrate|7631-99-4|65|Y|200|20000|爆裂物先驅化學物質類
E001|04|硝酸銨鈣|Calcium ammonium nitrate|15245-12-2|80|Y|200|20000|爆裂物先驅化學物質類
E002|01|硝基甲烷|Nitromethane|75-52-5|30|Y|100|10000|爆裂物先驅化學物質類
E003|01|疊氮化鈉|Sodium azide|26628-22-8|95|Y|5|500|爆裂物先驅化學物質類
E004|01|過氯酸銨|Ammonium perchlorate|7790-98-9|65|Y|200|1500|爆裂物先驅化學物質類
E004|02|過氯酸鈉|Sodium perchlorate|7601-89-0|40|Y|200|1500|爆裂物先驅化學物質類
E005|01|磷化鋁|Aluminium phosphide|20859-73-8|55|Y|5|500|爆裂物先驅化學物質類`,

// 優先管理化學品指定名單（勞動部 111.02.14 勞職授字第 1110200040 號公告，111.04.01 生效）
// PM2：第 2 條第 2 款 889 種，欄位 CAS|英文名稱|中文名稱|級別（1=CMR 第 1 級，濃度≥1% 即備查；2=其他，濃度≥1% 且年運作總量≥1 公噸）
// PM3：第 2 條第 3 款 163 種，欄位 CAS|英文名稱|中文名稱（最大運作總量達附表三臨界量者備查）
PM2: `56-55-3|1,2-Benzanthracene|1,2-苯并蒽|1
107-06-2|1,2-Dichloroethane|1,2-二氯乙烷|1
75-56-9|1,2-Epoxypropane|1,2-環氧丙烷|1
96-23-1|1,3-Dichloropropanol-2|1,3-二氯-2-丙醇|1
106-94-5|1-Bromopropane|1-溴丙烷|1
556-52-5|2,3-Epoxypropanol|2,3-環氧丙醇|1
3033-77-0|2,3-Epoxypropyltrimethylammonium chloride|氯化2,3-環氧丙基三甲基銨|1
75-26-3|2-Bromopropane|2-溴丙烷|1
70657-70-4|2-Methoxy-1-propyl acetate|乙酸2-甲氧基-1-丙酯|1
101-14-4|3,3-Dichloro-4,4-diaminodiphenylmethane|3,3-二氯-4,4-二胺基苯化甲烷|1
96-24-2|3-Chloro-1,2-propanediol|3-氯-1,2-丙二醇|1
101-80-4|4,4'-Oxydianiline|4,4'-氧二苯胺|1
497-76-7|4-Hydroxyphenyl-beta-D-glucopyranoside|對苯二酚-beta-D-葡萄糖苷|1
17804-35-2|Benomyl|苯菌靈|1
117-61-3|Benzidine-2,2'-disulfonic acid|2,2'-聯苯胺二磺酸|1
1303-86-2|Boric oxide|氧化硼|1
12007-56-6|Boron calcium oxide|硼鈣氧化物|1
10605-21-7|Carbendazim|貝芬替|1
8007-45-2|Coal tar|煤焦油|1
10124-43-3|Cobalt sulfate|硫酸鈷|1
111-96-6|Diethyleneglycol dimethyl ether|二乙二醇二甲醚|1
127-19-5|Dimethyl acetamide|二甲基乙醯胺|1
756-79-6|Dimethyl methylphosphonate|甲基膦酸二甲酯|1
51-79-6|Ethyl carbamate|胺甲酸乙酯|1
62-50-0|Ethyl methanesulfonate|甲磺酸乙酯|1
110-71-4|Ethylene glycol dimethyl ether|乙二醇二甲醚|1
111-15-9|Ethylene glycol monoethyl ether acetate|乙二醇乙醚醋酸|1
110-49-6|Ethylene glycol monomethyl ether acetate|乙二醇甲醚醋酸酯|1
96-45-7|Ethylene thiourea|伸乙硫脲|1
93-15-2|Methyl eugenol|甲基丁香酚|1
13927-77-0|Nickel bis(dibutyldithiocarbamate)|雙(二丁基二硫胺甲酸)鎳|1
79-16-3|N-Methylacetamide|N-甲基乙醯胺|1
123-39-7|N-Methylformamide|N-甲基甲醯胺|1
872-50-4|N-Methylpyrrolidinone|N-甲基吡咯烷酮|1
15305-07-4|N-Nitroso-N-phenylhydroxylamine aluminum salt|N-亞硝基-N-苯基羥胺鋁鹽|1
58-36-6|Oxybisphenoxarsine|氧雙【口咢】砷|1
68511-62-6|Pigment Yellow 150|150顏料黃|1
12045-78-2|Potassium tetraborate tetrahydrate|四硼酸鉀四水合物|1
11103-86-9|Potassium zinc chromate hydroxide|氫氧化鉻酸鋅鉀|1
14464-46-1|Silica crystalline|晶性矽|1
1330-43-4|Sodium tetraborate|四硼酸鈉|1
112-49-2|Triethylene glycol dimethyl ether|三甘醇二甲醚|1
66-81-9|Actidione|放線菌酮|1
446-86-6|Azathioprine|氮硫唑嘌呤|1
992-59-6|Benzopurpurine 4B|苯紅紫4B|1
10043-35-3|Boric acid|硼酸|1
106-99-0|1,3-Butadiene|1.3-丁二烯|1
12219-02-2|C.I. Acid Black 132|C.I.酸性黑132|1
12217-14-0|C.I. Acid Black 29|C.I.酸性黑29|1
12220-27-8|C.I. Acid Red 279|C.I.酸性紅279|1
5858-39-9|C.I. Acid Red 4|C.I.酸性紅4|1
2610-05-1|C.I. Direct Blue 1|C.I.直接藍1|1
4198-19-0|C.I. Direct Blue 10|C.I.直接藍10|1
16071-86-6|C.I. Direct Brown 95|C.I.直接棕95|1
3564-27-0|C.I. Mordant Orange 6|C.I.媒染橙6|1
58339-34-7|C.I. Pigment Red 108|C.I.顏料紅108|1
37300-23-5|C.I. Pigment Yellow 36|C.I.顏料黃36|1
627-42-9|2-Chloroethyl methyl ether|2-氯乙基甲基醚|1
12126-59-9|Conjugated estrogens|共軛雌激素|1
838-88-0|4,4'-Diamino-3,3'-dimethyldiphenylmethane|4,4'-二胺基-3,3'-二甲基二苯甲烷|1
1476-11-5|cis-1,4-Dichloro-2-butene|順1,4-二氯-2-丁烯|1
2050-68-2|4,4'-Dichlorobiphenyl|4,4'-二氯聯苯|1
12007-60-2|Dilithium tetraborate|四硼酸二鋰|1
2602-46-2|Direct blue 6|直接藍6|1
4335-09-5|Disodium 4-amino-5-hydroxy-6-[[4'-[(4-hydroxyphenyl)azo][1,1'-biphenyl]-4-yl]azo]-3-[(4-nitrophenyl)azo]naphthalene-2,7-disulfonate|4-胺基-5-羥基-6-[[4'-[(4-羥苯基)偶氮][1,1'-聯苯]-4-基]偶氮]-3-[(4-硝苯基)偶氮]萘-2,7-二磺酸二鈉|1
12008-41-2|Disodium octaborate|八硼酸二鈉|1
12280-03-4|Disodium octaborate tetrahydrate|八硼酸二鈉四水合物|1
6106-24-7|Disodium tartrate dihydrate|二水合酒石酸二鈉|1
3388-04-3|2-(3,4-Epoxycyclohexyl)ethyltrimethoxysilane|2-(3,4-環氧環己基)乙基三甲氧基矽烷|1
629-14-1|Ethylene glycol diethyl ether|乙二醇二乙醚|1
68603-83-8|Fatty acids, C6-19-branched, lead salts, basic|鹼性C6-19支鏈脂肪酸鉛鹽|1
85509-19-9|Flusilazole|護矽得|1
128794-94-5|4-Hexenoic acid, 6-(1,3-dihydro-4-hydroxy-6-methoxy-7-methyl-3-oxo-5-isobenzofuranyl)-4-methyl-, 2-(4-morpholinyl)ethyl ester, (4E)-|(4E)-6-(1,3-二氫-4-羥基-6-甲氧基-7-甲基-3-側氧基-5-異苯并呋喃基)-4-甲基-4-己烯酸-2-(4-嗎福林基)乙酯|1
68411-78-9|Lead oxide (PbO), lead-contg.|氧化鉛|1
91671-83-9|Lead(2+) isooctanoate, basic|鹼性異辛酸鉛鹽(II)|1
330-55-2|Linuron|理有龍|1
10377-51-2|Lithium iodide|碘化鋰|1
82640-04-8|Methanone, [6-hydroxy-2-(4-hydroxyphenyl)benzo[b]thien-3-yl][4-[2-(1-piperidinyl)ethoxy]phenyl]-, hydrochloride (1:1)|[6-羥基-2-(4-羥基苯基)苯[b]噻吩-3-基][4-[2-(1-哌啶基)乙氧基]苯基]甲酮鹽酸鹽(1:1)|1
24280-93-1|Mycophenolic acid|黴酚酸|1
83968-31-4|9-Octadecenoic acid (Z)-, compds. with oxidized N,N-dimethylbenzenamine-formaldehyde-N-methylbenzenamine reaction products|(Z)-9-十八烯酸與氧化N,N-二甲基苯胺-甲醛-N-甲基苯胺反應產物的化合物|1
13840-56-7|Orthoboric acid, sodium salt|硼酸鈉鹽|1
13709-94-9|Potassium metaborate|偏硼酸鉀|1
34183-22-7|Propafenone hydrochloride|鹽酸普羅帕酮|1
119738-06-6|Quizalofop-p-tefuryl|快伏草|1
11130-12-4|Sodium borate pentahydrate|五水合硼酸鈉|1
1303-96-4|Sodium tetraborate, decahydrate|四硼酸鈉十水合物|1
12179-04-3|Sodium tetraborate, pentahydrate|四硼酸鈉五水合物|1
632-22-4|Tetramethylurea|四甲基脲|1
76-25-5|Triamcinolone acetonide|丙酮特安皮質醇|1
24602-86-6|Tridemorph|三得芬|1
738-70-5|Trimethoprim|曲美普林|1
512-56-1|Trimethyl phosphate|磷酸三甲酯|1
140-08-9|Tris(2-chloroethyl) phosphite|亞磷酸三(2-氯乙基)酯|1
50471-44-8|Vinclozolin|免克寧|1
149-30-4|2-Mercaptobenzothiazole|2-氫硫基苯并噻唑|1
75-09-2|Dichloromethane|二氯甲烷|1
78-79-5|Isoprene|異戊二烯|1
8032-32-4|Petroleum benzine|輕油精|1
8030-30-6|Petroleum naphtha|石油精|1
100-42-5|Styrene|苯乙烯|1
137-26-8|Thiram|得恩地|1
3121-61-7|Methoxyethyl acrylate|丙烯酸甲氧基乙酯|1
122-60-1|Phenyl glycidyl ether|苯基縮水甘油醚|1
77-09-8|Phenolphthalein|酚酞|1
51481-61-9|Cimetidine|西咪替汀|1
7646-79-9|Cobalt chloride|氯化鈷|1
10026-22-9|Cobalt nitrate hexahydrate|硝酸鈷六水合物|1
513-79-1|Cobalt(Ⅱ) carbonate|碳酸鈷(Ⅱ)|1
10141-05-6|Cobalt nitrate|硝酸鈷|1
1405-10-3|Neomycin sulfate|硫酸新絲菌素|1
13463-39-3|Nickel carbonyl|四羰化鎳|1
71-48-7|Cobalt acetate|乙酸鈷|1
7789-43-7|Cobalt bromide|溴化鈷|1
60459-08-7|Cobalt(II) sulfate hydrate|水合硫酸鈷(II)|1
111-41-1|Aminoethyl ethanolamine|胺乙基乙醇胺|1
111-40-0|Diethylene triamine|二次乙基三胺|1
624-83-9|Methyl isocyanate|異氰酸甲酯|1
7791-13-1|Cobalt(Ⅱ) chloride hexahydrate|氯化鈷(Ⅱ)六水合物|1
13138-45-9|Nickel nitrate|硝酸鎳|1
13478-00-7|Nickel(II) nitrate hexahydrate|硝酸鎳(Ⅱ)六水合物|1
6147-53-1|Cobalt(Ⅱ) acetate tetrahydrate|乙酸鈷(Ⅱ)四水合物|1
7718-54-9|Nickel chloride|氯化鎳|1
7786-81-4|Nickel sulfate|硫酸鎳|1
7791-20-0|Nickel(Ⅱ) chloride hexahydrate|氯化鎳(Ⅱ)六水合物|1
13770-89-3|Nickel(Ⅱ) sulfamate|胺磺酸鎳(Ⅱ)|1
373-02-4|Nickel(II) acetate|乙酸鎳(Ⅱ)|1
15699-18-0|Nickel(II) ammonium sulfate|硫酸鎳(Ⅱ)銨|1
13462-88-9|Nickel(II) bromide|溴化鎳(Ⅱ)|1
3333-67-3|Nickel(II) carbonate|碳酸鎳(Ⅱ)|1
6018-89-9|Nickel acetate tetrahydrate|四水合醋酸鎳|1
12607-70-4|Nickel carbonate hydroxide|鹼式碳酸鎳|1
10028-18-9|Nickel difluoride|二氟化鎳|1
3349-06-2|Nickel diformate|甲酸鎳(Ⅱ)|1
12054-48-7|Nickel(II) hydroxide|氫氧化鎳|1
14220-17-8|Potassium tetracyanonickelate(II)|氰化鎳(II)鉀|1
4454-16-4|Nickel bis(2-ethylhexanoate)|雙(2-乙基己酸)鎳|1
50-00-0|Formaldehyde|甲醛|1
20039-37-6|Pyridinium dichromate|鉻酸吡啶鹽|1
2451-62-9|Triglycidyl isocyanurate|異三聚氰酸三縮水甘油酯|1
68391-11-7|Alkylpyridine|烷基吡啶|1
13360-57-1|Dimethylsulphamoyl chloride|二甲基胺磺醯基氯|1
143860-04-2|3-Ethyl-2-methyl-2-(3-methylbutyl)-1,3-oxazolidine|3-乙基-2-甲基-2-(3-甲丁基)-1,3-【口咢】唑啶|1
625-45-6|Methoxyacetic acid|甲氧基乙酸|1
99-66-1|2-Propylvaleric acid|2-丙基戊酸|1
10486-00-7|Sodium perborate tetrahydrate|過硼酸鈉四水合物|1
109-72-8|Butyllithium|丁基鋰|1
16940-66-2|Sodium borohydride|硼氫化鈉|1
106-91-2|Glycidyl methacrylate|甲基丙烯酸縮水甘油酯|1
10294-34-5|Boron trichloride|三氯化硼|1
5625-90-1|N,N'-Methylenebismorpholine|N,N'-亞甲基雙【口末】啉|1
616-45-5|2-Pyrrolidone|2-吡咯啶酮|1
7378-99-6|N,N-Dimethyloctan-1-amine|N,N-二甲基-1-辛胺|1
13762-51-1|Potassium borohydride|硼氫化鉀|1
1589-47-5|2-Methoxy-1-propanol|2-甲氧基-1-丙醇|1
135-20-6|Cupferron|銅鐵靈|1
77-78-1|Dimethyl sulfate|硫酸二甲酯|1
55566-30-8|Tetrakis(hydroxymethyl)phosphonium sulfate|肆羥甲基鏻硫酸鹽|1
13464-80-7|Dihydrazinium sulfate|硫酸二肼|1
67939-65-5|N-(4-{Bis[4-(dimethylamino)phenyl]methylene}cyclohexa-2,5-dien-1-ylidene)-N-methylmethanaminium acetate|N-[4-[二(4-二甲胺基)苯基]亞甲基]-2,5-環己二烯-1-亞基]-N-甲基甲銨乙酸鹽|1
112-00-5|Dodecyltrimethylammonium chloride|氯化十二烷基三甲基銨|1
116-14-3|Tetrafluoroethylene|四氟乙烯|1
108-91-8|Cyclohexylamine|環己胺|1
302-17-0|Chloral hydrate|水合氯醛|1
10217-52-4|Hydrazine, hydrate|聯胺水合物|1
1067-33-0|Dibutyltin diacetate|二乙酸二丁錫|1
78-04-6|Dibutyltin maleate|順丁烯二酸二丁基錫|1
683-18-1|Dibutyltin dichloride|二氯化二丁錫|1
107-13-1|Acrylonitrile|丙烯腈|1
1309-64-4|Antimony trioxide|三氧化二銻|1
71-43-2|Benzene|苯|1
630-08-0|Carbon monoxide|一氧化碳|1
56-75-7|Chloramphenicol|氯黴素|1
77-58-7|Dibutyltin dilaurate|二月桂酸二丁錫|1
110-80-5|Ethylene glycol monoethyl ether|乙二醇乙醚|1
109-86-4|Ethylene glycol Monomethyl ether|乙二醇甲醚|1
68-12-2|N,N-Dimethylformamide|二甲基甲醯胺|1
127-18-4|Tetrachloroethylene|四氯乙烯|1
75-01-4|Vinyl chloride|氯乙烯|1
11113-75-0|Nickel sulfide|硫化鎳|1
14177-55-0|Nickel(II) molybdate|鉬酸鎳(II)|1
2795-39-3|Potassium heptadecafluorooctane-1-sulfonate|十七氟-1-辛磺酸鉀|1
1069-66-5|Sodium valproate|丙戊酸鈉|1
1332-21-4|Asbestos|石綿|1
7440-43-9|Cadmium and its compounds|鎘及其化合物|1
98-73-7|p-tert-Butylbenzoic acid|對三級丁基苯甲酸|1
25155-23-1|Trixylyl phosphate|磷酸三(二甲苯)基酯|1
150-39-0|N-(2-Hydroxyethyl)ethylenedinitrilotriacetic acid|N-(2-羥乙基)乙二氮基-N,N',N'-三乙酸|2
501-30-4|5-Hydroxy-2-hydroxymethyl-4-pyrone|5-羥基-2-羥甲基-4-哌【口弄】|2
79-34-5|1,1,2,2-Tetrachloroethane|1,1,2,2-四氯乙烷|2
688-84-6|2-Ethyl-1-hexyl methacrylate|甲基丙烯酸2-乙基-1-己基酯|2
149-57-5|2-Ethylhexoic acid|2-乙基己酸|2
627-44-1|Alkyl mercury compounds|烷基汞化物（烷基以甲基或乙基為限）|2
107-05-1|Allyl chloride|氯丙烯|2
2465-27-2|Auramine|奧黃|2
25013-16-5|Butylated hydroxyanisole|丁基化羥苯基甲基醚|2
1345-16-0|C.I. pigment blue 28|C.I.顏料藍28|2
63449-39-8|Chlorinated paraffin|氯化石蠟|2
111-77-3|Diethylene glycol monomethyl ether|二甘醇單甲醚|2
121-14-2|Dinitrotoluene|二硝基甲苯|2
75980-60-8|Diphenyl(2,4,6-trimethylbenzoyl)phosphine oxide|二苯基(2,4,6-三甲基苯甲醯基)膦氧化物|2
140-88-5|Ethyl acrylate|丙烯酸乙酯|2
111-76-2|Ethylene glycol monobutyl ether|乙二醇丁醚|2
98-00-0|Furfuryl alcohol|2-呋喃甲醇|2
107-22-2|Glyoxal|乙二醛|2
108-80-5|Isocyanuric acid|異三聚氰酸|2
632-99-5|Magenta|苯胺紅|2
74-83-9|Methyl bromide|溴甲烷|2
74-88-4|Methyl iodide|碘甲烷|2
91-20-3|Naphthalene|萘|2
110-54-3|n-Hexane|正己烷|2
54-11-5|Nicotine|菸鹼|2
75-52-5|Nitromethane|硝基甲烷|2
556-67-2|Octamethylcyclotetrasiloxane|八甲基環四矽氧烷|2
120-80-9|o-Dihydroxybenzene|鄰苯二酚|2
88-73-3|o-Nitrochlorobenzene|鄰氯硝基苯|2
106-46-7|p-Dichlorobenzene|對二氯苯|2
60-11-7|p-Dimethylaminoazobenzene|對二甲胺基偶氮苯|2
100-00-5|p-Nitrochlorobenzene|對-硝基氯苯|2
3926-62-3|Sodium chloroacetate|氯乙酸鈉|2
100-21-0|Terephthalic acid|對苯二甲酸|2
109-99-9|Tetrahydrofuran|四氫呋喃|2
108-88-3|Toluene|甲苯|2
67-66-3|Trichloromethane|三氯甲烷|2
5064-31-3|Trisodium nitrilotriacetate|氮基三乙酸三鈉鹽|2
57-57-8|β-Propiolactone|β-丙內酯|2
95-51-2|2-Chloroaniline|2-氯苯胺|2
103-90-2|p-Acetamidophenol|對乙醯胺基苯酚|2
15972-60-8|Alachlor|拉草|2
1758-73-2|Aminoiminomethanesulfinic acid|胺基亞胺基甲亞磺酸|2
119-61-9|Benzophenone|二苯基酮|2
16432-81-8|2-(4-Benzoyl-3-hydroxyphenoxy)ethyl acrylate|丙烯酸2-(4-苯甲醯-3-羥苯氧基)乙酯|2
103-23-1|Bis(2-ethylhexyl) adipate|己二酸雙(2-乙基己基)酯|2
13676-54-5|4,4'-Bis(maleimidophenyl)methane|4,4'-雙(順丁烯二醯亞胺苯基)甲烷|2
2475-44-7|C.I. Disperse Blue 14|C.I.分散藍14|2
6408-72-6|C.I. Disperse violet 26|C.I.分散紫26|2
3327-22-8|(3-Chloro-2-hydroxypropyl)trimethylammonium chloride|氯化3-氯-2-羥丙基三甲基銨|2
68457-13-6|Cobalt borate neodecanoate|硼酸新癸酸鈷|2
1333-88-6|Dialuminium cobalt tetraoxide|鋁酸鈷|2
818-08-6|Dibutyltin oxide|氧化二丁錫|2
36734-19-7|3-(3,5-Dichlorophenyl)-2,4-dioxo-N-isopropylimidazolidine-1-carboxamide|貝芬同|2
92-88-6|4-4'-Dihydroxydiphenyl|4,4'-二羥基聯苯|2
868-85-9|Dimethyl phosphonate|磷酸二甲酯|2
99-97-8|N,N-Dimethyl-p-toluidine|N,N-二甲基對甲苯胺|2
110-05-4|Di-tert-butyl peroxide|過氧化二(三級丁基)|2
26761-45-5|2,3-Epoxypropyl neodecanoate|新癸酸2,3-環氧丙酯|2
7328-17-8|Ethoxyethoxyethyl acrylate|丙烯酸乙氧基乙氧基乙酯|2
2224-15-9|Ethylene glycol diglycidyl ether|乙二醇二環氧丙基醚|2
98-01-1|Furfural|呋喃甲醛|2
55919-77-2|3-Hydroxy-2,2-bis(hydroxymethyl)propyl acrylate|丙烯酸3-羥基-2,2-雙(羥基甲基)丙酯|2
92-70-6|3-Hydroxy-2-naphthoic acid|3-羥基-2-萘甲酸|2
142-73-4|Iminodiacetic acid|亞胺基二乙酸|2
7447-41-8|Lithium chloride|氯化鋰|2
88-19-7|2-Methylbenzenesulfonamide|2-甲苯磺醯胺|2
119-47-1|2,2'-Methylenedis(4-methyl-6-tert-butylphenol)|2,2'-亞甲基雙(4-甲基-6-三級丁基苯酚)|2
88-74-4|2-Nitroaniline|2-硝基苯胺|2
2646-15-3|Oil blue N|油藍N|2
80-51-3|4,4'-Oxydi(benzenesulfonohydrazide)|4,4'-氧雙(苯磺醯肼)|2
2657-87-6|3,4'-Oxydianiline|3,4'-氧二苯胺|2
57-33-0|Pentobarbital sodium|戊巴比妥鈉|2
534-85-0|N-Phenyl-1,2-phenylenediamine|N-苯基-1,2-苯二胺|2
135-88-6|N-Phenyl-beta-naphthylamine|N-苯基-β-萘胺|2
108-45-2|m-Phenylenediamine|間伸苯二胺|2
95-54-5|o-Phenylenediamine|鄰伸苯二胺|2
134-03-2|Sodium ascorbate|抗壞血酸鈉|2
7789-38-0|Sodium bromate|溴酸鈉|2
110-61-2|Succinonitrile|丁二腈|2
630-20-6|1,1,1,2-Tetrachloroethane|1,1,1,2-四氯乙烷|2
28768-32-3|N,N,N',N'-Tetrakis(oxiran-2-ylmethyl)-4,4'-methylenedianiline|N,N,N',N'-肆環氧丙基-4,4'-亞甲基二苯胺|2
75-74-1|Tetramethyl lead|四甲基鉛|2
85954-11-6|2,2'-((3,3',5,5'-Tetramethyl-(1,1'-biphenyl)-4,4'-diyl)-bis(oxymethylene))-bis-oxirane|2,2'-[(3,3',5,5'-四甲基[1,1'-聯苯]-4,4'-二基)雙(氧亞甲基)]雙環氧乙烷|2
7328-97-4|Tetraphenyloethane-epichlorohydrin resin|四酚乙烷-環氧氯丙烷樹脂|2
23564-05-8|Thiophanate-methyl|甲基硫菌靈|2
1576-35-8|p-Toluenesulfonyl hydrazide|對甲苯磺醯肼|2
87-66-1|1,2,3-Trihydroxybenzene|1,2,3-三羥基苯|2
471-01-2|3,5,5-Trimethylcyclohex-3-en-1-one|3,5,5-三甲基環己-3-烯-1-酮|2
13674-87-8|Tris[2-chloro-1-(chloromethyl)ethyl] phosphate|磷酸參[2-氯-1-(氯甲基)乙基]酯|2
87-59-2|2,3-Xylidine|2,3-二甲苯胺|2
1300-73-8|Xylidine|二甲苯胺|2
1058-92-0|C.I. Mordant Blue 13|C.I.媒染藍13|2
6598-63-6|C.I. Direct Orange 102|C.I.直接橙102|2
389-08-2|Nalidixic acid|萘利啶酸|2
7440-48-4|Cobalt|鈷|2
1307-96-6|Cobalt oxide|氧化鈷|2
101-68-8|Methylene bisphenyl isocyanate|4,4-二異氰酸二苯甲烷|2
7440-02-0|Nickel|鎳|2
123-30-8|p-Aminophenol|對胺基酚|2
584-84-9|Toluene 2,4-diisocyanate|2,4-二異氰酸甲苯|2
91-08-7|Toluene-2,6-diisocyanate|甲苯-2,6-二異氰酸酯|2
7440-47-3|Chromium|鉻|2
5873-54-1|1-Isocyanato-2-(4-isocyanatobenzyl)benzene|1-異氰酸基-2-(4-異氰酸基苯甲基)苯|2
2536-05-2|1,1'-Methylenebis(2-isocyanatobenzene)|1,1'-亞甲基雙(2-異氰酸基苯)|2
110-85-0|Piperazine|哌【口井】|2
477-73-6|Basic Red 2|2鹼性紅|2
693-98-1|2-Methylimidazole|2-甲基咪唑|2
98-54-4|4-tert-Butylphenol|4-三級丁酚|2
7446-70-0|Aluminium chloride, anhydrous|無水氯化鋁|2
7447-39-4|Copper(Ⅱ) chloride|氯化銅(Ⅱ)|2
123-31-9|Hydroquinone|苯二酚|2
79-14-1|Hydroxyacetic acid|羥基乙酸|2
6153-56-6|Oxalic acid dihydrate|草酸二水合物|2
7632-04-4|Sodium perborate|過硼酸鈉|2
75-91-2|tert-Butyl hydroperoxide|過氧化三級丁醇|2
13473-90-0|Aluminum nitrate|硝酸鋁|2
68155-06-6|Amides, C12-18, N,N-bis(hydroxyethyl)|N,N-雙(羥乙基)C12-18醯胺|2
32718-18-6|1-Bromo-3-chloro-5,5-dimethylimidazolidine-2,4-dione|溴氯-5,5-二甲基咪唑啶-2,4-二酮|2
57018-52-7|1-tert-Butoxypropan-2-ol|1-三級丁氧基-2-丙醇|2
7397-62-8|Butyl glycolate|羥乙酸丁酯|2
56-18-8|3,3'-Diaminodipropylamine|3,3'-二胺基二丙基胺|2
78-88-6|2,3-Dichloropropene|2,3-二氯丙烯|2
136434-34-9|Duloxetine hydrochloride|杜洛西丁鹽酸鹽|2
288-32-4|Imidazole|咪唑|2
60-12-8|2-Phenylethanol|2-苯乙醇|2
6152-33-6|Sodium 2-hydroxydiphenyl tetrahydrate|2-羥基聯苯鈉四水合物|2
71-23-8|1-Propanol|1-丙醇|2
68603-42-9|Coconut oil acid diethanolamide|椰子油酸二乙醇醯胺|2
88-12-0|N-Vinyl-2-pyrrolidone|N-乙烯基-2-吡咯酮|2
1897-45-6|Chlorothalonil|四氯異苯腈|2
123-73-9|Crotonaldehyde|巴豆醛|2
28519-02-0|Dodecyl(sulfophenoxy)benzenesulfonic acid, disodium salt|十二基(磺苯氧基)-苯磺酸二鈉鹽|2
2312-35-8|Propargite|毆蟎多|2
132-27-4|Sodium 2-phenylphenolate|2-苯基苯酚鈉|2
52234-82-9|Trimethylolpropane tris(3-aziridinylpropanoate)|三羥甲基丙烷-三(3-吖丙啶基丙酸酯)|2
7758-98-7|Copper sulfate|硫酸銅|2
7803-57-8|Hydrazine monohydrate|水合肼|2
96-29-7|Methyl ethyl ketoxime|甲基乙基酮肟|2
144-62-7|Oxalic acid|草酸|2
108-95-2|Phenol|酚|2
10034-93-2|Hydrazine sulfate|硫酸肼|2
79-00-5|1,1,2-Trichloroethane|1,1,2-三氯乙烷|2
108-90-7|Chlorobenzene|氯苯|2
108-94-1|Cyclohexanone|環己酮|2
950-37-8|Methidathion|滅大松|2
96-33-3|Methyl acrylate|丙烯酸甲酯|2
67-56-1|Methyl alcohol|甲醇|2
591-78-6|Methyl butyl ketone|甲丁酮|2
108-10-1|Methyl isobutyl ketone|甲基異丁酮|2
10028-15-6|Ozone|臭氧|2
108-98-5|Phenyl mercaptan|苯硫醇|2
298-02-2|Phorate|福瑞松|2
7757-79-1|Potassium nitrate|硝酸鉀|2
7631-99-4|Sodium nitrate|硝酸鈉|2
56-23-5|Tetrachloromethane|四氯化碳|2
1314-62-1|Vanadium pentaoxide|五氧化二釩|2
71751-41-2|Abamectin|阿巴汀|2
99-55-8|2-Amino-4-nitrotoluene|2-胺基-4-硝基甲苯|2
7803-55-6|Ammonium motavanadate|偏釩酸銨|2
7758-99-8|Copper sulfate pentahydrate|硫酸銅(II)五水合物|2
15307-79-6|Diclofenac sodium|二氯芬酸鈉鹽|2
3542-36-7|Dioctylstannium dichloride|二辛基錫二氯化物|2
122-14-5|Fenitrothion|撲滅松|2
55-63-0|Nitroglycerin|硝化甘油|2
1461-25-2|Tetrabutyltin|正丁基錫|2
78-00-2|Tetraethyl lead|四乙基鉛|2
123-77-3|1,1'-Azobis(formamide)|1,1'-偶氮雙甲醯胺|2
7727-54-0|Ammonium persulfate|過硫酸銨|2
17095-24-8|C.I. Reactive black 5|5活性黑|2
822-06-0|Hexamethylene diisocyanate|六亞甲二異氰酸酯|2
100-97-0|Hexamethylenetetramine|六亞甲四胺|2
4098-71-9|Isophorone diisocyanate|二異氰酸異佛爾酮|2
5124-30-1|Methylene bis(4-cyclohexylisocyanate)|亞甲基雙(4-環己異氰酸酯)|2
28182-81-2|Poly(hexamethylene diisocyanate)|聚六亞甲基二異氰酸酯|2
7727-21-1|Potassium persulfate|過硫酸鉀|2
8050-09-7|Rosin|松香|2
7775-27-1|Sodium persulfate|過硫酸鈉|2
122-57-6|Benzylidene acetone|亞苄丙酮|2
25854-16-4|1,2-Bis(isocyanatomethyl)benzene|1,2-雙(異氰酸基甲基)苯|2
1934-21-0|C.I. Acid Yellow 23|C.I.酸性黃23|2
71872-76-9|C.I. Reactive Blue 160|C.I.活性藍160|2
20262-58-2|C.I. Reactive Orange 16|C.I.活性橙16|2
12225-83-1|C.I. Reactive Orange 7|C.I.活性橙7|2
27164-46-1|Cefazolin sodium|頭孢唑啉鈉|2
93107-08-5|Ciprofloxacin hydrochloride|環丙沙星鹽酸鹽|2
5026-74-4|4-(Diglycidylamino)phenyl glycidyl ether|4-(二環氧丙基胺基)苯基環氧丙基醚|2
97-53-0|Eugenol|丁香酚|2
1795-48-8|Isopropyl isocyanate|異氰酸異丙酯|2
137330-13-3|Tilmicosin phosphate|替米考星磷酸鹽|2
79-33-4|(S)-(+)-2-Hydroxypropanoic acid|(S)-(+)-2-羥基丙酸|2
107-45-9|1,1,3,3-Tetramethylbutylamine|1,1,3,3-四甲基丁胺|2
2634-33-5|1,2-Benzisothiazole-3-one|1,2-苯并異噻唑-3-酮|2
124-09-4|1,6-Hexanediamine|1,6-己二胺|2
71-36-3|1-Butyl alcohol|1-丁醇|2
97-00-7|1-Chloro-2,4-dinitrobenzene|1-氯-2,4-二硝基苯|2
112-55-0|1-Dodecanethiol|十二硫醇|2
102-81-8|2-(Dibutylamino)ethanol|2-(二丁胺基)乙醇|2
2439-35-2|2-(Dimethylamino)ethyl acrylate|丙烯酸2-(二甲基胺基)乙酯|2
15214-89-8|2-Acrylamido-2-methylpropanesulfonic acid|2-丙烯醯胺-2-甲基丙磺酸|2
929-06-6|2-Aminoethoxyethanol|2-胺基乙氧基乙醇|2
100-37-8|2-Diethyl-aminoethanol|2-二乙胺基乙醇|2
108-01-0|2-Dimethylaminoethanol|2-二甲基氨基乙醇|2
2867-47-2|2-Dimethylaminoethyl methacrylate|甲基丙烯酸2-二甲基胺乙酯|2
931-36-2|2-Ethyl-4-methylimidazole|2-乙基-4-甲基咪唑|2
999-61-1|2-Hydroxypropyl acrylate|丙烯酸2-羥基丙酯|2
2682-20-4|2-Methyl-4-isothiazolin-3-one|2-甲基異噻唑啉-3-酮|2
109-83-1|2-Methylaminoethanol|2-甲胺乙醇|2
97-65-4|2-Methylenesuccinic acid|亞甲基丁二酸|2
37971-36-1|2-Phosphonobutane-1,2,4-tricarboxylic acid|2-膦醯丁烷-1,2,4-三羧酸|2
88-18-6|2-t-Butylphenol|2-三級丁基苯酚|2
100-69-6|2-Vinylpyridine|2-乙烯基吡啶|2
6864-37-5|3,3'-Dimethyl-4,4'-diaminodicyclohexylmethane|3,3'-二甲基-4,4'-二胺基二環己基甲烷|2
108-68-9|3,5-Dimethylphenol|3,5-二甲酚|2
108-99-6|3-Methylpyridine|3-甲基吡啶|2
90-93-7|4,4'-Bis(diethylamino)benzophenone|4,4'-雙(N,N-二乙胺基)二苯基酮|2
1761-71-3|4,4'-Methylenebis(cyclohexylamine)|4,4'-亞甲基雙環己胺|2
1122-58-3|4-Dimethyaminopyridine|4-二甲基胺基吡碇|2
371-41-5|4-Fluorophenol|4-氟苯酚|2
2226-96-2|4-Hydroxy-2,2,6,6-tetramethylpiperidinooxyl|4-羥基-2,2,6,6-四甲基哌啶氮氧自由基|2
98-67-9|4-Hydroxybenzenesulfonic acid|4-羥基苯磺酸|2
104-40-5|4-Nonylphenol|4-壬基酚|2
98-29-3|4-tert-Butylcatechol|4-三級丁基鄰苯二酚|2
26172-55-4|5-Chloro-2-methyl-4-isothiazolin-3-one|5-氯-2-甲基-4-異噻唑啉-3-酮|2
90-51-7|7-Amino-1-naphthol-3-sulfonic acid|7-胺基-1-萘酚-3-磺酸|2
87-02-5|7-Amino-4-naphthol-2-sulfonic acid|7-胺基-4-萘酚-2-磺酸|2
64-19-7|Acetic acid|醋酸|2
108-24-7|Acetic anhydride|乙酐|2
79-10-7|Acrylic acid|丙烯酸|2
7784-30-7|Aluminum phosphate|磷酸鋁|2
61788-46-3|Amines, coco alkyl|椰油烷基胺|2
6419-19-8|Aminotris(methylenephosphonic acid)|胺基參亞甲基膦酸|2
7664-41-7|Ammonia|氨|2
17194-00-2|Barium hydroxide|氫氧化鋇|2
98-88-4|Benzoyl chloride|苄醯氯|2
103-83-3|Benzylidimethylamine|苯甲基二甲胺|2
5538-94-3|Bisoctyldimethylammonium chloride|氯化雙辛基二甲基銨|2
7726-95-6|Bromine|溴|2
68584-22-5|C10-16-Alkylbenzenesulfonic acid|C10-16-烷基苯磺酸|2
7440-70-2|Calcium|鈣|2
75-20-7|Calcium carbide|碳化鈣|2
1305-62-0|Calcium hydroxide|氫氧化鈣|2
7778-54-3|Calcium hypochlorite|次氯酸鈣|2
1305-78-8|Calcium oxide|氧化鈣|2
142-62-1|Caproic acid|己酸|2
16774-21-3|Cerium ammonium nitrate|硝酸銨鈰|2
10049-04-4|Chlorine dioxide|二氧化氯|2
7790-94-5|Chlorosulphonic acid|氯磺酸|2
123-41-1|Choline hydroxide|氫氧化膽鹼|2
1319-77-3|Cresol|甲酚|2
80-15-9|Cumene hydroperoxide|【艹久】氫過氧化物|2
4109-96-0|Dichlorosilane|二氯矽烷|2
101-83-7|Dicyclohexylamine|二環己胺|2
61791-31-9|Diethanolaminde of coconut oilfatty acid|椰子油脂肪酸二乙醯胺|2
109-89-7|Diethylamine|二乙胺|2
104-78-9|Diethylaminopropylamine|二乙胺基丙胺|2
1191-15-7|Diisobutylaluminum hydride|二異丁基鋁氫化物|2
74-94-2|Dimethylamine borane|二甲胺基甲硼烷|2
75-78-5|Dimethyldichlorosilane|二甲基二氯矽烷|2
111-92-2|Di-n-butylamine|二正丁胺|2
1323-65-5|Dinonylphenol|二壬基苯酚|2
577-11-7|Dioctyl sodium sulfosuccinate|磺基丁二酸二辛酯鈉鹽|2
1313-59-3|Disodium oxide|氧化鈉|2
124-22-1|Dodecylamine|十二胺|2
27176-87-0|Dodecylbenzenesulfonic acid|十二烷基苯磺酸|2
69669-44-9|Dodecylbenzenesulfonic acid sodium salt|十二烷基苯磺酸鈉|2
97-64-3|Ethyl lactate|乳酸乙酯|2
563-43-9|Ethylaluminum dichloride|二氯化乙基鋁|2
112-25-4|Ethylene glycol monohexyl ether|乙二醇單己醚|2
7705-08-0|Ferric chloride, anhydrous|無水氯化鐵|2
7758-94-3|Ferrous chloride|氯化亞鐵|2
16872-11-0|Fluoroboric acid|氟硼酸|2
64-18-6|Formic acid|甲酸|2
999-97-3|Hexamethyldisilazane|六甲基二矽氮烷|2
7647-01-0|Hydrogen chloride|氯化氫|2
2809-21-4|Hydroxyethanediphosphonic acid|羥基亞乙基二膦酸|2
7803-49-8|Hydroxylamine|羥胺|2
6303-21-5|Hypophosphorous acid|次磷酸|2
78-83-1|Isobutyl alcohol|異丁醇|2
2855-13-2|Isophorone diamine|異佛酮二胺|2
78-96-6|Isopropanolamine|異丙醇胺|2
75-31-0|Isopropylamine|異丙胺|2
55965-84-9|Isothiazolin|異噻唑啉|2
50-21-5|Lactic acid|乳酸|2
112-18-5|Lauryldimethylamine|月桂基二甲基胺|2
7439-93-2|Lithium|鋰|2
1310-65-2|Lithium hydroxide|氫氧化鋰|2
75-75-2|Methanesulfonic acid|甲基磺酸|2
79-22-1|Methyl chloroformate|氯甲酸甲酯|2
1338-23-4|Methyl ethyl ketone peroxide （MEKPO）|過氧化丁酮|2
74-89-5|Methylamine|甲胺|2
6317-18-6|Methylene bis(thiocyanate)|亞甲基雙硫氰酸酯|2
4253-34-3|Methylsilanetriyl triacetate|甲基矽三醇三乙酸酯|2
110-91-8|Morpholine|嗎啉|2
1477-55-0|m-Xylenediamine|間二甲苯二胺|2
109-55-7|N,N-Dimethyl-1,3-diaminopropane|N,N-二甲基-1,3-二胺基丙烷|2
101-96-2|N,N'-Di-sec-butyl-p-phenyldiamine|N,N'-貳二級丁基對苯二胺|2
3069-29-2|N-[3-(dimethoxymethylsilyl)propyl]ethylenediamine|N-[3-(二甲氧基甲基矽基)丙基]乙二胺|2
140-31-8|N-Aminoethylpiperazine|N-胺乙基哌嗪|2
111-36-4|n-Butyl isocyanate|異氰酸正丁酯|2
7697-37-2|Nitric acid|硝酸|2
941-69-5|N-phenylmaleimide|N-苯基順丁烯二醯亞胺|2
95-48-7|o-Cresol|鄰甲酚|2
124-07-2|Octanoic acid|辛酸|2
106-44-5|p-Cresol|對甲酚|2
112-05-0|Pelargonic acid|壬酸|2
4067-16-7|Pentaethylenehexamine|五伸乙六胺|2
79-21-0|Peroxyacetic acid|過醋酸|2
98-13-5|Phenyltrichlorosilane|苯基三氯矽烷|2
7664-38-2|Phosphoric acid|磷酸|2
10026-13-8|Phosphorus pentachloride|五氯化磷|2
1314-56-3|Phosphorus pentoxide|五氧化二磷|2
7646-93-7|Potassium hydrogen sulphate|硫酸氫鉀|2
1310-58-3|Potassium hydroxide|氫氧化鉀|2
865-33-8|Potassium methoxide|甲氧鉀|2
12136-45-7|Potassium oxide|氧化鉀|2
7722-64-7|Potassium permanganate|過錳酸鉀|2
79-09-4|Propionic acid|丙酸|2
89-32-7|Pyromellitic dianhydride|焦蜜石酸二酐|2
123-75-1|Pyrrolidine|吡咯啶|2
10026-04-7|Silcon tetrachloride|四氯化矽|2
7440-23-5|Sodium|鈉|2
68411-30-3|Sodium alkylbenzenesulfonate|烷基苯磺酸鈉|2
7681-38-1|Sodium bisulfate|硫酸氫鈉|2
7758-19-2|Sodium chlorite|亞氯酸鈉|2
16721-80-5|Sodium hydrosulfide|硫氫化鈉|2
1310-73-2|Sodium hydroxide|氫氧化鈉|2
7681-52-9|Sodium hypochlorite|次氯酸鈉|2
7681-57-4|Sodium metabisulfite|偏二亞硫酸鈉|2
6834-92-0|Sodium metasilicate|偏矽酸鈉|2
124-41-4|Sodium methylate|甲醇鈉|2
137-20-2|Sodium N-methyl-N-oleoyltaurate|N-甲基-N-油醯基牛磺酸鈉|2
15630-89-4|Sodium percarbonate|過碳酸鈉|2
10101-50-5|Sodium permanganate|過錳酸鈉|2
1313-82-2|Sodium sulfide|硫化鈉|2
5329-14-6|Sulfamic acid|磺胺酸|2
7446-09-5|Sulfur dioxide|二氧化硫|2
7446-11-9|Sulfur trioxide|三氧化硫|2
7664-93-9|Sulfuric acid|硫酸|2
61791-26-2|Tallow amine ethoxylated|乙氧化牛脂胺|2
5593-70-4|Tetrabutyl titanate|鈦酸四丁酯|2
112-57-2|Tetraethylenepentamine|四伸乙五胺|2
68-11-1|Thioglycolic acid|乙硫醇酸|2
7772-99-8|Tin(Ⅱ) chloride|氯化錫(Ⅱ)|2
53408-94-9|Tin(II) methanesulfonate|甲磺酸錫(Ⅱ)|2
7550-45-0|Titanium tetrachloride|四氯化鈦|2
64665-57-2|Tolyltriazole sodium|甲基苯并三唑鈉|2
10025-78-2|Trichlorosilane|三氯矽烷|2
97-93-8|Triethylaluminum|三乙基鋁|2
143-22-6|Triethylene glycol monobutyl ether|三甘醇單丁醚|2
112-24-3|Triethylenetetramine|三伸乙四胺|2
1115-99-7|Triethylgallium|三乙鎵|2
76-05-1|Trifluoroacetic acid|三氟乙酸|2
75-24-1|Trimethylaluminium|三甲基鋁|2
75-50-3|Trimethylamine|三甲胺|2
112-02-7|Trimethylhexadecylammonium chloride|氯化十六烷基三甲基銨|2
7778-53-2|Tripotassium orthophosphate|磷酸三鉀|2
7783-82-6|Tungsten hexafluoride|六氟化鎢|2
7646-85-7|Zinc chloride|氯化鋅|2
7733-02-0|Zinc sulfate|硫酸鋅|2
1341-49-7|Ammonium hydrogendifluoride|二氟氫化銨|2
96-49-1|Ethylene carbonate|碳酸伸乙酯|2
68002-97-1|Alcohols, C10-16, ethoxylated|乙氧化C10-16醇|2
68439-50-9|Alcohols, C12-14, ethoxylated|乙氧化C12-14醇|2
84133-50-6|Alcohols, C12-14-secondary, ethoxylated|乙氧化C12-14二級醇|2
74499-34-6|Alcohols, C12-15, propoxylated|丙氧化C12-15醇|2
68213-23-0|Alcohols, C12-18, ethoxylated|乙氧化C12-18醇|2
68603-25-8|Alcohols, C8-10, ethoxylated propoxylated|乙氧化丙氧化C8-10醇|2
68439-46-3|Alcohols, C9-11, ethoxylated|乙氧化C9-11醇|2
68037-49-0|C10-18 (C10-18)alkanesulfonic acid, sodium salt|烷基磺酸鈉鹽|2
90194-26-6|4-(C10-14)-Alkylbenzenesulfonic acid, calcium salt|4-(C10-14)-烷基苯磺酸鈣鹽|2
70592-80-2|C10-16-Alkyldimethylamine oxide|C10-16-烷基二甲基胺氧化物|2
1745-81-9|2-Allylphenol|2-烯丙基苯酚|2
10043-01-3|Aluminium sulfate|硫酸鋁|2
12005-57-1|Aluminum calcium oxide|鋁鈣氧化物|2
39290-78-3|Aluminum chloride hydroxide sulfate|氯化羥基鋁硫酸鹽|2
13530-50-2|Aluminum dihydrogen phosphate|磷酸二氫鋁|2
24304-00-5|Aluminum nitride|氮化鋁|2
11138-49-1|Aluminum sodium oxide|鋁鈉氧化物|2
68439-72-5|Amines, C8-18 and C18-unsatd. alkyl, ethoxylated|乙氧化C8-18與C18不飽和烷基胺|2
61791-14-8|Amines, coco alkyl, ethoxylated|乙氧化椰脂烷基胺|2
68153-95-7|Amines, di-C12-18-alkyl|二-C12-18-烷基胺|2
68131-73-7|Amines, polyethylenepoly-|聚亞乙基聚胺|2
117-62-4|2-Amino-1,5-naphthalenedisulfonic acid|2-胺基-1,5-萘二磺酸|2
5856-62-2|(+)-2-Amino-1-butanol|(+)-2-胺基-1-丁醇|2
96-20-8|2-Amino-1-butanol|2-胺基-1-丁醇|2
81-16-3|2-Amino-1-naphthalenesulfonic acid|2-胺基-1-萘磺酸|2
88-21-1|2-Aminobenzene sulfonic acid|2-胺基苯磺酸|2
616-30-8|3-Aminopropane-1,2-diol|3-胺基-1,2-丙二醇|2
13822-56-5|(3-Aminopropyl)trimethoxysilane|(3-胺基丙基)三甲氧基矽烷|2
919-30-2|3-Aminopropyltriethoxysilane|3-胺丙基三乙氧基矽烷|2
4418-61-5|5-Aminotetrazole|5-胺基四唑|2
2235-54-3|Ammonium dodecyl sulfate|硫酸單十二酯銨鹽|2
1336-21-6|Ammonium hydroxide|氫氧化銨|2
22326-55-2|Barium hydroxide, monohydrate|氫氧化鋇一水合物|2
98-11-3|Benzenesulfonic acid|苯磺酸|2
139-07-1|Benzododecinium chloride|氯化十二烷基二甲基苄銨|2
68424-85-1|Benzyl-C12-16-alkyldimethylammonium chloride|苄基-C12-16-烷基二甲基銨氯化物|2
68391-01-5|Benzyl-C12-16-alkyldimethylammonium chloride|苄基-C12-18-烷基二甲基銨氯化物|2
102561-46-6|Benzyltributylammonium 4-hydroxynaphthalene-1-sulfonate|4-羥基-1-萘磺酸N,N,N,-三丁基苯甲銨鹽|2
52829-07-9|Bis(2,2,6,6-tetramethyl-4-piperidyl) sebacate|泌脂酸雙(2,2,6,6-四甲基-4-哌啶)酯|2
10563-26-5|1,2-Bis(3-aminopropylamino)ethane|1,2-雙(3-胺基丙胺基)乙烷|2
143-23-7|Bis(hexamethylene)triamine|雙(六亞甲基)三胺|2
61788-63-4|Bis(hydrogenated tallowalkyl)methylamine|二(氫化牛脂烷基)甲基胺|2
82985-35-1|Bis(trimethoxysilylpropyl)amine|雙(3-三甲氧矽基丙基)胺|2
52-51-7|2-Bromo-2-nitro-1,3-propanediol|2-溴-2-硝基-1,3-丙二醇|2
16079-88-2|1-Bromo-3-chloro-5,5-dimethylhydantoin|1-溴-5-氯-5,5-二甲基海因|2
110-60-1|Butane-1,4-diamine|1,4-丁二胺|2
12788-93-1|Butyl acid phosphate|酸式磷酸丁酯|2
1623-15-0|Butyl dihydrogen phosphate|磷酸單丁酯|2
2372-21-6|O,O-tert-Butyl isopropyl monoperoxycarbonate|O,O-過氧碳酸三級丁酯異丙酯|2
2409-55-4|2-tert-Butyl-4-methylphenol|2-三級丁基-4-甲酚|2
109-73-9|Butylamine|丁胺|2
69739-34-0|tert-Butyldimethylsilyl trifluoromethanesulfonate|三氟甲磺酸三級丁基二甲矽基酯|2
594-19-4|tert-Butyllithium|三級丁基鋰|2
88-60-8|6-tert-Butyl-m-cresol|6-三級丁基鄰甲酚|2
89-72-5|o-sec-Butyl-phenol|鄰-第二丁酚|2
110-65-6|1,4-Butynediol|1,4-丁炔二醇|2
96-48-0|γ-Butyrolactone|γ-丁內酯|2
54060-92-3|C.I. Basic Yellow 28|C.I.鹼性黃28|2
7758-23-8|Calcium dihydrogenphoshate|磷酸二氫鈣|2
7789-79-9|Calcium hypophosphite|次磷酸鈣|2
10124-37-5|Calcium nitrate|硝酸鈣|2
353-50-4|Carbonyl difluoride|二氟化羰基|2
5994-61-6|N-(Carboxymethyl)-N-(phosphonomethyl)glycine|N-(羧甲基)-N-(膦醯甲基)甘胺酸|2
12014-56-1|Cerium hydroxide|氫氧化鈰|2
12336-95-7|Chromium hydroxide sulfate|硫酸羥鉻|2
68140-01-2|Cocamidopropyldimethylamide|胺基丙基二甲基椰脂醯胺|2
61789-71-7|Cocoalkyl dimethylbenzylammonium chloride|椰脂烷基二甲基苄基銨氯化物|2
3251-23-8|Copper nitrate|硝酸銅|2
372-09-8|Cyanoacetic acid|氰乙酸|2
2579-20-6|1,3-Cyclohexanedimethanamine|1,3-環己二甲胺|2
12262-58-7|Cyclohexanone, peroxide|環己酮過氧化物|2
91-17-8|Decahydronaphthalene|十氫萘|2
298-07-7|Di(2-ethylhexyl)phosphoric acid|二(2-乙基己基)磷酸|2
124-02-7|Diallylamine|二烯丙胺|2
6674-22-2|1-8-Diazabicyclo[5.4.0]undec-7-ene|1,8-二氮雙環[5.4.0]十一碳-7-烯|2
3001-72-7|1,5-Diazobicyclo[4.3.0]non-5-ene|1,5-重氮雙環[4.3.0]壬-5-烯|2
10222-01-2|2,2-Dibromo-3-nitrilopropionamide|2,2-二溴-3-氮基丙醯胺|2
68937-72-4|C4-11 C4-11 Dicarboxylic acids|二羧酸|2
68603-87-2|C4-6 Dicarboxylic acids, C4-6|二羧酸|2
64359-81-5|4-5-Dichloro-2-n-octyl-4-isothiazolin-3-one|4,5-二氯-2-正辛基-4-異噻唑啉-3-酮|2
61789-77-3|Dicocodimethylammonium chloride|二椰脂二甲基銨氯化物|2
538-75-0|N,N-Dicyclohexylcarbodiimide|二(環己亞胺)甲烷|2
7173-51-5|Didecyldimethylammonium chloride|氯化二癸二甲基銨|2
3179-76-8|3-(Diethoxymethylsilyl)propylamine|3-(二乙氧基)甲基矽基丙胺|2
2524-04-1|O,O-Diethyl phosphorochloridothioate|O,O-二乙基硫代磷醯氯|2
96-10-6|Diethylaluminum chloride|氯化二乙基鋁|2
120570-77-6|Diethylene glycol diformate|二乙二醇二甲酸酯|2
557-20-0|Diethylzinc|二乙鋅|2
593-85-1|Diguanidinium carbonate|碳酸胍|2
92-44-4|2,3-Dihydroxynaphthalene|2,3-二羥基萘|2
1779-25-5|Diisobutylaluminum chloride|氯化二異丁基鋁|2
108-18-9|Diisopropylamine|二異丙胺|2
26762-93-6|Diisopropylbenzene hydroperoxide|過氧化二異丙苯|2
120-20-7|2-(3,4-Dimethoxyphenyl)ethylamine|2-(3,4-二甲氧基苯基)乙胺|2
2524-03-0|Dimethyl chlorothiophosphate|二甲基硫代磷醯氯|2
80-73-9|1,3-Dimethyl-2-imidazolidinone|1,3-二甲基-2-咪唑啶酮|2
2680-03-7|N,N-Dimethylacrylamide|N,N-二甲基丙烯醯胺|2
1704-62-7|2-[2-(Dimethylamino)ethoxy]ethanol|2-[2-(二甲基胺基)乙氧基]乙醇|2
7651-02-7|N-[3-(Dimethylamino)propyl]octadecamide|N-[3-(二甲胺基)丙基]十八醯胺|2
61788-93-0|Dimethylcocoamine|二甲基椰脂胺|2
98-94-2|Dimethylcyclohexylamine|二甲基環己胺|2
1120-24-7|N,N-Dimethyldecan-1-amine|N,N-二甲基癸-1-胺|2
112-69-6|N,N-Dimethylhexadecylamine|N,N-二甲基-1-十六胺|2
1118-92-9|N,N-Dimethyloctanamide|N,N-二甲基辛醯胺|2
105-67-9|2,4-Dimethylphenol|2,4-二甲酚|2
126-30-7|2,2-Dimethylpropane-1,3-diol|2,2-二甲基-1,3-丙二醇|2
112-75-4|Dimethyltetradecylamine|二甲基十四胺|2
4712-55-4|Diphenyl phosphonate|亞磷酸二苯酯|2
80-10-4|Diphenyldichlorosilane|二苯二氯矽烷|2
142-84-7|Dipropylamine|二正丙胺|2
13870-28-5|Disodium disilicate|二矽酸二鈉|2
10213-79-3|Disodium silicate, pentahydrate|矽酸二鈉五水合物|2
61789-80-8|Ditallow dimethyl ammonium chloride|二牛脂二甲基銨氯化物|2
96-76-4|2,4-Di-tert-butylphenol|2,4-貳三級丁基苯酚|2
120-95-6|2,4-Di-tert-pentylphenol|2,4-貳三級戊基苯酚|2
1643-20-5|Dodecyldimethylamine oxide|十二烷基二甲基胺氧化物|2
9002-92-0|α-Dodecyl-ω-hydroxy-polyoxyethylene|α-十二基-ω-羥基聚氧乙烯|2
37203-76-2|Ethyl phosphate|磷酸乙酯|2
94-96-2|2-Ethyl-1,3-hexanediol|2-乙基-1,3-己二醇|2
3586-55-8|(Ethylenedioxy)dimethanol|(伸乙二氧基)二甲醇|2
12645-31-7|2-Ethylhexyl phosphate|磷酸2-乙基己酯|2
10421-48-4|Ferric nitrate|硝酸鐵|2
13478-10-9|Ferrous chloride, tetrahydrate|氯化亞鐵四水合物|2
13453-07-1|Gold trichloride|三氯化金|2
21652-27-7|(Z)-2-(8-Heptadecenyl)-4,5-dihydro-1H-imidazole-1-ethanol|(Z)-2-(8-十七烯基)-4,5-二氫-1H-咪唑-1-乙醇|2
111-14-8|Heptanoic acid|庚酸|2
3031-66-1|3-Hexyne-2,5-diol|3-己炔-2,5-二醇|2
10034-85-2|Hydriodic acid|氫碘酸|2
1115-20-4|3-Hydroxy-2,2-dimethylpropyl 3-hydroxy-2,2-dimethylpropionate|3-羥基-2,2-二甲基丙酸3-羥基-2,2-二甲基丙酯|2
583-91-5|2-Hydroxy-4-(methylthio)butyric acid|2-羥基-4-甲硫基丁酸|2
4065-45-6|2-Hydroxy-4-methoxybenzophenone-5-sulfonic acid|2-羥基-4-甲氧二苯基酮-5-磺酸|2
1333-39-7|Hydroxybenzenesulfonic acid|羥基苯磺酸|2
107-75-5|7-Hydroxycitronellal|7-羥香茅醛|2
542-59-6|2-Hydroxyethyl acetate|乙酸2-羥乙酯|2
68140-00-1|N-(Hydroxyethyl) cocoamide|N-(羥乙基)椰脂醯胺|2
61791-39-7|1-(2-Hydroxyethyl)-2-(tall oil alkyl)-2-imidazoline|1-(2-羥乙基)-2-(松油烷基)-2-咪唑啉|2
111-57-9|N-(2-Hydroxyethyl)stearamide|N-(2-羥乙基)硬脂醯胺|2
10025-77-1|Iron chloride, hexahydrate|氯化鐵六水合物|2
79-30-1|Isobutyryl chloride|異丁醯氯|2
26896-18-4|Isononanoic acid|異壬酸|2
1745-89-7|4,4'-Isopropylidenebis[2-allylphenol]|4,4'-亞異丙基雙[2-烯丙基酚]|2
1310-66-3|Lithium hydroxide, monohydrate|氫氧化鋰一水合物|2
865-34-9|Lithium methoxide|甲氧鋰|2
12057-24-8|Lithium oxide|氧化鋰|2
12031-80-0|Lithium peroxide|過氧化鋰|2
141-82-2|Malonic acid|丙二酸|2
107-96-0|3-Mercaptopropionic acid|3-氫硫丙酸|2
5332-73-0|3-Methoxypropylamine|3-甲氧基丙胺|2
80-47-7|1-Methyl-1-(4-methylcyclohexyl)ethyl hydroperoxide|1-甲基-1-(4-甲基環己基)乙基過氧化氫|2
88477-37-6|2,2'-[[(Methyl-1H-benzotriazol-1-yl)methyl]imino]bisethanol|2,2'-[[(甲基-1H-苯并三唑-1-基)甲基]亞胺基]雙乙醇|2
107-86-8|3-Methyl-2-butenal|3-甲基-2-丁烯醛|2
760-93-0|2-Methyl-2-Propenoic acid anhydride|2-甲基-2-丙烯酸酸酐|2
104-15-4|p-Methylbenzenesulfonic acid|對甲苯磺酸|2
6192-52-5|4-Methylbenzenesulfonic acid monohydrate|4-甲基苯磺酸一水合物|2
95-71-6|Methylhydroquinone|甲基氫醌|2
616-47-7|1-Methylimidazole|1-甲基咪唑|2
917-54-4|Methyllithium|甲基鋰|2
676-58-4|Methylmagnesium chloride|氯化甲基镁|2
109-02-4|Methylmorpholine|甲基嗎福林|2
15520-10-2|2-Methylpentamethylenediamine|2-甲基戊二胺|2
1070-03-7|Mono(2-ethylhexyl)phosphate|磷酸單(2-乙基己基)酯|2
571-60-8|1,4-Naphthalenediol|1,4-萘二醇|2
112-03-8|Octadecytrimethylammonium chloride|氯化十八烷基三甲基銨|2
28805-58-5|Octenylsuccinic acid|辛烯基丁二酸|2
26530-20-1|2-n-Octy1-4-isothiazolin-3-one|2-正辛基-4-異噻唑啉-3-酮|2
2687-94-7|N-(N-Octyl)-2-pyrrolidinone|N-正辛基-2-吡咯啶酮|2
1806-26-4|p-Octylphenol|對辛基苯酚|2
112-90-3|Oleylamine|油胺|2
5117-12-4|4-(1-Oxo-2-propenyl)-morpholine|4-(1-側氧-2-丙烯基)【口末】啉|2
57472-68-1|Oxybis(methyl-2,1-ethanediyl) diacrylate|二丙烯酸氧代雙(甲基-2,1-乙二基)酯|2
73807-15-5|Palm kernel oil diethanolamide|棕櫚仁油二乙醇醯胺|2
2403-89-6|1,2,2,6,6-Pentamethyl-4-piperidinol|1,2,2,6,6-五甲基-4-哌啶醇|2
3030-47-5|Pentamethyldiethylenetriamine|五甲基二伸乙三胺|2
7601-90-3|Perchloric acid|過氯酸|2
936-49-2|2-Phenyl-2-imidazoline|2-苯基咪唑啉|2
1571-33-1|Phenylphosphonic acid|苯膦酸|2
68954-77-8|Phosphoric acid, di-C8-18-alkyl esters|二(C8-18烷基)磷酸酯|2
1623-24-1|Phosphoric acid, mono(1-methylethyl)ester|磷酸單(1-甲基乙基)酯|2
13598-36-2|Phosphorous acid|亞磷酸|2
1314-85-8|Phosphorus sesquisulfide|三硫化四磷|2
88-95-9|Phthaloyl dichloride|1,2-苯二甲醯二氯|2
103-76-4|2-(1-Piperazinyl)ethanol|2-(1-哌【口井】基)乙醇|2
110-89-4|Piperidine|哌啶|2
58253-49-9|Poly(oxy-1,2-ethanediyl), α,α'-[(9-octadecen-1-ylimino)di-2,1-ethanediyl]bis[ω-hydroxy-|α,α'-[(9-十八烯基亞胺)二-2,1-亞乙基]-雙-(ω-羥基)聚氧乙烯|2
39423-51-3|Polyetheramine T403|聚醚胺T403|2
7440-09-7|Potassium|鉀|2
13967-50-5|Potassium cyanoaurate|氰金酸鉀|2
7789-23-3|Potassium fluoride|氟化鉀|2
7789-29-9|Potassium hydrogendifluoride|二氟氫化鉀|2
31795-24-1|Potassium methylsilanetriolate|甲基矽三醇鉀鹽|2
70693-62-8|Potassium peroxymonosulfate|過氧單硫酸鉀|2
10058-23-8|Potassium peroxymonosulfate|過氧化單硫酸鉀鹽|2
1312-76-1|Potassium silicate|矽酸鉀|2
13463-41-7|Pyrithione zinc|吡硫鋅|2
63449-41-2|Quaternary ammonium compounds, benzyl-C8-18-alkyldimethyl, chlorides|芐基C8-18烷基二甲基四級銨氯化物|2
61790-47-4|Rosin amine|松香胺|2
85536-14-7|4-C10-13-sec-Alkylbenzenesulfonic acid|4-C10-13-二級烷基苯磺酸|2
506-61-6|Silver potassium cyanide|氰化鉀銀|2
10294-26-5|Silver sulfate|硫酸銀|2
126-92-1|Sodium 2-ethylhexyl sulfate|硫酸2-乙基己酯鈉|2
1302-42-7|Sodium aluminate|鋁酸鈉|2
141-52-6|Sodium ethoxide|乙氧鈉|2
6362-79-4|Sodium hydrogen-5-sulfoisophthalate|5-磺酸間苯二甲酸單鈉鹽|2
1333-83-1|Sodium hydrogendifluoride|二氟氫化鈉|2
629-25-4|Sodium laurate|月桂酸鈉|2
68585-47-7|Sodium lauryl sulfate|十二烷基硫酸鈉|2
13517-24-3|Sodium metasilicate nonahydrate|偏矽酸鈉九水合物|2
5188-07-8|Sodium methanethiolate|甲硫醇鈉|2
73296-89-6|Sodium mono-C12-16-alkyl sulfate|硫酸單-C12-16-烷基酯鈉|2
137-16-6|Sodium N-lauroylsarcosinate|N-月桂醯肌胺酸鈉|2
10101-89-0|Sodium orthophosphate dodecahydrate|十二水合磷酸鈉|2
1344-09-8|Sodium silicate|矽酸鈉|2
865-48-5|Sodium tert-butoxide|三級丁氧化鈉|2
7646-78-8|Stannic chloride|氯化錫|2
10025-69-1|Stannous chloride dihydrate|氯化亞錫二水合物|2
10476-85-4|Strontium chloride|氯化鍶|2
10042-76-9|Strontium nitrate|硝酸鍶|2
1314-11-0|Strontium oxide|氧化鍶|2
68608-15-1|Sulfonic acids, alkane, sodium salts|磺酸烷烴鈉鹽|2
85711-69-9|Sulfonic acids, C13-17-sec-alkane, sodium salts|C13-17-二級烷磺酸鈉鹽|2
5965-83-3|5-Sulfosalicylic acid dihydrate|5-磺基水楊酸二水合物|2
5138-18-1|Sulfosuccinic acid|磺丁二酸|2
7791-25-5|Sulfuryl chloride|硫醯二氯|2
8011-76-5|Superphosphates|過磷酸|2
61790-33-8|Tallow alkylamine|牛脂胺|2
61788-45-2|Tallow alkylamine, hydrogenated|氫化牛脂烷基胺|2
61791-53-5|N-Tallow(alkyl)-1,3-propanediamine dioleate|N-牛脂烷基-1,3-丙二胺二油酸鹽|2
68955-53-3|(C12-14)tert-Alkylamines|(C12-14)三級烷基胺|2
169896-41-7|tert-Butylimidotris(diethylamido)tantalum|三級丁基亞胺基參(二乙胺基)鉭|2
12004-88-5|Tetraaluminium calcium heptaoxide|四鋁鈣七氧化物|2
1643-19-2|Tetrabutylammonium bromide|溴化四丁基銨|2
7691-02-3|1,1,3,3-Tetramethyl-1,3-divinyl-disilazane|1,1,3,3-四甲基-1,3-二乙烯基二矽氮|2
2403-88-5|2,2,6,6-Tetramethyl-4-piperidinol|2,2,6,6-四甲基-4-哌啶醇|2
36768-62-4|2,2,6,6-Tetramethyl-4-piperidylamine|2,2,6,6-四甲基-4-哌啶胺|2
140-66-9|4-(1,1,3,3-Tetramethylbutyl)phenol|4-(1,1,3,3-四甲基丁基)苯酚|2
111-18-2|N,N,N',N'-Tetramethylhexamethylenediamine|N,N,N',N'-四甲基-1,6-己二胺|2
64-02-8|Tetrasodium ethylenediaminetetraacetate|伸乙二胺四乙酸四鈉|2
2664-63-3|4,4'-Thiodiphenol|4,4'-硫二苯酚|2
60-24-2|Thioglycol|硫甘醇|2
7719-09-7|Thionyl chloride|氯化亞硫醯|2
3982-91-0|Thiophosphoryl trichloride|三氯化硫磷醯|2
89-83-8|Thymol|瑞香酚|2
7488-55-3|Tin(II) sulfate|硫酸錫(Ⅱ)|2
7705-07-9|Titanium trichloride|三氯化鈦|2
93-69-6|o-Tolyl biguanide|鄰甲苯縮二胍|2
17689-77-9|Triacetoxyethylsilane|三乙醯氧基乙基矽烷|2
102-70-5|Triallylamine|三烯丙胺|2
1116-70-7|Tributylaluminium|三丁基鋁|2
12075-68-2|Triethyldialuminium trichloride|三氯化三乙基二鋁|2
280-57-9|Triethylenediamine|三伸乙二胺|2
100-99-2|Triisobutylaluminum|三(異丁基)鋁|2
2768-02-7|Trimethoxyvinylsilane|三甲氧基乙烯基矽烷|2
3282-30-2|Trimethylacetyl chloride|三甲基乙醯氯|2
75-77-4|Trimethylchlorosilane|三甲基氯矽烷|2
25620-58-0|Trimethylhexamethylene diamine|三甲基六亞甲基二胺|2
3302-10-1|3,5,5-Trimethylhexanoic acid|3,5,5-三甲基己酸|2
2416-94-6|2,3,6-Trimethylphenol|2,3,6-三甲基苯酚|2
90-72-2|2,4,6-Tris[(dimethylamino)methyl]phenol|2,4,6-參[(二甲胺基)甲基]苯酚|2
7601-54-9|Trisodium orthophosphate|磷酸三鈉|2
75-94-5|Vinyl trichlorosilane|乙烯基三氯矽烷|2
25321-41-9|Xylenesulfonic acid|二甲苯磺酸|2
95-87-4|2,5-Xylenol|2,5-二甲苯酚|2
576-26-1|2,6-Xylenol|2,6-二甲苯酚|2
1300-71-6|Xylenol|二甲苯酚|2
68457-79-4|Zinc dialkyl dithiophosphate|二硫代磷酸二烷基鋅|2
10139-47-6|Zinc iodide|碘化鋅|2
7446-20-0|Zinc sulfate heptahydrate|硫酸鋅七水合物|2
7446-19-7|Zinc sulfate monohydrate|硫酸鋅一水合物|2
123-91-1|1,4-Dioxane|1,4-二氧陸圜|2
107-07-3|2-Chloroethanol|2-氯乙醇|2
6484-52-2|Ammonium nitrate|硝酸銨|2
628-63-7|Amyl acetate|乙酸戊酯|2
105-60-2|Caprolactam|己內醯胺|2
1563-66-2|Carbofuran|加保扶|2
1333-86-4|Carbon black|碳黑|2
91465-08-6|Cyhalothrin|三氟氯氰菊酯|2
141-66-2|Dicrotophos|雙特松|2
2238-07-5|Diglycidyl ether|縮水甘油醚|2
123-92-2|Isoamyl acetate|乙酸異戊酯|2
10377-60-3|Magnesium nitrate|硝酸鎂|2
95-50-1|o-Dichlorobenzene|鄰-二氯苯|2
23135-22-0|Oxamyl|歐殺滅|2
140-29-4|Phenylacetonitrile|苯乙腈|2
7786-34-7|Phosdrin （Mevinphos）|美文松|2
151-50-8|Potassium cyanide|氰化鉀|2
143-33-9|Sodium cyanide|氰化鈉|2
16893-85-9|Sodium fluorosilicate|氟矽酸鈉|2
1330-20-7|Xylenes|二甲苯|2
60304-36-1|Aluminum potassium fluoride|氟化鉀鋁|2
15096-52-3|Aluminum sodium fluoride|氟鋁化鈉|2
2778-42-9|1,3-Bis(1-isocyanato-1-methylethyl)benzene|1,3-雙(1-異氰酸基-1-甲基乙基)苯|2
91788-83-9|1,2,3,4-Butanetetracarboxylic acid, tetrakis(1,2,2,6,6-pentamethyl-4-piperidinyl) ester|1,2,3,4-丁四甲酸四(1,2,2,6,6-五甲基-4-哌啶基)酯|2
13477-34-4|Calcium nitrate tetrahydrate|四水合硝酸鈣|2
2921-88-2|Chlorpyrifos|陶斯松|2
7440-74-6|Indium|銦|2
7553-56-2|Iodine|碘|2
2235-00-9|N-Vinylcaprolactam|N-乙烯基己內醯胺|2
8052-41-3|Stoddard solvent|斯陶大溶劑|2
13775-53-6|Trisodium hexafluoroaluminate|六氟鋁酸鈉|2
11070-44-3|4-Methyl tetrahydro phthalic anhydride|甲基四氫鄰苯二甲酸酐|2
107-15-3|Ethylenediamine|乙二胺|2
111-30-8|Glutaraldehyde|戊二醛|2
25550-51-0|Methylhexahydrophthalic anhydride|甲基六氫酞酸酐|2
85-43-8|Tetrahydrophthalic anhydride|四氫酞酸酐|2
552-30-7|Trimellitic anhydride|1,2,4-苯三甲酸酐|2
8001-54-5|Benzalkonium chloride|氯化苄二鉀烴銨|2
109-76-2|1,3-Diaminopropane|1,3-二胺基丙烷|2
19438-60-9|Methyl hexahydrophthalic anhydride|甲基六氫酞酐|2
78-90-0|1,2-Propylenediamine|1,2-丙二胺|2
30674-80-7|2-Isocyanatoethyl methacrylate|甲基丙烯酸異氰酸基乙酯|2
1760-24-3|3-(2-Aminoethylamino)propyltrimethoxysilane|3-(2-胺乙基)-胺丙基三甲氧基矽烷|2
85-42-7|Hexahydrophthalic anhydride|六氫酞酸酐|2
23996-25-0|2-Ethyl-4-methylimidazole-1-propionitrile|2-乙基-4-甲基-1H-咪唑-1-丙腈|2
15396-00-6|3-Isocyanatopropyltrimethoxysilane|3-異氰酸基丙基三甲氧基矽烷|2
26590-20-5|1,2,3,6-Tetrahydromethylphthalic|1,2,3,6-四氫甲基酞酸酐|2
24801-88-5|anhydride Triethoxy(3-isocyanatopropyl)silane|三乙氧基(3-異氰酸丙基)矽烷|2
108-31-6|Maleic anhydride|順-丁烯二酐|2
3634-83-1|1,3-Bis(isocyanatomethyl)benzene|1,3-雙(異氰酸基甲基)苯|2
141-43-5|Ethanolamine|乙醇胺|2
74091-64-8|2,5(or 2,6)-Diisocyanatomethylbicyclo[2.2.1]heptane|2,5(或2,6)-雙(異氰酸根甲基)雙環[2.2.1]庚烷|2
1308-38-9|Chromium(III) oxide|氧化鉻(III)|2
106-50-3|p-Phenylenediamine|對-苯二胺|2
7790-91-2|Chlorine trifloride|三氟化氯|2
108-77-0|Cyanuric chloride|三聚氯化氰|2
124-40-3|Dimethylamine|二甲胺|2
7664-39-3|Hydrogen fluoride|氟化氫|2
818-61-1|Hydroxyethyl acrylate|丙烯酸羥乙酯|2
25584-83-2|Hydroxypropyl acrylate|丙烯酸羥丙酯|2
79-41-4|Methacrylic acid|甲基丙烯酸|2
4685-14-7|Paraquat|巴拉刈|2
75-59-2|Tetramethylammonium hydroxide|氫氧化四甲銨|2
55406-53-6|3-Iodo-2-propynyl butylcarbamate|丁胺甲酸3-碘-2-丙炔酯|2
21324-40-3|Lithium hexafluorophosphate(1-)|六氟磷酸鋰|2
7681-49-4|Sodium fluoride|氟化鈉|2
79-04-9|Chloroacetyl chloride|氯乙醯氯|2
75-04-7|Ethylamine|乙胺|2
10035-10-6|Hydrogen bromide|溴化氫|2
7722-84-1|Hydrogen peroxide|過氧化氫|2
75-44-5|Phosgene|光氣|2
10025-87-3|Phosphorus oxychloride|氧氯化磷|2
7761-88-8|Silver nitrate|硝酸銀|2`,

PM3: `685-63-2|1,1,2,3,4,4-Hexafluoro-1,3-butadiene|1,1,2,3,4,4-六氟-1,3-丁二烯
3006-86-8|1,1-Di(t-butylperoxy)cyclohexane|1,1-貳(三級丁基過氧)環己烷
6731-36-8|1,1-Di-(tert-butyl peroxy)-3,3,5-trimethylcyclohexane|1,1-貳(三級丁基過氧)-3,3,5-三甲基環己烷
75-37-6|1,1-Difluoroethane|1,1-二氟乙烷
75-38-7|1,1-Difluoroethylene|1,1-二氟乙烯
540-59-0|1,2-Dichloroethylene|1,2-二氯乙烯
25155-25-3|1,4-Di-(2-tert-butylperoxyisopropyl) benzene|1,4-貳(2-三級丁基過氧異丙基)苯
25167-67-3|1-Butene|1-丁烯
109-67-1|1-Pentene|1-戊烯
616-23-9|2,3-Dichloro-1-propanol|2,3-二氯-1-丙醇
118-79-6|2,4,6-Tribromophenol|2,4,6-三溴酚
1879-09-0|2,4-Dimethyl-6-tert-butylphenol|2,4-二甲基-6-三級丁基苯酚
123-54-6|2,4-Pentanedione|2,4-戊二酮
78-92-2|2-Butanol|2-丁醇
75-29-6|2-Chloropropane|2-氯丙烷
557-98-2|2-Chloropropene|2-氯丙烯
75-86-5|2-Hydroxy-isobutyronitrile|2-羥基異丁腈
583-39-1|2-Mercaptobenzimidazole|2-巰苯并咪唑
16219-75-3|5-Ethylidene-2-nornene|5-亞乙基-2-降冰片烯
67-64-1|Acetone|丙酮
74-86-2|Acetylene|乙炔
107-11-9|Allyamine|烯丙胺
96-05-9|Allyl methacrylate|甲基丙烯酸烯丙酯
12125-01-8|Ammonium fluride|氟化銨
78-67-1|Azodiisobutyronitrile|偶氮二異丁腈
10361-37-2|Barium chloride|氯化鋇
100-47-0|Benzonitrile|苯甲腈
94-36-0|Benzoyl peroxide|過氧化二苯甲醯
106-97-8|Butane|丁烷
123-86-4|Butyl acetate|乙酸丁酯
590-18-1|cis-2-Butene|順2-丁烯
91-64-5|Coumarin|香豆素
108-93-0|Cyclohexanol|環己醇
68479-98-1|Diethyltoluenediamine|二乙基甲苯二胺
75-10-5|Difluoromethane|二氟甲烷
624-92-0|Dimethyl disulfide|二硫二甲烷
115-10-6|Dimethyl ether|二甲醚
628-96-6|Dinitroethyleneglycol|二硝基乙二醇
74-84-0|Ethane|乙烷
141-78-6|Ethyl acetate|乙酸乙酯
60-29-7|Ethyl ether|乙醚
75-08-1|Ethyl mercaptan|乙硫醇
74-85-1|Ethylene|乙烯
2807-30-9|Ethylene glycol propyl ether|乙二醇丙基醚
1333-74-0|Hydrogen gas|氫氣
7783-06-4|Hydrogen sulfide|硫化氫
7782-61-8|Iron trinitrate nonahydrate|硝酸鐵九水合物
123-51-3|Isoamyl alcohol|異戊醇
75-28-5|Isobutane|異丁烷
110-19-0|Isobutyl acetate|乙酸異丁酯
115-11-7|Isobutylene|異丁烯
78-78-4|Isopentane|異戊烷
108-21-4|Isopropyl acetate|乙酸異丙酯
67-63-0|Isopropyl alcohol|異丙醇
7439-95-4|Magnesium powder|鎂粉
10265-92-6|Methamidophos|甲胺磷
74-82-8|Methane|甲烷
16752-77-5|Methomyl|滅多威
79-20-9|Methyl acetate|乙酸甲酯
78-93-3|Methyl ethyl ketone|丁酮
107-31-3|Methyl formate|甲酸甲酯
126-98-7|Methylacrylonitrile|甲基丙烯腈
25639-42-3|Methylcyclohexanol|甲基環己醇
583-60-8|Methylcyclohexanone|甲基環己酮
64475-85-0|Mineral spirit (Mineral thinner, petroleum spirit, white spirit)|礦油精
3710-84-7|N,N-Diethylhydroxylamine|N,N-二乙基羥胺
7783-54-2|Nitrogen trifluoride|三氟化氮
10024-97-2|Nitrous oxide|一氧化二氮
91-15-6|o-Phthalodinitrile|鄰-二腈苯
7782-44-7|Oxygen gas|氧氣
1910-42-5|Paraquat dichloride|二氧百草枯
100-02-7|p-Nitrophenol|對硝基酚
74-98-6|Propane|丙烷
109-60-4|Propyl acetate|乙酸丙酯
115-07-1|Propylene|丙烯
4080-31-3|Quaternium-15|四級銨鹽-15
106-51-4|Quinone|醌
7803-62-5|Silicon hydride （Silane）|四氫化矽
7775-09-9|Sodium chlorate|氯酸鈉
7775-14-6|Sodium dithionite|二亞硫磺酸鈉
7632-00-0|Sodium nitrite|亞硝酸鈉
3006-82-4|t-Butyl peroxy-2-ethylhexanoate|過氧-2-乙基己酸三級丁酯
26748-41-4|t-Butyl peroxyneodecanoate|過氧新癸酸三級丁酯
614-45-9|tert-Butyl peroxybenzoate|過氧苯甲酸三級丁酯
75-76-3|Tetramethylsilane|四甲基矽烷
624-64-6|trans-2-Butene|反2-丁烯
87-90-1|Trichloroisocyanuric acid|三氯異三聚氰酸
1445-79-0|Trimethylgallium|三甲基鎵
3385-78-2|Trimethylindium|三甲基銦
8006-64-2|Turpentine|松節油
7440-66-6|Zinc powder|鋅粉
13361-32-5|Allyl cyanoacetate|氰乙酸烯丙酯
13963-57-0|Aluminum acetylacetonate|乙醯丙酮鋁
15545-97-8|2,2'-Azobis(4-methoxy-2,4-dimethylpentanenitrile)|2,2'-偶氮雙(4-甲氧基-2,4-二甲基戊腈)
10326-27-9|Barium chloride, dihydrate|氯化鋇二水合物
12069-69-1|Basic copper carbonate|鹼式碳酸銅
366-18-7|Bipyridine|聯吡啶
553-26-4|4,4'-Bipyridyl|4,4'-聯吡啶
895-85-2|Bis(4-methylbenzoyl)peroxide|雙(4-甲基苯甲醯基)過氧化物
13122-18-4|tert-Butyl 3,5,5-trimethylperoxyhexanoate|3,5,5-三甲基過氧己酸三級丁基酯
97-88-1|Butyl methacrylate|甲基丙烯酸丁酯
107-71-1|tert-Butyl peracetate|過氧乙酸三級丁基酯
63-25-2|Carbaryl|加保利
55285-14-8|Carbosulfan|丁基加保扶
15263-52-2|Cartap|培丹
6283-25-6|2-Chloro-5-nitroaniline|2-氯-5-硝基苯胺
69-09-0|Chlorpromazine hydrochloride|氯丙啡噻胼鹽酸鹽
10380-28-6|Copper 8-quinolinol|快得寧
56-72-4|Coumaphos|蠅毒磷
294-93-9|12-Crown-4|12-冠醚-4
10031-43-3|Cupric nitrate trihydrate|硝酸銅
110-82-7|Cyclohexane|環己烷
52315-07-8|Cypermethrin|賽滅寧
24424-99-5|Di(tert-butyl) carbonate|貳(三級丁基)碳酸酯
999-21-3|Diallyl maleate|順丁烯二酸二烯丙基酯
131-17-9|Diallyl phthalate|鄰苯二甲酸二烯丙酯
19287-45-7|Diborane|二硼烷
608-33-3|2,6-Dibromophenol|2,6-二溴苯酚
34893-92-0|1,3-Dichloro-5-isocyanatobenzene|1,3-二氯-5-異氰酸基苯
2893-78-9|Dichloroisocyanuric acid, sodium salt|二氯異三聚氰酸鈉鹽
91-66-7|N,N-Diethykaniline|N,N-二乙基苯胺
627-54-3|Diethyl telluride|二乙基碲
4074-88-8|Diethylene glycol diacrylate|二甘醇二丙烯酸酯
624-48-6|Dimethyl maleate|順丁烯二酸二甲酯
78-63-7|2,5-Dimethyl-2,5-di(tert-butylperoxy)hexane|2,5-二甲基-2,5-貳(三級丁基過氧)己烷
71750-79-3|Dimethylsiloxane, 3-[2-(aminoethyl)amino]propyl methyl|3-[2-(胺乙基)胺基]丙基甲基二甲基矽氧烷
106842-44-8|Dimethylsiloxane, 3-[(2-aminoethyl)amino]-2-isobutyl methyl|3-[2-(胺乙基)胺基]-2-異丁基甲基二甲基矽氧烷
1590-87-0|Disilane|二矽烷
563-12-2|Ethion|愛殺松
78-27-3|1-Ethynylcyclohexanol|1-乙炔基環己醇
7782-65-2|Germanium tetrahydride|四氫化鍺
465-73-6|Isodrin|異艾劑
12108-13-3|Manganese 2-methylcyclopentadienyl tricarbonyl|三羰基2-甲基環戊二烯基錳
2032-65-7|Mercaptodimethur|滅賜克
2935-90-2|Methyl 3-mercaptopropionate|3-巰基丙酸甲酯
74-99-7|Methyl acetylene|甲基乙炔
80-62-6|Methyl methacrylate|甲基丙烯酸甲酯
563-45-1|3-Methyl-1-butene|3-甲基-1-丁烯
2820-51-1|Nicotine hydrochloride|菸鹼鹽酸鹽
1113-02-6|Omethoate|毆滅松
301-12-2|Oxydemeton-methyl|滅多松
591-93-5|1,4-Pentadiene|1,4-戊二烯
109-66-0|Pentane|戊烷
51630-58-1|Phenvalerate|芬化利
92-43-3|1-Phenyl-3-pyrazolidone|1-苯基-3-吡唑啉酮
7758-05-6|Potassium iodate|碘酸鉀
7758-09-0|Potassium nitrite|亞硝酸鉀
107-98-2|Propylene glycol monomethyl ether|丙二醇甲醚
108-65-6|Propylene glycol monomethyl ether acetate|丙二醇甲醚乙酸酯
130-86-9|Protopine|原阿片鹼
7601-89-0|Sodium perchlorate|過氯酸鈉
3689-24-5|Sulfotep|硫特普
13071-79-9|Terbufos|托福松
21564-17-0|2-(Thiocyanatomethylthio)benzothiazole|2-(氰硫基甲硫基)苯并噻唑
545-06-2|Trichloroacetonitrile|三氯乙腈
41814-78-2|Tricyclazole|三環唑
420-46-2|1,1,1-Trifluoroethane|1,1,1-三氟乙烷
603-36-1|Triphenylantimony|三苯基銻
557-75-5|Vinyl alcohol|乙烯醇
107-25-5|Vinyl methyl ether|乙烯基甲基醚
95-47-6|o-Xylene|鄰二甲苯
108-38-3|m-Xylene|間二甲苯
106-42-3|p-Xylene|對-二甲苯`,

MON_SC: [33,16,320,383,354,130,319,441,126,36,195,478,296,8,10,77,235,288,297,251,446,302,239,163,201,211,45,179,32,232,329,236,97,26,59,274,271,272,321,322,241,101,318,100,110,414]
};
