// Pełne opisy: druga partia, z oficjalnych Champion Spotlights
KODEKS.champion({
 name:"Magneto (House of X)", released:"2020-08-28", checked:"2026-12-23", base:"5★ R5, poziom 65",
 effects:["Prowess","Armor Break","Bleed","Degeneration","Cruelty","Stun","Ability Accuracy"], immun:["Bleed"], resist:[],
 summary:"Ładuje swoje ciosy przez Prowess i oddaje je w specjalach. Postacie z tagiem #Metal prawie nie używają przeciw niemu swoich zdolności.",
 how:[
  {t:"Ładunki magnetyczne (maks. 10)",b:["Quest zaczyna z 6. Wygrana walka daje jeden, a z postacią #Metal dwa.","Każdy ładunek to 5% szans, że cios da Prowess."]},
  {t:"Prowess",b:["Wzmacnia obrażenia specjali.","Ciężki atak daje Prowess na 30 s, najwyżej 3 z tego źródła.","Specjale zyskują dodatkowe efekty przy 1, 3, 6 i 9 sztukach."]},
  {t:"Przeciw #Metal",b:["Ich Ability Accuracy spada o 70%, a moc z walki o 15%."]},
  {t:"Zdolność przed walką",b:["Kosztuje 2 ładunki. Postacie #Metal i #Hero w twoim składzie dostają 15% ataku i pasywny Stun po Parry."]}
 ],
 sp:["Armor Break.","Bleed, a na postaciach #Metal Degeneration. Mocniejszy, gdy przeciwnik ma Armor Break.","Cruelty na 40 s, które zatrzymuje odliczanie Prowess."],
 sig:"Efekty ze specjali trwają dłużej.",
 uses:["Przeciwnicy #Metal","Questy z wieloma walkami","Wsparcie składu przez zdolność przed walką"],
 rot:["Zbieraj Prowess ciosami i dokładaj je ciężkim atakiem po Parry.","Użyj SP1, żeby nałożyć Armor Break.","Zbierz dwa paski, utrzymując jak najwięcej Prowess, i użyj SP2.","W długiej walce użyj SP3: Cruelty działa 40 s, a Prowess przestaje znikać.","W tym czasie powtarzaj SP2."],
 tips:["Nie wydawaj ładunków przed walką bez potrzeby: im więcej ich masz, tym szybciej rośnie Prowess."],
 good:[{w:"Postacie z tagiem #Metal",y:"tracą większość zdolności",b:"o"},{w:"Postacie z Bleed",y:"jest na niego odporny",b:"o"},{w:"Ghost",y:"polecany w Abyss",b:"s"},{w:"M.O.D.O.K.",y:"polecany w Abyss",b:"s"}],
 bad:[{w:"Postacie z Nullify",y:"zdejmują Prowess i Cruelty",b:"o"}]
});
KODEKS.champion({
 name:"Kate Bishop", released:"2023-03-06", checked:"2026-12-23", base:"6★, sygnatura 200",
 effects:["Evade","Stun","Miss","Crush","Coldsnap","Bleed","True Accuracy","Cruelty","Precision","Parry"], immun:[], resist:[],
 summary:"Nakłada strzały z różnymi efektami i sama wyrywa się z Parry. Nagradza dobre wyczucie czasu: idealny strzał mocno ją wzmacnia.",
 how:[
  {t:"Ucieczka z Parry",b:["Gdy zostanie sparowana lub ma Stun, unika zwykłego ciosu i odpowiada pasywnym Stun na 3 s. Potem 10 s odnowienia."]},
  {t:"Perfect Release",b:["W specjalu przytrzymaj blok po pierwszym trafieniu i puść go, gdy strzała leci.","Nagrodą jest Dialed In, najwyżej 2. Każdy wydłuża jej efekty o 10%."]},
  {t:"Strzały (12 s, maks. 2)",b:["Kolejność: Cryo, Tranquilizer, Caltrops, Dissolver. Dwa szybkie stuknięcia w blok zmieniają typ.","Trafienie przeciwnika tuż po jego ataku zatrzymuje ich czas na 5 s."]},
  {t:"Ciężki atak",b:["Przez 10 s nie może chybić.","Ładowany dłużej niż 1 s odpycha dalej. Uderzenie o ścianę odnawia strzały i daje Crush na 2 s.","Przeciwnik w narożniku o 60% chętniej używa specjala."]}
 ],
 sp:["Wystrzeliwuje wybraną strzałę. Ma True Accuracy.","Strzała przebija blok, a przy Perfect Release są dwie. Do tego Stun na 3,5 s.","Cruelty i Precision na 12 s."],
 sig:"Więcej Dialed In. Bicie w blok zatrzymuje czas strzał na 2 s.",
 uses:["Przeciwnicy z Evade i Miss","Walki, w których da się trzymać przeciwnika przy ścianie"],
 rot:["Wybierz strzałę pasującą do przeciwnika.","Dopchnij go do ściany.","Użyj SP1 z Perfect Release, by nałożyć strzałę i zdobyć Dialed In.","Bij tuż po jego atakach, żeby strzały nie wygasły.","SP2 z Perfect Release nakłada dwie strzały i daje Stun na bezpieczną kombinację.","Gdy strzały się kończą, traf ładowanym ciężkim atakiem w ścianę."],
 tips:["Perfect Release poćwicz najpierw w łatwej walce: bez niego traci dużo obrażeń."],
 good:[{w:"Postacie z Evade",y:"True Accuracy podczas specjali",b:"o"},{w:"Postacie z Miss",y:"ciężki atak na 10 s wyłącza chybienia",b:"o"}],
 bad:[{w:"Postacie z Unstoppable lub odporne na Stun",y:"nie działa jej kontra",b:"o"},{w:"Postacie odporne na Coldsnap lub Bleed",y:"część strzał traci sens",b:"o"},{w:"Postacie karzące Evade",y:"jej unik obraca się przeciw niej",b:"o"}]
});
KODEKS.champion({
 name:"Hercules", released:"2021-07-05", checked:"2026-12-23", base:"5★",
 effects:["Fury","True Sense","Precision","Cruelty","Stun","Indestructible","Immortality","Unblockable","Infuriate"], immun:["Stun (gdy ma Strength)"], resist:["Bleed: siła mniejsza o 50%","Poison: siła mniejsza o 15%"],
 summary:"Za wyczyny w walce zbiera siłę, która częściowo zostaje na cały quest. Szybko zabija, a po przebudzeniu raz na walkę przeżywa śmiertelny cios.",
 how:[
  {t:"Wyczyny",b:["Ciężki atak w nieogłuszonego przeciwnika.","Przechwycenie jego ataku.","Podniesienie się po powaleniu.","Po wyczynie przez 2 s ma więcej ataku, a zdobyte buffy trwają o 50% dłużej."]},
  {t:"Strength (maks. 12)",b:["Każdy wyczyn daje ładunek: przebicie pancerza i dodatkowe obrażenia fizyczne.","Pierwszy ładunek z każdego wyczynu zostaje na dalsze walki questu.","Dopóki ma Strength, jest odporny na Stun, ale każda próba kosztuje ładunek."]},
  {t:"Prowokacja",b:["Odskocz po pierwszym ciosie kombinacji: przeciwnik dostaje Infuriate na 7 s i chętniej atakuje. To ułatwia przechwyt."]}
 ],
 sp:["True Sense na 16 s, które omija Miss i Auto-Block, oraz Precision na 25 s. Po przechwycie dwa dodatkowe Precision.","Cruelty na 15 s i Stun na 3 s. Po przechwycie dwa dodatkowe Cruelty.","Indestructible na 4 s. Pozwala przetrwać nawet SP3 przeciwnika."],
 sig:"Raz na walkę zamiast paść dostaje Immortality na 9 s i bije wtedy Unblockable.",
 uses:["Szybkie kończenie walk","Przeciwnicy z Miss i Auto-Block","Walki, w których trzeba przeżyć jeden błąd"],
 rot:["W pierwszej walce zdobądź ładunek z każdego wyczynu, bo zostają na cały quest.","Przechwyć atak i od razu użyj SP1.","Przechwyć ponownie i użyj SP2, żeby dołożyć Cruelty.","Po Stun z SP2 bij pełnymi kombinacjami, póki działają oba buffy.","Gdy włączy się Immortality, atakuj bez przerwy: masz 9 s i ciosy Unblockable."],
 tips:["Kolejność ma znaczenie: najpierw wyczyn, potem w ciągu 2 s specjal, bo buffy będą dłuższe.","Gracze oceniają go słabo w The Necropolis, gdzie Immortality jest prawie bezużyteczne."],
 good:[{w:"Postacie z Auto-Block lub Miss",y:"True Sense z SP1",b:"o"},{w:"Postacie z dużym pancerzem",y:"Strength przebija pancerz",b:"o"},{w:"Postacie z Bleed",y:"obrywa o połowę słabiej",b:"o"}],
 bad:[{w:"Postacie z Nullify, Stagger lub Fate Seal",y:"zdejmują buffy, w tym ochronę",b:"o"},{w:"Postacie z dużą odpornością fizyczną",y:"bije tylko fizycznie",b:"o"},{w:"Postacie szybko zbierające moc",y:"nie umie jej kontrolować",b:"o"}]
});
KODEKS.champion({
 name:"Nimrod", released:"2021-08-30", checked:"2026-12-23", base:"5★",
 effects:["Armor Up","Prowess","Power Drain","Shock","Energize","Energy Vulnerability","Unstoppable","Regeneration","Unblockable"], immun:["Bleed","Poison","Armor Break"], resist:[],
 summary:"Przełącza się między trybem obronnym i atakującym, a po zebraniu ładunków działa w obu naraz. Zaprojektowany przeciw Mutantom z Prowess.",
 how:[
  {t:"Protokoły",b:["Zmieniają się co 11 s albo po czwartym lekkim ciosie.","Titan: obrona. Dobrze wymierzone bloki dają Armor Up, a specjale przeciwnika zadają o 40% mniej.","Blitz: atak. Specjal przeciwnika kończy się odebraniem mocy. Prowess i Regeneration przeciwnika zamienia w Shock."]},
  {t:"Eradicate",b:["Zbierz 10 ładunków protokołu i użyj specjala.","Przez 16 s działają oba protokoły."]},
  {t:"Energia",b:["Jego ataki zadają obrażenia od energii."]}
 ],
 sp:["Energize i Energy Vulnerability.","Unstoppable oraz pasywne Shock.","Leczenie w Titan lub dodatkowe uderzenie w Blitz, zależne od brakującego zdrowia."],
 sig:"W Eradicate jego specjale są Unblockable. Przeciw Mutantom dostaje dodatkowe Armor Up.",
 uses:["Mutanci","Przeciwnicy z Prowess i Regeneration","Przeciwnicy z Bleed lub Poison"],
 rot:["Zacznij w Titan i blokuj w ostatniej chwili, by zebrać Armor Up.","Przejdź do Blitz czwartym lekkim ciosem.","Po 10 ładunkach użyj SP1 lub SP2, żeby włączyć Eradicate.","Bij przez 16 s i dołóż SP2 z Shock.","Gdy przeciwnik szykuje specjal, bądź w Titan, jeśli musisz go zablokować, albo w Blitz, jeśli chcesz odebrać moc."],
 tips:["Licz lekkie ciosy: przypadkowa zmiana protokołu tuż przed specjalem przeciwnika osłabia obronę."],
 good:[{w:"Mutanci",y:"przewaga klasy, dodatkowe Armor Up i usuwanie Prowess",b:"o"},{w:"Postacie z Regeneration",y:"Blitz zamienia ją w Shock",b:"o"},{w:"Postacie z Bleed lub Poison",y:"jest odporny",b:"o"}],
 bad:[{w:"Postacie omijające pancerz",y:"jego obrona opiera się na Armor Up",b:"o"},{w:"Postacie przebijające blok",y:"Titan traci wartość",b:"o"},{w:"Postacie z odpornością na energię",y:"słabo je rani",b:"o"}]
});
KODEKS.champion({
 name:"Void", released:"2018-01-17", checked:"2026-12-23", base:"6★, sygnatura 200",
 effects:["Fatigue","Agility","Petrify","Weakness","Degeneration","Fury","Purify","Direct Damage"], immun:["Incinerate"], resist:[],
 summary:"Co chwilę sam nakłada debuffy, które zadają obrażenia i odwracają leczenie przeciwnika. Możesz grać ostrożnie, a zdrowie rywala i tak spada.",
 how:[
  {t:"Debuffy strachu",b:["Co 10 s losowy: Agility, Fatigue lub Petrify, po najwyżej 2 każdego rodzaju.","Gdy jeden już działa, czas do następnego rośnie o 4 s. Czekanie wydłużają też żywi członkowie drużyny przeciwnika."]},
  {t:"Obrażenia",b:["Każdy inny rodzaj debuffa zadaje 373 obrażenia bezpośrednie na sekundę.","Dwa Petrify odwracają leczenie: przeciwnik traci zdrowie, zamiast je odzyskiwać."]},
  {t:"Uwaga na combo przeciwnika",b:["Za każde 10 ciosów swojego combo przeciwnik zrzuca jeden debuff."]}
 ],
 sp:["Dokłada jeden debuff.","Dwa Dark Sting: gdy przeciwnik użyje specjala, dostaje Weakness i Degeneration.","Fury zależna od liczby debuffów. Od 5 wynosi 250%."],
 sig:"Pełny zestaw trzech debuffów zamienia się w Fear of the Void na 40 s i mocno podnosi jego atak.",
 uses:["Odwracanie leczenia","Długie walki","Abyss of Legends"],
 rot:["Pierwsze sekundy graj bezpiecznie i poczekaj na debuffy.","Dokładaj je przez SP1, żeby zebrać wszystkie trzy rodzaje.","SP2 użyj, zanim przeciwnik sam odpali specjal.","Przeciw leczącym się postaciom dopilnuj dwóch Petrify.","Po przebudzeniu wykorzystaj 40 s Fear of the Void na pełne kombinacje."],
 tips:["Nie dawaj się trafiać: długie combo przeciwnika czyści twoje debuffy."],
 good:[{w:"Postacie z Regeneration",y:"dwa Petrify odwracają leczenie",b:"o"},{w:"Hulk (Ragnarok)",y:"polecany w Abyss do 75% zdrowia",b:"s"},{w:"Howard the Duck",y:"polecany w Abyss, odwraca leczenie",b:"s"},{w:"Old Man Logan",y:"polecany w Abyss",b:"s"},{w:"Mephisto",y:"polecany w Abyss",b:"s"},{w:"Dormammu",y:"polecany w Abyss",b:"s"}],
 bad:[{w:"Postacie z Purify lub odpornością na debuffy",y:"bez debuffów nie zadaje obrażeń",b:"w"}]
});
KODEKS.champion({
 name:"Symbiote Supreme", released:"2018-10-10", checked:"2026-12-23", base:"6★, sygnatura 200",
 effects:["Nullify","Stagger","Armor Up","Perfect Block","Fury","Bleed","Power Steal","Weakness","Armor Break"], immun:[], resist:[],
 summary:"Odbiera buffy i żywi się nimi. Co 15 s zmienia błogosławieństwo, więc raz niszczy buffy, raz się broni, a raz mocno bije.",
 how:[
  {t:"Moc",b:["Nie dostaje jej z ciosów. Zamiast tego co 9 s zyskuje 16,5% maksymalnej mocy."]},
  {t:"Genetic Potential (maks. 100)",b:["Rośnie, gdy kończą się buffy i Stagger. Przy zmianie błogosławieństwa zamienia się w moc, nawet cały pasek."]},
  {t:"Błogosławieństwa, zmiana co 15 s",b:["Chthon: krytyki usuwają buffy, ranią i nakładają Stagger.","Null: limit 15% zdrowia na trafienie, pancerz i 40% szans na Perfect Block. Dobrze wymierzony blok nakłada Stagger.","Set: Fury i Bleed przy każdym ciosie."]}
 ],
 sp:["Nullify i przejście do następnego błogosławieństwa.","Kradzież mocy, Weakness lub Armor Break, zależnie od błogosławieństwa.","Włącza wszystkie trzy błogosławieństwa."],
 sig:"Sam nakłada Stagger co 10 s.",
 uses:["Postacie Cosmic","Przeciwnicy z wieloma buffami","Abyss of Legends"],
 rot:["Sprawdź, które błogosławieństwo działa, i graj pod nie.","Chthon: bij w chwili, gdy przeciwnik ma buffy.","Null: blokuj i przyjmuj to, czego nie da się uniknąć.","Set: bij jak najwięcej.","SP1 pozwala przeskoczyć do potrzebnego błogosławieństwa.","Na długą walkę zostaw SP3: masz wtedy wszystko naraz."],
 tips:["Przeciw postaci bez buffów traci sporo mocy, bo wolniej rośnie Genetic Potential."],
 good:[{w:"Postacie Cosmic",y:"przewaga klasy i dużo buffów do zabrania",b:"o"},{w:"Hyperion",y:"polecany w Abyss",b:"s"},{w:"Medusa",y:"polecany w Abyss",b:"s"},{w:"Cull Obsidian",y:"polecany w Abyss",b:"s"},{w:"Captain Marvel (Movie)",y:"polecany w Abyss",b:"s"}],
 bad:[{w:"Human Torch",y:"polecany przeciw niemu w Abyss",b:"s"},{w:"Postacie odporne na Nullify i Stagger",y:"odcinają go od mocy i obrażeń z Chthon",b:"w"}]
});
KODEKS.champion({
 name:"Wiccan", released:"2022-06-06", checked:"2026-12-23", base:"6★, sygnatura 200",
 effects:["Neutralize","Incinerate","Power Gain","Nullify","Regeneration","Shock","Plasma","Energy Vulnerability","Unblockable"], immun:["Reverse Controls","Armor Break"], resist:[],
 summary:"Rzuca czary układem ciosów i nie pozwala przeciwnikowi zyskać buffów. Podpalenia dostaje niemal za darmo, gdy buff przeciwnika się nie uda.",
 how:[
  {t:"Neutralize i Incinerate",b:["Sparowanie go nakłada na atakującego Neutralize na 10 s.","Każda nieudana zdolność przeciwnika kończy się Incinerate."]},
  {t:"Czary",b:["Odskok i trzymanie bloku przez 1,2 s: odporności, najwyżej 3 sztuki.","Średni, lekki, lekki, lekki, średni: Incinerate.","Średni i cztery lekkie: Neutralize na 5 s.","Ciężki atak: Power Gain dla ciebie lub usunięcie buffa przeciwnika."]},
  {t:"Łączenie",b:["Inny czar niż poprzedni albo specjal zatrzymuje czas wszystkich czarów na 6 s."]},
  {t:"Słaby punkt",b:["Zwykłe ciosy zadają obrażenia od energii, ale on sam ma obniżoną odporność fizyczną."]}
 ],
 sp:["Oddaje 7% brakującego zdrowia i ponawia ostatni czar o 8 s dłużej.","Shock, który z Incinerate tworzy Plasma. Kolejne specjale są tańsze o 30%.","Energy Vulnerability."],
 sig:"Potrafi blokować ciosy Unblockable postaci Cosmic.",
 uses:["Postacie Cosmic","Przeciwnicy z wieloma buffami","Nody z odwróconym sterowaniem"],
 rot:["Zacznij kombinacją średni i cztery lekkie, żeby nałożyć Neutralize.","W następnej zakończ średnim, żeby dołożyć Incinerate.","Po Parry traf ciężkim atakiem dla Power Gain.","Zmieniaj czary, bo każda zmiana zatrzymuje ich czas.","Użyj SP2, gdy przeciwnik ma dużo Incinerate: powstanie Plasma.","SP1 zostaw na uzupełnienie zdrowia."],
 tips:["W bossie The Necropolis odporność na Reverse Controls kosztuje zdrowie w fazie 3."],
 good:[{w:"Postacie Cosmic",y:"przewaga klasy, Neutralize i blok Unblockable",b:"o"},{w:"Postacie z wieloma buffami",y:"Neutralize i podpalenia za nieudane buffy",b:"o"},{w:"Terrax",y:"pokonany w Ordeal bez śmierci",b:"s"},{w:"Black Panther (Civil War)",y:"pokonany w Ordeal bez śmierci",b:"s"}],
 bad:[{w:"Postacie odporne na Incinerate",y:"traci główne obrażenia",b:"o"},{w:"Postacie z Concussion lub Disorient",y:"osłabiają jego zdolności",b:"o"},{w:"Photon",y:"po przebudzeniu odporna na Neutralize",b:"o"}]
});
KODEKS.champion({
 name:"Adam Warlock", released:"2023-05-01", checked:"2026-12-23", base:"5★",
 effects:["Power Gain","Unblockable","True Damage","Precision","Fury","Stun"], immun:["Nullify, Stagger i Fate Seal od postaci (z buffem Sovereignty)","Debuffy energii (po Stasis Pod, 60 s)"], resist:[],
 summary:"Sam ładuje moc i rozpędza się przez licznik Sovereignty: im dłużej bijesz bez przerwy, tym więcej dostajesz.",
 how:[
  {t:"Moc",b:["2,5% paska na sekundę, za to z ciosów o 25% mniej. Kradzież mocy zatrzymuje przyrost na 12 s."]},
  {t:"Licznik Sovereignty",b:["Rusza od drugiego lekkiego ciosu albo po SP1 lub SP2. Znika po 2 s bez trafienia.","1: Unblockable. 10: True Damage. 20: Precision. 30: Fury. 40: koniec licznika i Fury na 60 s, do dwóch sztuk.","Złamanie bloku przeciwnika dodaje od razu 10.","Potem 10 s odnowienia. Przez 30 s masz też buff Sovereignty."]},
  {t:"Stasis Pod",b:["Raz na walkę: dwa szybkie stuknięcia w blok. Przez 2 s przyjmuje 75% mniej obrażeń, a przez 60 s jest odporny na debuffy energii."]}
 ],
 sp:["Stun, jeśli działa Precision z licznika.","Kolejny Stasis Pod.","Fury."],
 sig:"Kokon leczy 10% brakującego zdrowia i ogłusza atakujących.",
 uses:["Przeciwnicy, którzy dużo blokują","Przeciwnicy z Nullify","Omega Sentinel i Valkyrie w The Necropolis"],
 rot:["Podejdź kombinacją i licz od drugiego lekkiego ciosu.","Bij bez przerwy, także w blok: ciosy są Unblockable.","Od 20 dostajesz Precision, więc SP1 da Stun i przedłuży serię.","Doprowadź licznik do 40, żeby dostać Fury na 60 s.","Poczekaj 10 s i zacznij od nowa, póki trwa Fury.","Stasis Pod zostaw na specjal, którego nie unikniesz."],
 tips:["Nie zaczynaj serii od Parry: Stun przeszkadza w liczniku."],
 good:[{w:"Postacie często blokujące",y:"Unblockable, a złamanie bloku przyspiesza licznik",b:"o"},{w:"Postacie z Nullify, Stagger lub Fate Seal",y:"odporność z buffem Sovereignty",b:"o"},{w:"Omega Sentinel",y:"polecany w The Necropolis",b:"s"},{w:"Valkyrie",y:"polecany w The Necropolis",b:"s"}],
 bad:[{w:"Mordo",y:"karze go Soul Barb",b:"o"},{w:"Postacie z Power Steal",y:"zatrzymują przyrost mocy na 12 s",b:"o"},{w:"Mojo",y:"skraca lub zmienia czas buffów",b:"o"},{w:"Postacie blokujące Unblockable",y:"przerywają serię",b:"o"}]
});
