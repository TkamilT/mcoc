// Uzupełnienia wcześniejszych opisów: kim jest postać, oceny i synergie.
{
const E = (name, who, pros, cons, syn) => KODEKS.extra(name, { who, pros, cons, syn });

E("The Serpent", "Cul Borson, najstarszy syn Bora i brat Odina. Czerpie siłę z cudzego strachu. W grze to wytrzymały władca pola walki, który nabiera siły przez cały quest.",
["Bardzo trudny do zabicia","Omija Evade i Miss","Sam zyskuje moc"],
["Przeciwnicy często używający specjali","Unblockable podczas bloku","Bezpośrednie obrażenia rozłożone w czasie","Nullify, Stagger i Neutralize"],
[["Absorbing Man, Titania, Attuma","Fury Serpenta rośnie o 8% za każdego z nich, a natychmiastowe obrażenia całej grupy o 15%."],["The Destroyer, Odin","20% Flourish, gdy przeciwnik ma mniej niż 25% zdrowia."],["Thor, Thor (Jane Foster), Cull Obsidian, Iron Man (Infinity War)","Ciosy młotem są o 20% mocniejsze."]]);

E("Hulkling", "Teddy Altman, mieszaniec Kree i Skrulli oraz członek Young Avengers. W grze zmienia kształt, żeby odpowiedzieć na to, co akurat robi przeciwnik.",
["Pierce i przebijanie pancerza","Dużo odporności","Mocne Fury"],
["Neutralize i Nullify","Osłabianie leczenia"],
[["Wiccan","Hulkling nie da się ogłuszyć, gdy ma co najmniej 3 Pierce."],["Toad","Do Unblockable potrzebuje o jeden Pierce mniej."],["Captain Marvel (Movie)","Może zebrać do 12 ładunków zmiany kształtu."],["Squirrel Girl","Ciosy podczas Unblockable mają 50% szans na Armor Break na 10 s."]]);

E("Guardian", "James Hudson, inżynier, który uciekł od nieuczciwego pracodawcy z własnym pancerzem i stanął na czele Alpha Flight. W grze jest żywą tarczą.",
["Wysoki pancerz i odporności","Idealnie blokuje specjale"],
["Armor Break i Nullify","True Strike i specjale Unblockable"],
[["Mole Man","Pierwszy ładunek pola siłowego daje od razu dodatkowy."],["Sasquatch","Parry nakłada krótki Shock."],["Magneto (House of X)","Ładunki pola siłowego wracają 3,5 s szybciej."],["Wolverine, Sabretooth, Squirrel Girl, Deadpool","Pierwsze 3 bloki reszty składu są idealne."]]);

E("Shocker", "Herman Schultz, kasiarz, który w więziennym warsztacie zbudował rękawice wibracyjne. W grze ładuje jeden ogromny cios.",
["Jeden potężny ciężki atak","Dużo ogłuszeń","Szybko strzela specjalami"],
["Limity obrażeń z jednego trafienia","Prawie wszystko zależy od ciężkiego ataku","Odporność na Stun"],
[["Punisher, Spider-Man (Classic)","Od 50 ładunków obrońcy o 50% chętniej używają specjali."],["Ant-Man, Black Cat","Podczas Unblockable ma 25% więcej ataku."],["Spider-Man (Symbiote)","Specjal nakłada 50% Cowardice na 10 s."],["Spider-Man (Stark Enhanced), Vulture, Silk","Średnie ataki nakładają krótki Shock."]]);

E("Onslaught", "Istota zrodzona z gniewu Profesora X i umysłu Magneto. W grze powoli rozkłada przeciwnika Neuroshockiem.",
["Odporny na wiele efektów zadających obrażenia","Mało kto ma odporność na Neuroshock","Pierwszy lekki i średni cios bez kontaktu"],
["Wysoka odporność na energię","Odporność na odwrócone sterowanie","Nie trafia krytycznie"],
[["Apocalypse","Co 20 combo dostaje ładunek Crush."],["Cable, Stryfe","Raz na 20 s może kosztem 3 Daunted zdjąć przeciwnikowi Unstoppable."],["Professor X, Magneto, Magneto (House of X)","Po pokonaniu Mutanta odzyskuje 15% brakującego zdrowia."],["Red Skull","Przeciw Skill leczy się z części fizycznych obrażeń, gdy atakuje."]]);

E("Archangel", "Warren Worthington III, jeden z pierwszych X-Men. Stracił skrzydła, a Apocalypse dał mu nowe, z metalu. W grze zatruwa i kaleczy jednocześnie.",
["Bardzo duże obrażenia w czasie","Ogłuszenie po każdej Neurotoxin","Po przebudzeniu wyłącza obronę i leczenie"],
["Odporność na Bleed lub Poison","Dużo zależy od losu","Bez sygnatury traci najlepszą zdolność"],
[["Apocalypse","Ciężki atak w ogłuszonego przeciwnika może zatrzymać Neurotoxins na 3 s. Jako Horseman ogłusza też o 30% dłużej."],["Professor X","Bleed jest o 30% mocniejszy, a do tego wpada dodatkowa moc."],["Dracula","Zyskuje 200 punktów szansy na krytyk."],["Phoenix, Beast, Iceman, Colossus","Specjale Mutantów są o 12% mocniejsze."]]);

E("M'Baku", "Wódz plemienia Jabari i rywal T'Challi, wierny kultowi Białego Goryla. W grze nabiera rozpędu i uderza całym ciężarem.",
["Unstoppable na zawołanie","Potężny SP2","Radzi sobie z Evade i Auto-Block"],
["Potrzebuje miejsca do szarży","Ciasny róg odbiera mu rytm","Slow ogranicza Unstoppable"],
[["Jabari Panther","Unstoppable także podczas ładowania ciężkiego ataku, a rzut o ścianę dokłada obrażenia raz na 10 s."],["Black Panther, Black Panther (Civil War)","Bleed na nim zwalnia o 25% podczas specjali przeciwnika."],["Namor","Ryk daje 35% Spirit, a powtórkę odblokowuje Striker."],["Werewolf By Night, Sabretooth","Ryk daje 10% Vicious na 5 s."]]);

E("Aegon", "Wojownik z pokojowego ludu, który złamał zakaz przemocy i został gladiatorem. W grze liczy się u niego jedno: nie zgubić combo.",
["Rośnie przez cały quest","Omija Evade, blok i odporność fizyczną przy wysokim combo","Zdejmuje debuffy krytykami"],
["Słaby na początku","Unblockable, które zabiera combo","Glancing i brak krytyków"],
[["Proxima Midnight, Star-Lord","Raz na walkę Combo Shield na 5 s ratuje licznik."],["Sentry","Po Parry następny cios jest zawsze krytyczny."],["The Champion","20% więcej ataku przeciw większym postaciom."],["Isophyne","Koniec ciężkiego ataku zdejmuje 2 debuffy."]]);

E("Nick Fury", "Szef S.H.I.E.L.D., strateg i weteran, który zawsze ma plan B. W grze tym planem jest sobowtór ginący za niego.",
["Omija Evade i Miss","Ogromne obrażenia po stracie sobowtóra","Unblockable"],
["Odporność na Bleed","Leczenie przeciwnika","Obniżanie Ability Accuracy"],
[["Quake, Ant-Man","Reszta składu unika 3 pierwszych ciosów, dopóki Fury żyje."],["Deadpool (X-Force), Deadpool, Goldpool","Raz na walkę zdejmuje sojusznikowi Bleed, Poison lub Shock i leczy 10% zdrowia."],["Black Panther, Black Panther (Civil War)","Reszta składu zaczyna z podwojoną szansą na krytyk na 10 s."],["Ms. Marvel (Kamala Khan), Captain Marvel (Movie)","Wszystkie Fury trwają o 20% dłużej."]]);

E("Magneto (House of X)", "Dojrzalsza wersja mistrza magnetyzmu, który po porażkach w Contest walczy o przyszłość mutantów. W grze gnębi każdego, kto nosi metal.",
["Odporny na Bleed","Mocne Degeneration","Przygotowuje skład przed walką"],
["Nullify zdejmuje mu Prowess","Dużo słabszy bez aktywnych Prowess"],
[["Colossus, Guardian","10% więcej ataku przeciw #Villain, a ich pokonanie daje trwały ładunek."],["Wolverine (X-23), Cable, Taskmaster","Stały Prowess: specjale mocniejsze o 20%."],["Apocalypse, Professor X","5% więcej ataku i mocniejsza premia dla składu."]]);

E("Kate Bishop", "Łuczniczka, którą zainspirował Hawkeye, a potem została jego partnerką. W grze liczy się rytm strzałów.",
["Pasywne obrażenia w czasie","Omija Miss i Evade","Panuje nad dystansem"],
["Unstoppable i odporność na Stun","Odporność na Coldsnap i Bleed","Wymaga dobrego wyczucia czasu"],
[["America Chavez","Każdej specjalnej strzały może nałożyć o jedną więcej."],["Hawkeye, Ronin","Idealny strzał w SP2 daje 2 dodatkowe Dialed In."],["Emma Frost, Elsa Bloodstone, Misty Knight, Iceman","Nieudany unik przeciwnika kończy się Frostbite na 10 s."],["Wiccan, Hulkling, Loki, America Chavez, Cassie Lang","5% szybsza moc i lepszy blok."]]);

E("Hercules", "Półbóg, syn Zeusa i Alkmeny, który kocha walkę tak samo jak ucztę. W grze nagradza śmiałość i odważne wymiany.",
["Jedne z największych obrażeń w grze","Omija Auto-Block i Miss","Może przeżyć śmiertelny cios"],
["Nullify, Stagger i Fate Seal","Wysoka odporność fizyczna","Przeciwnicy ze stałym zyskiem mocy"],
[["Hulk, Hulk (Immortal), Hulk (Ragnarok)","Zaczyna walkę z 3 dodatkowymi punktami Strength."],["Black Panther","SP1 i SP2 dają Unblockable na 3 s."],["Thor, Thor (Jane Foster)","Przy 5% zdrowia Parry zawsze kończy się idealnym blokiem."],["Hawkeye","Infuriate wraca o 20% szybciej."]]);

E("Nimrod", "Szczytowy model Sentineli z przyszłości, w której mutanci przegrali. W grze zbiera dane i przełącza się między obroną i atakiem.",
["Bardzo wysokie statystyki obronne","Obrażenia od energii","Łowca Mutantów"],
["True Damage","Przebijanie bloku i Unblockable","Wysoka odporność na energię"],
[["Omega Sentinel","Gdy przeciwnik jest odporny na Shock, dostaje Incinerate. Dodatkowo Nimrod zyskuje pancerz wraz z utratą zdrowia."],["Ultron (Classic), Ultron","Purify i Nullify przeciwnika działają o połowę rzadziej."],["Sentinel","225 punktów ataku za każdego takiego robota i jednorazowa naprawa 25% brakującego zdrowia."],["Kitty Pryde, Storm","Specjale Unblockable dają Armor Up za pokonanych Mutantów, do 5."]]);

E("Void", "Mroczna połowa Sentry'ego, Roberta Reynoldsa. Chce zniszczyć wszystko, czego tamten broni. W grze wysysa życie samą obecnością.",
["Obrażenia bez trafiania","Odwraca leczenie","Stałe osłabianie przeciwnika"],
["Odporność na debuffy","Purify","Pojedyncze ciosy są słabe"],
[["Hulk","Ładowanie ciężkiego ataku daje do 3 Fury po 20% na 8 s."],["Sentry","SP3 wydłuża kolejne Fury o 20 s."],["Black Widow, Vision, Hawkeye, Captain America","Przeciw Avengers Fear of the Void działa przez pierwsze 30 s."]]);

E("Symbiote Supreme", "Doctor Strange z innej rzeczywistości, połączony z drapieżnym symbiontem. W grze żywi się buffami przeciwnika.",
["Świetna kontrola buffów","Stagger, który zatrzymuje następny buff","Kilka trybów walki"],
["Przeciwnicy bez buffów","Zmienne błogosławieństwa wymagają pilnowania","Odporność na Nullify lub Stagger"],
[["Doctor Strange, Mordo","Zaczyna walkę z jednym paskiem mocy."],["Dormammu, Mephisto","Efekty SP2 działają nawet przez blok."],["Venom, Carnage, Venompool, Spider-Man (Symbiote), Agent Venom, Venom the Duck","Wygasający Stagger ma 25% szans nałożyć się ponownie."]]);

E("Wiccan", "Billy Kaplan, odrodzony syn Scarlet Witch i członek Young Avengers. W grze czaruje układem ciosów.",
["Neutralize blokuje buffy","Oszczędnie korzysta z mocy","Odporny na Armor Break i odwrócone sterowanie"],
["Niskie zdrowie i słaba odporność fizyczna","Odporność na Incinerate","Concussion i Disorient"],
[["Hulkling","Neutralize nakłada też Tracking, który wyłącza Miss."],["Super-Skrull, The Hood","Incinerate mocniejszy o 25%."],["Loki","Koniec SP2 nakłada Slow na 10 s."],["Scarlet Witch (Sigil), Vision, Vision (Age of Ultron), Scarlet Witch (Classic)","Każdy nieudany buff przeciwnika daje mu 2% mocy."]]);

E("Adam Warlock", "Istota zaprojektowana przez Sovereign jako ideał. W grze nie znosi przerw: im dłużej atakuje, tym jest silniejszy.",
["Unblockable i True Damage","Szybko nabiera mocy","Po przebudzeniu może przetrwać w kokonie"],
["Skracanie buffów","Power Steal i Soul Barb","Evade i Unstoppable przerywają mu atak"],
[["Thanos, Vision, Vision (Age of Ultron)","Trafienia True Damage zadają dodatkowe 8% ataku."],["Silver Surfer","Przy 4 buffach dostaje Aptitude, które wzmacnia je o 25% na 15 s."],["Star-Lord, Gamora, Rocket Raccoon, Groot, Drax","115 punktów szansy na krytyk."],["Mister Negative","Fury mocniejsze o 10%."]]);

E("Human Torch", "Johnny Storm, najbardziej porywczy członek Fantastic Four. W grze musi się rozgrzać, zanim pokaże pełnię możliwości.",
["Pogromca Mystic","Ogromne obrażenia od energii","Odwraca leczenie"],
["Odporność na Incinerate","Długie Bleed","Chłód, na przykład Iceman"],
[["Thing","Zaczyna z 2 Smoulder i szybciej się rozgrzewa."],["Iceman","Każde obrażenie od energii dokłada jeszcze 15%."],["Captain America (Infinity War), Killmonger","Gdy koniec SP2 trafi w blok, przez 0,85 s ataki go chybiają."]]);

E("Photon", "Monica Rambeau, dawniej oficer patrolu portowego, dziś potrafi zamienić się w dowolną energię. W grze gromadzi ładunki na kolejne walki.",
["Rzadkie odporności","Omija Miss","Bardzo groźna w obronie"],
["Zależy od debuffów","Obniżanie Ability Accuracy","Specjale, których nie da się ukarać"],
[["Ms. Marvel (Kamala Khan), Captain Marvel (Movie)","Ciężki atak po specjalu przeciwnika zatrzymuje ładunki na 3 s dłużej."],["Elsa Bloodstone","Ciosy Unblockable zadają 4% ataku więcej za każdy jej debuff."],["Luke Cage, She-Hulk, Captain America (Sam Wilson), White Tiger","200 odporności fizycznej za debuff przeciwnika, do 1000."],["Mister Negative","Osłabia Degeneration o 20% za każdy inny jej debuff."]]);

E("She-Hulk (Deathless)", "Bezimienna kopia She-Hulk, stworzona w Krainie Śmierci na potrzeby armii Thanosa. W grze każda rana, którą zada, otwiera drogę następnej.",
["Mocne obrażenia fizyczne","Fear","Nie chybia"],
["Usuwanie debuffów","Odporność fizyczna","Wybijanie z rytmu"],
[["She-Hulk","Ciężki atak po specjalu przeciwnika zatrzymuje Trauma na 3 s."],["Thanos (Deathless)","Przechwycenie nakłada Trauma, raz na 5 s."],["Guillotine (Deathless)","Każda postać #Deathless zabiera przeciwnikowi 250 odporności na krytyki."],["Tigra, Medusa, Valkyrie, Invisible Woman","Każda daje składowi mocniejsze krytyki i lepszy blok."]]);

E("Doctor Doom", "Victor von Doom, władca Latverii, który łączy naukę z magią. W grze odbiera przeciwnikowi i moc, i buffy.",
["Kontrola mocy i buffów","Przyjmuje specjale na siebie","Specjal za specjalem"],
["Slow i Petrify","Odporność na Shock lub Incinerate","Brak buffów do zabrania"],
[["Mister Fantastic, Doctor Octopus","Shock i Incinerate mocniejsze o 20%."],["Doctor Strange, Symbiote Supreme","Aura ma 50% szans zdjąć z niego obrażenia w czasie."],["Silver Surfer","Każda aura daje losowy buff na 8 s."],["M.O.D.O.K., Red Skull","15% większa szansa na idealny blok."]]);

E("Wong", "Obrońca Sanctum Sanctorum i Najwyższy Czarnoksiężnik. W grze gromadzi energię i wydaje ją na zaklęcia.",
["Fate Seal","Unstoppable","Leczenie"],
["Kary za używanie zdolności, na przykład Power Sting","Wither","Slow"],
[["Doctor Strange","Limit energii rośnie do 125."],["Doctor Voodoo, Magik, Wiccan","Zaklęcia trwają o 20% dłużej."],["Shang-Chi","SP1 daje 10 dodatkowej energii."],["Abomination","Lekkie i średnie ciosy dają po 2 energii."]]);

E("Nico Minoru", "Nastolatka z Runaways, która ukradła matce Staff of One. W grze płaci zdrowiem za zaklęcia i odzyskuje je z nawiązką.",
["Kontrola buffów","Umiejętnie korzysta z Adrenaline","Halt radzi sobie z Unstoppable"],
["Odporność na Poison","Kontrola tempa zdobywania mocy","Przeciwnicy, którzy nie chybiają"],
[["Karolina Dean","Nowe zaklęcie Siphon: po specjalu przeciwnika kradnie 80% mocy, która mu została."],["Magik, Scarlet Witch (Classic), Scarlet Witch (Sigil)","Nowe zaklęcie Ritual: 30% zdrowia na start zamienia w Adrenaline."],["Kate Bishop, She-Hulk, Werewolf By Night, Tigra","Jej efekty zatrzymują się na czas specjali przeciwnika."]]);

KODEKS.extra("Doctor Doom (Doomsday)", { who: "Wersja Dooma związana z wydarzeniami Doomsday. W grze sam napełnia przeciwnikowi pasek mocy, żeby potem go opróżnić.",
pros: ["Pełna kontrola mocy", "Aura łagodzi specjale i ciężkie ataki", "Zarabia na cudzych buffach"],
cons: ["Podaje moc przeciwnikowi, więc błąd może kosztować specjala", "Mniej zyskuje na przeciwnikach bez buffów"],
syn: [["Doctor Doom, Iron Man (Infamous)", "Efekty z ciężkiego ataku, poza Stun, dłuższe o połowę."], ["Mister Fantastic, Invisible Woman, Human Torch, Thing", "+3% ataku za każdego członka Fantastic Four w drużynie."], ["Iron Man (Infinity War)", "+200 pancerza."], ["Professor X, Thor, Shuri, Loki, Winter Soldier", "Drużyna: +155 szansy na krytyk."]] });
}
