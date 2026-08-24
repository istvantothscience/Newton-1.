import { Question } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    title: 'Mi Newton I. törvényének (a tehetetlenség törvényének) lényege?',
    scenario: 'Gondolj arra, mi történik egy asztalon heverő könyvvel, ha senki sem nyúl hozzá!',
    tag: 'Alapfogalom',
    options: [
      {
        id: 'a',
        text: 'Minden test nyugalomban marad vagy egyenes vonalú egyenletes mozgást végez, amíg egy külső hatás meg nem változtatja mozgásállapotát.',
      },
      {
        id: 'b',
        text: 'Egy test csak addig képes mozogni, amíg folyamatosan tolja vagy húzza egy erő.',
      },
      {
        id: 'c',
        text: 'A nehezebb testek mindig gyorsabban esnek le a talajra, mint a könnyebbek.',
      },
      {
        id: 'd',
        text: 'Ha egy mozgó testre semmilyen erő nem hat, akkor az abban a pillanatban megáll.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Newton I. törvénye kimondja, hogy ha egy testre nem hat erő (vagy a ható erők kiegyenlítik egymást), a test megőrzi nyugalmi állapotát vagy egyenes vonalú egyenletes mozgását.',
    funFact:
      'Tudtad? Galileo Galilei és Isaac Newton előtt az ókorban (Arisztotelész idején) még tévesen azt hitték, hogy a mozgás fenntartásához állandó erőre van szükség!',
  },
  {
    id: 2,
    title: 'Miért lendülnek előre az utasok, amikor a buszvezető hirtelen a fékre lép?',
    scenario: 'Állsz a buszon kapaszkodva, és a jármű hirtelen lefékez a zebra előtt.',
    tag: 'Hétköznapi tapasztalat',
    options: [
      {
        id: 'a',
        text: 'Mert a busz hátrafelé húzó erőt fejt ki az utasok hátára.',
      },
      {
        id: 'b',
        text: 'Mert az utasok teste tehetetlenségénél fogva megőrizné a korábbi haladási sebességét és irányát.',
      },
      {
        id: 'c',
        text: 'Mert fékezéskor a buszban hirtelen megnő a gravitációs vonzerő.',
      },
      {
        id: 'd',
        text: 'Mert a buszban a légnyomás hirtelen a szélvédő felé fújja a levegőt.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'A busz kerekei fékeznek és lelassulnak, de a benne utazó emberek teste a tehetetlenség miatt változatlan sebességgel haladna tovább előre. Ezért érzékeljük úgy, mintha előrelendülnénk.',
    funFact:
      'Ezért nagyon fontos a járműveken a kapaszkodás, autóban pedig a biztonsági öv használata!',
  },
  {
    id: 3,
    title: 'Melyik fizikai mennyiség jellemzi a testek tehetetlenségének mértékét?',
    scenario: 'Hasonlíts össze egy üres és egy áruval roskadásig teli bevásárlókocsit!',
    tag: 'Fizikai mennyiség',
    options: [
      {
        id: 'a',
        text: 'A térfogat (hogy mekkora helyet foglal el a térben).',
      },
      {
        id: 'b',
        text: 'A tömeg (minél nagyobb a test tömege, annál nehezebb megváltoztatni a mozgásállapotát).',
      },
      {
        id: 'c',
        text: 'A hőmérséklet (a melegebb testeknek mindig nagyobb a tehetetlensége).',
      },
      {
        id: 'd',
        text: 'A test színe és felületének simasága.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'A testek tehetetlenségének mértéke a tömeg (jele: m, mértékegysége: kg). Minél nagyobb a tömeg, annál nagyobb erő kell a test elindításához, megállításához vagy irányváltoztatásához.',
    funFact:
      'Egy 100 tonnás vonatot sokkal nehezebb megállítani, mint egy 15 kg-os biciklit, pontosan a hatalmas tömege (tehetetlensége) miatt!',
  },
  {
    id: 4,
    title: 'Egy tükörsima jégpályán meglökünk egy korongot. Miért lassul le a valóságban mégis egy idő után?',
    scenario: 'A jégen hosszan csúszik a korong, de végül mégis megáll.',
    tag: 'Erők hatása',
    options: [
      {
        id: 'a',
        text: 'Mert minden test természetes állapota a nyugalom, így magától „elfárad”.',
      },
      {
        id: 'b',
        text: 'Mert a jégfelület és a korong közötti súrlódási erő, valamint a levegő közegellenállása fékezi azt.',
      },
      {
        id: 'c',
        text: 'Mert Newton I. törvénye csak a világűrben működik, a Föld felszínén nem érvényes.',
      },
      {
        id: 'd',
        text: 'Mert a Nap gravitációs tere fokozatosan megállítja a vízszintesen mozgó tárgyakat.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Ha semmilyen fékező erő (súrlódás és légellenállás) nem hatna rá, a korong a végtelenségig egyenes vonalban egyenletesen csúszna tovább. A való életben a kis mértékű súrlódás és a közegellenállás változtatja meg a mozgásállapotát.',
    funFact:
      'A világűrben, ahol nincs levegő és súrlódás, az űrszondák (pl. a Voyager) motor nélkül is évtizedekig száguldanak tovább egyenes vonalban változatlan sebességgel!',
  },
  {
    id: 5,
    title: 'Hogyan védi meg az utasokat a biztonsági öv egy hirtelen fékezés vagy ütközés során?',
    scenario: 'Az autó hirtelen akadályba ütközik és azonnal megáll.',
    tag: 'Gyakorlati alkalmazás',
    options: [
      {
        id: 'a',
        text: 'Megakadályozza, hogy az utas tehetetlenségénél fogva nagy sebességgel előrerepüljön és a szélvédőnek csapódjon.',
      },
      {
        id: 'b',
        text: 'Csökkenti a gépkocsi össztömegét az ütközés pillanatában.',
      },
      {
        id: 'c',
        text: 'Megnöveli az autó kerekei és az aszfalt közötti tapadást.',
      },
      {
        id: 'd',
        text: 'Kikapcsolja a gravitációs mezőt az utastérben.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Ütközéskor a kocsi azonnal megáll, de az emberi test a tehetetlensége miatt tovább repülne az autó eredeti sebességével. A biztonsági öv tartja meg a testet, ellensúlyozva ezt a tehetetlenségi mozgást.',
    funFact:
      'A fejtámla pedig hátulról védi a nyakunkat: amikor hátulról belénk jön egy másik autó és a kocsink előrelódul, a fejünk tehetetlensége miatt hátramaradna!',
  },
];
