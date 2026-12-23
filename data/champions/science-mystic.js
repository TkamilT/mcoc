// Pełne opisy: Science i Mystic
KODEKS.champion({
 name:"Human Torch", released:"2019-04-09", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200",
 effects:["Incinerate","Nova Flame","Smoulder","Power Sting","Stun"], immun:["Incinerate","Coldsnap","Frostbite"], resist:[],
 summary:"Rozgrzewa się, zbiera podpalenia i przechodzi w formę Nova. Rozbija postacie Mystic oraz każdego, kto bije energią.",
 how:[
  {t:"Temperatura",b:["Rośnie, gdy ładujesz ciężki atak lub przyjmujesz energię (także na blok): +5 za trafienie.","10: jego ciosy nie mogą chybić. 20: temperatura staje na 6,5 s.","Im cieplej, tym dłużej trwają podpalenia (do +4 s)."]},
  {t:"Podpalenia",b:["Pierwszy i ostatni lekki cios oraz wszystkie średnie i ciężkie nakładają Incinerate.","Każdy Incinerate i Smoulder wzmacnia pozostałe o 12%.","Każdy Incinerate obniża leczenie przeciwnika o 20%, więc przy większej liczbie można je odwrócić."]},
  {t:"Forma Nova",b:["Warunek: 20 temperatury i 7 podpaleń na przeciwniku.","Przez 7 s zamiast debuffów nakłada pasywne Nova Flame. Zerują blok i karzą użycie specjala przez Power Sting (ok. 2390 obrażeń)."]},
  {t:"Zdolność przed walką",b:["Ma jeden ładunek na quest. Przez całą walkę każde podpalenie jest wtedy Nova Flame i zadaje o 75% więcej."]}
 ],
 sp:["Podnosi temperaturę o 5 i zatrzymuje jej spadek.","Stun na 3 s i dwa mocniejsze podpalenia. Zablokowane trafienia dają mu Smoulder.","Nova Flame, wejście w formę Nova na 7 s i dwa Smoulder."],
 sig:"Na początku walki może odzyskać ładunek zdolności przed walką: 20% szans, rosnące o 40 punktów po każdej nieudanej próbie.",
 uses:["Postacie Mystic","Przeciwnicy bijący energią","Odwracanie leczenia","Abyss of Legends"],
 rot:["Na trudną walkę włącz zdolność przed walką.","Po Parry przytrzymaj ciężki atak, żeby podnieść temperaturę.","Bij kombinacjami z pierwszym i ostatnim lekkim oraz średnimi, dokładając podpalenia.","Użyj SP1, by szybko dobić do 20 temperatury.","Przy 7 podpaleniach włącza się forma Nova: bij jak najwięcej przez 7 s.","SP2 daje bezpieczny Stun na dołożenie kolejnej kombinacji."],
 tips:["Przeciw postaciom Mystic i energii celowo blokuj ich specjale, żeby zbierać Smoulder i temperaturę.","Bleed na nim skraca podpalenia o 4 s."],
 good:[{w:"Postacie Mystic",y:"ich ataki rozgrzewają go i dają Smoulder",b:"o"},{w:"Mephisto",y:"zyskaną moc karze Power Sting",b:"o"},{w:"Mordo",y:"polecany w Abyss",b:"s"},{w:"Dormammu",y:"polecany w Abyss, bez Dexterity",b:"s"},{w:"Symbiote Supreme",y:"polecany w Abyss, bez Dexterity",b:"s"},{w:"Mister Sinister",y:"polecany w Abyss",b:"s"}],
 bad:[{w:"Postacie odporne na Incinerate",y:"zostają mu tylko Nova Flame z SP3 i zdolności przed walką",b:"o"},{w:"Red Hulk",y:"podpalenia dają mu ładunki ciepła",b:"o"},{w:"Postacie z długim Bleed",y:"podpalenia wygasają od razu",b:"o"}]
});
KODEKS.champion({
 name:"Photon", released:"2023-08-08", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200",
 effects:["Untouchable","Sunder","Overload","Suppression","Energy Vulnerability","Petrify","Taunt","Fury","Regeneration","Unblockable"],
 immun:["Bleed","Power Steal","Neutralize (po przebudzeniu)"], resist:[],
 summary:"Zbiera ładunki, które zostają między walkami, i wchodzi w formę światła z kilkoma Fury. Świetna przeciw Miss i bardzo groźna w obronie.",
 how:[
  {t:"Ładunki elektromagnetyczne (maks. 25)",b:["+1 za każdy debuff na przeciwniku i każdy jego specjal, +4 za wymuszone chybienie.","Liczą się też debuffy z nodów. Ładunki przechodzą do następnej walki."]},
  {t:"Forma światła",b:["Włącza się sama przy maksimum. Od 10 ładunków: odskok i trzymanie bloku przez 1,2 s albo powalenie.","Jedna Fury za każde 5 ładunków. W tej formie nie chybia, a jej debuffy trwają dłużej.","Jej specjali nie da się wtedy uniknąć przez Dexterity."]},
  {t:"Debuffy z ciosów",b:["Pierwszy średni: Suppression. Pierwszy i trzeci lekki: Energy Vulnerability. Ciężki: Sunder.","Każdy debuff włącza też krótki Petrify."]},
  {t:"Ogłuszenie jej nie szkodzi",b:["Gdy dostanie Stun, na 2,5 s jest Untouchable. Po wymuszonym chybieniu działa 8 s odnowienia.","Zdejmuje przeciwnikowi Willpower."]}
 ],
 sp:["Overload, a w formie światła dwa. Ostatnie trafienie jest wtedy Unblockable, chyba że blok będzie idealnie wymierzony.","Taunt na 10 s. W formie światła Unblockable i 3 s Untouchable po ataku.","Na stałe podnosi limit ładunków o 5 (do trzech razy) i leczy, jeśli masz co najmniej 20."],
 sig:"Odporność na Neutralize. Każdy debuff osłabia blok przeciwnika i wzmacnia jej własny. Przyjmowane lekkie ciosy mogą dać przeciwnikowi Energy Vulnerability.",
 uses:["Przeciwnicy z Miss","Postacie Mystic używające Neutralize lub Power Steal","Questy z wieloma walkami","Obrona"],
 rot:["Bij pełnymi kombinacjami zaczynanymi średnim ciosem, by dokładać debuffy.","Dorzuć SP1 przed formą światła, żeby nałożyć Overload.","Zbierz 25 ładunków lub wejdź wcześniej: od 10 odskocz i trzymaj blok 1,2 s.","W formie światła karz specjale przeciwnika: każda taka kara zatrzymuje ładunki na 3 s.","SP2 nakłada Taunt, więc przeciwnik chętniej odda specjal, który znów ukarzesz.","W długich walkach użyj SP3 do trzech razy, by dostać więcej Fury."],
 tips:["Wcześniejsze wejście w formę daje mniej Fury, ale szybciej włącza ochronę przed Miss."],
 good:[{w:"Ebony Maw",y:"nie chybia średnimi ciosami ani w formie światła",b:"o"},{w:"Spider-Man (Supreme)",y:"omija jego Miss",b:"o"},{w:"Wiccan",y:"po przebudzeniu odporna na Neutralize",b:"o"},{w:"Rintrah",y:"Sunder oraz odporność na Neutralize",b:"o"},{w:"Doctor Doom",y:"Sunder pomaga przeciw odporności na krytyki",b:"o"}],
 bad:[{w:"Postacie obniżające Ability Accuracy",y:"bez debuffów nie zbiera ładunków",b:"o"},{w:"Postacie z częstym Purify",y:"tracą debuffy i spada tempo",b:"o"},{w:"Postacie ze specjalami trudnymi do ukarania",y:"nie da się zatrzymać ładunków",b:"o"}]
});
KODEKS.champion({
 name:"She-Hulk (Deathless)", released:"2024-10-07", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200",
 effects:["Trauma","Fear","Spectre","Wither","Weakness","Debilitate"], immun:["Poison"], resist:[],
 summary:"Dokłada Trauma, dzięki której każdy cios boli bardziej. Fear z ciężkiego ataku wyłącza Unblockable i sprawia, że nie chybia.",
 how:[
  {t:"Trauma",b:["40% szans przy zadaniu lub przyjęciu ciosu: 14% siły na 12 s. Im więcej sztuk, tym mniejsza szansa, ale większa siła.","Specjal przeciwnika odświeża cały stos (nie dotyczy postaci Skill).","Każda Trauma zwiększa szansę, że przeciwnik użyje specjala, o 8%."]},
  {t:"Ciężki atak",b:["Nakłada Fear na 12 s (nie na postacie Skill). Dopóki trwa, nie chybia.","Gdy przeciwnik jest Unblockable, jej ciężkiego ataku nie przerwą zwykłe ciosy. Trafienie zdejmuje Unblockable i daje 2 Trauma."]}
 ],
 sp:["Pewna Trauma oraz Spectre z każdego trafienia: ogranicza leczenie.","Dwie pewne Trauma i długi Wither (22 s).","Do 2 sztuk stałego Debilitate, Weakness i ponowne nałożenie całego stosu Trauma."],
 sig:"Dodatkowy efekt zależny od klasy przeciwnika. Przykłady: Mystic: Fear i Trauma trwają dużo dłużej, gdy ma mniej niż pasek mocy. Mutant: dodatkowa ochrona na bloku podczas specjali. Na Skill brak premii.",
 uses:["Przeciwnicy z Unblockable","Przeciwnicy z Miss","Ograniczanie leczenia i Willpower","Długie, agresywne walki"],
 rot:["Zacznij od Parry i ciężkiego ataku, żeby nałożyć Fear.","Bij bez przerwy pełnymi kombinacjami i zbieraj Trauma.","Prowokuj specjal przeciwnika: odświeża cały stos.","Używaj SP1 do ograniczania leczenia albo SP2 przy przeciwnikach żyjących z mocy.","Odnawiaj Fear ciężkim atakiem co ok. 12 s.","W długiej walce użyj SP3 z dużym stosem, by nałożyć go od nowa."],
 tips:["Jej wrogiem jest przestój. Gdy Trauma wygaśnie, obrażenia mocno spadają."],
 good:[{w:"Postacie z Unblockable",y:"Fear je wyłącza",b:"o"},{w:"Postacie z Miss",y:"nie chybia, gdy trwa Fear",b:"o"},{w:"Dragon Man",y:"użyta w Ordeal, jedna śmierć",b:"s"},{w:"Sasquatch",y:"pokonany w Ordeal bez śmierci",b:"s"},{w:"Vision",y:"pokonany w Ordeal bez śmierci",b:"s"}],
 bad:[{w:"Postacie Skill",y:"brak Fear, brak odświeżania i brak premii z sygnatury",b:"o"},{w:"Postacie z częstym Purify",y:"tracą stos Trauma",b:"o"},{w:"Postacie z wysoką odpornością fizyczną",y:"Trauma zadaje dużo mniej",b:"o"}]
});
KODEKS.champion({
 name:"Doctor Doom (Doomsday)", released:"2026-12-05", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200, po Ascension",
 effects:["Stagger","Wither","Power Gain","Power Dissolve","Crush","Auto-Block","Poison","Stun"], immun:["Shock","Poison"], resist:["Wysoka odporność na trafienia krytyczne (+6750)"],
 summary:"Sam daje przeciwnikowi moc, po czym mu ją odbiera i zamienia na obrażenia. Aura chroni go przed specjalami i ciężkimi atakami.",
 how:[
  {t:"Aura",b:["Włącza ją ciężki atak (3 s, nie musi trafić), SP1 (10 s) lub SP3 (24 s).","Nakłada na przeciwnika Stagger i Wither, a podczas jego specjali Crush.","Gdy ciężki atak, SP1 lub SP2 miałby go powalić, zawsze włącza się Auto-Block z kontrą.","Traci ją po krytyku z lekkiego lub średniego ciosu."]},
  {t:"Moc jako broń",b:["Power Gain nałożony na przeciwnika przy trzech Wither działa odwrotnie i zabiera moc.","Połowę mocy, której przeciwnik nie zyska, przejmuje Doom (za każdy Wither, do 3).","Power Dissolve rani, gdy przeciwnik traci moc inaczej niż przez specjal."]},
  {t:"Krótki Stun",b:["Średni cios daje Poison. Ładowanie ciężkiego ataku blisko zatrutego przeciwnika ogłusza go na 0,6 s."]}
 ],
 sp:["Aura na 10 s, Wither oraz Power Gain na przeciwniku. Najlepiej, gdy ma on dużo mocy.","Trzy Power Dissolve na 17 s. Główne obrażenia.","Aura na 24 s i limity stosów większe o 2. W tym czasie nie można użyć SP3 ponownie."],
 sig:"Zaczyna walkę z aurą na 5 s, więc zdejmuje buffy startowe. Zdjęty przez Stagger Power Gain zamienia się w jeszcze mocniejszy efekt pasywny.",
 uses:["Przeciwnicy, którzy sami zyskują moc","Przeciwnicy z buffami","Kontrola specjali"],
 rot:["Kombinacje kończ średnim ciosem, a potem ładuj ciężki atak: Poison daje krótki Stun.","Dojdź do SP3 i użyj go: większe limity stosów przez 24 s.","Od razu zbieraj moc na SP1. Rzuć go, gdy przeciwnik ma dużo mocy.","Trzymaj blok, żeby przeciwnik nie wydał mocy na specjal.","Użyj SP2, gdy trwają Wither i Power Gain: odpływ mocy uruchamia Power Dissolve.","Gdy aura z SP3 się skończy, zacznij od nowa."],
 tips:["Aura z ciężkiego ataku (3 s) nadpisuje dłuższą aurę z SP1. Aury z SP3 nie da się nadpisać.","Postać jest nowa (grudzień 2026), więc praktycznych poradników graczy jest jeszcze mało."],
 good:[{w:"Postacie z własnym Power Gain",y:"Doom przejmuje ich moc i przyspiesza",b:"o"},{w:"Postacie z buffami startowymi",y:"aura po przebudzeniu działa od pierwszej sekundy",b:"o"},{w:"Hyperion",y:"mocno polega na buffach i przyroście mocy",b:"w"}],
 bad:[{w:"Postacie często trafiające krytycznie",y:"krytyk lekki lub średni zdejmuje aurę",b:"o"},{w:"Postacie z Tranquilize",y:"osłabia debuffy aury",b:"o"},{w:"Postacie szybko wydające moc",y:"nie zostaje moc do rozpuszczenia",b:"w"}]
});
KODEKS.champion({
 name:"Doctor Doom", released:"2019-11-05", checked:"2026-12-23", base:"5★ R5, poziom 65",
 effects:["Shock","Stagger","Unblockable","Nullify","Incinerate","Stun","Fury","Power Steal","Power Gain","Unstoppable"], immun:["Shock","Armor Break","Armor Shatter"], resist:[],
 summary:"Kontroluje moc i buffy przeciwnika. Gdy jest aktywna aura, specjale są Unblockable, a ostatnie trafienie specjala przeciwnika prawie nie boli.",
 how:[
  {t:"Aura Haazareth",b:["Włącza ją SP1 (6 s) lub SP3 (12 s).","SP1 i SP2 są wtedy Unblockable i nie dają przeciwnikowi mocy.","Lekkie ciosy kradną moc, a Doom dostaje dwa razy tyle.","Ostatnie trafienie SP1, SP2 lub ciężkiego ataku przeciwnika można przyjąć niemal bez strat i od razu kontrować."]},
  {t:"Shock i ciężki atak",b:["Średni cios nakłada Shock. Ładowanie ciężkiego ataku zamienia go w krótki Stun (0,6 s), więc ciężki trafia bezpiecznie.","Ciężki atak daje Stagger na 10 s."]}
 ],
 sp:["Aura, kradzież mocy i trzy szanse na Nullify. Tym mocniejszy, im więcej mocy ma przeciwnik.","Kilka Incinerate, ok. 2080 obrażeń za sztukę. Główne obrażenia.","Stun na 2 s, aura na 12 s i Fury (do 2 sztuk)."],
 sig:"Usunięty przez Doom buff Power Gain daje mu własny przyrost mocy. Każdy usunięty buff może nałożyć Shock.",
 uses:["Kontrola mocy bossów","Przeciwnicy z buffami, głównie Cosmic","Abyss of Legends"],
 rot:["Kombinację zakończ średnim ciosem, potem ładuj ciężki atak: Shock, Stun, Stagger.","Dojdź do SP3: Fury i aura na 12 s.","W aurze używaj kombinacji z wielu lekkich ciosów, by ukraść moc na SP1.","SP1, gdy przeciwnik ma jak najwięcej mocy, od razu ładuje cię na kolejny specjal.","Zbierz dwie Fury z SP3, a potem użyj SP2 dla dużych obrażeń.","Wracaj do ciężkiego ataku, by Stagger zdejmował kolejne buffy."],
 tips:["Slow i Petrify nie pozwalają włączyć aury."],
 good:[{w:"Hyperion",y:"szybko zyskuje moc, którą Doom kradnie; polecany też w Abyss",b:"o"},{w:"Medusa",y:"często dostaje buffy; polecany też w Abyss",b:"o"},{w:"Vision (Aarkus)",y:"często dostaje buffy",b:"o"},{w:"The Champion",y:"polecany w Abyss",b:"s"},{w:"Cull Obsidian",y:"polecany w Abyss",b:"s"},{w:"Captain Marvel (Movie)",y:"polecany w Abyss",b:"s"},{w:"Bishop",y:"polecany w Abyss",b:"s"}],
 bad:[{w:"Postacie ze Slow lub Petrify",y:"blokują aurę",b:"o"},{w:"Postacie odporne na Shock",y:"nie ma przejścia w ciężki atak",b:"o"},{w:"Postacie odporne na Incinerate",y:"tracisz główne obrażenia",b:"o"},{w:"Postacie bez buffów",y:"sygnatura nie działa",b:"o"}]
});
KODEKS.champion({
 name:"Wong", released:"2022-05-02", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200",
 effects:["Regeneration","Power Gain","Unstoppable","Fate Seal","Nullify","Unblockable"], immun:[], resist:["Wither: zużywa czary, by go zdjąć"],
 summary:"Rzuca trzy rodzaje czarów i strzela specjalami jeden po drugim. Najlepszy przeciw Cosmic i przeciw obrażeniom od energii.",
 how:[
  {t:"Mandale",b:["Kolejność: pomarańczowa, zielona, niebieska. W ataku czwarty lekki cios przesuwa na następną."]},
  {t:"Czary (14 s, do 3 sztuk każdego)",b:["Pomarańczowy: odporność fizyczna i energia za każdy cios, także w blok.","Zielony: leczy przy zadawaniu i otrzymywaniu obrażeń od energii.","Niebieski: dodatkowe obrażenia od energii, a każdy buff przeciwnika daje Unstoppable na 2 s."]},
  {t:"Energia (maks. 100)",b:["Rośnie sama, szybciej z większą liczbą czarów i dwa razy szybciej przeciw Cosmic.","Ładowanie ciężkiego ataku zamienia energię w moc: nawet 175% paska na sekundę, z Unstoppable na 2 s."]}
 ],
 sp:["Rzuca czar z aktualnej mandali.","Atak rośnie za każdy czar i odświeża je wszystkie. Unblockable, jeśli Unstoppable pochodzi z ładowania ciężkiego ataku.","Fate Seal na 3 s plus 1 s za każdy czar. Odświeża czary, a bez nich rzuca po jednym z każdego."],
 sig:"Wybierasz startową mandalę i zaczynasz z czarem na 26 s. Od razu usuwa Indestructible i podobne buffy ochronne (nie działa na Science).",
 uses:["Postacie Cosmic i przeciwnicy z buffami","Obrażenia od energii","Necropolis, także w wyzwaniu 10-lecia"],
 rot:["Wybierz mandalę pod przeciwnika: niebieska na buffy, zielona na energię, pomarańczowa na resztę.","Zbierz moc i rzuć SP1. Zmieniaj mandalę czwartym lekkim ciosem.","Gdy masz energię, przytrzymaj ciężki atak i ładuj moc na następny specjal.","Powtarzaj SP1, aż będziesz mieć po kilka czarów.","Utrzymuj je przez SP2 (obrażenia) albo SP3 (blokada buffów).","Rzucaj SP2 wprost z ładowania ciężkiego ataku, żeby był Unblockable."],
 tips:["Pokonany z więcej niż paskiem mocy zostawia premię dla następnej postaci."],
 good:[{w:"Postacie Cosmic",y:"podwójna energia i kara za buffy",b:"o"},{w:"Hyperion",y:"Fate Seal i Unstoppable przy buffach",b:"w"},{w:"Air-Walker",y:"użyty w Necropolis",b:"s"},{w:"Titania",y:"użyty w Necropolis",b:"s"},{w:"Nova",y:"użyty w Necropolis",b:"s"},{w:"Dragon Man",y:"użyty w Necropolis",b:"s"}],
 bad:[{w:"Postacie karzące za specjale",y:"Wong używa ich wyjątkowo często",b:"o"},{w:"Postacie z Wither",y:"tracisz czary",b:"o"},{w:"Postacie ze Slow",y:"wyłącza Unstoppable",b:"o"}]
});
KODEKS.champion({
 name:"Nico Minoru", released:"2025-05-31", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200",
 effects:["Adrenaline","Buff Immunity","Halt","Invisibility","Poison","Acid Burn","Fury","Incinerate","Power Gain"], immun:[], resist:["Poison i Rupture tylko po wybraniu odpowiedniego czaru przed walką"],
 summary:"Zabrania przeciwnikowi zdobywania buffów i sama daje mu buff, który od razu przepada, a ona zbiera z tego moc i Adrenaline.",
 how:[
  {t:"Polowanie na buffy",b:["Trzeci lekki cios i ładowanie ciężkiego ataku dają przeciwnikowi buff.","Nico dostaje 2% mocy, gdy przeciwnik zyska buff, i 3%, gdy buff zniknie lub zatrzyma go odporność.","Zatrzymany buff daje też Adrenaline."]},
  {t:"Adrenaline zamiast leczenia",b:["Ciężki atak oddaje 7% zdrowia i odkłada je jako Adrenaline. Specjale zamieniają ją z powrotem w zdrowie.","Heal Block tego nie zatrzyma.","Co 5% zebranej Adrenaline daje Fury (do 7)."]},
  {t:"Czary przed walką, każdy raz na quest",b:["Buff Immunity od początku walki.","Więcej Adrenaline z zablokowanych ciosów.","Odporność na Poison i Rupture.","Incinerate zamiast Poison, z obrażeniami słabszymi o 30%."]}
 ],
 sp:["Halt na 13 s i wybuch energii rosnący z każdym efektem zadającym obrażenia. Potem Invisibility na 4 s.","Poison z każdego trafienia i Buff Immunity. Odporny Cosmic dostaje zamiast tego Acid Burn.","Mocniejszy za każdy efekt obrażeń. Pierwsze użycie wydłuża jej efekty o 50% do końca walki."],
 sig:"Każdy zatrzymany lub usunięty buff daje pasywny Poison (do 20). Podczas jej specjali efekty na przeciwniku nie odliczają czasu.",
 uses:["Przeciwnicy z buffami, głównie Cosmic","Przeciwnicy z Unstoppable","Walki, w których działa Heal Block"],
 rot:["Dojdź do SP2: Poison i Buff Immunity.","Bij kombinacjami z trzecim lekkim ciosem. Każdy odrzucony buff daje moc i Adrenaline.","Użyj SP1, by włączyć Halt i zadać wybuch przy dużym stosie Poison.","Rzucaj kolejne specjale, zanim miną Halt (13 s) i Buff Immunity (11 s): każdy je odświeża.","Gdy masz zapas zdrowia, traf ciężkim atakiem dla Fury, a specjalem odzyskaj zdrowie.","W długiej walce raz użyj SP3."],
 tips:["Mystic Dispersion nic jej nie daje. Rangi tego mistrzostwa wzmacniają za to jej Power Gain."],
 good:[{w:"Postacie Cosmic",y:"zatrzymuje buffy, a odporność na Poison omija przez Acid Burn",b:"o"},{w:"Postacie z Unstoppable",y:"Halt pozwala bić mimo Unstoppable",b:"o"},{w:"Hyperion",y:"użyta w Abyss",b:"s"},{w:"The Champion",y:"użyta w Abyss",b:"s"},{w:"Medusa",y:"użyta w Abyss",b:"s"},{w:"Cull Obsidian",y:"użyta w Abyss",b:"s"}],
 bad:[{w:"Postacie odporne na Poison (poza Cosmic)",y:"tracisz większość obrażeń",b:"o"},{w:"Postacie ograniczające moc ze zdolności",y:"rotacja staje",b:"o"},{w:"Postacie omijające Miss",y:"Invisibility nic nie daje",b:"o"}]
});
