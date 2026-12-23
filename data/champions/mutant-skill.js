// Pełne opisy: Mutant i Skill. Wzór wpisu opisany jest w pliku JAK-DODAWAC.md
// b (podstawa): "o" = oficjalny opis postaci, "s" = poradniki i forum graczy, "w" = mój wniosek z mechaniki
KODEKS.champion({
 name:"Onslaught", released:"2023-12-02", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200",
 effects:["Daunted","Neuroshock","Crush","Organic Magnetism","Degeneration","Stun","Delirium","Reverse Controls"],
 immun:[], resist:["Bleed, Incinerate i Shock: siła obniżona o 150%, więc nie ranią, ale nadal liczą się jako debuffy (działa z nimi Willpower)"],
 summary:"Zbiera na przeciwniku Neuroshock, zatrzymuje ich odliczanie ciężkim atakiem, a potem drugim specjalem zamienia cały stos w Degeneration. Jeden z najlepszych Mutantów i do ataku, i do obrony.",
 how:[
  {t:"Skąd biorą się obrażenia",b:["Każdy cios ma 15% szans na Neuroshock (ok. 1448 obrażeń przez 12 s). Trafienie krytyczne podnosi szansę o 40 punktów, a przeciw postaciom Skill o dwa razy tyle.","Shock, Incinerate, Plasma lub Coldsnap na przeciwniku dokładają Neuroshock co sekundę."]},
  {t:"Ciężki atak to serce rotacji",b:["Zatrzymuje odliczanie wszystkich jego obrażeń w czasie na 10 s i nakłada Daunted.","Warunek: przeciwnik nie może mieć na sobie debuffa Stun. Po zwykłym Parry pauza trwa tylko 1,5 s."]},
  {t:"Daunted i Crush",b:["Daunted (15% za sztukę, maks. 10) wchodzi przy dobrze wymierzonym bloku i zwiększa obrażenia podczas specjali.","Dopóki Daunted trwa, przeciwnik nie leczy się z Willpower.","Gdy przeciwnik mija kolejną dziesiątkę combo, Onslaught zyskuje ładunek, który zamienia się w 3 s Crush."]},
  {t:"Cechy stałe",b:["Pierwszy lekki i pierwszy średni cios nie są kontaktowe: omijają część efektów typu kolce, a w obronie trudniej go sparować.","Debuff usunięty lub zatrzymany przez odporność wraca jako efekt pasywny."]}
 ],
 sp:["Każde trafienie dokłada Neuroshock i Organic Magnetism, także przez blok. Najszybszy sposób na zbudowanie stosu.","Zamienia do 25 Neuroshock w Degeneration, ok. 2352 obrażeń za sztukę przez 6 s. Na czas ataku włącza Delirium, czyli odwraca sterowanie.","Pasywny Stun na 3 s, 20 nowych Neuroshock i odświeżenie obecnych."],
 sig:"Blokuje nieblokowalne specjale postaci Skill, wzmacnia Daunted o 33% i zwiększa przebicie bloku specjalami za każdy nieszkodzący debuff na celu.",
 uses:["Długie walki z bossami o dużym zdrowiu","Przeciwnicy, którzy usuwają debuffy","Przeciwnicy korzystający z Willpower","Obrona w Alliance War"],
 rot:["Zbuduj moc kombinacjami i dobrze wymierzonymi blokami, zbierając Daunted.","Użyj SP1, najlepiej kilka razy, żeby zebrać dużo Neuroshock.","Gdy przeciwnik nie jest ogłuszony debuffem, traf ciężkim atakiem: odliczanie staje na 10 s.","Powtarzaj ciężki atak, żeby stos nie wygasł, i zbierz moc na SP2.","Tuż przed SP2 jeszcze raz włącz pauzę ciężkim atakiem, potem odpal SP2.","Dołóż kolejny ciężki atak, by zatrzymać nowe Degeneration i zyskać czas."],
 tips:["Nie łącz ciężkiego ataku ze zwykłym Parry, jeśli zależy ci na długiej pauzie."],
 good:[{w:"Postacie Skill",y:"wyższa skuteczność debuffów i większa szansa na Neuroshock",b:"o"},{w:"Postacie często używające Purify",y:"zdjęty debuff wraca jako efekt pasywny",b:"o"},{w:"Doctor Doom",y:"w Ordeal pokonany bez śmierci",b:"s"},{w:"Korg",y:"w Ordeal pokonany bez śmierci",b:"s"},{w:"Killmonger",y:"w Ordeal pokonany bez śmierci",b:"s"},{w:"Nick Fury",y:"w Ordeal pokonany bez śmierci",b:"s"}],
 bad:[{w:"Postacie odporne na odwrócone sterowanie",y:"znacznie łatwiej unikną SP2",b:"o"},{w:"Postacie z wysoką odpornością na energię",y:"Neuroshock zadaje dużo mniej",b:"o"},{w:"Postacie z małą szansą na trafienie krytyczne",y:"rzadziej uruchamiają Neuroshock, gdy walczysz przeciw niemu",b:"o"},{w:"Professor X",y:"figuruje na liście odpornych na odwrócone sterowanie",b:"w"}]
});
KODEKS.champion({
 name:"Archangel", released:"2017-03-02", checked:"2026-12-23", base:"poziom postaci niepodany w źródle",
 effects:["Bleed","Poison","Neurotoxin","Stun"], immun:[], resist:["Przeciwnik nie może obniżyć jego Ability Accuracy"],
 summary:"Łączy Bleed i Poison w Neurotoxin, która po wygaśnięciu ogłusza. Po przebudzeniu blokuje też leczenie i mocno psuje zdolności przeciwnika.",
 how:[
  {t:"Neurotoxin krok po kroku",b:["Najpierw przeciwnik musi mieć Poison od Archangela.","Kolejny Bleed łączy się z nim w Neurotoxin: ok. 3444 obrażeń przez 15 s.","Na koniec Neurotoxin daje krótki Stun (0,5 s). Nie przerywa on specjala."]},
  {t:"Jak nakładać efekty",b:["Bleed: trafienia krytyczne (40%) i ciężki atak (50%).","Poison: blokowanie ciosów kontaktowych i specjale.","Każdy Bleed na celu zwiększa szansę na Poison o 25 punktów i osłabia Tenacity przeciwnika."]}
 ],
 sp:["20% szans na Bleed. Poison zależy od liczby Bleed na celu.","50% szans na Bleed. Do pewnego Poison potrzeba kilku Bleed.","Pewny Poison, Bleed oraz Stun na 4 s."],
 sig:"Każda Neurotoxin obniża Ability Accuracy przeciwnika o 40% i całkowicie zatrzymuje jego leczenie.",
 uses:["Przeciwnicy z leczeniem (po przebudzeniu)","Przeciwnicy z Evade i zdolnościami obronnymi (po przebudzeniu)","Cele bez odporności na Bleed i Poison"],
 rot:["Zacznij od Parry i ciężkiego ataku, by wbić pierwsze Bleed.","Zablokuj kilka ciosów kontaktowych: przy aktywnych Bleed szybko wejdzie Poison.","Znów Parry i ciężki atak: kilka Bleed naraz zamieni się w Neurotoxin.","Gdy Neurotoxin wygasa, wykorzystaj krótki Stun na kolejny ciężki atak.","Powtarzaj, pilnując, by nie zabrakło aktywnej Neurotoxin."],
 tips:["Przy starcie bez Bleed na celu Poison z bloku ma 0% szans, więc kolejność ma znaczenie."],
 good:[{w:"Postacie leczące się",y:"sygnatura zatrzymuje leczenie",b:"o"},{w:"Wolverine",y:"przebudzony Archangel polecany w Realm of Legends",b:"s"},{w:"Postacie obniżające Ability Accuracy",y:"na niego to nie działa",b:"o"}],
 bad:[{w:"Postacie odporne na Bleed",y:"nie powstaje Neurotoxin",b:"w"},{w:"Postacie odporne na Poison",y:"nie powstaje Neurotoxin",b:"w"},{w:"Warlock",y:"wg tabeli graczy odporny na Bleed i Poison",b:"w"}]
});
KODEKS.champion({
 name:"M'Baku", released:"2026-01-31", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200, po Ascension",
 effects:["True Accuracy","Fury","Unstoppable","Combo Shield","Purify","Cleanse","Bleed","Combat Adrenaline"],
 immun:["Frostbite","Coldsnap"], resist:[],
 summary:"Po krótkim ryku dostaje Fury, a szarża z dystansu daje mu Unstoppable. Obrażenia zadane w tym stanie zapisują się i wracają w potężnym SP2.",
 how:[
  {t:"Ryk",b:["Po zakończeniu ciężkiego ataku stój bez ruchu 0,75 s. Dostaniesz Fury na 22 s.","Z aktywną Fury ciosy mają 35% szans na Bleed."]},
  {t:"Szarża",b:["Z aktywną Fury doskok z większej odległości daje 2 s Unstoppable. Trafianie zwykłymi ciosami lekko zatrzymuje ten czas.","W trakcie Unstoppable masz Combo Shield, a każdy cios liczy się do combo dodatkowo.","Nie działa podczas specjala przeciwnika, ale można ją włączyć zaraz po jego ostatnim trafieniu."]},
  {t:"Progi combo",b:["Co 10 ciosów: 5 s True Accuracy.","Od 20: SP1 zatrzymuje odliczanie Unstoppable.","Od 40: rosnąca szansa na trafienie krytyczne podczas Unstoppable, z maksimum przy 75."]}
 ],
 sp:["Odświeża Fury i zdejmuje do 4 nieszkodzących debuffów, dodając combo za każdy.","Każde trafienie zadaje dodatkowo 15% obrażeń zebranych podczas Unstoppable. Potem zużywa 100 combo i daje Fury.","Zdejmuje wszystkie debuffy, daje długą Fury (60 s) i ładunki Cleanse."],
 sig:"Więcej odzyskiwanego zdrowia podczas Unstoppable, dodatkowe obrażenia, gdy True Accuracy złamie Evade lub Auto-Block, i dłuższe Fury po pierwszym dojściu do 50 combo.",
 uses:["Przeciwnicy z Evade i Auto-Block","Walki, w których da się utrzymać dystans","Kończenie walki jednym mocnym SP2"],
 rot:["Odsuń przeciwnika, wykonaj ciężki atak i stój 0,75 s, żeby dostać Fury.","Doskocz z dystansu: włącza się Unstoppable.","Bij pełnymi kombinacjami, a po odskoku od razu doskakuj ponownie.","Pilnuj combo: 20 pomaga przy SP1, 40 zaczyna dawać krytyki.","Przy ok. 20 lub więcej combo użyj SP1, żeby odświeżyć Fury i przedłużyć okno.","Gdy zbierzesz dużo obrażeń z Unstoppable, zakończ SP2."],
 tips:["Trafienie poza Unstoppable nie dokłada się do puli SP2."],
 good:[{w:"Postacie z Evade",y:"True Accuracy co 10 combo",b:"o"},{w:"Postacie z Auto-Block",y:"True Accuracy plus dodatkowe obrażenia z sygnatury",b:"o"},{w:"Iceman",y:"100% odporności na Coldsnap i odporność na Frostbite",b:"w"}],
 bad:[{w:"Postacie ze Slow",y:"Slow wyłącza Unstoppable, a bez niego nie ma puli do SP2",b:"w"},{w:"Postacie spychające do narożnika",y:"brakuje dystansu na ryk i szarżę",b:"w"}]
});
KODEKS.champion({
 name:"Aegon", released:"2018-11-21", checked:"2026-12-23", base:"5★ R5, poziom 65",
 effects:["Tenacity","Combo Shield","Fury","Bleed","Stun","Unstoppable","True Accuracy","Unblockable"], immun:[], resist:["Od 5 combo krytyki mogą zrzucać debuffy, od 100 robią to zawsze"],
 summary:"Rośnie razem z licznikiem combo i po przebudzeniu przenosi jego część do następnej walki. Idealny na długie questy, słaby na jedną krótką walkę.",
 how:[
  {t:"Najważniejsze progi combo",b:["20: gdy przeciwnik użyje Evade, dostajesz Combo Shield i szansę na Unstoppable.","30: krytyki działają także w blok.","50: ładowanie ciężkiego ataku daje 1 s Unstoppable.","75: krytyki prawie wyłączają blok przeciwnika.","150: krytyki dają True Accuracy.","200: krytyki pomijają odporność fizyczną.","300: krytyki dokładają Fury.","500: następny cios omija zdolności obronne.","1000: po krytyku następny cios jest Unblockable."]},
  {t:"Tarcza z ciężkiego ataku",b:["Samo ładowanie ciężkiego ataku włącza Combo Shield na 6 s i ogranicza pojedyncze trafienie do 5% zdrowia (nie dotyczy specjali).","Potem 15 s odnowienia, skracane o 3 s po trafieniu ciężkim atakiem.","Przyjęcie ciosu daje Fury. Pod tarczą dostajesz Fury i nie tracisz combo."]}
 ],
 sp:["Bez dodatkowych efektów, ale wiele trafień szybko nabija combo.","Bleed zależny od combo, z maksimum przy 60 ciosach. Główne źródło obrażeń w krótszych walkach.","Stun do 7 s, pełny czas przy 60 combo."],
 sig:"Po walce 65% końcowego combo zostaje na stałe w tym queście (łącznie do 999). To zdolność, dla której bierze się go do Abyss.",
 uses:["Abyss of Legends i inne bardzo długie questy","Necropolis","Przeciwnicy z Evade"],
 rot:["Pierwsze walki w queście traktuj jako rozgrzewkę: liczy się długość combo, nie tempo.","Nie trać combo. Gdy robi się groźnie, zacznij ładować ciężki atak, żeby włączyć tarczę.","Używaj SP1 do nabijania combo.","Przy 60 lub więcej combo używaj SP2, najlepiej z aktywną Fury.","SP3 użyj, gdy potrzebujesz bezpiecznych 7 s, na przykład przy groźnym bossie.","Kończ walkę z możliwie wysokim combo, bo 65% przechodzi dalej."],
 tips:["Bonusy do szansy krytycznej z innych źródeł zamieniają się u niego w siłę krytyków."],
 good:[{w:"Postacie z Evade",y:"progi 20 i 150 combo",b:"o"},{w:"Void",y:"wysokie combo i krytyki zdejmują jego debuffy",b:"o"},{w:"Ghost",y:"wskazany w Abyss",b:"s"},{w:"Loki",y:"wskazany w Abyss",b:"s"},{w:"Omega Red",y:"wskazany w Abyss",b:"s"},{w:"Karnak",y:"wskazany w Abyss",b:"s"}],
 bad:[{w:"Przeciwnicy z atakami Unblockable",y:"trafienie kasuje combo",b:"o"},{w:"Ant-Man",y:"jego Glancing wyłącza trafienia krytyczne",b:"o"}]
});
KODEKS.champion({
 name:"Nick Fury", released:"2019-03-12", checked:"2026-12-23", base:"6★ R5, poziom 65, sygnatura 200",
 effects:["Bleed","Internal Bleed","Unblockable","Fury","Disorient","Stun","Purify"], immun:[], resist:["Stun: odporny przy uderzaniu w Auto-Block oraz po zniszczeniu sobowtóra"],
 summary:"Zasypuje przeciwnika Bleed, które przy 8 sztukach zamieniają się w Internal Bleed. Po przebudzeniu pierwszy nokaut zużywa sobowtóra i zostawia go z Fury do końca walki.",
 how:[
  {t:"Bleed",b:["Lekki cios na koniec kombinacji daje mocny, krótki Bleed. Średnie i ciężkie ciosy dokładają kolejne.","8 sztuk zamienia się w Internal Bleed: ok. 10 700 obrażeń przez 30 s.","Krwawiący przeciwnik nie ma pożytku z odporności fizycznej.","Bleed jest dwa razy mocniejszy, gdy przeciwnik nie ma buffa Regeneration."]},
  {t:"Ładunki taktyczne",b:["Otrzymany cios daje ładunek (przeciw Mutantom tylko w 25% przypadków). Przeciw Avengers startuje z 6.","5: ciosy nie chybiają i nie da się ich uniknąć przez Evade.","10: powalenie przeciwnika zdejmuje wszystkie debuffy.","15: ataki są Unblockable.","20: ładunki zamieniają się w bardzo mocną Fury na 10 s. Podczas Fury ładunki nie znikają."]}
 ],
 sp:["Od razu 4 ładunki i Disorient: słabszy blok i o 70% słabsze zdolności obronne na 8 s.","Do 4 Bleed oraz szansa na Stun, rosnąca z ładunkami.","Dużo mocniejszy, jeśli trwają Fury i Internal Bleed."],
 sig:"Zamiast paść, traci sobowtóra: wraca ze stałą Fury i odpornością na Stun, ale do końca questa traci po ok. 2% zdrowia na sekundę, dopóki ma ponad 30%.",
 uses:["Bossowie i ostatnie procenty trudnych walk","Przeciwnicy z Evade i Miss","Przeciwnicy z wysokim pancerzem lub odpornością fizyczną"],
 rot:["Gdy przeciwnik ma dużo zdrowia, użyj SP1 wcześnie: 4 ładunki i Disorient.","Kończ kombinacje lekkim ciosem, żeby szybko dojść do 8 Bleed.","Utrzymuj co najmniej 5 ładunków przeciw Evade i Miss.","Po zniszczeniu sobowtóra graj agresywnie: przy stałej Fury ładunki nie wygasają.","Zbierz 15 ładunków i bij w blok, bo ataki stają się Unblockable.","Zakończ SP3 przy aktywnej Fury i Internal Bleed."],
 tips:["Dobrze wymierzony blok przeciwnika zabiera mu jeden ładunek."],
 good:[{w:"Postacie z Evade i Miss",y:"od 5 ładunków trafia zawsze",b:"o"},{w:"Invisible Woman",y:"polecany w Abyss",b:"s"},{w:"Yellowjacket",y:"polecany w Abyss",b:"s"},{w:"Green Goblin",y:"polecany w Abyss, ale kosztownie",b:"s"},{w:"Hulk (Ragnarok)",y:"polecany w Abyss na końcówkę walki",b:"s"}],
 bad:[{w:"Postacie odporne na Bleed",y:"traci większość obrażeń",b:"o"},{w:"Postacie z Regeneration",y:"Bleed słabnie o połowę",b:"o"},{w:"Mutanci",y:"tylko 25% szans na ładunek po otrzymaniu ciosu",b:"o"},{w:"Postacie obniżające Ability Accuracy",y:"nie zbiera ładunków",b:"o"}]
});
