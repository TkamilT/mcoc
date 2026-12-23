// Każda walka: ["przeciwnik", ["polecane postacie"], "podpowiedź", "node (jeśli potwierdzony)"]
(function(){
const T="Human Torch",A="Aegon",D="Doctor Doom",V="Void",S="Symbiote Supreme",N="Nick Fury",B="Black Widow (Deadly Origin)";
const f={
 thing:["Thing",[A],"Najlepiej z rozbudowanym combo. Pilnuj momentu, w którym kończą się ładunki Abyss."],
 omega:["Omega Red",[A,"Captain Britain"],"","Twoje krytyki przyspieszają jego moc."],
 quake:["Quake",[A,N],"","Licznik do 100 oznacza nokaut. Krytyk odejmuje 8, Bleed odejmuje 15."],
 medusa:["Medusa",[D,S,"Nico Minoru"],"Ma dużo buffów, więc działa Stagger i Nullify.","Co 30 s Unstoppable na 15 s. Nullify zeruje ten licznik."],
 meph:["Mephisto",[T,V,"Spider-Gwen"],"Human Torch ze zdolnością przed walką. Mistrzostwo Dexterity może zostać włączone.","Co dziesiąty zakończony buff daje ci Fate Seal na 15 s. Ogranicz buffy."],
 cm:["Captain Marvel (Movie)",[D,S,"Nico Minoru"],"Gracze oceniają tę walkę jako łatwą dla Doctor Doom.","Rani cię, gdy masz ponad 1,5 paska mocy. Co 15 s dostaje Power Flood."],
 ghost:["Ghost",[A,"Magneto"],"","Dziesięć ciosów w Armor Up odbiera ci całą moc. Pomaga Armor Break."],
 imiw:["Iron Man (Infinity War)",[A,T,V,"Karolina Dean"],"Human Torch do ok. 20–25% zdrowia przeciwnika, potem zmiana, na przykład na Void. Nie bij, gdy masz Bleed.","Dziesięć ciosów w Armor Up odbiera ci całą moc. Pomaga Armor Break."],
 joe:["Joe Fixit",[A,"Captain Britain"],"Pomaga mistrzostwo Willpower.","Co 10 s losowy buff lub debuff. Jego SP3 zdejmuje twoje buffy, a twój ciężki atak zdejmuje twoje debuffy. Odporny na Nullify i Fate Seal."],
 mordo:["Mordo",[T,V,"Spider-Gwen"],"Prowokuj jego specjale.","Co dziesiąty zakończony buff daje ci Fate Seal na 15 s. Ogranicz buffy."],
 vtd:["Venom the Duck",[D,S,"Nico Minoru"],"Walka długa i kosztowna.","Zaczyna z pełnymi ładunkami. Jego specjale włączają buffy RNA."],
 htd:["Howard the Duck",[A,V,D,N],"Void odwraca jego leczenie.","30 ładunków Indestructible. Zdejmują je krytyki i ciężkie ataki."],
 hyp:["Hyperion",[D,S,"Nico Minoru"],"Doctor Doom: zbierz dwie Fury, potem SP2. Przeciwnik ma wysoką odporność na energię.","Co 30 s Unstoppable na 15 s. Nullify zeruje ten licznik."],
 champ:["The Champion",[D,S,"Nico Minoru"],"Podobnie jak Hyperion, zwykle szybciej.","Co 30 s Unstoppable na 15 s. Nullify zeruje ten licznik."],
 cyc:["Cyclops (New Xavier School)",[A,D,"Captain Britain"],"","SP1 lub SP2 typu Spreadshot nie da się uniknąć przez Dexterity, za to jedno Parry zatrzymuje całość. Overcharged jest Unblockable i nie może chybić. Zyskuje pasek mocy co 10 s."],
 loki:["Loki",[A,T,N],"","Zabiera moc, gdy stoisz blisko. 4 s bez mocy kosztują 35% zdrowia."],
 aeg:["Aegon",[A,"Nico Minoru"],"","Poza specjalami twoje zdolności ofensywne nie działają."],
 iw:["Invisible Woman",[N,B,A],"","Każdy zapełniony pasek mocy nakłada Power Sting na 15 s. Przeczekaj go albo utrzymuj na przeciwniku debuff, bo inaczej dostaniesz 5 s Stun."],
 cull:["Cull Obsidian",[D,S,"Nico Minoru"],"Gracze oceniają tę walkę jako łatwą.","Zaczyna z pełnymi ładunkami. Każde Nullify kosztuje go 1% zdrowia."],
 col:["The Collector",[A],"Boss. Nawet dobrze przygotowani gracze zużywali kilkanaście wskrzeszeń. Zachowaj na niego zapasy i combo Aegona."],
 dark:["Darkhawk",[T,V,A],"Human Torch odwraca jego leczenie. Aegon przydaje się do nabicia combo.","Dziesięć ciosów w Armor Up odbiera ci całą moc. Pomaga Armor Break."],
 luke:["Luke Cage",[A,"She-Hulk","Spider-Man (Stealth Suit)"],"Jedna z najdroższych walk. Czekaj na jego szarżę i kontruj ciężkim atakiem Aegona.","Co 20 s staje się Unstoppable i Unblockable, dopóki go nie przechwycisz."],
 oml:["Old Man Logan",[V,T],"Pomaga mistrzostwo Despair.","Leczy się o 5000 na sekundę. Odporny na Heal Block."],
 havok:["Havok",["Warlock","Colossus",A],"Warlock działa, ale powoli.","Twoje krytyki przyspieszają jego moc."],
 dorm:["Dormammu",[T,V],"Wyłącz mistrzostwo Dexterity przed walką.","Co dziesiąty zakończony buff daje ci Fate Seal na 15 s. Ogranicz buffy."],
 dp:["Deadpool",[T],"Odwróć jego leczenie podpaleniami. Pomaga Despair.","Opiera się kontroli mocy. Odporny na Petrify."],
 korg:["Korg",[D,A],"Doctor Doom: SP2 dopiero, gdy Korg nie ma kamiennych ładunków.","Poza specjalami twoje zdolności ofensywne nie działają."],
 task:["Taskmaster",[A],"Ogranicz Parry.","Zawsze Perfect Block. Zwykłe ciosy są o 50% słabsze, a specjale rosną z combo."],
 modok:["M.O.D.O.K.",[A,N,"Magneto"],"Nick Fury po dwóch SP1 może bić ciosami Unblockable.","Każdy zapełniony pasek mocy nakłada Power Sting na 15 s. Przeczekaj go albo utrzymuj na przeciwniku debuff, bo inaczej dostaniesz 5 s Stun."],
 gob:["Green Goblin",[N,A,B],"Przygotuj wskrzeszenia.","Ma maksymalny pancerz, dopóki nie ma na sobie Armor Break."],
 sin:["Mister Sinister",[T,V],"Podpalenia z jego SP1 działają na korzyść Human Torch.","Twoje krytyki przyspieszają jego moc."],
 p99:["Punisher 2099",[A],"Duże obrażenia na bloku, więc unikaj zamiast blokować.","Z jednym rodzajem buffa lub bez niego bijesz o 65% słabiej."],
 skull:["Red Skull",[D,A,"Ronan"],"Doctor Doom: zbierz dwie Fury i użyj SP2.","Poniżej 1 paska mocy bijesz o 90% słabiej, poniżej 2 o 50% słabiej, od 2 pasków o 25% mocniej."],
 bish:["Bishop",[D,T,"Warlock","Ronan"],"Gracze oceniają tę walkę jako łatwą dla Doctor Doom.","Krytyki nic mu nie robią, a Bleed go leczy. Zabranie mu naraz co najmniej paska mocy zadaje mu obrażenia."],
 karn:["Karnak",[A],"Trzymaj go w narożniku i powtarzaj ciężkie ataki.","Parry i Dexterity nie działają. Obie strony mają zablokowaną moc. Twój atak spada o 50% i rośnie o 2% za każdy cios combo."],
 km:["Killmonger",["Corvus Glaive","Vision (Aarkus)"],"Vision (Aarkus): SP3 po Armor Break, potem SP2.","Poza specjalami twoje zdolności ofensywne nie działają."],
 hr:["Hulk (Ragnarok)",[V,N,A],"Void do 75% zdrowia przeciwnika, potem Nick Fury lub Aegon.","Poniżej 25% zdrowia jego specjale są Unblockable, a leczenie zablokowane. Ma limit przyjmowanych obrażeń."],
 yj:["Yellowjacket",[N,A],"Nie kończ kombinacji, gdy może użyć SP1.","Powyżej 2 pasków mocy masz Power Lock. Jego specjale nakładają Power Sting."],
 gr:["Ghost Rider",[T,V],"Zbieraj Smoulder powoli i spokojnie.","Co 20 s nakłada Incinerate wart 100% zdrowia, rozłożony na 15 s."],
 hood:["The Hood",[A],"Uważaj na jego Bleed i Poison.","Co 20 s nakłada Poison i Bleed."],
 morn:["Morningstar",[T],"Wplataj ciężkie ataki, zanim skończy się jej licznik.","Każdy dziesiąty cios combo musi być ciężkim atakiem."],
 ss:["Symbiote Supreme",[T],"Wyłącz Dexterity i blokuj jego specjale, by zbierać Smoulder.","20 krytyków daje mu Power Flood i rani ciebie, chyba że ma Power Lock."],
 mas:["Masacre",["Corvus Glaive",A,N],"Aegon potrzebuje bardzo wysokiego combo, około 700.","Indestructible, gdy nie blokuje. Uderzanie w blok nakłada pęknięcia."],
 tr:["Thor (Ragnarok)",[A],"Dobra walka na rozbudowę combo.","Twoje debuffy dają mu Power Flood."],
 cable:["Cable",[V,T,D],"Według graczy Doctor Doom daje pewniejszy wynik niż odwracanie leczenia przez Void.","Krytyki dają mu ładunki Dynamo."],
};
const p=(...k)=>k.map(x=>f[x]);
KODEKS.quest({
 id:"abyss",name:"Abyss of Legends",status:"partial",checked:"2026-12-23",
 about:"Bardzo długi quest z jednym wejściem na raz i bossem The Collector na końcu. Największym kosztem są wskrzeszenia, więc liczą się postacie, które rozkręcają się z walki na walkę.",
 need:["Tytuł Cavalier","Ukończony Act 6 Chapter 1","Zapas wskrzeszeń, mikstur i wzmocnień. Poradnik z 2020 r. radził mieć ok. 5000 Units rezerwy."],
 plan:["Na pierwsze przejście wybierz ścieżkę 1. Jest najczęściej polecana.","Aegon dostaje wszystkie walki, w których może spokojnie nabić combo: będzie potrzebny na bossa.","Human Torch bierze Mystic, Doctor Doom postacie z buffami (Cosmic), Nick Fury przeciwników z Evade.","Mistrzostwo Dexterity przełączaj zależnie od walki: część z nich jest łatwiejsza bez niego.","Zostaw większość wskrzeszeń na The Collector."],
 nodes:[
  ["Uniki i ogłuszenia","Przeciwnik ma 1% szans na Evade, a przy przewadze klasy 10%. Zwykłe ciosy ogłuszają w 10% przypadków, specjale zawsze na 2 s."],
  ["Limit obrażeń","Jeden cios zabierze najwyżej 85 000 zdrowia, a gdy przeciwnik ma przewagę klasy, 50 000."],
  ["SP3","Trzeci specjal jest włączony i mocniejszy o 800%. Nie pozwól przeciwnikowi zebrać trzech pasków."],
  ["Skirmish i Warfare","Ładunki zależą od siły twojej postaci i spadają przy trafieniach. Gdy skończą się pierwsze, przeciwnik zyskuje 100% ataku. Po drugich ma na stałe Unstoppable i Unblockable. Im dłużej trwa walka, tym groźniejszy przeciwnik."],
  ["Rampage","Włącza się, gdy przez 8 s nie trafisz przeciwnika."],
  ["Przewaga klasy przeciwnika","Z przewagą klasy przeciwnik szybciej zbiera moc i mocniej przebija blok."]],
 missing:"Nie znam kosztu energii ani zasad The Collector. Propozycje postaci pochodzą z poradników starszych niż najnowsze postacie.",
 src:["https://marvel-contestofchampions.fandom.com/wiki/Abyss_of_Legends","https://www.mcoc-guide.com/best-team-to-use-in-abyss-all-paths/","https://www.mcocguideblog.com/2020/06/mcoc-abyss-of-legends-aol-map-path-nodes.html","https://forums.playcontestofchampions.com/en/discussion/226655/abyss-100-exploration-guide","https://forums.playcontestofchampions.com/en/discussion/412821/abyss-of-legends-carina-noob-seek-advice"],
 paths:[
  {name:"Ścieżka 1 (na pierwsze przejście)",fights:p("thing","omega","quake","medusa","meph","cm","ghost","imiw","joe","mordo","vtd","htd","hyp","champ","cyc","loki","aeg","iw","cull","col")},
  {name:"Ścieżka 2",fights:p("dark","luke","dorm","meph","cm","ghost","imiw","joe","mordo","dp","korg","task","modok","htd","hyp","champ","gob","sin","p99","loki","aeg","iw","cull","col")},
  {name:"Ścieżka 3",fights:p("dark","luke","oml","havok","dorm","joe","mordo","vtd","htd","hyp","champ","skull","bish","korg","ghost","karn","col")},
  {name:"Ścieżka 4",fights:p("dark","luke","km","hr","yj","mordo","meph","gr","korg","hood","modok","morn","dark","skull","bish","ss","mas","omega","hyp","karn","col")},
  {name:"Ścieżka 5",fights:p("imiw","iw","hr","yj","mordo","meph","tr","aeg","sin","thing","skull","bish","ss","mas","omega","medusa","cable","karn","col")}
 ],
 variants:[
  {name:"Mutant Domination",vol:"Carina Vol. 2",rule:"Tylko postacie klasy Mutant.",cls:["Mutant"],team:["Apocalypse","Stryfe","Magneto","Colossus","Professor X"],tip:"Nie zamykaj gry w trakcie walki: tracisz wtedy premię Horseman od Apocalypse."},
  {name:"Carina's Challengers",vol:"Carina Vol. 2",rule:"Tylko postacie z tagiem #Carina's Challengers.",tags:["Carina's Challengers"],team:[],tip:""},
  {name:"Come Out to Play?",vol:"Carina Vol. 2",rule:"Pokonaj Green Goblin w Abyss postaciami #Spider-Verse Heroes, #Symbiote lub #Sinister Six.",tags:["Spider-Verse Heroes","Symbiote","Sinister Six"],team:["Symbiote Supreme","Anti-Venom","Knull","Mysterio","Spider-Gwen","Peni Parker","Spider-Man (Miles Morales)"],tip:"Green Goblin stoi na ścieżce 2. Nie musisz kończyć całego questu. Gracz przeszedł to składem: Mysterio, Spider-Gwen, Peni Parker, Miles i Symbiote Supreme."}
 ]
});
})();
