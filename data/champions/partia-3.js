// Pełne opisy: Jessica Jones (wzór układu) i postacie ze składów Carina's Challenges
KODEKS.champion({
 name:"Jessica Jones", released:"2022-12-05",
 who:"Prywatna detektyw z Nowego Jorku o ogromnej sile, którą zyskała po wypadku w dzieciństwie. W grze to wytrzymała postać, która zbiera „dowody” i zarabia na każdym specjalu przeciwnika.",
 summary:"Prowokuje specjale, prawie nic sobie z nich nie robi i od razu kontratakuje. Obrażenia rosną z każdym nowym przedmiotem rzuconym w SP1.",
 pros:["Małe obrażenia od specjali","Unstoppable w chwili, gdy przeciwnik używa specjala","Dużo różnych debuffów","Osłabia leczenie i zdobywanie mocy"],
 cons:["Krytyki, Bleed i True Damage omijają jej odporności","Bez debuffów na przeciwniku traci większość zdolności","Przedmiotu w SP1 nie da się wybrać"],
 how:[
  {t:"Najpierw zbierz Investigation (maks. 10)",b:["1 ładunek za każdy pasek mocy zdobyty przez przeciwnika i za każdy nałożony debuff poza Stun.","Jako obrońca dostaje o 1 więcej za pasek, a także 1 co 4 s, gdy atakujący ma ponad 2 paski.","Cleanse u przeciwnika odbiera 2 ładunki. Po dojściu do 10 wynik jest zablokowany i już nie spadnie."]},
  {t:"Co daje każdy ładunek",b:["O 18% większa szansa, że przeciwnik użyje specjala.","O 7% słabsze leczenie i zdolności dodające moc. Przy 10 ładunkach to razem 70%."]},
  {t:"Gdy przeciwnik używa specjala",b:["Na czas ataku dostaje Weakness: 2% za każdy ładunek.","3 debuffy na nim: Jessica ma +2750 odporności. 5: jest Unstoppable. 10: jest też Unblockable.","Premie trwają jeszcze 2 s po ataku, a w obronie 6 s. To twój moment na kontrę.","Od 7 ładunków odporność i Unstoppable działają też podczas jej własnych specjali."]},
  {t:"Ciężki atak i odporności",b:["Ciężki atak zatrzymuje na 2 s czas debuffów z SP1. Najlepszy po Rupture i Incinerate.","Na stałe ma +562,5 odporności fizycznej i na energię."]}
 ],
 sp:["Losowy rzut, działa też przez blok. Ikona pokazuje go wcześniej. Skrzynia: Stun 4 s. Kosz: Crush 9 s. Hydrant: Suppression 40% na 9 s. Paleta: Physical Vulnerability 3375 na 13 s. Opona: Rupture 8314 w 9 s. Butla: Incinerate na 9 s. Pizza: leczenie 5670 w 9 s. Zlew: wszystko naraz z połową siły.","Fury +3233 ataku na 10 s i po jednym dodatkowym za każdy inny przedmiot rzucony wcześniej w tej walce, najwyżej 5. Czas Fury stoi podczas specjali.","Stun na 5 s. Następny cios w Jessikę włączy Indestructible na 2 s, chyba że będzie to SP3."],
 sig:"Pełne Investigation tworzy teczkę klasy przeciwnika, ważną do końca questu. Daje ona 25% szybszą moc poniżej 1 paska, a w kolejnych walkach z tą klasą start z 4 ładunkami. Trzy teczki dają też teczkę klasy Superior.",
 syn:[["Luke Cage","Zaczyna walkę z ładunkiem Indestructible i częściej rzuca skrzynią. Cały skład ma 5% szybszą moc."],["Iron Fist, Iron Fist (Immortal)","Częściej rzuca hydrantem, a każdy debuff ma 40% szans nałożyć Stagger na 4 s."],["Daredevil (Classic), Daredevil (Hell's Kitchen)","Częściej trafia na pizzę. Odskok nakłada Exhaustion zamiast dawać jej Precision."],["Thanos, Dragon Man, Purgatory, Storm (Pyramid X), Baron Zemo","Cios w przeciwnika z Unblockable, True Damage lub Prowess daje jej Fury 30% na 8 s."]],
 uses:["Przeciwnicy z groźnymi SP1 i SP2","Walki z kilkoma przeciwnikami tej samej klasy","Przeciwnicy oparci na leczeniu lub zdobywaniu mocy"],
 rot:["Używaj SP1, gdy tylko masz pasek, i sprawdzaj, co poleci.","Po Rupture lub Incinerate dołóż ciężki atak, żeby zatrzymać ich czas.","Zbierz 5 debuffów, wtedy przestań bić i sprowokuj specjal.","Przyjmij go na blok, a zaraz potem kontruj, dopóki trwa Unstoppable.","Po 4 różnych przedmiotach użyj SP2, a potem na zmianę SP1 i SP2, żeby Fury nie wygasły."],
 tips:["Pomagają mistrzostwa Resonate, Despair i Inequity: każde korzysta z debuffów.","Oficjalny opis i wiki podają inną siłę Incinerate (5670 i 8341), więc dokładną liczbę sprawdź w grze."],
 good:[["Przeciwnicy często używający specjali","sami uruchamiają jej premie","o"],["Postacie lecznicze","osłabia leczenie nawet o 70%","o"]],
 bad:[["Postacie odporne na debuffy","blokują Investigation i obrażenia","o"],["Postacie z Cleanse","odbierają po 2 ładunki","o"],["Postacie z Bleed lub True Damage","omijają jej odporności","o"]]
});
KODEKS.champion({
 name:"Hulk (Immortal)",
 who:"Nocna, najgroźniejsza odmiana Hulka, której śmierć nie potrafi zatrzymać. W grze rani sam siebie, a potem odzyskuje to zdrowie po „śmierci”.",
 summary:"Bije coraz mocniej kosztem własnego zdrowia. Gdy spadnie do zera, staje się nieśmiertelny na 8 s i leczy to, co sobie zabrał.",
 pros:["Bardzo wysokie obrażenia w krótkim czasie","Druga szansa dzięki Immortality","Petrify przeciw leczeniu i mocy","Rozmiar XL"],
 cons:["Heal Block zabiera całe odzyskane zdrowie","Obrażenia w czasie nie ładują Gamma Radiation","Obniżona Ability Accuracy może wyłączyć Immortality"],
 how:[
  {t:"RAGE: podstawa obrażeń (maks. 25)",b:["Ładunki dają średnie ciosy, początek SP1 oraz pierwszy i ostatni cios SP2.","Każdy ładunek dodaje do tych ciosów 629 obrażeń, ale zabiera Hulkowi 733 zdrowia. Tylko pierwszy średni cios jest darmowy.","Po 2 s bez takiego ciosu wszystkie ładunki znikają. Czas stoi podczas specjali.","Ta zdolność nie może go sama znokautować."]},
  {t:"Ciężki atak",b:["Odnawia licznik RAGE i podwaja liczbę ładunków.","Ostatni cios ma +1678 ataku za każdy ładunek."]},
  {t:"Gamma Radiation: zapas na później",b:["Zbiera 100% obrażeń, które sam sobie zadał, i 20% obrażeń od ciosów. Gdy ma Degeneration, jest to 60%.","Limit to 100% jego maksymalnego zdrowia.","Im więcej zdrowia stracił w walce, tym ma większy atak, do +4196."]},
  {t:"Immortality",b:["Włącza się przy śmiertelnym ciosie, jeśli ma co najmniej 15% Gamma Radiation.","Przez 8 s nie ginie i jest Unblockable. Obrażenia zużywają wtedy zapas.","Na końcu leczy 7334 zdrowia i cały pozostały zapas w 1 s. Odnowienie trwa 50 s."]}
 ],
 sp:["60% szans na Stun na 1,75 s.","Stun na 3 s oraz Suppression: 5% wolniejsza moc za każdy ładunek RAGE, najwyżej 14, na 15 s.","Dodaje 15% Gamma Radiation i nakłada Petrify 25% na 20 s."],
 sig:"Kolejne progi Gamma Radiation dają nowe efekty. Od 25%: 5% szans na krótki Stun przy zwykłym ciosie. Od 50%: Weakness 45% na 4 s po skończonym lub odpartym Stun. Od 75%: stały Petrify 75%.",
 syn:[["Mephisto, Dormammu","Zaczyna walkę bez połowy zdrowia, ale z takim samym zapasem Gamma Radiation."],["Hercules","Gdy Immortality się odnawia, dobrze wymierzone bloki są zawsze Perfect Block."],["Ms. Marvel, Captain Marvel (Classic)","Na początku walki nakłada Petrify 40% na 8 s."],["Absorbing Man","Immortality ma o 20% większą Ability Accuracy."]],
 uses:["Krótkie walki z dużą liczbą zdrowia u przeciwnika","Przeciwnicy z Poison lub Degeneration","Walki, w których liczy się rozmiar XL"],
 rot:["Zacznij od kombinacji ze średnimi ciosami, by zebrać RAGE.","Po Parry dołóż średni cios, a potem ciężki atak: podwoi ładunki.","Dbaj, żeby między średnimi ciosami nie minęły 2 s.","Użyj SP2, bo długi Stun pozwala od razu bić dalej.","Gdy włączy się Immortality, atakuj bez przerwy przez 8 s i pozwól jej się skończyć, żeby się wyleczyć."],
 tips:["Mistrzostwa z Recoil i Liquid Courage dają mu atak prawie bez kosztu: Recoil trafia do zapasu, a Poison go nie rusza.","Regeneration Rate nie da się u niego zmienić, więc Despair przeciwnika mu nie szkodzi, ale Heal Block tak."],
 good:[["Postacie z Poison","jest odporny","o"],["Postacie z Degeneration","ładują mu zapas zdrowia","o"],["Doctor Doom","polecany w The Ordeal","s"]],
 bad:[["Postacie z Heal Block","kasują leczenie po Immortality","o"],["Postacie obniżające Ability Accuracy","mogą wyłączyć Immortality","o"],["Postacie z Bleed","zabierają zdrowie bez ładowania zapasu","o"]]
});
KODEKS.champion({
 name:"Karolina Dean",
 who:"Nastolatka z drużyny Runaways, z pochodzenia Majesdanianka czerpiąca moc ze światła. W grze walczysz o miejsce w plamie słońca na arenie.",
 summary:"Zbiera światło, a potem jednym specjalem podpala przeciwnika nawet 12 razy. W słońcu ma szybką moc i nieblokowalne specjale.",
 pros:["Bardzo duże obrażenia od Incinerate","Blok osłabiający specjale o 85%","Szybkie zdobywanie mocy","Specjale z dystansu, Unblockable w słońcu"],
 cons:["Przeciwnik odporny na Incinerate odbiera jej prawie wszystko","Nullify i inne zdejmowanie buffów","Trzeba pilnować miejsca na arenie"],
 how:[
  {t:"Słońce daje Iridescence (maks. 15)",b:["Zaczyna z 2 buffami, a w słońcu dostaje kolejny co 0,65 s.","Za każdy, do 6, zyskuje w słońcu 2% paska mocy na sekundę.","Plama znika i pojawia się w innym miejscu."]},
  {t:"Dodatki w słońcu",b:["Ładowanie ciężkiego ataku po ciosie, który nie kończy kombinacji, daje Stun na 2,2 s.","Specjal użyty w słońcu jest Unblockable."]},
  {t:"Blok słoneczny",b:["Blokując, zużywa 1 Iridescence na zwykły cios, 3 na SP1 i 6 na SP2.","Zablokowany cios jest wtedy słabszy o 85%, a jego dodatkowe efekty mają o 40% mniejszą Ability Accuracy.","Każdy zużyty buff nakłada Energy Vulnerability na 15 s, najwyżej 6."]},
  {t:"Podpalenia (maks. 12)",b:["Jedno Incinerate to 2439 obrażeń w 14 s. Czas stoi podczas specjali.","W trakcie jej specjali każde aktywne podpalenie zamienia się w wybuch przy każdym ciosie: 545 obrażeń na każdy zużyty pasek mocy."]}
 ],
 sp:["Dodaje 8 Iridescence. Najlepszy na odbudowę zapasu.","Każdy cios zamienia 1 Iridescence w Incinerate.","Zamienia do 12 Iridescence w 12 Incinerate. Przez 24 s ma Intensify i zbiera światło o 35% szybciej."],
 sig:"Zatrzymuje blokiem także ciężki atak za 6 Iridescence. Od 6 buffów podpalenia niszczą Armor Up. Każdy z pierwszych 6 buffów wzmacnia Incinerate o 5%.",
 syn:[["Nico Minoru","Na postaciach Tech odpornych na Incinerate nakłada Plasma. Podpalenia są silniejsze o 15%. Cały skład ma 5% szybszą moc."],["Morbius, Dracula","Gdy sama ma Incinerate, zbiera światło o 35% szybciej, a jej podpalenia trwają o 20% dłużej."],["Jubilee, Dazzler, Photon, Captain Marvel (Movie)","Przeciwnik traci 225 odporności na energię."],["Angela, Shuri","SP3 użyje tylko podczas ładowania ciężkiego ataku, więc trudniej o pomyłkę."]],
 uses:["Długie walki z przeciwnikiem bez odporności na Incinerate","Przeciwnicy z mocnymi SP1 i SP2","Przeciwnicy z Armor Up"],
 rot:["Wejdź w słońce i zbierz 10 do 12 Iridescence.","Użyj SP3 albo SP2, żeby zamienić je w Incinerate.","Wróć do słońca i nabij moc oraz nowe buffy.","Powtórz specjal, gdy podpalenia wciąż trwają: wtedy każdy cios wybucha.","Gdy brakuje światła, użyj SP1, a groźne specjale przyjmuj na blok z zapasem buffów."],
 tips:["W słońcu stoi nieruchomo jako atakująca, więc zostaw sobie miejsce na odskok.","Opis mówi o pełnym oporze na Incinerate, a nie o odporności. Skutek jest podobny, ale inne zdolności mogą to liczyć inaczej."],
 good:[["Postacie z Coldsnap i Frostbite","jest odporna","o"],["Postacie z Power Lock i Special Lock","jest odporna","o"],["Terrax","polecana w The Ordeal","s"],["Spider-Ham","polecana w The Ordeal","s"],["Thing","polecana w The Ordeal","s"]],
 bad:[["Human Torch","jest odporny na Incinerate","w"],["Postacie z Nullify","zabierają Iridescence","o"]]
});
KODEKS.champion({
 name:"Jean Grey",
 who:"Telepatka i telekinetka, jedna z pierwszych uczennic Profesora X. Ta wersja walczy własną mocą, bez Phoenix Force.",
 summary:"Oblepia przeciwnika Neuroshock, a potem sama je zdejmuje, żeby zamienić na silniejsze, pasywne. Chroni ją pole siłowe.",
 pros:["Wysokie obrażenia od energii w długich walkach","Pole siłowe przejmuje 90% obrażeń","Zdejmuje przeciwnikowi jego własne debuffy","Specjale wcześniej niż przy pełnym pasku"],
 cons:["Wysoka odporność na energię","Obrażenia w czasie zużywają pole","Evade i Auto-Block psują specjale"],
 how:[
  {t:"Neuroshock w dwóch wersjach",b:["Lekkie ciosy 2, 3 i 4 nakładają debuff: 2118 obrażeń w 18 s, najwyżej 20.","Specjale i pole zamieniają go w wersję pasywną: 3504 w 24 s, najwyżej 35. Tej przeciwnik nie zrzuci."]},
  {t:"Uncanny i Psionic Charge",b:["Gdy debuff zniknie z przeciwnika przez Purify lub Cleanse, Jean dostaje Uncanny 12,5%, najwyżej dwa. Specjal kosztuje wtedy mniej.","Kolejne zamieniają się w Psionic Charge, najwyżej 10. Wzmacniają SP1 i SP2."]},
  {t:"Ciężki atak",b:["Pierwszy cios zdejmuje do 3 Neuroshock lub nieszkodliwych debuffów, co od razu daje Uncanny.","Jeśli przeciwnik nie ma Stun, dostaje też 1 Psionic Charge. Ostatni cios dokłada 2 Neuroshock."]},
  {t:"Pole siłowe",b:["Ma siłę 10% jej zdrowia i przejmuje do 90% obrażeń poza SP3.","Gdy pęknie, nakłada Delirium 30% na 8 s i wraca po 24 s. Każde Purify na przeciwniku skraca to o 1,5 s."]},
  {t:"Obrona",b:["Pełna odporność na Reverse Controls.","Krytyk w nią lub w jej blok nakłada Exhaustion na 12 s."]}
 ],
 sp:["Zdejmuje wszystkie Neuroshock i nieszkodliwe debuffy, zużywa wszystkie Psionic Charge i za każdą sztukę nakłada pasywny Neuroshock. Ostatni cios dodaje jeszcze 2 do 4.","Nakłada Daunted 35% na 20 s. Każdy cios zadaje 963 obrażenia za każdy Neuroshock i każdy Psionic Charge. Zużywa połowę ładunków.","Dodaje polu 100% siły albo je odnawia. Nakłada 1 pasywny Neuroshock za każde 20% siły pola."],
 sig:"Dopóki pole działa, Parry daje pasywny Stun na 1,5 s. Po SP1 zostaje jeden Uncanny. Pasywne Neuroshock trwają o 8 s dłużej.",
 syn:[["Phoenix, Dark Phoenix","Incinerate nie osłabia pola, a skład ma +10% obrażeń specjali."],["Cyclops (Blue Team)","2 Psionic Charge, gdy użyje specjala w doskok przeciwnika. Skład ma 5% szybszą moc."],["Purgatory","Każdy zdobyty pasek mocy daje Bulwark +750 na 10 s."],["Storm","Ciężki atak zatrzymuje Daunted na 5 s."],["Gentle","Daunted trwa o 25% dłużej."],["Madelyne Pryor","Pole zaczyna o 10% silniejsze."]],
 uses:["Długie walki","Przeciwnicy odporni na Stun lub zrzucający debuffy","Przeciwnicy z Reverse Controls"],
 rot:["Bij kombinacjami z lekkich ciosów, żeby nałożyć Neuroshock.","Wpleć ciężki atak: zdejmie część z nich i da Uncanny.","Użyj SP1, żeby zamienić wszystko na wersję pasywną.","Powtarzaj, aż uzbierasz dużo pasywnych Neuroshock i kilka Psionic Charge.","Zakończ SP2, najlepiej z dwoma Uncanny, bo wtedy nadchodzi szybciej."],
 tips:["Nie używaj SP2 za wcześnie: cała jego siła zależy od liczby Neuroshock.","Trzymaj specjal na chwilę, gdy pole znika, bo Delirium daje wtedy trochę czasu."],
 good:[["Korg","polecana w The Ordeal","s"],["Apocalypse","polecana w The Ordeal","s"],["Killmonger","polecana w The Ordeal","s"],["Toad","polecana w planach na Epoch of Pain","s"],["Mole Man","polecana w Epoch of Pain","s"]],
 bad:[["Postacie z dużą odpornością na energię","wszystkie jej ciosy są od energii","o"],["Postacie z Evade lub Auto-Block","chronią się przed specjalami","o"],["Postacie z tagiem #Psychic Shielding","ograniczają Psionic Charge","o"]]
});
KODEKS.champion({
 name:"Okoye",
 who:"Generał Dora Milaje, osobistej straży władców Wakandy. W grze nagradza odskoki i długie combo.",
 summary:"Prawie każdy cios jest krytyczny i nakłada Bleed oraz Shock. Odskok wyłącza przeciwnikowi Evade.",
 pros:["Najprostsza kontra na Evade: jeden odskok","Wysokie obrażenia od początku walki","Działa, gdy przeciwnik jest odporny tylko na Bleed albo tylko na Shock","Combo Shield na start"],
 cons:["Mało sposobów na przeżycie błędu","Bezsilna przy odporności na oba efekty","Dużo buffów, które przeciwnik może wykorzystać"],
 how:[
  {t:"Precision z odskoków (maks. 20)",b:["Zaczyna z 15 buffami. Udany odskok daje 3, średni cios 2.","Trwają o 3 s dłużej niż zwykle, a trafienie przeciwnika zdejmuje tylko jeden."]},
  {t:"Krytyki",b:["Każdy nakłada Bleed i Shock po 504 obrażenia w 4,5 s.","Odporność na jeden z nich odświeża po 4 sztuki obu rodzajów, więc drugi trzyma się dłużej.","Zamiast silniejszych krytyków ma dłuższe debuffy."]},
  {t:"Ensnare",b:["Uniknięcie ciosu nakłada go na 18 s. Przeciwnik nie użyje Evade i ma o 30% niższą Ability Accuracy."]},
  {t:"Combo 50: Vicious",b:["Lekkie ciosy liczą się podwójnie. Przy 50 włącza Vicious 60% na 20 s i zatrzymuje czas Precision.","Po jego końcu combo spada do zera."]},
  {t:"Ciężki atak",b:["Od 30 combo zużywa 20 i nakłada od nowa do 10 Bleed lub Shock."]}
 ],
 sp:["Endurance 60% na 14 s. Każdy skończony debuff na niej daje 2 combo i 2 Precision.","Najwięcej obrażeń: każdy krytyk nakłada podwójny Bleed i Shock, a zwykły cios po jednym.","Za każde 10% zdrowia straconego przez przeciwnika zyskuje +839 ataku i obniża jego Ability Accuracy o 10%."],
 sig:"Trzy punkty Deep Wounds za darmo, działające też na Shock. Gdy ma mniej zdrowia niż przeciwnik, jej Precision i Endurance mijają o 45% wolniej.",
 syn:[["Shuri","Debuffy trwają o 15% dłużej, a bez przebudzenia Okoye dostaje pierwszy poziom sygnatury."],["Black Panther, Black Panther (Civil War), Killmonger","+10% ataku, a przeciw postaci poniżej połowy zdrowia +20%."],["Chee'ilth, The Serpent, Adam Warlock","Raz na walkę, gdy Unblockable przebije jej blok, nakłada Weakness 85%. Skład ma o 15% dłuższe debuffy."],["Heimdall, Medusa, Valkyrie","+3% zdrowia i ataku, do tego +7% ataku po ciężkim trafieniu lub powaleniu."]],
 uses:["Przeciwnicy z Evade","Walki wymagające szybkiego combo","Przeciwnicy bez podwójnej odporności na Bleed i Shock"],
 rot:["Sprowokuj cios i odskocz: masz Ensnare i 3 Precision.","Bij kombinacjami, zmieniając lekkie i średnie ciosy.","Dojdź do 50 combo, żeby włączyć Vicious.","W trakcie Vicious użyj SP2.","Od 30 combo ciężki atak odnowi Bleed i Shock. Odskakuj co 18 s, żeby Ensnare nie zniknął."],
 tips:["Na przeciwniku odpornym na debuffy Ensnare nie zadziała, więc Spider-Ham w The Ordeal to nie jej walka.","Punkty w Dexterity ponad limit osłabiają u przeciwnika Mystic Dispersion i kilka innych mistrzostw."],
 good:[["Nightcrawler","Ensnare wyłącza Evade","s"],["Spider-Gwen","Ensnare wyłącza Evade","s"],["Void","polecana w The Ordeal","s"],["M.O.D.O.K.","polecana w The Ordeal","s"]],
 bad:[["Nimrod","jest odporny na Bleed i Shock","w"],["Postacie odporne na debuffy","blokują obrażenia i Ensnare","o"]]
});
KODEKS.champion({
 name:"She-Hulk",
 who:"Prawniczka Jennifer Walters, kuzynka Hulka, która dostała moc razem z jego krwią. W grze szybko kończy uniki i Unstoppable przeciwnika.",
 summary:"Ciężki atak nakłada Slow i zdejmuje Unstoppable. Specjale przeciwnika odnawiają jej Fury, więc warto je prowokować.",
 pros:["Prosta kontra na Unstoppable i Evade","Petrify odwracający leczenie i zdobywanie mocy","Rosnące obrażenia","Odporność na Poison"],
 cons:["Przeciw klasie Skill Fury się nie odnawiają","Fury włącza się losowo","Mało krytyków bez mistrzostw"],
 how:[
  {t:"Ciężki atak rządzi walką",b:["Nakłada Slow na 12 s, co ogranicza Evade i Unstoppable.","Jeśli przeciwnik jest Unstoppable, tego ataku nie przerwie. Trafienie zdejmuje efekt i daje Fury +3018 na 8 s."]},
  {t:"Zbieranie Fury",b:["Każdy zadany lub otrzymany cios ma 11% szans na pasywne Fury: +1509 ataku na 8 s.","Każde Fury zwiększa o 15% szansę, że przeciwnik użyje specjala."]},
  {t:"Odnawianie",b:["Specjal przeciwnika, o ile nie jest klasy Skill, odświeża wszystkie Fury.","Im większy przeciwnik, tym dłużej trwają Fury i Stun: do 50%."]}
 ],
 sp:["Fury na 8 s i 75% szans na Exhaustion na 10 s, który osłabia krytyki i zdobywanie mocy.","Petrify 115% na 15 s: leczenie i zdolności dodające moc działają odwrotnie.","Stun na 3,5 s i Weakness 65% na 14 s."],
 sig:"Zależy od klasy przeciwnika. Science: 70% szans na Purify przy trafieniu. Mystic: +2371 ataku, a jej ciosy dają mu 25% mniej mocy. Cosmic: +733 ataku za każdy jego buff. Tech: Armor Up słabszy i krótszy o 60%. Mutant: 55% niższa Ability Accuracy podczas specjali.",
 syn:[["Hulk","Fury są silniejsze o 20%."],["Daredevil (Classic), Daredevil (Hell's Kitchen)","Fury trwają o 15% dłużej, a Stun całego składu udaje się częściej."],["She-Hulk (Deathless)","Ciężki atak po specjalu przeciwnika zatrzymuje Fury na 3 s."],["Titania","Ciężki atak zadaje dodatkowe 75% podstawowego ataku za każdy debuff na przeciwniku."],["Nico Minoru","Do 5 Fury zatrzymuje się na czas specjala przeciwnika."]],
 uses:["Przeciwnicy z Unstoppable","Przeciwnicy z leczeniem lub Power Gain","Poison na węzłach i u przeciwnika"],
 rot:["Po Parry użyj ciężkiego ataku, żeby nałożyć Slow.","Bij kombinacjami i czekaj na Fury.","Sprowokuj specjal, żeby je odnowić.","Kontruj zaraz po nim i od razu ponów Slow.","SP1 daje pewne Fury, a SP2 zachowaj na moment, gdy przeciwnik się leczy lub zbiera moc."],
 tips:["Ponawiaj Slow przed upływem 12 s. To najważniejszy nawyk przy tej postaci."],
 good:[["Juggernaut","traci Unstoppable po ciężkim ataku","o"],["Abomination (Immortal)","polecana w The Ordeal, odporna na Poison","s"],["Dragon Man","polecana w The Ordeal","s"]],
 bad:[["Postacie klasy Skill","ich specjale nie odnawiają Fury","o"],["Postacie odporne na Slow","tracisz kontrolę nad walką","w"]]
});
KODEKS.champion({
 name:"Absorbing Man",
 who:"Carl Creel, bokser i przestępca, którego Loki obdarzył zdolnością przejmowania cech materiałów. W grze zmieniasz jego formę zależnie od przeciwnika.",
 summary:"Uru chroni przed Bleed i Shock, Magma przed ogniem i mrozem. Dwa razy ten sam specjal włącza mocniejszą wersję formy.",
 pros:["Odporności dobierane w trakcie walki","Skraca Unstoppable, Unblockable, Indestructible i Immortality o 90%","Leczenie z sygnatury","Specjale Unblockable w ulepszonej formie"],
 cons:["Trzeba stale odnawiać formę","Obrażenia bezpośrednie omijają odporności","Traci na przeciwnikach z odpornością na krytyki"],
 how:[
  {t:"Dwie formy",b:["Black Uru (SP1, 10 s): odporność na Bleed i Shock, +9000 odporności fizycznej, dodatkowe obrażenia fizyczne.","Magma (SP2, 18 s): odporność na Incinerate, Coldsnap i Frostbite, +9000 odporności na energię, wszystkie ciosy od energii.","Walkę zaczyna w Uru. Przed walką możesz to zmienić."]},
  {t:"Ulepszona forma",b:["Użyj specjala tej formy, w której już jesteś.","Specjale są Unblockable, a dodatkowe obrażenia mogą być krytyczne.","Uru krytykuje przez blok, Magma podpala przy każdym kontakcie. Trzymanie bloku zabiera przeciwnikowi zysk mocy ze zdolności."]},
  {t:"Morph Charge (maks. 600)",b:["Zmiana lub odnowienie formy zamienia pozostały czas na ładunki. Odparty Armor Break daje 90.","Od 150 wystarczy kombinacja średni, lekki, średni: ulepsza formę i nakłada Vulnerability 2250 na 30 s za każde 150."]},
  {t:"Zatrzymywanie czasu formy",b:["Trafienie przeciwnika lekkim ciosem w trakcie jego ataku: 6 s przerwy.","Koniec buffa na przeciwniku lub debuff odparty przez odporność: 3 s."]},
  {t:"Uważaj",b:["Ciężki atak trafiony tuż po jego specjalu wyłącza formę. Potem ma 20 s spokoju."]}
 ],
 sp:["Wchodzi w Black Uru na 10 s.","Wchodzi w Magma na 18 s.","Stałe Cruelty, a przy ulepszonej formie dwa, najwyżej 5. Od razu ulepsza ostatnią formę i zatrzymuje ją na 15 s z bardzo wysoką szansą na krytyki."],
 sig:"Formy trwają o 40% dłużej. Zużycie Morph Charge leczy 30% brakującego zdrowia w 12 s. True Damage zatrzymuje to leczenie na 3 s.",
 syn:[["Abomination (Immortal), Hulk (Immortal)","Odporność na Poison i formy dłuższe o 3 s."],["Titania","Średnie i ciężkie ataki mają silniejsze krytyki."],["Rogue","Debuffy bez obrażeń, poza Stun, trwają o połowę krócej."],["Thor, Thor (Jane Foster)","Drugi średni cios nakłada Armor Break na 9 s."],["Black Tarantula","Lekki cios po specjalu przeciwnika zatrzymuje formę na 3 s."]],
 uses:["Przeciwnicy z Bleed lub Shock","Przeciwnicy z Incinerate lub Coldsnap","Przeciwnicy z buffami Unstoppable i Unblockable"],
 rot:["Wybierz formę pasującą do przeciwnika przed walką.","Przechwytuj lekkim ciosem, żeby zatrzymać jej czas.","Powtórz specjal tej samej formy, by ją ulepszyć i zebrać Morph Charge.","Przy co najmniej 150 zagraj średni, lekki, średni: nałożysz Vulnerability i się wyleczysz.","Bij, dopóki Vulnerability trwa. Ciężki atak przejdź w specjal, żeby miał prawie pewne krytyki."],
 tips:["Przydają się mistrzostwa Precision, Cruelty i Recovery, bo ma mało krytyków, a leczenie zależy od brakującego zdrowia."],
 good:[["Terrax","polecany w The Ordeal","s"],["Thing","polecany w The Ordeal","s"],["Black Panther (Civil War)","skraca mu Unblockable","s"]],
 bad:[["Postacie z obrażeniami bezpośrednimi innymi niż Bleed","omijają odporności","o"],["Postacie karzące specjale ciężkim atakiem","wyłączają formę","o"]]
});
KODEKS.champion({
 name:"Lady Deathstrike",
 who:"Yuriko Oyama, cyborg z pazurami z adamantium, wróg Wolverine'a. W grze leczy prawie całe obrażenia ze specjali, ale kara cię za blokowanie.",
 summary:"Rozrywa przeciwnika Rupture i wchodzi w szał Ferocity, który trwa tak długo, jak nie blokujesz.",
 pros:["Odzyskuje 90% obrażeń z ciosów SP1 i SP2","Heal Block utrzymywany prawie bez przerwy","Długi okres wysokich obrażeń","Bleed i Poison słabsze o 90%"],
 cons:["Zdjęcie Armor Up wyłącza leczenie","Odporność na Rupture","Mało zdrowia","Trudna w prowadzeniu"],
 how:[
  {t:"Rupture",b:["Każdy cios pazurami zadaje w 6 s obrażenia równe 75% jej pancerza. Więcej pancerza to więcej obrażeń."]},
  {t:"Pancerz",b:["Zaczyna ze stałym Armor Up, który po utracie wraca po 12 s.","Co 25 combo dostaje kolejny, pasywny, najwyżej 3."]},
  {t:"Ferocity",b:["Rupture i otrzymane ciosy dają ładunki, więcej przy większej liczbie Armor Up. Potrzeba 75.","Daje +2079 ataku i Unblockable na specjalach.","Czas stoi, dopóki nie zablokujesz ciosu. Potem zostają 3 s."]},
  {t:"Obrona przed specjalami",b:["Po trafieniu SP1 lub SP2 odzyskuje 90% obrażeń z ciosów, jeśli ma swój Armor Up.","W Ferocity każdy Armor Up daje 25% szans na Unstoppable podczas specjala przeciwnika."]},
  {t:"Drugi średni cios",b:["Nakłada Heal Block na 6 s. Mutanci z Heal Block nie dostaną Unstoppable ani Unblockable."]}
 ],
 sp:["Debuffy zadające obrażenia trwają o 6 s dłużej. W Ferocity +2079 ataku i kolejne 8 s premii.","Daje 25 ładunków Ferocity. Użyty w szale odnawia go na dłużej i pozwala zablokować kilka ciosów.","Przez 30 s premia ataku z Ferocity jest o 35% większa, a Rupture działa przez blok."],
 sig:"Armor Up już co 15 combo i o 4 więcej. W szale każdy wzmacnia Rupture o 10%. Zablokowane leczenie przeciwnika zamienia się w kolejne Rupture.",
 syn:[["Sentinel, Omega Sentinel","Armor Up silniejszy o 33%, a więc także Rupture."],["Old Man Logan, Wolverine, Wolverine (Weapon X)","Pokonanie #X-Men daje Fury 20% na dalsze walki, a Wolverine znacznie więcej."],["Anti-Venom","W SP3 i Ferocity bicie w blok daje jej moc."],["Enchantress","Raz na walkę pierwszy blok nie uruchamia odliczania Ferocity."],["Silver Samurai","Przed pierwszą Ferocity jest Unstoppable podczas specjali przeciwnika."]],
 uses:["Przeciwnicy z leczeniem","Mutanci, bo nie zmienią jej Ability Accuracy","Specjale, których nie da się w pełni uniknąć"],
 rot:["Buduj combo i nakładaj Rupture całymi kombinacjami.","SP2 przyspieszy wejście w Ferocity.","W szale przestań blokować: odskakuj i przechwytuj.","Używaj SP1, żeby wydłużyć Rupture.","Co 6 s wpleć drugi średni cios, żeby podtrzymać Heal Block."],
 tips:["Mistrzostwa samobójcze kosztują ją niewiele, bo Bleed i Poison są u niej osłabione."],
 good:[["Wolverine (Weapon X)","Heal Block zatrzymuje leczenie","s"],["Domino","polecana w The Ordeal","s"],["Apocalypse","polecana w The Ordeal","s"],["Killmonger","polecana w The Ordeal","s"],["Nick Fury","polecana w The Ordeal","s"]],
 bad:[["Postacie z Armor Break lub Nullify","wyłączają leczenie i osłabiają Rupture","o"],["Postacie odporne na Rupture","blokują większość obrażeń","o"],["Sasquatch","w The Ordeal obrażenia w czasie na niego nie działają","s"]]
});
KODEKS.champion({
 name:"Captain America (Infinity War)",
 who:"Steve Rogers jako ukrywający się Nomad, z wibranowymi karwaszami zamiast tarczy. W grze jego skład decyduje o tym, co potrafi.",
 summary:"Dobrze wymierzone bloki dają mu ładunki i nakładają debuffy zależne od klas w składzie. Zdejmuje Unstoppable zwykłym ciosem.",
 pros:["Kilka debuffów z jednego Parry","Zdejmuje Unstoppable przy każdym trafieniu","30% szans, że cios przeciwnika się ześlizgnie, a przy Mystic pewne","Dobry w długich i trudnych walkach"],
 cons:["Bez różnych klas w składzie traci sygnaturę","Specjal zabiera wszystkie ładunki","Potrzebuje przebudzenia i wysokiej sygnatury"],
 how:[
  {t:"Kinetic Potential (maks. 5)",b:["Pewny ładunek za dobrze wymierzony blok lub Stun na sobie. Zwykły blok: 50%, trafienie: 15%.","Znikają z czasem, coraz szybciej, jeśli nie zdobywasz nowych."]},
  {t:"Wystarczy jeden ładunek",b:["+1964 ataku i +750 obu odporności.","Każdy cios usuwa buffy Unstoppable.","30% szans na Glancing u przeciwnika, a przeciw Mystic zawsze."]},
  {t:"Ciężki atak",b:["Rozpoczęcie ładowania daje na 5 s Fury +1964 za każdy ładunek."]}
 ],
 sp:["Bleed 982 obrażeń w 3,5 s. Z ładunkiem obniża obronną Ability Accuracy przeciwnika o 100%.","Każdy ładunek dodaje 1964 ataku i 0,5 s Stun. Podstawowy Stun trwa 1 s.","Do +3927 ataku za każdą z dwóch różnych klas w składzie. Daje stały ładunek na 30 s, którego specjale nie zużyją."],
 sig:"Każda inna klasa w składzie dodaje efekt, na maksimum zawsze pewny. Science: Weakness 10%. Cosmic: Armor Break. Tech: Petrify 25%. Wszystkie na 10 s po dobrze wymierzonym bloku. Skill: Purify za 1 ładunek. Mutant: ładunek po specjalu. Mystic: ładunek, gdy buff przeciwnika się kończy.",
 syn:[["Captain America, Hulk, Hulk (Ragnarok)","Postacie Science obniżają atak przeciwnika o 50%, gdy go nie trafiają."],["Captain America (Sam Wilson)","Dobrze wymierzony blok nakłada Stagger."],["Arnim Zola","Debuffy z sygnatury mogą się nałożyć dodatkowo."],["Night Thrasher","50% szans na Disorient po dobrym bloku."],["Vision, Vision (Age of Ultron), Iron Man","Postacie Tech zabierają przeciwnikowi całą moc po jego specjalu."]],
 uses:["Przeciwnicy z Unstoppable","Długie walki, w których liczy się bezpieczeństwo","Epoch of Pain w składzie bohaterów"],
 rot:["Ustaw skład z różnych klas, najlepiej Science, Cosmic, Tech i Skill.","Zacznij od Parry: masz ładunek i komplet debuffów.","Bij kombinacją, a co 10 s ponawiaj Parry.","Przy 4 lub 5 ładunkach ładuj ciężki atak dla Fury i przejdź w specjal.","Po SP3 masz 30 s ładunku, którego nie stracisz: wtedy używaj specjali częściej."],
 tips:["Specjale zużywają ładunki, więc na przeciwniku z Unstoppable zaraz po nich zrób Parry."],
 good:[["Juggernaut","traci Unstoppable po trafieniu","o"],["Magik","Petrify osłabia Limbo i moc","o"],["Absorbing Man","sprawdzony w Epoch of Pain","s"],["Heimdall","sprawdzony w Epoch of Pain","s"],["Tigra","sprawdzony w Epoch of Pain","s"]],
 bad:[["Crossbones","zamienia debuffy w Fury","o"],["Taskmaster","opiera się debuffom","o"],["Rogue","szybko zrzuca debuffy","o"]]
});
KODEKS.champion({
 name:"Spider-Man (Stark Enhanced)",
 who:"Peter Parker w stroju od Tony'ego Starka, ze sztuczną inteligencją ostrzegającą o ataku. W grze rządzi mocą przeciwnika.",
 summary:"Uniki dają mu Poise, czyli atak. Ciężki atak zabiera prawie pół paska mocy przeciwnika, a Taunt zmusza go do specjala.",
 pros:["Silna kontrola mocy","Taunt ułatwia prowokowanie SP1 i SP2","Wysokie obrażenia po kilku odskokach","63% szans na unik podczas specjali"],
 cons:["Postacie Cosmic i ciężkie ataki wyłączają AI na 10 s","Zabieranie mocy ma 30 s odnowienia","Nie działa na przeciwników odpornych na kontrolę mocy"],
 how:[
  {t:"Poise",b:["Odskok lub Evade daje ładunek, najwyżej co 0,8 s. Każdy to +882 ataku."]},
  {t:"Taunt",b:["5 ciosów bez przerwy zamienia 1 Poise na Taunt na 3 s. Złoczyńcy mają go o połowę dłużej.","Odskocz i postój 1 s, a Taunt się odświeży."]},
  {t:"Ciężki atak",b:["Zabiera 45% paska mocy przeciwnika. Ponownie po 30 s."]},
  {t:"Stark AI",b:["Zwykle 3% szans na Evade, a podczas specjali o 60 punktów więcej.","Cios postaci Cosmic lub ciężki atak wyłącza AI na 10 s."]}
 ],
 sp:["50% szans na Stun na 2 s, a gdy AI działa, pewny.","Każda sieć ma 70% szans na Shock: 3967 obrażeń w 6,5 s, a na #Robot dwa razy więcej.","Ensnare na 18 s: przeciwnik ma o 30% niższą Ability Accuracy i nie użyje pasywnego Evade."],
 sig:"Powyżej połowy zdrowia Taunt trwa o 2 s dłużej, a każdy Poise dodaje 871 szansy na krytyk. Poniżej połowy ma o 7% większy Evade, a Poise wzmacnia blok.",
 syn:[["Iron Man, Hulkbuster","AI wraca o 30% szybciej."],["Blade","Zaczyna walkę z 3 Poise."],["Ms. Marvel (Kamala Khan), Spider-Man (Miles Morales)","Stun, Shock i Ensnare trwają o 30% dłużej."],["Sandman","Zabiera o 15% więcej mocy."],["Spider-Man (Supreme)","Odnowienie zabierania mocy krótsze o 7,5 s."],["Scorpion","Odświeżenie Taunt nakłada też Cowardice 25% na 10 s."]],
 uses:["Walki, w których SP3 oznacza przegraną","Przeciwnicy z niebezpiecznym zapasem mocy","Epoch of Pain w składzie bohaterów"],
 rot:["Zbierz kilka Poise odskokami od ciosów.","Zagraj pełną kombinację 5 ciosów, żeby nałożyć Taunt.","Odskocz, odczekaj chwilę i sprowokuj specjal.","Skontruj i wróć do zbierania Poise.","Gdy przeciwnik zbliża się do trzeciego paska, użyj ciężkiego ataku."],
 tips:["Nie wydawaj ciężkiego ataku na początku walki: lepiej mieć go w chwili zagrożenia."],
 good:[["Jessica Jones","sprawdzony w Epoch of Pain","s"],["Photon","sprawdzony w Epoch of Pain","s"],["Gwenpool","sprawdzony w Epoch of Pain","s"],["Prowler","sprawdzony w Epoch of Pain","s"],["Toad","sprawdzony w Epoch of Pain","s"]],
 bad:[["Hyperion","jako Cosmic wyłącza AI","o"],["Karnak","omija jego uniki","o"]]
});
KODEKS.champion({
 name:"Gladiator",
 who:"Kallark, dowódca Gwardii Imperialnej Shi'ar. Im bardziej wierzy w siebie, tym jest silniejszy, i dokładnie tak działa w grze.",
 summary:"Ciężkie ataki budują Confidence. Od 10 buffów bije nieblokowalnie, od 20 prawie nie boi się specjali.",
 pros:["Łatwe wejście: ciężki atak w kombinacji daje Stun","Mocny już po kilkunastu sekundach","Unstoppable, Unblockable i Vigilance w jednym zestawie","Odporny na Power Drain i Power Burn"],
 cons:["Nullify, Stagger i Fate Seal","Trafienie specjalem zabiera wiele buffów","Zależy od utrzymania Confidence"],
 how:[
  {t:"Confidence (limit 25)",b:["Trafienie ciężkim atakiem daje 2 buffy, a ciosy w przeciwnika z Intimidate po 1, także w blok.","Tracisz 1 za otrzymany cios i 4 za każdy poziom specjala, chyba że masz wtedy Unstoppable.","Każdy buff zwiększa atak i pancerz."]},
  {t:"Ciężki atak",b:["Ładowany w środku kombinacji ogłusza na 0,6 s, więc nie potrzebujesz Parry.","Gdy przeciwnik ma mniej niż 2 paski, nakłada Intimidate 30% na 2,5 s. Doskoki i ciosy zatrzymują jego czas."]},
  {t:"Od 10 buffów",b:["Ciężkie trafienie daje Unblockable na 2 s, a jego czas stoi podczas specjala.","Z Unblockable ciężkie ataki i specjale zadają dodatkowo 90% niedawnych obrażeń.","Po specjalu ma Embolden na 5 s, który chroni przed utratą nowych buffów."]},
  {t:"Od 20 buffów",b:["Unstoppable nie mija podczas specjala przeciwnika i chroni wtedy przed Stun.","Bijąc z bliska w trakcie jego specjala, przyjmujesz 80% mniej obrażeń i dokładasz 7930 na cios."]}
 ],
 sp:["Unstoppable na 4 s po ataku i kilka Coldsnap po 3965 obrażeń w 12 s.","Vigilance na 20 s, czyli ciosy nie chybiają, i kilka Incinerate po 7930 w 20 s.","Raz na walkę podnosi limit Confidence o 4. Daje pasek mocy w 5 s."],
 sig:"Wygrana z ponad 50% zdrowia zwiększa limit o 4 na kolejne walki, najwyżej o 8. Zaczyna z Vigilance na 15 s. Dopóki ją ma, zadaje True Damage, a przeciwnik nie zyska Armor Up.",
 syn:[["Cyclops (Blue Team)","Limit Confidence większy o 3, a SP2 ma +30% ataku."],["Isophyne","Ciężki atak daje o 1 Confidence więcej, a doskok może nałożyć Root."],["White Tiger","Ładowanie ciężkiego ataku pod ścianą daje Fury 50,5% na 2 s, do 3 sztuk."],["Sentry, Hyperion, Ikaris","Z dala od przeciwnika są Unstoppable."],["Hulk (Ragnarok), Spider-Punk, Sorcerer Supreme","Ciężkie ataki są Unblockable i zyskują premie."]],
 uses:["Przeciwnicy z Miss lub Armor Up","Walki, w których trzeba przebić się przez blok","Walki wymagające buffów na sobie"],
 rot:["Zagraj krótką kombinację bez kończącego ciosu i naładuj ciężki atak.","Po Stun i trafieniu bij dalej, póki działa Intimidate.","Powtarzaj do 10 buffów.","Traf ciężkim atakiem i od razu użyj SP2: Unblockable doda duży wybuch obrażeń.","Od 20 buffów użyj SP1, wejdź z Unstoppable i bij w trakcie specjala przeciwnika."],
 tips:["Najwięcej szkodzi powalenie specjalem. Przed ryzykownym momentem miej gotowy SP1."],
 good:[["Hulkling","sprawdzony w Epoch of Pain","s"],["Adam Warlock","łatwo utrzymuje 3 buffy","s"],["Aegon","sprawdzony w Epoch of Pain, kosztował 2 wskrzeszenia","s"],["Spider-Ham","sprawdzony w Epoch of Pain","s"]],
 bad:[["Doctor Voodoo","Mystic, która zdejmuje buffy","w"],["Postacie z Nullify, Stagger lub Fate Seal","rozbijają Confidence","o"]]
});
KODEKS.champion({
 name:"Thanos (Deathless)",
 who:"Odbicie Szalonego Tytana z Krainy Śmierci, wódz drużyny Deathless. W grze prze do przodu i leczy się tym, co zadał.",
 summary:"Każde trafienie dodaje Necrotic Energy. Zamienia ją na Fury, zniszczenie pancerza i Corrosion, który najmocniej rani cel bez pancerza.",
 pros:["Kilka rodzajów obrażeń naraz","Duże zdrowie, Protection i leczenie","Usuwa pancerz i Armor Up","Szybkie zdobywanie mocy"],
 cons:["Wysoka odporność fizyczna","Slow wyłącza jego Unstoppable","Purify zdejmuje debuffy"],
 how:[
  {t:"Necrotic Energy (maks. 60)",b:["1 za trafienie, a w obronie 2 za każdy cios w niego.","Stałe Energize 15% rośnie o 0,5 punktu za każdą sztukę. Przy 60 moc rośnie o 45% szybciej."]},
  {t:"Counterpunch",b:["Co 10 zdobytej energii dostaje ładunek na 24 s, najwyżej 2. Zablokowany cios zużywa go i daje Unstoppable na 0,75 s, więc możesz od razu oddać. Ciężki atak i idealny blok go nie uruchamiają.","Trzeci zamienia się w Unstoppable na 3 s i nakłada Panic na 5 s."]},
  {t:"Ciężki atak",b:["Ładowany w kombinacji ogłusza na 0,75 s.","Ostatni cios zużywa 30 energii i na 16 s nakłada Armor Break oraz Armor Shattered.","Możesz go przerwać SP1 lub SP2, a efekt i tak się nałoży."]},
  {t:"Wytrzymałość",b:["Po każdej utracie kolejnych 25% zdrowia ma Protection 40% na 2 s.","Odporny na Poison, Coldsnap i Frostbite."]}
 ],
 sp:["Fury +1074 na 16 s, najwyżej 8. Przy 20 energii każdy następny cios dodaje kolejne. Przez 10 s leczy się 2% zadanych obrażeń.","Prawdziwe pociski ignorują 80% bloku i pancerza. Każdy nakłada Corrosion 1790 na 8 s, a za 15 energii dwa dodatkowe.","Raz na walkę zwiększa limit energii o 20. Nakłada stały Corrosion: 358 na sekundę, najwyżej 10."],
 sig:"Efekty trwają nawet o 40% dłużej i trudniej je zablokować, tym bardziej, im więcej ma energii. Pierwszą walkę questu zaczyna z 30 energii.",
 syn:[["Guillotine (Deathless)","Każdy jego debuff na przeciwniku wzmacnia krytyki."],["King Groot (Deathless)","Leczenie po SP1 trwa o 30% dłużej."],["She-Hulk (Deathless)","Przechwyt od razu zadaje Corrosion."],["Vision (Deathless)","Odporność na Power Burn i Power Drain."]],
 uses:["Przeciwnicy z pancerzem","Długie walki z małą liczbą wskrzeszeń","Epoch of Pain w składzie złoczyńców"],
 rot:["Zbierz co najmniej 30 energii kombinacjami.","Naładuj ciężki atak w kombinacji: Stun, a potem brak pancerza u przeciwnika.","Użyj SP1 z 20 energii, żeby od razu mieć kilka Fury i leczenie.","Bij, aż uzbierasz dwa paski, i użyj SP2 z pełną energią.","W długiej walce wpleć raz SP3 dla wyższego limitu i stałego Corrosion."],
 tips:["Pilnuj czasu Armor Shattered: nie odnowi go, dopóki zostało więcej niż 25%."],
 good:[["Hulkling","sprawdzony w Epoch of Pain","s"],["Nebula","sprawdzony w Epoch of Pain","s"],["Adam Warlock","sprawdzony w Epoch of Pain","s"],["Aegon","sprawdzony w Epoch of Pain, 1 wskrzeszenie","s"]],
 bad:[["She-Hulk","Slow ogranicza Unstoppable","w"],["Postacie z wysoką odpornością fizyczną","osłabiają ciosy i Corrosion","o"],["Postacie z Purify","skracają debuffy","o"]]
});
KODEKS.champion({
 name:"Baron Zemo",
 who:"Helmut Zemo, strateg i wróg Kapitana Ameryki, założyciel Thunderbolts. W grze zastawia pułapkę i czeka, aż przeciwnik się wykrwawi.",
 summary:"Jego Bleed nigdy się nie kończy. Root unieruchamia przeciwnika, a wtedy każdy cios dokłada kolejne krwawienie.",
 pros:["Bleed bez limitu czasu, działa też przez blok","Średnie ciosy z pistoletu bez kontaktu","5 Cleanse na start","Odporność przeciwnika na Bleed daje mu silne Fury"],
 cons:["Wysoki opór na Bleed bez pełnej odporności","Prowess pozwala wyjść z Root bez kary","Wymaga cierpliwości"],
 how:[
  {t:"Bleed",b:["Każdy to 65 obrażeń na sekundę do końca walki. Kilkanaście sztuk rozstrzyga pojedynek."]},
  {t:"Root",b:["Trwa 5 s i pochodzi z SP2 lub ze zużycia wszystkich Cleanse.","Każdy cios dodaje wtedy Bleed i nie może chybić. Moc Zemo rośnie o 40% szybciej, a przeciwnika wolniej.","Zostawia też stały Decelerate 50%, najwyżej 2.","Przeciwnik, który wyrwie się specjalem, dostaje 5 Bleed."]},
  {t:"Cleanse",b:["Ma 5 na start. Zdejmują debuffy poza Stun.","Gdy się skończą, dostaje +2250 odporności na 15 s, potem 5 nowych."]},
  {t:"Fury za odporność",b:["Gdy przeciwnik odeprze lub zrzuci debuff, Zemo dostaje Fury +8084, najwyżej 15. Znikają po jego trafieniu lub ciosie w blok."]}
 ],
 sp:["Stały Disorient: 25% słabszy blok i o 10% niższa obronna Ability Accuracy, najwyżej 4. Do tego 1 Bleed, a w Root jeszcze 5.","Nakłada Root na 5 s.","Wyłącza odporność na krytyki do końca walki. +606 ataku za każdy stały efekt na przeciwniku."],
 sig:"Krytyki silniejsze o 1000 punktów, możliwe też przez blok. Przeciw #Hero przechwyt ma o 1000 większą szansę na krytyk.",
 syn:[["Count Nefaria","Lekkie ciosy wydłużają Root o 0,2 s."],["Arnim Zola","Root po utracie Cleanse czeka do końca specjala przeciwnika."],["Captain America (Sam Wilson), Falcon, Winter Soldier","+500 pancerza i silniejsze krytyki."],["Phoenix","Strzały nakładają też Incinerate."],["Abomination (Immortal), Man-Thing, Symbiote Supreme, Toad","Specjal wzmacnia obrażenia w czasie o 50% na 10 s."]],
 uses:["Długie walki","Przeciwnicy z Miss lub Evade","Przeciwnicy odporni na Bleed, bo Fury zastępuje obrażenia"],
 rot:["Zbierz dwa paski i użyj SP2, żeby nałożyć Root.","Przez 5 s bij szybkimi kombinacjami.","Jeśli zdobędziesz pasek, użyj SP1 jeszcze w Root: razem 6 Bleed.","Potem graj spokojnie i przechwytuj, krwawienia pracują dalej.","Powtarzaj, a na końcu SP3 wykorzysta wszystkie efekty."],
 tips:["Mistrzostwa samobójcze pasują do niego: Cleanse zdejmuje ich koszt, a przy okazji przyspiesza darmowy Root.","Atak bez kontaktu przydaje się na przeciwników, którzy karzą dotyk."],
 good:[["Jessica Jones","sprawdzony w Epoch of Pain, 1 wskrzeszenie","s"],["Photon","nie chybia w Root","s"],["Heimdall","sprawdzony w Epoch of Pain","s"],["Mole Man","sprawdzony w Epoch of Pain, 1 wskrzeszenie","s"],["Void","polecany w The Ordeal","s"]],
 bad:[["Postacie z Prowess","łatwiej wychodzą z Root","o"],["Postacie z wysokim oporem na Bleed","bez odporności nie dają mu Fury","o"]]
});
KODEKS.champion({
 name:"Count Nefaria",
 who:"Włoski arystokrata i szef Maggii, który dał się przemienić w istotę z energii jonowej. W grze zabiera zdrowie i moc, które przeciwnik próbuje zyskać.",
 summary:"Im więcej przeciwnik się leczy i ładuje, tym silniejszy staje się Nefaria. Idealny blok zamienia w unik z kontrą.",
 pros:["Świetny przeciw leczeniu i zdobywaniu mocy","Unika ostatniego ciosu specjala i od razu kontruje","Bezkontaktowe ciosy w Ionic Overcharge","Odporny na Bleed i Power Steal"],
 cons:["Bleed odbiera mu ładunki, mimo odporności","Przeciwnicy odporni na debuffy","Kary za Evade na nodach"],
 how:[
  {t:"Energy Build Up na przeciwniku",b:["Każdy pasek mocy przeciwnika to 15 punktów, a każdy procent leczenia lub mocy ze zdolności to 2.","10 punktów zamienia się w stały debuff. To paliwo dla SP1."]},
  {t:"Unik zamiast Parry",b:["Dobrze wymierzony blok na zwykły cios lub koniec specjala daje pewny Evade i kontrę za 1125 obrażeń.","Kontra nakłada 2 Energy Build Up. Na zwykłe ciosy działa co 11 s, na specjale zawsze.","Skarć specjal po takim uniku, a nałożysz Energy Vulnerability 2250 na 18 s."]},
  {t:"Ionic Charge",b:["10 za dobrze wymierzony blok, 16 za każdy debuff pochłonięty w SP1.","Do 100 rosną atak (+4126) i odporności (+5250).","Bleed od postaci innej niż Mystic zabiera 20."]},
  {t:"Ionic Overcharge przy 100",b:["Trwa 17 s i nie mija podczas jego specjali.","Leczenie i zdobywanie mocy ze zdolności u przeciwnika spada o 95%, a Nefaria dostaje 60% zabranej mocy.","Ciosy są bez kontaktu i zadają obrażenia od energii. Po końcu ładunki spadają do zera."]}
 ],
 sp:["Cztery ostatnie ciosy pochłaniają po 2 Energy Build Up, także przez blok. Każdy daje 16 ładunków, 2% brakującego zdrowia i 9% paska mocy.","Fury +450 za każde 10 ładunków, na 16 s. Na końcu Incinerate 4876 w 6 s, a na Mystic Plasma.","50 ładunków i od razu Overcharge, zatrzymany na 10 s."],
 sig:"W Overcharge leczy się 80% zdrowia, którego nie dostał przeciwnik. Nagły skok mocy (20% paska) lub leczenie (8%) przeciwnika od razu daje 50 ładunków i Overcharge.",
 syn:[["Baron Zemo, The Hood","Zaczyna walkę w Overcharge na połowę czasu i za pierwszym razem nie traci ładunków."],["Iron Man","Energy Build Up nakłada też Decelerate 15% na 18 s."],["Elektra, Negasonic Teenage Warhead, Black Widow (Claire Voyant), Jean Grey","Raz ratują się leczeniem, gdy zaczynają walkę z niskim zdrowiem."],["Doctor Strange, Iron Fist, Mister Sinister, Gladiator","Blok silniejszy o 400."]],
 uses:["Przeciwnicy z Regeneration i Power Gain","Przeciwnicy karzący kontakt","Specjale z wyraźnym ostatnim ciosem"],
 rot:["Pozwól przeciwnikowi zdobyć pasek lub dwa: rosną Energy Build Up.","Sprowokuj specjal, uniknij ostatniego ciosu blokiem i kontruj.","Użyj SP1, żeby zamienić debuffy na ładunki, zdrowie i moc.","Tuż przed 100 ładunkami miej gotowy SP2.","Przy pełnych ładunkach użyj SP2 i bij, dopóki trwa Overcharge."],
 tips:["Pierwszy cios specjala użyty zaraz po kontrze zadaje dodatkowe 2251 obrażeń od energii."],
 good:[["Absorbing Man","sprawdzony w Epoch of Pain","s"],["The Destroyer","sprawdzony w Epoch of Pain","s"],["Tigra","sprawdzony w Epoch of Pain","s"],["Terrax","polecany w The Ordeal","s"]],
 bad:[["Postacie odporne na debuffy","nie zbierają Energy Build Up","o"],["Postacie z Bleed","zabierają ładunki","o"]]
});
KODEKS.champion({
 name:"Kingpin",
 who:"Wilson Fisk, szef nowojorskiego podziemia. W grze debuffy, które powinny mu szkodzić, tylko go wzmacniają.",
 summary:"Zamienia debuffy w Rage. Osiem naraz wymienia na Overpower: ogromny atak i nieblokowalne specjale.",
 pros:["Im więcej debuffów na nim, tym mocniej bije","Wysokie obrażenia fizyczne","Unstoppable z ciężkiego ataku i SP2","SP1 obniża atak przeciwnika o połowę"],
 cons:["Nullify zdejmuje Overpower i Fury","Obniżona Ability Accuracy psuje Purify","Leczenie działa na 50%"],
 how:[
  {t:"Rage: nieszkodliwy debuff",b:["Każdy inny debuff ma 60% szans zniknąć i zamienić się w Rage.","1 Rage za otrzymane obrażenia, co 20 s. 1 za Evade lub Auto-Block przeciwnika, co 1,5 s."]},
  {t:"Debuffy go napędzają",b:["Każdy na nim to +1236 ataku i 5% szybsza moc. Liczy się też Rage."]},
  {t:"Overpower",b:["Przy 8 debuffach zrzuca je wszystkie. Przez 15 s ma +10 298 ataku, a specjale są Unblockable."]},
  {t:"Ciężki atak",b:["Podczas ładowania ma Unstoppable na 0,8 s i +3375 odporności fizycznej.","Trzy trafienia w krótkich odstępach dają Fury +3501 na 14 s. W tym czasie ładowanie nie daje Unstoppable."]}
 ],
 sp:["Degeneration 6179 w 14 s. Przeciwnik ma w tym czasie o 50% mniejszy atak i o 65% niższą obronną Ability Accuracy.","Unstoppable na 7,5 s. Każdy cios którejkolwiek strony ma 50% szans dodać Rage.","4 Rage, odnowiony Overpower i Stun na 3,5 s."],
 sig:"Zaczyna z 4 Rage. Po końcu Overpower dostaje do 5 nowych, każdy z 90% szans.",
 syn:[["Iron Fist, Iron Fist (Immortal), Elektra, Luke Cage","Zaczyna walkę z 2 dodatkowymi Rage."],["Spot","Dodatkowy Rage na start."],["Solvarch","Dodatkowy Rage na start."],["The Hood, Joe Fixit","Purify zamieniający debuffy w Rage działa znacznie częściej."],["Daredevil (Classic), Daredevil (Hell's Kitchen)","Z Unstoppable ma +15% ataku i nie da się go uniknąć pasywnym Evade."],["Mister Sinister","Po specjalu przeciwnik ma Power Lock na 6 s."]],
 uses:["Przeciwnicy i nody nakładające dużo debuffów","Walki, w których trzeba osłabić atak przeciwnika","Epoch of Pain w składzie złoczyńców"],
 rot:["Zacznij od SP1: przeciwnik bije o połowę słabiej.","Zbieraj Rage, przyjmując ciosy na ładowany ciężki atak.","Przy dwóch paskach użyj SP2 i bij bez przerwy, żeby dojść do 8 debuffów.","Gdy włączy się Overpower, użyj gotowego specjala.","Jeśli masz trzeci pasek w trakcie Overpower, SP3 go odnowi."],
 tips:["Willpower pasuje do niego, bo prawie cały czas ma na sobie nieszkodliwe Rage."],
 good:[["Jabari Panther","Stagger mu niewiele szkodzi, sprawdzony w Epoch of Pain","s"],["Gwenpool","sprawdzony w Epoch of Pain","s"],["Iron Fist","sprawdzony w Epoch of Pain","s"],["Postacie z wieloma debuffami","ładują mu Rage","o"]],
 bad:[["Postacie z Nullify","zdejmują Overpower","o"],["Postacie obniżające Ability Accuracy","psują zamianę w Rage","o"],["Postacie bez debuffów","wolniej zbiera Rage","w"]]
});
