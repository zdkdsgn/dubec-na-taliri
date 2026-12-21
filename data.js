/* ------------------------------------------------------------------
   Dubeč na talíři — datová vrstva

   GENEROVANÝ SOUBOR – needitujte ho ručně.
   Zdroj: menu/base.json, menu/ms.json, menu/zs.json
   Přegeneruje ho: python3 tools/update-menu.py
------------------------------------------------------------------ */

window.MENU_DATA = {
  meta: {
    school: "MŠ & ZŠ Dubeč",
    updated: "2026-12-21T13:42:10+02:00",
    week: "2026-09-01 – 2027-01-08",
    sources: {
      zs: "https://www.jidelna.cz/jidelni-listek/?jidelna=47",
      ms: "https://www.msdubec.cz/stranka-jidelnicek-45"
    },
    real: {
      zs: true,
      ms: false
    },
    note: "Neoficiální přehled pro rodiče. Změna jídelníčku vyhrazena."
  },
  allergens: {
    "1": {
      name: "Obiloviny obsahující lepek",
      emoji: "🌾",
      detail: "Pšenice, žito, ječmen, oves, špalda, kamut."
    },
    "2": {
      name: "Korýši",
      emoji: "🦐",
      detail: "Krevety, krabi, langusty a výrobky z nich."
    },
    "3": {
      name: "Vejce",
      emoji: "🥚",
      detail: "Vejce a výrobky z nich."
    },
    "4": {
      name: "Ryby",
      emoji: "🐟",
      detail: "Ryby a výrobky z nich."
    },
    "5": {
      name: "Podzemnice olejná (arašídy)",
      emoji: "🥜",
      detail: "Arašídy a výrobky z nich."
    },
    "6": {
      name: "Sójové boby",
      emoji: "🫘",
      detail: "Sója a výrobky z ní."
    },
    "7": {
      name: "Mléko",
      emoji: "🥛",
      detail: "Mléko a výrobky z něj, včetně laktózy."
    },
    "8": {
      name: "Skořápkové plody",
      emoji: "🌰",
      detail: "Mandle, lískové ořechy, vlašské ořechy, kešu, pistácie."
    },
    "9": {
      name: "Celer",
      emoji: "🥬",
      detail: "Celer a výrobky z něj."
    },
    "10": {
      name: "Hořčice",
      emoji: "🌭",
      detail: "Hořčice a výrobky z ní."
    },
    "11": {
      name: "Sezamová semena",
      emoji: "🫓",
      detail: "Sezam a výrobky z něj."
    },
    "12": {
      name: "Oxid siřičitý a siřičitany",
      emoji: "🍇",
      detail: "V koncentraci vyšší než 10 mg/kg."
    },
    "13": {
      name: "Vlčí bob (lupina)",
      emoji: "🌱",
      detail: "Lupina a výrobky z ní."
    },
    "14": {
      name: "Měkkýši",
      emoji: "🐚",
      detail: "Mušle, chobotnice, šneci a výrobky z nich."
    }
  },
  courses: {
    presnidavka: {
      label: "Přesnídávka",
      icon: "sun",
      tone: "amber"
    },
    polevka: {
      label: "Polévka",
      icon: "bowl",
      tone: "orange"
    },
    obed: {
      label: "Hlavní chod",
      icon: "fork",
      tone: "green"
    },
    obed2: {
      label: "Hlavní chod II",
      icon: "fork2",
      tone: "blue"
    },
    svacina: {
      label: "Odpolední svačina",
      icon: "cookie",
      tone: "purple"
    }
  },
  days: {
    "2026-09-01": {
      zs: [
          {"c": "polevka", "n": "Vločková", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "n": "Bulgur s červenou řepou a zeleninou", "d": "Sypaný sýrem, okurka, čaj / mléko", "a": [1, 7, 9, 10]}
        ]
    },
    "2026-09-02": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s luštěninovými trhánky", "d": "", "a": [7, 9]},
          {"c": "obed", "n": "Maso tří chutí", "d": "Rýže · Ovoce · Ovocný čaj, mléčný koktejl", "a": [1, 6, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Maso tří chutí", "a": [1, 6, 10]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-03": {
      zs: [
          {"c": "polevka", "n": "Rybí", "d": "", "a": [1, 4, 7, 9]},
          {"c": "obed", "n": "Pečené kuře", "d": "Brambory s máslem, mačkané · Zelenina – dresink · Čaj, mléko, voda", "a": [3, 7, 10], "p": [{"l": "Jídlo", "n": "Pečené kuře", "a": []}, {"l": "Příloha", "n": "Brambory s máslem, mačkané", "a": [7]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Čaj, mléko, voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-04": {
      zs: [
          {"c": "polevka", "n": "Vývar s jáhlami", "d": "", "a": [7, 9]},
          {"c": "obed", "n": "Vepřový guláš", "d": "Těstoviny · Čaj, mléko, voda", "a": [7, 9, 10], "p": [{"l": "Jídlo", "n": "Vepřový guláš", "a": [9, 10]}, {"l": "Příloha", "n": "Těstoviny", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko, voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-07": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s krupicovými noky", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Fazolový guláš", "d": "Kváskový chléb · Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Fazolový guláš", "a": [9, 10]}, {"l": "Příloha", "n": "Kváskový chléb", "a": [1]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninový salát s balkanským sýrem", "d": "Čočkový chlebíček · Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [7, 9, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát s balkanským sýrem", "a": [7, 9, 10]}, {"l": "Příloha", "n": "Čočkový chlebíček", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      ms: [
          {"c": "presnidavka", "n": "Ovocný jogurt", "d": "Rohlík, hroznové víno, caro", "a": [1, 7]},
          {"c": "polevka", "n": "Rajská s tarhoňou", "d": "", "a": [1]},
          {"c": "obed", "n": "Čočka tří barev", "d": "Vejce, kyselá okurka, mrkev, ochucená voda", "a": [1, 3]},
          {"c": "svacina", "n": "Dubečský chléb s máslem", "d": "Jahodová marmeláda, pomeranč, mléko", "a": [1, 7]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-08": {
      zs: [
          {"c": "polevka", "n": "Špenátová", "d": "", "a": [7]},
          {"c": "obed", "n": "Vepřové kotlety na hořčici", "d": "Brambory · Zelenina – dresink · Ovocný čaj, kakao", "a": [3, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Vepřové kotlety na hořčici", "a": [10]}, {"l": "Příloha", "n": "Brambory", "a": []}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 9, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, kakao", "a": [7]}]},
          {"c": "obed2", "n": "Čínské nudle se zeleninou", "d": "Zelenina – dresink · Ovocný čaj, kakao", "a": [1, 3, 4, 6, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Čínské nudle se zeleninou", "a": [1, 4, 6, 9]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 9, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, kakao", "a": [7]}]}
        ],
      ms: [
          {"c": "presnidavka", "n": "Pomazánka z pečeného lilku", "d": "Chléb, cherry rajčata, čaj", "a": [1, 11]},
          {"c": "polevka", "n": "Drožďová s vejcem", "d": "", "a": [1, 3, 9]},
          {"c": "obed", "n": "Boloňské špagety", "d": "Sýr, salát, jablečná šťáva", "a": [1, 7, 9]},
          {"c": "svacina", "n": "Croissant", "d": "Nektarinka, mléko", "a": [1, 3, 7]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-09": {
      zs: [
          {"c": "polevka", "n": "Domácí bramboračka", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "n": "Těstoviny s bazalkovým pestem, sýr", "d": "Domácí tvarohovo-smetanový krém s ovocem · Ovocný čaj, mléko, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Těstoviny s bazalkovým pestem, sýr", "a": [1, 7]}, {"l": "Doplněk", "n": "Domácí tvarohovo-smetanový krém s ovocem", "a": [7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Obalovaná ryba (hejk)", "d": "Brambory s máslem, mačkané · Domácí tvarohovo-smetanový krém s ovocem · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 4, 7], "p": [{"l": "Jídlo", "n": "Obalovaná ryba (hejk)", "a": [1, 3, 4, 7]}, {"l": "Příloha", "n": "Brambory s máslem, mačkané", "a": [7]}, {"l": "Doplněk", "n": "Domácí tvarohovo-smetanový krém s ovocem", "a": [7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      ms: [
          {"c": "presnidavka", "n": "Tvarohová pomazánka s pažitkou", "d": "Veka, ředkvičky, bílá káva", "a": [1, 7]},
          {"c": "polevka", "n": "Gulášová", "d": "", "a": [1, 9]},
          {"c": "obed", "n": "Sekaná pečeně, brambor", "d": "Salát z čerstvého zelí, voda s mátou", "a": [1, 3, 10]},
          {"c": "svacina", "n": "Ovocný talíř", "d": "Piškoty, mléko", "a": [1, 3, 7]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-10": {
      zs: [
          {"c": "polevka", "n": "Luštěninová", "d": "", "a": [9]},
          {"c": "obed", "n": "Dukátové buchtičky s krémem", "d": "Ovoce · Ovocný čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Dukátové buchtičky s krémem", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Těstovinový salát se sýrem a zeleninou, dresink", "d": "Ovoce · Ovocný čaj, mléko", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Těstovinový salát se sýrem a zeleninou, dresink", "a": [1, 3, 7, 10]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      ms: [
          {"c": "presnidavka", "n": "Nutela z lískových oříšků", "d": "Chléb, banán, mléko", "a": [1, 7, 8]},
          {"c": "polevka", "n": "Kmínová s vejcem", "d": "", "a": [1, 3, 9]},
          {"c": "obed", "n": "Krůtí guláš, těstoviny", "d": "Kompot, šípkový čaj", "a": [1, 9]},
          {"c": "svacina", "n": "Zeleninové tyčinky s dipem", "d": "Rohlík, čaj", "a": [1, 7]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-11": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s droždovými knedlíčky", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Vepřové na žampionech", "d": "Rýže · Ovocný čaj, mléčný koktejl", "a": [7, 8], "p": [{"l": "Jídlo", "n": "Vepřové na žampionech", "a": []}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]},
          {"c": "obed2", "n": "Bramborové noky se slaninou a zelím", "d": "Ovocný čaj, mléčný koktejl", "a": [1, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Bramborové noky se slaninou a zelím", "a": [1, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      ms: [
          {"c": "presnidavka", "n": "Sýrová pomazánka", "d": "Grahamová houska, paprika, kakao", "a": [1, 7]},
          {"c": "polevka", "n": "Frankfurtská", "d": "", "a": [1, 7, 9, 10]},
          {"c": "obed", "n": "Rybí prsty, bramborová kaše", "d": "Citron, salát, voda", "a": [1, 3, 4, 7]},
          {"c": "svacina", "n": "Buchta s povidly", "d": "Jablko, mléko", "a": [1, 3, 7]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-14": {
      zs: [
          {"c": "polevka", "n": "Kapustová s bramborem", "d": "", "a": [7]},
          {"c": "obed", "n": "Kuře na paprice", "d": "Celozrné těstoviny · Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Kuře na paprice", "a": [1, 7]}, {"l": "Příloha", "n": "Celozrné těstoviny", "a": [1]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninový salát s tuňákem, toustík", "d": "Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 4, 7, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát s tuňákem, toustík", "a": [1, 3, 4, 7, 10]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-15": {
      zs: [
          {"c": "polevka", "n": "Zeleninová se sýrem, svítkem", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Filet sumečka", "d": "Brambory s pažitkou máslem maštěné · Zelenina – dresink · Ovocný čaj, mléčný koktejl", "a": [3, 4, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Filet sumečka", "a": [4]}, {"l": "Příloha", "n": "Brambory s pažitkou máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]},
          {"c": "obed2", "n": "Rýžový nákyp s ovocem", "d": "Zelenina – dresink · Ovocný čaj, mléčný koktejl", "a": [3, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Rýžový nákyp s ovocem", "a": [3, 7]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-16": {
      zs: [
          {"c": "polevka", "n": "Hovězí vývar s těstovinou", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "n": "Hovězí svíčková na smetaně, brusinky", "d": "Houskové knedlíky · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7, 9], "p": [{"l": "Jídlo", "n": "Hovězí svíčková na smetaně, brusinky", "a": [1, 7, 9]}, {"l": "Příloha", "n": "Houskové knedlíky", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninový salát s červenou řepou, pečivo", "d": "Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát s červenou řepou, pečivo", "a": [1, 3, 7, 9, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-17": {
      zs: [
          {"c": "polevka", "n": "Krémová mrkvová polévka", "d": "", "a": [7]},
          {"c": "obed", "n": "Špagety se sušenými rajčaty, sypané sýrem", "d": "Jogurt s musli (cereálie – čokoláda – kokos) · Čaj, mléko", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Špagety se sušenými rajčaty, sypané sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Jogurt s musli (cereálie – čokoláda – kokos)", "a": [1, 7]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Květákový mozeček", "d": "Brambory máslem maštěné · Jogurt s musli (cereálie – čokoláda – kokos) · Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Květákový mozeček", "a": [3, 7]}, {"l": "Příloha", "n": "Brambory máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Jogurt s musli (cereálie – čokoláda – kokos)", "a": [1, 7]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-18": {
      zs: [
          {"c": "polevka", "n": "Čočková", "d": "", "a": []},
          {"c": "obed", "n": "Smetanové karbanátky", "d": "Bramborová kaše máslem maštěné · Okurkový salát · Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Smetanové karbanátky", "a": [1, 3, 7]}, {"l": "Příloha", "n": "Bramborová kaše máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Okurkový salát", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Kuskus se zeleninou, sypané sýrem", "d": "Okurkový salát · Čaj, mléko", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Kuskus se zeleninou, sypané sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Okurkový salát", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-21": {
      zs: [
          {"c": "polevka", "n": "Kulajda", "d": "", "a": [1, 3, 7]},
          {"c": "obed", "n": "Kuřecí prsíčka", "d": "Brambory opečené · Zelenina – dresink · Ovocný čaj, mléko, ochucená voda", "a": [3, 7, 10], "p": [{"l": "Jídlo", "n": "Kuřecí prsíčka", "a": []}, {"l": "Příloha", "n": "Brambory opečené", "a": []}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Těstoviny se špenátovo – smetanovou omáčkou", "d": "Zelenina – dresink · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Těstoviny se špenátovo – smetanovou omáčkou", "a": [1, 7]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-22": {
      zs: [
          {"c": "polevka", "n": "Z míchaných luštěnin", "d": "", "a": [7, 9]},
          {"c": "obed", "n": "Jogurtové nočky s ovocným přelivem a zakys. smetanou", "d": "Ovoce · Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Jogurtové nočky s ovocným přelivem a zakys. smetanou", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Přírodní ryba Hoki", "d": "Štouchané brambory · Ovoce · Čaj, mléko", "a": [4, 7], "p": [{"l": "Jídlo", "n": "Přírodní ryba Hoki", "a": [4]}, {"l": "Příloha", "n": "Štouchané brambory", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-23": {
      zs: [
          {"c": "polevka", "n": "Česneková s bramborem", "d": "", "a": [7]},
          {"c": "obed", "n": "Vepřové na slanině", "d": "Rýže · Zelenina – dresink · Čaj, bílá káva, ochucená voda", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Vepřové na slanině", "a": []}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Čaj, bílá káva, ochucená voda", "a": [1, 7]}]},
          {"c": "obed2", "n": "Zeleninová nádivka (paprika, rajčata cizrna)", "d": "Brambory · Zelenina – dresink · Čaj, bílá káva, ochucená voda", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Zeleninová nádivka (paprika, rajčata cizrna)", "a": [1, 3]}, {"l": "Příloha", "n": "Brambory", "a": []}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Čaj, bílá káva, ochucená voda", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-24": {
      zs: [
          {"c": "polevka", "n": "Vývar s kapáním", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Vařené vejce, čočka tří barev, okurka", "d": "Ovoce · Ovocný čaj, mléko", "a": [3, 7], "p": [{"l": "Jídlo", "n": "Vařené vejce, čočka tří barev, okurka", "a": [3]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Salát Caesar", "d": "Ovoce · Ovocný čaj, mléko", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Salát Caesar", "a": [1, 3, 7, 10]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-25": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s těstovinou", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "n": "Moravský vrabec", "d": "Brambor. knedlíky, zelí · Ovocný čaj, mléko, ochucená voda", "a": [1, 7, 10], "p": [{"l": "Jídlo", "n": "Moravský vrabec", "a": []}, {"l": "Příloha", "n": "Brambor. knedlíky, zelí", "a": [1, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Zapečené brambory s cuketou a smetanou", "d": "Ovocný čaj, mléko, ochucená voda", "a": [3, 7], "p": [{"l": "Jídlo", "n": "Zapečené brambory s cuketou a smetanou", "a": [3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-29": {
      zs: [
          {"c": "polevka", "n": "Vločková se zeleninou", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "n": "Obalovaná ryba (hejk)", "d": "Bramborová kaše máslem maštěné · Zelenina – dresink · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 4, 7, 10], "p": [{"l": "Jídlo", "n": "Obalovaná ryba (hejk)", "a": [1, 3, 4, 7]}, {"l": "Příloha", "n": "Bramborová kaše máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-09-30": {
      zs: [
          {"c": "polevka", "n": "Vývar se špaldovými knedlíčky", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Hovězí guláš znojemský", "d": "Rýže · Ovoce · Čaj, mléčný koktejl, voda", "a": [7, 8, 10], "p": [{"l": "Jídlo", "n": "Hovězí guláš znojemský", "a": [10]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]},
          {"c": "obed2", "n": "Zeleninový salát s chia semínky", "d": "Kukuřičný chlebíček · Ovoce · Čaj, mléčný koktejl, voda", "a": [7, 8, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát s chia semínky", "a": [10]}, {"l": "Příloha", "n": "Kukuřičný chlebíček", "a": [7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-01": {
      zs: [
          {"c": "polevka", "n": "Porková", "d": "", "a": [1, 3, 7]},
          {"c": "obed", "n": "Perlový kuskus se zeleninou a sýrem", "d": "Ovocný jogurt · Ovocný čaj, mléko, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Perlový kuskus se zeleninou a sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovocný jogurt", "a": [7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Kuřecí játra na cibulce", "d": "Brambory · Ovocný jogurt · Ovocný čaj, mléko, ochucená voda", "a": [7], "p": [{"l": "Jídlo", "n": "Kuřecí játra na cibulce", "a": []}, {"l": "Příloha", "n": "Brambory", "a": []}, {"l": "Doplněk", "n": "Ovocný jogurt", "a": [7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-02": {
      zs: [
          {"c": "polevka", "n": "Z červené čočky a kari", "d": "", "a": [7]},
          {"c": "obed", "n": "Krůtí medailonky", "d": "Smetanové brambory – ledový salátek · Čaj, mléko", "a": [7], "p": [{"l": "Jídlo", "n": "Krůtí medailonky", "a": []}, {"l": "Příloha", "n": "Smetanové brambory – ledový salátek", "a": [7]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Špecle se zeleninou", "d": "Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Špecle se zeleninou", "a": [1, 3]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-05": {
      zs: [
          {"c": "polevka", "n": "Z míchaných luštěnin", "d": "", "a": [7, 9]},
          {"c": "obed", "n": "Alpský knedlík s vanilkovou omáčkou", "d": "Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Alpský knedlík s vanilkovou omáčkou", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Penne se žampiony", "d": "Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Penne se žampiony", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-06": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s droždovou rýží", "d": "", "a": [1, 3, 9]},
          {"c": "obed", "n": "Vepřové po cikánsku", "d": "Rýže · Zelenina – dresink · Čaj, mléčný koktejl, voda", "a": [3, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Vepřové po cikánsku", "a": []}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]},
          {"c": "obed2", "n": "Zapečená brokolice s mrkvičkou", "d": "Zelenina – dresink · Čaj, mléčný koktejl, voda", "a": [3, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Zapečená brokolice s mrkvičkou", "a": [3, 7]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-07": {
      zs: [
          {"c": "polevka", "n": "Dýňová s kokosovým mlékem", "d": "", "a": [7]},
          {"c": "obed", "n": "Zapečené těstoviny", "d": "Okurka, červená řepa · Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Zapečené těstoviny", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Okurka, červená řepa", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninový salát s tuňákem a vajíčkem", "d": "Čaj, mléko", "a": [3, 4, 7, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát s tuňákem a vajíčkem", "a": [3, 4, 10]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-08": {
      zs: [
          {"c": "polevka", "n": "Gulášová", "d": "", "a": [1, 7]},
          {"c": "obed", "n": "Platýz na másle a bylinkách", "d": "Brambory máslem maštěné · Míchaný kompot · Ovocný čaj, mléko, ochucená voda", "a": [4, 7], "p": [{"l": "Jídlo", "n": "Platýz na másle a bylinkách", "a": [4, 7]}, {"l": "Příloha", "n": "Brambory máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Míchaný kompot", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Řecký salát s ledovým salátem (olivy, okurka, rajčata, sýr feta)", "d": "Míchaný kompot · Ovocný čaj, mléko, ochucená voda", "a": [7], "p": [{"l": "Jídlo", "n": "Řecký salát s ledovým salátem (olivy, okurka, rajčata, sýr feta)", "a": [7]}, {"l": "Doplněk", "n": "Míchaný kompot", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-09": {
      zs: [
          {"c": "polevka", "n": "Hovězí vývar se strhouháním", "d": "", "a": [1, 3, 9]},
          {"c": "obed", "n": "Hovězí stroganov (žampiony, okurka, smetana)", "d": "Rýže · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Hovězí stroganov (žampiony, okurka, smetana)", "a": [7]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]},
          {"c": "obed2", "n": "Špenátové lasagne", "d": "Ovocný čaj, bílá káva", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Špenátové lasagne", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-12": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s luštěninovými trhánky", "d": "", "a": [7, 9]},
          {"c": "obed", "n": "Smažený květák, žampiony", "d": "Brambory s pažitkou, česnekový dip · Ovoce · Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Smažený květák, žampiony", "a": [1, 3, 7]}, {"l": "Příloha", "n": "Brambory s pažitkou, česnekový dip", "a": [7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninový salát s krůtím masem a mozzarella", "d": "Ovoce · Čaj, mléčný koktejl, voda", "a": [7, 8, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát s krůtím masem a mozzarella", "a": [7, 10]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-13": {
      zs: [
          {"c": "polevka", "n": "Hovězí vývar s pohankou", "d": "", "a": [9]},
          {"c": "obed", "n": "Hovězí na česneku", "d": "Bramborový knedlík, špenát · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Hovězí na česneku", "a": []}, {"l": "Příloha", "n": "Bramborový knedlík, špenát", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninový salát s kuskusem", "d": "Ovocný čaj, mléko, ochucená voda", "a": [1, 7, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát s kuskusem", "a": [1, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-14": {
      zs: [
          {"c": "polevka", "n": "Luštěninová", "d": "", "a": [7]},
          {"c": "obed", "n": "Špagety pomodoro s čerstvou bazalkou", "d": "Ovoce · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Špagety pomodoro s čerstvou bazalkou", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [7]}]},
          {"c": "obed2", "n": "Kuře ala bažant", "d": "Rýže · Ovoce · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Kuře ala bažant", "a": [1]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-15": {
      zs: [
          {"c": "polevka", "n": "Rajská s těstovinou", "d": "", "a": [1, 7]},
          {"c": "obed", "n": "Trhané vepřové maso, kukuřičný klas- zeleninový salátek", "d": "Jogurt s musli (cereálie – čokoláda – kokos) · Čaj, mléko", "a": [1, 6, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Trhané vepřové maso, kukuřičný klas- zeleninový salátek", "a": [1, 6, 9, 10]}, {"l": "Doplněk", "n": "Jogurt s musli (cereálie – čokoláda – kokos)", "a": [1, 7]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Vaječná omelata s hráškem", "d": "Brambory máslem maštěné · Jogurt s musli (cereálie – čokoláda – kokos) · Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Vaječná omelata s hráškem", "a": [3]}, {"l": "Příloha", "n": "Brambory máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Jogurt s musli (cereálie – čokoláda – kokos)", "a": [1, 7]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-16": {
      zs: [
          {"c": "polevka", "n": "Z vaječné jíšky se zeleninou", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Vepřové maso na mrkvi", "d": "Brambory · Čaj, kakao, ochucená voda", "a": [7], "p": [{"l": "Jídlo", "n": "Vepřové maso na mrkvi", "a": []}, {"l": "Příloha", "n": "Brambory", "a": []}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Rýžové nudle se zeleninou", "d": "Čaj, kakao, ochucená voda", "a": [1, 4, 6, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Rýžové nudle se zeleninou", "a": [1, 4, 6, 9, 10]}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-19": {
      zs: [
          {"c": "polevka", "n": "Zeleninová se sýrem. kapáním", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Mexické chillicon carne", "d": "Rýže · Ovoce · Čaj, mléčný koktejl, voda", "a": [7, 8, 10], "p": [{"l": "Jídlo", "n": "Mexické chillicon carne", "a": [10]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]},
          {"c": "obed2", "n": "Zapečené těstoviny se zelím a slaninou", "d": "Ovoce · Čaj, mléčný koktejl, voda", "a": [1, 3, 7, 8], "p": [{"l": "Jídlo", "n": "Zapečené těstoviny se zelím a slaninou", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-20": {
      zs: [
          {"c": "polevka", "n": "Čočková", "d": "", "a": [7]},
          {"c": "obed", "n": "Pečené kuře na citronovém másle se zeleninou (brambory, mrkev, batáty)", "d": "Salát coleslaw · Ovocný čaj, mléko, ochucená voda", "a": [3, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Pečené kuře na citronovém másle se zeleninou (brambory, mrkev, batáty)", "a": [7]}, {"l": "Doplněk", "n": "Salát coleslaw", "a": [3, 7, 9, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninový salát se slunečničovými semínky", "d": "Salát coleslaw · Ovocný čaj, mléko, ochucená voda", "a": [3, 5, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Zeleninový salát se slunečničovými semínky", "a": [5, 10]}, {"l": "Doplněk", "n": "Salát coleslaw", "a": [3, 7, 9, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-21": {
      zs: [
          {"c": "polevka", "n": "Vývar s játrovými knedlíčky", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Dýňové špagety s pestem", "d": "Ovoce · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Dýňové špagety s pestem", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]},
          {"c": "obed2", "n": "Tuňákový wrap", "d": "Ovoce · Ovocný čaj, bílá káva", "a": [1, 4, 7], "p": [{"l": "Jídlo", "n": "Tuňákový wrap", "a": [1, 4, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-22": {
      zs: [
          {"c": "polevka", "n": "Brokolicová", "d": "", "a": [7]},
          {"c": "obed", "n": "Vepřové na kmíně", "d": "Rýže · Zelenina – dresink · Ovocný čaj, mléko", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Vepřové na kmíně", "a": [1]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]},
          {"c": "obed2", "n": "Zeleninové placičky", "d": "Brambory máslem maštěné · Zelenina – dresink · Ovocný čaj, mléko", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Zeleninové placičky", "a": [1, 3, 7]}, {"l": "Příloha", "n": "Brambory máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Zelenina – dresink", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-23": {
      zs: [
          {"c": "polevka", "n": "Selská s kroupami", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "n": "Filet sumečka", "d": "Bramborová kaše máslem maštěné · Ovoce · Ovocný čaj, mléčný koktejl", "a": [4, 7, 8], "p": [{"l": "Jídlo", "n": "Filet sumečka", "a": [4]}, {"l": "Příloha", "n": "Bramborová kaše máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]},
          {"c": "obed2", "n": "Krupicová kaše s kakaem", "d": "Ovoce · Ovocný čaj, mléčný koktejl", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Krupicová kaše s kakaem", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-26": {
      zs: [
          {"c": "polevka", "n": "Slepičí s kapáním", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "n": "Krůtí nudličky na zelenině (paprika, pórek)", "d": "Rýže · Ovoce · Čaj, mléko, ochucená voda", "a": [1, 6, 7, 10], "p": [{"l": "Jídlo", "n": "Krůtí nudličky na zelenině (paprika, pórek)", "a": [1, 6, 10]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "n": "Perlový kuskus se zeleninou a sýrem", "d": "Ovoce · Čaj, mléko, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Perlový kuskus se zeleninou a sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-27": {
      zs: [
          {"c": "polevka", "n": "Mrkvová s dýní", "d": "", "a": [1, 7]},
          {"c": "obed", "n": "Holandský řízek", "d": "Bramborová kaše máslem maštěné – okurka · Jablečný koláč · Ovocný čaj, mléčný koktejl", "a": [1, 3, 7, 8], "p": [{"l": "Jídlo", "n": "Holandský řízek", "a": []}, {"l": "Příloha", "n": "Bramborová kaše máslem maštěné – okurka", "a": [7]}, {"l": "Doplněk", "n": "Jablečný koláč", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]},
          {"c": "obed2", "n": "Těstovinový salát se šunkou a vejcem", "d": "Jablečný koláč · Ovocný čaj, mléčný koktejl", "a": [1, 3, 7, 8], "p": [{"l": "Jídlo", "n": "Těstovinový salát se šunkou a vejcem", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Jablečný koláč", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-28": {
      zs: [
          {"c": "polevka", "n": "Státní svátek", "d": "", "a": []}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-10-29": {
      zs: [
          {"c": "polevka", "n": "Podzimní prázdniny", "d": "", "a": []}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-02": {
      zs: [
          {"c": "polevka", "n": "Cizrnová s rajčaty", "d": "", "a": [9]},
          {"c": "obed", "m": 1, "n": "Bulgurové rizoto se zeleninou sypané sýrem", "d": "Červená řepa, míchaný kompot · Čaj, mléčný koktejl", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Bulgurové rizoto se zeleninou sypané sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Červená řepa, míchaný kompot", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-03": {
      zs: [
          {"c": "polevka", "n": "Hovězí vývar se šunkovým svítkem", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "m": 1, "n": "Hovězí maso s rajskou omáčkou", "d": "Celozrné těstoviny · Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Hovězí maso s rajskou omáčkou", "a": [1]}, {"l": "Příloha", "n": "Celozrné těstoviny", "a": [1]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Zapečené špecle s brokolicí a sýrem", "d": "Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Zapečené špecle s brokolicí a sýrem", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-04": {
      zs: [
          {"c": "polevka", "n": "Vločková", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Ryba HOKI s citronovo-máslovou omáčkou", "d": "Brambory máslem maštěné, sladká kukuřice · Čaj, bílá káva, ochucená voda", "a": [1, 3, 4, 7], "p": [{"l": "Jídlo", "n": "Ryba HOKI s citronovo-máslovou omáčkou", "a": [1, 3, 4, 7]}, {"l": "Příloha", "n": "Brambory máslem maštěné, sladká kukuřice", "a": [7]}, {"l": "Nápoj", "n": "Čaj, bílá káva, ochucená voda", "a": [1, 7]}]},
          {"c": "obed2", "m": 2, "n": "Kuskus na sladko", "d": "Čaj, bílá káva, ochucená voda", "a": [1, 3, 7, 8], "p": [{"l": "Jídlo", "n": "Kuskus na sladko", "a": [1, 3, 7, 8]}, {"l": "Nápoj", "n": "Čaj, bílá káva, ochucená voda", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-05": {
      zs: [
          {"c": "polevka", "n": "Cibulová se sýrem", "d": "", "a": [1, 7]},
          {"c": "obed", "m": 1, "n": "Vepřová panenka se žampiony", "d": "Rýže · Ovoce · Čaj, mléko", "a": [7], "p": [{"l": "Jídlo", "n": "Vepřová panenka se žampiony", "a": [7]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Šopský salát", "d": "Slunečnicový rohlík · Ovoce · Čaj, mléko", "a": [1, 3, 7, 8], "p": [{"l": "Jídlo", "n": "Šopský salát", "a": []}, {"l": "Příloha", "n": "Slunečnicový rohlík", "a": [1, 3, 7, 8]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-06": {
      zs: [
          {"c": "polevka", "n": "Kuřecí s masem a nudlemi", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Lasagne s mletým masem", "d": "Čaj, kakao, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Lasagne s mletým masem", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Bulgurový salát se sýrem feta", "d": "Čaj, kakao, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Bulgurový salát se sýrem feta", "a": [1, 7]}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-09": {
      zs: [
          {"c": "polevka", "n": "Zeleninový vývar s krupicí", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Kuřecí prsa tikka masala", "d": "Rýže · Ovoce · Čaj, mléčný koktejl, voda", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Kuřecí prsa tikka masala", "a": [1, 7]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Brokolicové placičky s červenou čočkou", "d": "Brambory máslem maštěné, dip · Ovoce · Čaj, mléčný koktejl, voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Brokolicové placičky s červenou čočkou", "a": [1, 3]}, {"l": "Příloha", "n": "Brambory máslem maštěné, dip", "a": [7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-10": {
      zs: [
          {"c": "polevka", "n": "Zelňačka", "d": "", "a": [1, 7]},
          {"c": "obed", "m": 1, "n": "Těstoviny se sýrovou omáčkou", "d": "Ovoce · Čaj, kakao, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Těstoviny se sýrovou omáčkou", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Zeleninový salát s krůtím masem – dresink", "d": "Ovoce · Čaj, kakao, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Zeleninový salát s krůtím masem – dresink", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-11": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s luštěninovými trhánky", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Pečená kachní prsa", "d": "Brambor. knedlík, červené zelí · Ovocný čaj, mléko", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Pečená kachní prsa", "a": []}, {"l": "Příloha", "n": "Brambor. knedlík, červené zelí", "a": [1]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Zapečené brambory s nivou a porkem", "d": "Ovocný čaj, mléko", "a": [3, 7], "p": [{"l": "Jídlo", "n": "Zapečené brambory s nivou a porkem", "a": [3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-12": {
      zs: [
          {"c": "polevka", "n": "Drůbeží vývar s noky", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "m": 1, "n": "Fazolový guláš", "d": "Kváskový chléb · Ovoce · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Fazolový guláš", "a": []}, {"l": "Příloha", "n": "Kváskový chléb", "a": [1]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]},
          {"c": "obed2", "m": 2, "n": "Obalovaná treska", "d": "Bramborová kaše máslem maštěné · Ovoce · Ovocný čaj, bílá káva", "a": [1, 3, 4, 7], "p": [{"l": "Jídlo", "n": "Obalovaná treska", "a": [1, 3, 4, 7]}, {"l": "Příloha", "n": "Bramborová kaše máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-13": {
      zs: [
          {"c": "polevka", "n": "Květáková s vejci", "d": "", "a": [1, 3, 7]},
          {"c": "obed", "m": 1, "n": "Vepřový řízek smažený", "d": "Bramborový salát – brambory · Čaj, mléko", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Vepřový řízek smažený", "a": [1, 3, 7]}, {"l": "Příloha", "n": "Bramborový salát – brambory", "a": [3, 7, 10]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Cuketovo -houbové rizoto", "d": "Čaj, mléko", "a": [7], "p": [{"l": "Jídlo", "n": "Cuketovo -houbové rizoto", "a": [7]}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-18": {
      zs: [
          {"c": "polevka", "n": "Zeleninová se sýrem, svítkem", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "m": 1, "n": "Čočka na kyselo párek, kyselá okurka", "d": "Čaj, mléčný koktejl, voda", "a": [1, 7, 8, 9], "p": [{"l": "Jídlo", "n": "Čočka na kyselo párek, kyselá okurka", "a": [1, 9]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-19": {
      zs: [
          {"c": "polevka", "n": "Česneková s bramborem", "d": "", "a": [7]},
          {"c": "obed", "m": 1, "n": "Vepřové ragu na kořenové zelenině a pórku", "d": "Barevné těstoviny · Ovoce · Ovocný čaj, bílá káva", "a": [1, 7, 9], "p": [{"l": "Jídlo", "n": "Vepřové ragu na kořenové zelenině a pórku", "a": [1, 9]}, {"l": "Příloha", "n": "Barevné těstoviny", "a": [1]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]},
          {"c": "obed2", "m": 2, "n": "Bramborové noky s rajčatovou omáčkou", "d": "Ovoce · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Bramborové noky s rajčatovou omáčkou", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-20": {
      zs: [
          {"c": "polevka", "n": "Rybí", "d": "", "a": [1, 4, 7, 9]},
          {"c": "obed", "m": 1, "n": "Trhané vepřové maso", "d": "Štouchané brambory, ledový salátek · Čaj, kakao, ochucená voda", "a": [1, 6, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Trhané vepřové maso", "a": [1, 6, 9, 10]}, {"l": "Příloha", "n": "Štouchané brambory, ledový salátek", "a": []}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Špecle se zeleninou a houbami", "d": "Čaj, kakao, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Špecle se zeleninou a houbami", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-23": {
      zs: [
          {"c": "polevka", "n": "Luštěninová", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Bramborové šišky s mákem, strouhankou", "d": "Ovoce, červená řepa · Ovocný čaj, mléčný koktejl", "a": [1, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Bramborové šišky s mákem, strouhankou", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce, červená řepa", "a": [10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Francouzké brambory s uz. masem", "d": "Ovoce, červená řepa · Ovocný čaj, mléčný koktejl", "a": [3, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Francouzké brambory s uz. masem", "a": [3, 7]}, {"l": "Doplněk", "n": "Ovoce, červená řepa", "a": [10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-24": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s droždovou rýží", "d": "", "a": [1, 3, 9]},
          {"c": "obed", "m": 1, "n": "Kuřecí maso po čínsku", "d": "Rýže · Ovocný čaj, mléko, ochucená voda", "a": [1, 6, 7, 9], "p": [{"l": "Jídlo", "n": "Kuřecí maso po čínsku", "a": [1, 6, 9]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Kuskus se zeleninou sypané sýrem", "d": "Ovocný čaj, mléko, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Kuskus se zeleninou sypané sýrem", "a": [1, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-25": {
      zs: [
          {"c": "polevka", "n": "Porková", "d": "", "a": [3, 7]},
          {"c": "obed", "m": 1, "n": "Obalovaný hejk", "d": "Bramborová kaše máslem maštěné · Zelný salát s mrkví, míchaný kompot · Čaj, bílá káva, ochucená voda", "a": [1, 3, 4, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Obalovaný hejk", "a": [1, 3, 4, 7]}, {"l": "Příloha", "n": "Bramborová kaše máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Zelný salát s mrkví, míchaný kompot", "a": [9, 10]}, {"l": "Nápoj", "n": "Čaj, bílá káva, ochucená voda", "a": [1, 7]}]},
          {"c": "obed2", "m": 2, "n": "Kuřecí játra na cibulce", "d": "Rýže · Zelný salát s mrkví, míchaný kompot · Čaj, bílá káva, ochucená voda", "a": [1, 7, 9, 10], "p": [{"l": "Jídlo", "n": "Kuřecí játra na cibulce", "a": []}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Zelný salát s mrkví, míchaný kompot", "a": [9, 10]}, {"l": "Nápoj", "n": "Čaj, bílá káva, ochucená voda", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-26": {
      zs: [
          {"c": "polevka", "n": "Hovězí vývar s těstovinou", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Hamburská vepřová kýta na smetaně", "d": "Houskové knedlíky · Ovocný čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Hamburská vepřová kýta na smetaně", "a": [1, 7]}, {"l": "Příloha", "n": "Houskové knedlíky", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Těstovinový salát se sýrem a zeleninou, dresink", "d": "Ovocný čaj, mléko", "a": [1, 7, 10], "p": [{"l": "Jídlo", "n": "Těstovinový salát se sýrem a zeleninou, dresink", "a": [1, 7, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-27": {
      zs: [
          {"c": "polevka", "n": "Bramborová s houbama", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Těstoviny pomodoro", "d": "Ovoce · Čaj, kakao, ochucená voda", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Těstoviny pomodoro", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Kuřecí paličky na medu", "d": "Štouchané brambory · Ovoce · Čaj, kakao, ochucená voda", "a": [1, 7, 10], "p": [{"l": "Jídlo", "n": "Kuřecí paličky na medu", "a": [1, 10]}, {"l": "Příloha", "n": "Štouchané brambory", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, kakao, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-11-30": {
      zs: [
          {"c": "polevka", "n": "Krémová polévka s mrkví, zázvorem a kokosovým mlékem", "d": "", "a": [1, 7]},
          {"c": "obed", "m": 1, "n": "Pečené kuře na másle", "d": "Brambory máslem maštěné · Salát coleslaw · Čaj, mléčný koktejl, voda", "a": [3, 7, 8, 9], "p": [{"l": "Jídlo", "n": "Pečené kuře na másle", "a": [7]}, {"l": "Příloha", "n": "Brambory máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Salát coleslaw", "a": [3, 7, 9]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Bulgur se zeleninou sypané sýrem", "d": "Salát coleslaw · Čaj, mléčný koktejl, voda", "a": [1, 3, 7, 8, 9, 10], "p": [{"l": "Jídlo", "n": "Bulgur se zeleninou sypané sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Salát coleslaw", "a": [3, 7, 9, 10]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-01": {
      zs: [
          {"c": "polevka", "n": "Kmínová s vejci", "d": "", "a": [3, 7, 9]},
          {"c": "obed", "m": 1, "n": "Špecle se špenátem a kuřecím masem", "d": "Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Špecle se špenátem a kuřecím masem", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": [3]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Bramborák na plech, zelí", "d": "Ovoce · Ovocný čaj, mléko, ochucená voda", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Bramborák na plech, zelí", "a": [1, 3, 7, 10]}, {"l": "Doplněk", "n": "Ovoce", "a": [3]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-02": {
      zs: [
          {"c": "polevka", "n": "Vločková", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Špagety po boloňsku s vepřovým masem, sýr", "d": "Ovoce · Čaj, mléko", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Špagety po boloňsku s vepřovým masem, sýr", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Zapečená brokolice s mrkví a bramborem", "d": "Ovoce · Čaj, mléko", "a": [3, 7], "p": [{"l": "Jídlo", "n": "Zapečená brokolice s mrkví a bramborem", "a": [3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-03": {
      zs: [
          {"c": "polevka", "n": "Slepičí s těstovinou", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Knedlíky špekové", "d": "Ster. zelí · Jogurt s musli (cereálie – ovoce) · Ovocný čaj, kakao", "a": [1, 3, 7, 10], "p": [{"l": "Jídlo", "n": "Knedlíky špekové", "a": [1, 3, 7]}, {"l": "Příloha", "n": "Ster. zelí", "a": [10]}, {"l": "Doplněk", "n": "Jogurt s musli (cereálie – ovoce)", "a": [1, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, kakao", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Koprová omáčka, vařené vejce", "d": "Brambory · Jogurt s musli (cereálie – ovoce) · Ovocný čaj, kakao", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Koprová omáčka, vařené vejce", "a": [1, 3, 7]}, {"l": "Příloha", "n": "Brambory", "a": []}, {"l": "Doplněk", "n": "Jogurt s musli (cereálie – ovoce)", "a": [1, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, kakao", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-04": {
      zs: [
          {"c": "polevka", "n": "Luštěninová", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Kuře kung pao", "d": "Rýže · Čaj, mléčný koktejl, voda", "a": [6, 7, 8], "p": [{"l": "Jídlo", "n": "Kuře kung pao", "a": [6, 8]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Těstovinový salát (špenát, sýr feta, rajčata, olivy)", "d": "Čaj, mléčný koktejl, voda", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Těstovinový salát (špenát, sýr feta, rajčata, olivy)", "a": [1, 7]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-07": {
      zs: [
          {"c": "polevka", "n": "Cizrnová s rajčaty", "d": "", "a": [9]},
          {"c": "obed", "m": 1, "n": "Vepřové ražniči na plechu", "d": "Brambory · Ovoce – zelenina, dresink · Ovocný čaj, mléčný koktejl", "a": [3, 7, 8], "p": [{"l": "Jídlo", "n": "Vepřové ražniči na plechu", "a": []}, {"l": "Příloha", "n": "Brambory", "a": []}, {"l": "Doplněk", "n": "Ovoce – zelenina, dresink", "a": [3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Těstovinový salát s tuňákem, zeleninou a vejcem", "d": "Ovoce – zelenina, dresink · Ovocný čaj, mléčný koktejl", "a": [1, 3, 4, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Těstovinový salát s tuňákem, zeleninou a vejcem", "a": [1, 3, 4, 7, 10]}, {"l": "Doplněk", "n": "Ovoce – zelenina, dresink", "a": [3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-08": {
      zs: [
          {"c": "polevka", "n": "Hovězí vývar s těstovinou", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Hovězí na slanině", "d": "Hrášková rýže · Ovoce – zelenina, dresink · Čaj, mléko, ochucená voda", "a": [3, 7], "p": [{"l": "Jídlo", "n": "Hovězí na slanině", "a": []}, {"l": "Příloha", "n": "Hrášková rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce – zelenina, dresink", "a": [3, 7]}, {"l": "Nápoj", "n": "Čaj, mléko, ochucená voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Perlový kuskus se zeleninou a sýrem", "d": "Ovoce – zelenina, dresink · Čaj, mléko, ochucená voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Perlový kuskus se zeleninou a sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce – zelenina, dresink", "a": [3, 7]}, {"l": "Nápoj", "n": "Čaj, mléko, ochucená voda", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-09": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s pohankou", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Přírodní ryba", "d": "Bramborová kaše máslem maštěné · Míchaný kompot · Čaj, bílá káva", "a": [1, 4, 7], "p": [{"l": "Jídlo", "n": "Přírodní ryba", "a": [4]}, {"l": "Příloha", "n": "Bramborová kaše máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Míchaný kompot", "a": []}, {"l": "Nápoj", "n": "Čaj, bílá káva", "a": [1, 7]}]},
          {"c": "obed2", "m": 2, "n": "Těstoviny s bazalkovým pestem, sýr", "d": "Míchaný kompot · Čaj, bílá káva", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Těstoviny s bazalkovým pestem, sýr", "a": [1, 7, 8]}, {"l": "Doplněk", "n": "Míchaný kompot", "a": []}, {"l": "Nápoj", "n": "Čaj, bílá káva", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-10": {
      zs: [
          {"c": "polevka", "n": "Selská", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Mexické chillicon carne", "d": "Rýže · Ovocný čaj, kakao", "a": [7, 10], "p": [{"l": "Jídlo", "n": "Mexické chillicon carne", "a": [10]}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, kakao", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Čínské nudle se zeleninou", "d": "Čaj, kakao", "a": [1, 4, 6, 7, 9], "p": [{"l": "Jídlo", "n": "Čínské nudle se zeleninou", "a": [1, 4, 6, 9]}, {"l": "Nápoj", "n": "Čaj, kakao", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-11": {
      zs: [
          {"c": "polevka", "n": "Špenátová s krutony", "d": "", "a": [1, 7]},
          {"c": "obed", "m": 1, "n": "Sekaná pečeně s hrachovou bílkovinou", "d": "Brambory s pažitkou · Okurka · Ovocný čaj, mléčný koktej", "a": [1, 3, 7, 8], "p": [{"l": "Jídlo", "n": "Sekaná pečeně s hrachovou bílkovinou", "a": [1, 3]}, {"l": "Příloha", "n": "Brambory s pažitkou", "a": [7]}, {"l": "Doplněk", "n": "Okurka", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktej", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Škubánky s mákem", "d": "Ovoce · Ovocný čaj, mléčný koktejl", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Škubánky s mákem", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-14": {
      zs: [
          {"c": "polevka", "n": "Kapustová s bramborem", "d": "", "a": [7]},
          {"c": "obed", "m": 1, "n": "Zapečené těstoviny", "d": "Okurka, červená řepa · Ovocný čaj, mléčný koktejl", "a": [1, 3, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Zapečené těstoviny", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Okurka, červená řepa", "a": [10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Květákový mozeček", "d": "Brambory máslem maštěné · Okurka, červená řepa · Ovocný čaj, mléčný koktejl", "a": [3, 7, 8, 10], "p": [{"l": "Jídlo", "n": "Květákový mozeček", "a": [3]}, {"l": "Příloha", "n": "Brambory máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Okurka, červená řepa", "a": [10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléčný koktejl", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-15": {
      zs: [
          {"c": "polevka", "n": "Luštěninová", "d": "", "a": [9]},
          {"c": "obed", "m": 1, "n": "Žemlovka s jabl. a tvaroh.", "d": "Ovoce · Čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Žemlovka s jabl. a tvaroh.", "a": [1, 3, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Pečené kuře na rajčatech", "d": "Rýže · Ovoce · Čaj, mléko", "a": [7], "p": [{"l": "Jídlo", "n": "Pečené kuře na rajčatech", "a": []}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-16": {
      zs: [
          {"c": "polevka", "n": "Kuřecí vývar s kapáním", "d": "", "a": [1, 3, 7]},
          {"c": "obed", "m": 1, "n": "Vepřové po cikánsku", "d": "Barevné těstoviny · Jogurt s ovocnými kuličkami · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Vepřové po cikánsku", "a": []}, {"l": "Příloha", "n": "Barevné těstoviny", "a": [1]}, {"l": "Doplněk", "n": "Jogurt s ovocnými kuličkami", "a": [7]}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]},
          {"c": "obed2", "m": 2, "n": "Kuskus se špenátem", "d": "Jogurt s ovocnými kuličkami · Ovocný čaj, bílá káva", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Kuskus se špenátem", "a": [1, 7]}, {"l": "Doplněk", "n": "Jogurt s ovocnými kuličkami", "a": [7]}, {"l": "Nápoj", "n": "Ovocný čaj, bílá káva", "a": [1, 7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-17": {
      zs: [
          {"c": "polevka", "n": "Z červené čočky a kari", "d": "", "a": []},
          {"c": "obed", "m": 1, "n": "Rizoto se zeleninou sypané sýrem", "d": "Okurka · Čaj, mléko", "a": [7], "p": [{"l": "Jídlo", "n": "Rizoto se zeleninou sypané sýrem", "a": [7]}, {"l": "Doplněk", "n": "Okurka", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Obalovaná ryba (hejk)", "d": "Brambory máslem maštěné · Okurka · Čaj, mléko", "a": [1, 3, 4, 7], "p": [{"l": "Jídlo", "n": "Obalovaná ryba (hejk)", "a": [1, 3, 4, 7]}, {"l": "Příloha", "n": "Brambory máslem maštěné", "a": [7]}, {"l": "Doplněk", "n": "Okurka", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-18": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s rýžovou zavářkou", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Segedínský guláš", "d": "Houskové knedlíky · Čaj, mléčný koktejl, voda", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Segedínský guláš", "a": [1, 7]}, {"l": "Příloha", "n": "Houskové knedlíky", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Houbové rizoto", "d": "Čaj, mléčný koktejl, voda", "a": [7, 8], "p": [{"l": "Jídlo", "n": "Houbové rizoto", "a": [7]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-21": {
      zs: [
          {"c": "polevka", "n": "Zeleninová s luštěninovými trhánky", "d": "", "a": [7, 9]},
          {"c": "obed", "m": 1, "n": "Kuře na paprice", "d": "Celozrné těstoviny · Ovoce · Čaj, mléčný koktejl, voda", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Kuře na paprice", "a": [7]}, {"l": "Příloha", "n": "Celozrné těstoviny", "a": [1]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-22": {
      zs: [
          {"c": "polevka", "n": "Vývar s krupicovými noky", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "m": 1, "n": "Vařené vejce, čočka tří barev, okurka", "d": "Ovocný čaj, mléko", "a": [3, 7], "p": [{"l": "Jídlo", "n": "Vařené vejce, čočka tří barev, okurka", "a": [3]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2026-12-23": {
      zs: [
          {"c": "polevka", "n": "Vánoční prázdniny", "d": "", "a": []}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2027-01-04": {
      zs: [
          {"c": "polevka", "n": "Hrachová", "d": "", "a": []},
          {"c": "obed", "m": 1, "n": "Těstoviny se sušenými rajčaty – parmezánem a bazalkou", "d": "Ovoce · Čaj, mléčný koktejl, voda", "a": [1, 7, 8], "p": [{"l": "Jídlo", "n": "Těstoviny se sušenými rajčaty – parmezánem a bazalkou", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2027-01-05": {
      zs: [
          {"c": "polevka", "n": "Vývar s kapáním", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "m": 1, "n": "Vepřové na žampionech", "d": "Rýže · Ovocný čaj, mléko", "a": [7], "p": [{"l": "Jídlo", "n": "Vepřové na žampionech", "a": []}, {"l": "Příloha", "n": "Rýže", "a": []}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Zapečené brambory se šunkou a hráškem", "d": "Ovocný čaj, mléko", "a": [3, 7], "p": [{"l": "Jídlo", "n": "Zapečené brambory se šunkou a hráškem", "a": [3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2027-01-06": {
      zs: [
          {"c": "polevka", "n": "Zelňačka", "d": "", "a": [7]},
          {"c": "obed", "m": 1, "n": "Kuřecí prsa na bylinkách", "d": "Smetanové brambory · Zelný salát s mrkví · Čaj, mléčný koktejl, voda", "a": [7, 8, 10], "p": [{"l": "Jídlo", "n": "Kuřecí prsa na bylinkách", "a": []}, {"l": "Příloha", "n": "Smetanové brambory", "a": [7]}, {"l": "Doplněk", "n": "Zelný salát s mrkví", "a": [10]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]},
          {"c": "obed2", "m": 2, "n": "Bulgur se zeleninou sypané sýrem", "d": "Okurka, zelný salát s mrkví · Čaj, mléčný koktejl, voda", "a": [1, 7, 8, 9, 10], "p": [{"l": "Jídlo", "n": "Bulgur se zeleninou sypané sýrem", "a": [1, 7]}, {"l": "Doplněk", "n": "Okurka, zelný salát s mrkví", "a": [9, 10]}, {"l": "Nápoj", "n": "Čaj, mléčný koktejl, voda", "a": [7, 8]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2027-01-07": {
      zs: [
          {"c": "polevka", "n": "Hovězí vývar s játrovou rýží", "d": "", "a": [1, 3, 7, 9]},
          {"c": "obed", "m": 1, "n": "Krupicová kaše s kakaem", "d": "Ovoce · Čaj, mléko", "a": [1, 7], "p": [{"l": "Jídlo", "n": "Krupicová kaše s kakaem", "a": [1, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Těstovinový salát s tuňákem, zeleninou a vejcem", "d": "Ovoce · Čaj, mléko", "a": [1, 3, 4, 7], "p": [{"l": "Jídlo", "n": "Těstovinový salát s tuňákem, zeleninou a vejcem", "a": [1, 3, 4, 7]}, {"l": "Doplněk", "n": "Ovoce", "a": []}, {"l": "Nápoj", "n": "Čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    },
    "2027-01-08": {
      zs: [
          {"c": "polevka", "n": "Vločková se zeleninou", "d": "", "a": [1, 7, 9]},
          {"c": "obed", "m": 1, "n": "Vepřové výpečky", "d": "Bramborový knedlík, čer. zelí · Ovocný čaj, mléko", "a": [1, 7, 10], "p": [{"l": "Jídlo", "n": "Vepřové výpečky", "a": []}, {"l": "Příloha", "n": "Bramborový knedlík, čer. zelí", "a": [1, 10]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]},
          {"c": "obed2", "m": 2, "n": "Špenátové lasagne", "d": "Ovocný čaj, mléko", "a": [1, 3, 7], "p": [{"l": "Jídlo", "n": "Špenátové lasagne", "a": [1, 3, 7]}, {"l": "Nápoj", "n": "Ovocný čaj, mléko", "a": [7]}]}
        ],
      vydej: {
        zs: "11:30–13:45"
      }
    }
  }
};
