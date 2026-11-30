/* Lingap Lipa – shared data, workflow and UI helpers (same code in all four portals) */
(function () {
  "use strict";
  var LL = (window.LL = {});
  var KEY = "lingapLipa.data.v1";

  /* ---------- reference data ---------- */
  /* Lipa City's 72 barangays with 2020 census population (used only to scale sample quantities) */
  var BRGY_POP = [
    ["Adya", 2098],
    ["Anilao", 4284],
    ["Anilao-Labac", 3910],
    ["Antipolo del Norte", 6078],
    ["Antipolo del Sur", 7448],
    ["Bagong Pook", 7081],
    ["Balintawak", 19278],
    ["Banaybanay", 12971],
    ["Barangay 12", 1669],
    ["Bolbok", 8836],
    ["Bugtong na Pulo", 7678],
    ["Bulacnin", 7369],
    ["Bulaklakan", 1604],
    ["Calamias", 1651],
    ["Cumba", 3780],
    ["Dagatan", 6840],
    ["Duhatan", 2579],
    ["Halang", 2267],
    ["Inosloban", 14904],
    ["Kayumanggi", 7750],
    ["Latag", 9364],
    ["Lodlod", 10006],
    ["Lumbang", 4688],
    ["Mabini", 5766],
    ["Malagonlong", 2667],
    ["Malitlit", 2526],
    ["Marawoy", 18794],
    ["Mataas na Lupa", 4510],
    ["Munting Pulo", 4853],
    ["Pagolingin Bata", 1236],
    ["Pagolingin East", 2178],
    ["Pagolingin West", 2082],
    ["Pangao", 6568],
    ["Pinagkawitan", 8089],
    ["Pinagtongulan", 3803],
    ["Plaridel", 5402],
    ["Poblacion Barangay 1", 3512],
    ["Poblacion Barangay 2", 3159],
    ["Poblacion Barangay 3", 1661],
    ["Poblacion Barangay 4", 508],
    ["Poblacion Barangay 5", 550],
    ["Poblacion Barangay 6", 558],
    ["Poblacion Barangay 7", 4605],
    ["Poblacion Barangay 8", 416],
    ["Poblacion Barangay 9", 529],
    ["Poblacion Barangay 9-A", 578],
    ["Poblacion Barangay 10", 2996],
    ["Poblacion Barangay 11", 379],
    ["Pusil", 2181],
    ["Quezon", 1909],
    ["Rizal", 3441],
    ["Sabang", 22153],
    ["Sampaguita", 9327],
    ["San Benito", 4507],
    ["San Carlos", 7759],
    ["San Celestino", 2319],
    ["San Francisco", 3109],
    ["San Guillermo", 1750],
    ["San Jose", 6851],
    ["San Lucas", 4233],
    ["San Salvador", 4384],
    ["San Sebastian", 3647],
    ["Santo Niño", 3343],
    ["Santo Toribio", 3600],
    ["Sapac", 6361],
    ["Sico", 5206],
    ["Talisay", 5239],
    ["Tambo", 12572],
    ["Tangob", 3101],
    ["Tanguay", 4890],
    ["Tibig", 5314],
    ["Tipacan", 3677],
  ];
  var BARANGAYS = BRGY_POP.map(function (b) {
    return b[0];
  });
  var HOME = "Marawoy";
  /* Puroks of the barangay portal – edit this list to match the actual puroks */
  var PUROKS = ["Purok 1", "Purok 2", "Purok 3", "Purok 4", "Purok 5", "Purok 6", "Purok 7"];
  /* Medicines commonly requested at barangay health centers: [name, strength, form, typical monthly base] */
  var MEDLIST = [
    ["Paracetamol", "500 mg", "Tablet", 230],
    ["Paracetamol", "250 mg/5 mL", "Syrup", 60],
    ["Amoxicillin", "500 mg", "Capsule", 105],
    ["Amoxicillin", "250 mg/5 mL", "Suspension", 40],
    ["Losartan", "50 mg", "Tablet", 135],
    ["Amlodipine", "5 mg", "Tablet", 115],
    ["Metoprolol", "50 mg", "Tablet", 40],
    ["Metformin", "500 mg", "Tablet", 100],
    ["Gliclazide", "30 mg", "Tablet", 40],
    ["Simvastatin", "20 mg", "Tablet", 50],
    ["Salbutamol", "2 mg", "Tablet", 55],
    ["Salbutamol", "1 mg/mL", "Nebule", 30],
    ["Cetirizine", "10 mg", "Tablet", 75],
    ["Lagundi", "600 mg", "Tablet", 70],
    ["Carbocisteine", "500 mg", "Capsule", 45],
    ["Mefenamic Acid", "500 mg", "Capsule", 35],
    ["Oral Rehydration Salts", "20.5 g", "Sachet", 45],
    ["Ferrous Sulfate + Folic Acid", "60 mg/400 mcg", "Tablet", 55],
    ["Ascorbic Acid", "500 mg", "Tablet", 80],
  ];
  var MONTHS = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"];
  var PERIOD = "2026-11";
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONL = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  /* ---------- utilities ---------- */
  function $(s, r) {
    return (r || document).querySelector(s);
  }
  function $$(s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function num(n) {
    return Number(n || 0).toLocaleString("en-US");
  }
  function sum(a, f) {
    return a.reduce(function (t, x) {
      return t + (f ? f(x) : x);
    }, 0);
  }
  function pad(n, w) {
    n = String(n);
    while (n.length < w) n = "0" + n;
    return n;
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1, 2) + "-" + pad(d.getDate(), 2);
  }
  function parts(iso) {
    var p = String(iso).split("-");
    return { y: +p[0], m: +p[1] - 1, d: +p[2] };
  }
  function dShort(iso) {
    if (!iso) return "–";
    var p = parts(iso);
    return MON[p.m] + " " + p.d;
  }
  function dLong(iso) {
    if (!iso) return "–";
    var p = parts(iso);
    return MON[p.m] + " " + p.d + ", " + p.y;
  }
  function when(iso) {
    var t = today();
    if (iso === t) return "Today";
    var y = new Date();
    y.setDate(y.getDate() - 1);
    var ys = y.getFullYear() + "-" + pad(y.getMonth() + 1, 2) + "-" + pad(y.getDate(), 2);
    return iso === ys ? "Yesterday" : dShort(iso);
  }
  function monthName(m) {
    var p = m.split("-");
    return MONL[+p[1] - 1] + " " + p[0];
  }
  function monthShort(m) {
    return MON[+m.split("-")[1] - 1];
  }
  function age(iso) {
    var p = parts(iso),
      n = new Date();
    var a = n.getFullYear() - p.y;
    if (n.getMonth() < p.m || (n.getMonth() === p.m && n.getDate() < p.d)) a--;
    return a;
  }
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) / 4294967295;
  }

  /* ---------- sample demand model (used for barangays without resident-level records) ---------- */
  var MF = [0.72, 0.76, 0.82, 0.88, 0.93, 1];
  function baseNeed(b, mi, monthIdx) {
    var pop = 5000;
    for (var i = 0; i < BRGY_POP.length; i++) if (BRGY_POP[i][0] === b) pop = BRGY_POP[i][1];
    var size = 0.45 + Math.sqrt(pop / 20000);
    var f = MF[monthIdx];
    if (mi === 10 || mi === 11) {
      if (monthIdx < 5) f = f * 0.68;
    }
    var q =
      MEDLIST[mi][3] *
      0.3 *
      size *
      f *
      (0.82 + hash(b + "|" + mi) * 0.36) *
      (0.96 + hash(b + "|" + mi + "|" + monthIdx) * 0.08);
    return Math.max(5, Math.round(q / 5) * 5);
  }
  /* which medicines a barangay asks for in its monthly requirement */
  function brgyMeds(b) {
    var out = [];
    for (var i = 0; i < MEDLIST.length; i++) {
      if (i === 0 || i === 2 || i === 4 || i === 5 || hash(b + "?" + i) < 0.55) out.push(i);
    }
    return out;
  }

  /* ---------- seed ---------- */
  function seed() {
    var S = { v: 3, seq: { req: 233, sub: 1, en: 42, res: 34, med: 1, note: 1, rep: 1 } };
    S.meds = MEDLIST.map(function (m, i) {
      return { id: "M" + pad(i + 1, 2), name: m[0], strength: m[1], form: m[2] };
    });

    /* residents of Brgy. Marawoy: first, middle, last, sex, birth, purok, street, household, condition, maintenance med, allergy, blood */
    var R = [
      [
        "Maria",
        "Lopez",
        "Dela Cruz",
        "Female",
        "1972-03-04",
        1,
        "12 Rizal St.",
        "HH-112",
        "Hypertension",
        "M05",
        "Penicillin",
        "O+",
      ],
      [
        "Jose",
        "Reyes",
        "Santos",
        "Male",
        "1965-03-04",
        2,
        "8 Mabini St.",
        "HH-087",
        "Type 2 diabetes",
        "M08",
        "None",
        "A+",
      ],
      [
        "Elena",
        "Perez",
        "Garcia",
        "Female",
        "1980-07-21",
        1,
        "23 Rizal St.",
        "HH-045",
        "Hypertension",
        "M06",
        "None",
        "B+",
      ],
      [
        "Pedro",
        "Aquino",
        "Ramos",
        "Male",
        "1958-11-02",
        3,
        "5 Sampaguita St.",
        "HH-063",
        "Cough and colds",
        "M14",
        "None",
        "O+",
      ],
      [
        "Ana",
        "Mercado",
        "Bautista",
        "Female",
        "1990-01-15",
        4,
        "31 Ilang-Ilang St.",
        "HH-091",
        "Anemia (prenatal)",
        "M18",
        "None",
        "AB+",
      ],
      [
        "Roberto",
        "Castillo",
        "Mendoza",
        "Male",
        "1969-05-30",
        5,
        "17 Acacia St.",
        "HH-104",
        "Hypertension",
        "M05",
        "None",
        "O+",
      ],
      [
        "Liza",
        "Navarro",
        "Torres",
        "Female",
        "1995-09-12",
        6,
        "2 Narra St.",
        "HH-120",
        "Asthma",
        "M11",
        "Aspirin",
        "A+",
      ],
      [
        "Carmelo",
        "Diaz",
        "Villanueva",
        "Male",
        "1953-02-18",
        7,
        "44 Molave St.",
        "HH-133",
        "High cholesterol",
        "M10",
        "None",
        "B+",
      ],
      [
        "Rosario",
        "Gomez",
        "Aguilar",
        "Female",
        "1961-06-25",
        1,
        "27 Rizal St.",
        "HH-112B",
        "Type 2 diabetes",
        "M08",
        "Sulfa drugs",
        "O+",
      ],
      [
        "Danilo",
        "Flores",
        "Marasigan",
        "Male",
        "1977-12-08",
        2,
        "11 Mabini St.",
        "HH-088",
        "Hypertension",
        "M06",
        "None",
        "A+",
      ],
      [
        "Teresita",
        "Luna",
        "Katigbak",
        "Female",
        "1949-04-14",
        3,
        "9 Sampaguita St.",
        "HH-064",
        "Hypertension",
        "M05",
        "None",
        "O+",
      ],
      [
        "Michael",
        "Ortiz",
        "Hernandez",
        "Male",
        "2001-08-03",
        4,
        "35 Ilang-Ilang St.",
        "HH-092",
        "Allergic rhinitis",
        "M13",
        "None",
        "B+",
      ],
      [
        "Jocelyn",
        "Ramos",
        "Macalintal",
        "Female",
        "1986-10-19",
        5,
        "19 Acacia St.",
        "HH-105",
        "Fever",
        "M01",
        "None",
        "O+",
      ],
      [
        "Arnel",
        "Cruz",
        "Dimaculangan",
        "Male",
        "1973-03-27",
        6,
        "6 Narra St.",
        "HH-121",
        "Asthma",
        "M12",
        "None",
        "A+",
      ],
      [
        "Marites",
        "Santos",
        "Lacorte",
        "Female",
        "1992-05-05",
        7,
        "48 Molave St.",
        "HH-134",
        "Anemia (prenatal)",
        "M18",
        "None",
        "O+",
      ],
      [
        "Ernesto",
        "Manalo",
        "Silva",
        "Male",
        "1956-09-09",
        1,
        "30 Rizal St.",
        "HH-046",
        "Type 2 diabetes",
        "M09",
        "None",
        "AB+",
      ],
      [
        "Grace",
        "Umali",
        "Recio",
        "Female",
        "1988-02-22",
        2,
        "14 Mabini St.",
        "HH-089",
        "Dehydration (child care)",
        "M17",
        "None",
        "O+",
      ],
      [
        "Joel",
        "Africa",
        "Latorre",
        "Male",
        "1983-07-07",
        3,
        "13 Sampaguita St.",
        "HH-065",
        "Back pain",
        "M16",
        "None",
        "B+",
      ],
      [
        "Cecilia",
        "Javier",
        "Manguiat",
        "Female",
        "1967-11-30",
        4,
        "38 Ilang-Ilang St.",
        "HH-093",
        "Hypertension",
        "M07",
        "None",
        "A+",
      ],
      [
        "Ramil",
        "Tolentino",
        "Kalalo",
        "Male",
        "1998-04-01",
        5,
        "22 Acacia St.",
        "HH-106",
        "Bacterial infection",
        "M03",
        "None",
        "O+",
      ],
      [
        "Evelyn",
        "Reyes",
        "Olan",
        "Female",
        "1975-08-16",
        6,
        "10 Narra St.",
        "HH-122",
        "Cough and colds",
        "M15",
        "None",
        "O+",
      ],
      [
        "Nestor",
        "Bautista",
        "Luansing",
        "Male",
        "1962-01-23",
        7,
        "51 Molave St.",
        "HH-135",
        "Hypertension",
        "M05",
        "None",
        "B+",
      ],
      [
        "Jennifer",
        "Cortez",
        "Magsino",
        "Female",
        "2003-06-11",
        1,
        "33 Rizal St.",
        "HH-047",
        "Fever",
        "M01",
        "None",
        "A+",
      ],
      [
        "Alfredo",
        "Maralit",
        "Panganiban",
        "Male",
        "1951-10-04",
        2,
        "18 Mabini St.",
        "HH-090",
        "High cholesterol",
        "M10",
        "None",
        "O+",
      ],
      [
        "Rowena",
        "Perez",
        "Ilagan",
        "Female",
        "1984-12-17",
        3,
        "16 Sampaguita St.",
        "HH-066",
        "Cough and colds",
        "M14",
        "None",
        "AB+",
      ],
      [
        "Eduardo",
        "Mayo",
        "Briones",
        "Male",
        "1979-02-09",
        4,
        "40 Ilang-Ilang St.",
        "HH-094",
        "Hypertension",
        "M06",
        "None",
        "O+",
      ],
      [
        "Shiela",
        "Lontoc",
        "Mendoza",
        "Female",
        "1996-07-29",
        5,
        "25 Acacia St.",
        "HH-104",
        "Vitamin supplement",
        "M19",
        "None",
        "B+",
      ],
      [
        "Ferdinand",
        "Reyes",
        "Casas",
        "Male",
        "1970-05-13",
        6,
        "14 Narra St.",
        "HH-123",
        "Type 2 diabetes",
        "M08",
        "None",
        "A+",
      ],
      [
        "Lorna",
        "Dimaano",
        "Silang",
        "Female",
        "1959-03-08",
        7,
        "55 Molave St.",
        "HH-136",
        "Hypertension",
        "M05",
        "None",
        "O+",
      ],
      [
        "Christian",
        "Garcia",
        "Pasia",
        "Male",
        "2005-11-21",
        1,
        "36 Rizal St.",
        "HH-048",
        "Allergic rhinitis",
        "M13",
        "None",
        "O+",
      ],
      [
        "Maribel",
        "Torres",
        "Kasilag",
        "Female",
        "1982-09-02",
        2,
        "21 Mabini St.",
        "HH-087B",
        "Fever (child care)",
        "M02",
        "None",
        "B+",
      ],
      [
        "Rodel",
        "Aranda",
        "Mayuga",
        "Male",
        "1987-04-26",
        4,
        "43 Ilang-Ilang St.",
        "HH-095",
        "Bacterial infection",
        "M03",
        "None",
        "A+",
      ],
      [
        "Angelica",
        "Fajardo",
        "Reyes",
        "Female",
        "1999-01-31",
        3,
        "20 Sampaguita St.",
        "HH-067",
        "Cough (child care)",
        "M04",
        "None",
        "O+",
      ],
      [
        "Vicente",
        "Lopez",
        "Aguila",
        "Male",
        "1946-08-08",
        5,
        "28 Acacia St.",
        "HH-107",
        "Hypertension",
        "M06",
        "None",
        "AB+",
      ],
      [
        "Josefina",
        "Cruz",
        "Manalo",
        "Female",
        "1964-12-12",
        7,
        "58 Molave St.",
        "HH-137",
        "Type 2 diabetes",
        "M08",
        "None",
        "O+",
      ],
      [
        "Jose",
        "",
        "Santos",
        "Male",
        "1965-03-04",
        2,
        "8 Mabini St.",
        "HH-087",
        "Type 2 diabetes",
        "M08",
        "None",
        "A+",
      ],
    ];
    var vias = ["QR code · Brgy. Marawoy", "Barangay health worker"];
    S.residents = R.map(function (r, i) {
      /* residents still waiting for approval only have a reference ID */
      var ref = i >= 33 ? ["REF-7K4M-92QX", "REF-3HWD-6TNA", "REF-9PXR-4JCE"][i - 33] : "",
        id = ref || "LL-" + pad(i + 1, 4);
      return {
        id: id,
        ref: ref,
        first: r[0],
        middle: r[1],
        last: r[2],
        sex: r[3],
        birth: r[4],
        civil: age(r[4]) > 29 ? "Married" : "Single",
        purok: "Purok " + r[5],
        street: r[6],
        household: r[7],
        condition: r[8],
        med: r[9],
        allergy: r[10],
        blood: r[11],
        status: i >= 33 ? "Pending" : "Verified",
        mobile:
          i === 0
            ? "0917 XXX 1234"
            : "09" + (15 + (i % 20)) + " XXX " + pad((i * 379 + 1021) % 10000, 4),
        email: (r[0] + "." + r[2]).toLowerCase().replace(/[^a-z.]/g, "") + "@example.ph",
        registered:
          i >= 30
            ? "2026-11-" + pad(i - 22, 2)
            : "2026-" + pad(1 + (i % 9), 2) + "-" + pad(3 + ((i * 7) % 24), 2),
        via: vias[i === 0 ? 0 : i % 2],
        updated: "2026-11-12",
        history:
          r[10] !== "None"
            ? [
                {
                  title: r[8] + " diagnosis",
                  sub: 2016 + (i % 8) + " · Barangay health center",
                  kind: "Recorded",
                },
                { title: "Allergy: " + r[10], sub: "2021 · self-reported", kind: "Alert" },
              ]
            : [
                {
                  title: r[8] + " record",
                  sub: 2018 + (i % 7) + " · Barangay health center",
                  kind: "Recorded",
                },
              ],
      };
    });

    /* resident medicine requests: id, resident, med, qty, date, status, feedback */
    var Q = [
      [232, 1, "M05", 60, "11-28", "Pending"],
      [
        230,
        1,
        "M08",
        90,
        "11-11",
        "More info needed",
        "The prescription photo is blurry. Please upload a clearer copy.",
      ],
      [228, 1, "M06", 30, "11-10", "Verified"],
      [215, 1, "M01", 40, "10-08", "Completed", "", "10-12"],
      [201, 1, "M05", 60, "09-05", "Completed", "", "09-09"],
      [188, 1, "M11", 20, "08-02", "Rejected", "Rejected: no valid prescription attached."],
      [170, 1, "M06", 30, "07-01", "Completed", "", "07-04"],
      [231, 2, "M08", 90, "11-27", "Processing"],
      [229, 3, "M06", 30, "11-26", "Pending"],
      [227, 4, "M14", 30, "11-25", "Pending"],
      [226, 5, "M18", 60, "11-24", "Processing"],
      [225, 6, "M05", 60, "11-23", "Verified"],
      [224, 7, "M11", 30, "11-22", "Verified"],
      [223, 8, "M10", 30, "11-21", "Verified"],
      [222, 9, "M08", 90, "11-20", "Verified"],
      [221, 10, "M06", 60, "11-20", "Verified"],
      [220, 11, "M05", 60, "11-19", "Verified"],
      [219, 12, "M13", 20, "11-18", "Verified"],
      [218, 13, "M01", 30, "11-18", "Verified"],
      [217, 14, "M12", 20, "11-17", "Verified"],
      [216, 15, "M18", 60, "11-16", "Verified"],
      [214, 16, "M09", 60, "11-16", "Verified"],
      [213, 17, "M17", 10, "11-15", "Verified"],
      [212, 18, "M16", 20, "11-14", "Verified"],
      [211, 19, "M07", 60, "11-13", "Verified"],
      [210, 20, "M03", 21, "11-12", "Verified"],
      [209, 21, "M15", 30, "11-11", "Verified"],
      [208, 22, "M05", 60, "11-10", "Verified"],
      [
        207,
        23,
        "M01",
        20,
        "11-09",
        "Rejected",
        "Rejected: the request has no supporting information.",
      ],
      [206, 24, "M10", 30, "11-08", "Verified"],
      [205, 25, "M14", 30, "11-07", "Verified"],
      [204, 26, "M06", 30, "11-06", "Completed", "", "11-09"],
      [203, 27, "M19", 60, "11-05", "Completed", "", "11-07"],
      [202, 28, "M08", 90, "11-04", "Completed", "", "11-06"],
      [200, 29, "M05", 60, "11-03", "Pending"],
      [199, 30, "M13", 20, "11-02", "Completed", "", "11-05"],
      [198, 31, "M02", 2, "11-02", "Verified"],
    ];
    S.requests = Q.map(function (q) {
      var rid = "LL-" + pad(q[1], 4),
        med = S.meds[+q[2].slice(1) - 1],
        d = "2026-" + q[4],
        st = q[5];
      var res = S.residents[q[1] - 1];
      var h = [{ s: "Submitted", d: d, by: "Resident" }];
      if (st !== "Pending") {
        h.push({ s: "Processing", d: d, by: "Barangay Health Office" });
      }
      if (st === "Verified" || st === "Completed")
        h.push({ s: "Verified", d: d, by: "Barangay Health Office" });
      if (st === "Rejected" || st === "More info needed")
        h.push({ s: st, d: d, by: "Barangay Health Office", note: q[6] });
      if (st === "Completed")
        h.push({ s: "Completed", d: "2026-" + q[7], by: "Barangay Health Office" });
      var done = st === "Verified" || st === "Completed";
      return {
        id: "REQ-" + pad(q[0], 4),
        resident: rid,
        med: med.id,
        qty: q[3],
        date: d,
        status: st,
        feedback:
          q[6] ||
          (st === "Verified"
            ? "Verified. Received  and verified by the Barangay Health Center."
            : st === "Completed"
              ? "Released on " + dLong("2026-" + q[7]) + "."
              : "Received. Waiting for barangay review."),
        released: q[7] ? "2026-" + q[7] : null,
        condition: res.condition,
        allergy: res.allergy,
        others: "",
        notes: "",
        doc: { name: "Prescription – " + med.name + ".jpg", data: null },
        checks: [done, done, done, done],
        ocr: false,
        sub: null,
        history: h,
      };
    });

    /* barangay → city submissions */
    S.subs = [];
    S.ends = [];
    function items(b, mi) {
      return brgyMeds(b).map(function (i) {
        return { med: S.meds[i].id, qty: baseNeed(b, i, mi) };
      });
    }
    function addSub(b, period, date, status, fb, it) {
      var id = "BR-MN-2026-" + pad(S.seq.sub++, 3);
      var h = [{ s: "Submitted", d: date, by: "Brgy. " + b }];
      if (status !== "Submitted") h.push({ s: "Under review", d: date, by: "City Health Office" });
      if (status === "Validated" || status === "Endorsed")
        h.push({ s: "Validated", d: date, by: "City Health Office" });
      if (status === "Returned")
        h.push({ s: "Returned", d: date, by: "City Health Office", note: fb });
      var s = {
        id: id,
        brgy: b,
        period: period,
        date: date,
        status: status,
        feedback: fb || "",
        remarks: "Monthly medicine requirements of Brgy. " + b + ".",
        preparedBy: b === HOME ? "Ana Reyes" : "Barangay Health Officer",
        items: it,
        requests: [],
        end: null,
        history: h,
      };
      S.subs.push(s);
      return s;
    }
    var others = BARANGAYS.filter(function (b) {
      return b !== HOME;
    });
    var pending = ["Sabang", "Antipolo del Norte", "Balintawak", "Tambo", "Inosloban", "Latag"];
    var returned = ["Bolbok", "San Carlos"];
    var rest = others.filter(function (b) {
      return pending.indexOf(b) < 0 && returned.indexOf(b) < 0;
    });
    /* earlier months, already endorsed and approved */
    [
      ["2026-08", "EN-2026-036", "2026-08-24", "2026-09-03", 2],
      ["2026-09", "EN-2026-038", "2026-09-25", "2026-10-05", 3],
      ["2026-10", "EN-2026-040", "2026-10-26", "2026-11-06", 4],
    ].forEach(function (e) {
      var list = BARANGAYS.filter(function (b) {
        return !(b === HOME && e[0] === "2026-10");
      });
      var snap = list.map(function (b) {
        return { brgy: b, sub: null, items: items(b, e[4]) };
      });
      if (e[0] === "2026-09") {
        var s = addSub(HOME, "2026-09", "2026-09-24", "Endorsed", "", items(HOME, 3));
        s.end = e[1];
        snap.forEach(function (x) {
          if (x.brgy === HOME) x.sub = s.id;
        });
      }
      S.ends.push({
        id: e[1],
        period: e[0],
        date: e[2],
        status: "Approved",
        remarks: "Consolidated monthly requirements of Lipa City.",
        dohRemarks: "Approved. Delivery will be coordinated with the City Health Office.",
        entries: snap,
        history: [
          { s: "Submitted", d: e[2], by: "City Health Office" },
          { s: "In review", d: e[2], by: "DOH" },
          { s: "Approved", d: e[3], by: "DOH" },
        ],
      });
    });
    addSub(HOME, "2026-10", "2026-10-24", "Returned", "Please update the Amoxicillin quantity.", [
      { med: "M05", qty: 180 },
      { med: "M08", qty: 150 },
      { med: "M06", qty: 90 },
      { med: "M01", qty: 220 },
      { med: "M03", qty: 400 },
    ]);
    /* November 2026 */
    var batch = rest.slice(0, 40),
      valid = rest.slice(40, 52);
    var en = {
      id: "EN-2026-041",
      period: PERIOD,
      date: "2026-11-21",
      status: "Submitted",
      remarks: "First batch of November 2026 requirements.",
      dohRemarks: "",
      entries: [],
      history: [{ s: "Submitted", d: "2026-11-21", by: "City Health Office" }],
    };
    batch.forEach(function (b, i) {
      var s = addSub(b, PERIOD, "2026-11-" + pad(12 + (i % 7), 2), "Endorsed", "", items(b, 5));
      s.end = en.id;
      en.entries.push({ brgy: b, sub: s.id, items: s.items.slice() });
    });
    S.ends.push(en);
    valid.forEach(function (b, i) {
      addSub(b, PERIOD, "2026-11-" + pad(18 + (i % 5), 2), "Validated", "", items(b, 5));
    });
    returned.forEach(function (b) {
      addSub(
        b,
        PERIOD,
        "2026-11-19",
        "Returned",
        "Please attach the consumption report and recheck the quantities.",
        items(b, 5),
      );
    });
    pending.forEach(function (b, i) {
      addSub(b, PERIOD, "2026-11-" + pad(27 - i, 2), "Submitted", "", items(b, 5));
    });

    /* other barangay reports seen by the City Health Office */
    S.reports = [
      ["Sabang", "Consumption", "11-19", "Complete", "Submitted"],
      ["Balintawak", "Monthly census", "11-18", "Complete", "Submitted"],
      ["Antipolo del Norte", "Monthly census", "11-17", "Incomplete", "Returned"],
      ["Tambo", "Consumption", "11-16", "Complete", "Pending review"],
      ["Latag", "Monthly census", "11-15", "Complete", "Submitted"],
      ["Marawoy", "Consumption", "11-05", "Complete", "Submitted"],
    ].map(function (r) {
      return { brgy: r[0], type: r[1], date: "2026-" + r[2], complete: r[3], status: r[4] };
    });
    S.shortages = [
      ["Sabang", "M03", "High demand"],
      ["Balintawak", "M12", "High demand"],
      ["Antipolo del Norte", "M05", "High demand"],
      ["Marawoy", "M11", "Rising demand"],
      ["Tambo", "M08", "Rising demand"],
      ["Inosloban", "M06", "Rising demand"],
      ["Lodlod", "M17", "Rising demand"],
      ["Banaybanay", "M01", "Rising demand"],
      ["Latag", "M14", "Rising demand"],
    ].map(function (x) {
      return { brgy: x[0], med: x[1], level: x[2] };
    });

    S.dist = S.requests
      .filter(function (r) {
        return r.status === "Completed" && r.date >= "2026-11";
      })
      .map(function (r) {
        return {
          date: r.released,
          resident: r.resident,
          med: r.med,
          qty: r.qty,
          status: "Completed",
          req: r.id,
        };
      });
    S.dist.push(
      {
        date: "2026-11-27",
        resident: "LL-0006",
        med: "M05",
        qty: 60,
        status: "Pending",
        req: "REQ-0225",
      },
      {
        date: "2026-11-27",
        resident: "LL-0007",
        med: "M11",
        qty: 30,
        status: "Pending",
        req: "REQ-0224",
      },
    );
    S.use = {};

    S.users = {
      bho: [
        {
          name: "Ana Reyes",
          email: "a.reyes@lingaplipa.ph",
          role: "Barangay Health Officer",
          perm: "Full access",
          active: true,
          view: true,
          edit: true,
        },
        {
          name: "Carlo Mendoza",
          email: "c.mendoza@lingaplipa.ph",
          role: "Barangay Health Worker",
          perm: "Census, requests",
          active: true,
          view: true,
          edit: false,
        },
        {
          name: "Liza Ferrer",
          email: "l.ferrer@lingaplipa.ph",
          role: "Barangay Health Worker",
          perm: "Census only",
          active: false,
          view: false,
          edit: false,
        },
      ],
      cho: [
        {
          name: "CHO Administrator",
          email: "cho.admin@lingaplipa.ph",
          role: "Administrator",
          perm: "Manage CHO platform",
          active: true,
        },
        {
          name: "Planning Unit",
          email: "planning.cho@lingaplipa.ph",
          role: "Medicine Planning",
          perm: "Consolidation and endorsements",
          active: true,
        },
        {
          name: "Records Officer",
          email: "records.cho@lingaplipa.ph",
          role: "Records Officer",
          perm: "Barangay records",
          active: true,
        },
        {
          name: "Reports Reviewer",
          email: "reports.cho@lingaplipa.ph",
          role: "Reports Reviewer",
          perm: "Review barangay reports",
          active: true,
        },
      ],
      doh: [
        {
          name: "Dr. Elena Cruz",
          email: "e.cruz@lingaplipa.ph",
          role: "DOH Administrator",
          perm: "Review and decide",
          active: true,
        },
      ],
    };
    Object.keys(S.users).forEach(function (k) {
      S.users[k].forEach(function (u) {
        u.pw = "lipa2026";
      });
    });
    S.brgyAccounts = {};
    BARANGAYS.forEach(function (b) {
      S.brgyAccounts[b] = true;
    });
    S.choAccounts = [
      {
        name: "Lipa CHO – Main account",
        email: "chdlipa@lingaplipa.ph",
        role: "Account owner",
        perm: "Submit and track",
        active: true,
      },
      {
        name: "Lipa CHO – Planning unit",
        email: "planning.cho@lingaplipa.ph",
        role: "Medicine planning",
        perm: "Submit and track",
        active: true,
      },
      {
        name: "Lipa CHO – Records",
        email: "records.cho@lingaplipa.ph",
        role: "Records",
        perm: "View only",
        active: true,
      },
    ];
    S.brgyInfo = {
      name: "Brgy. Marawoy",
      address: "Marawoy, Lipa City, Batangas",
      contact: "043 XXX XXXX",
    };
    S.history = {
      bho: [
        { name: "Medicine-needs report", period: "2026-10", date: "2026-11-03" },
        { name: "Distribution report", period: "2026-10", date: "2026-11-03" },
      ],
      doh: [
        { name: "Consolidated medicine needs", period: "2026-10", date: "2026-11-03" },
        { name: "Demand summary", period: "2026-10", date: "2026-11-05" },
        { name: "Consumption summary", period: "2026-09", date: "2026-10-02" },
      ],
    };

    S.notes = [];
    S.activity = [];
    function n(to, icon, tone, text, date, link, ref) {
      S.notes.push({
        id: S.seq.note++,
        to: to,
        icon: icon,
        tone: tone,
        text: text,
        date: date,
        link: link,
        ref: ref || "",
        read: false,
      });
    }
    n(
      "res:LL-0001",
      "inbox",
      "info",
      "REQ-0232 received by the Barangay Health Office",
      "2026-11-28",
      "#reqd",
      "REQ-0232",
    );
    n(
      "res:LL-0001",
      "circle-help",
      "wait",
      "More information needed for REQ-0230",
      "2026-11-27",
      "#reqd",
      "REQ-0230",
    );
    n(
      "res:LL-0001",
      "circle-check",
      "ok",
      "REQ-0228 verified. Ready for release",
      "2026-11-10",
      "#reqd",
      "REQ-0228",
    );
    n(
      "bho",
      "inbox",
      "info",
      "New resident request: Maria L. Dela Cruz · Losartan 50 mg",
      "2026-11-28",
      "#reqd",
      "REQ-0232",
    );
    n(
      "bho",
      "building-2",
      "ok",
      "City submission update: October submission needs correction",
      "2026-11-26",
      "#city",
    );
    n(
      "bho",
      "clock",
      "wait",
      "Report deadline: November requirements are due Nov 30",
      "2026-11-26",
      "#reports",
    );
    n(
      "cho",
      "inbox",
      "info",
      "New medicine requirements submitted by Barangay Sabang",
      "2026-11-27",
      "#validation",
    );
    n(
      "cho",
      "triangle-alert",
      "bad",
      "Rising medicine demand flagged for Barangay Sabang",
      "2026-11-27",
      "#analytics",
    );
    n(
      "cho",
      "file-check",
      "ok",
      "DOH approved endorsement EN-2026-040",
      "2026-11-06",
      "#endorsements",
    );
    n(
      "doh",
      "inbox",
      "info",
      "Lipa City Health Office submitted endorsement EN-2026-041",
      "2026-11-21",
      "#detail",
      "EN-2026-041",
    );
    n(
      "doh",
      "triangle-alert",
      "bad",
      "Rising demand: Amoxicillin 500 mg in Brgy. Sabang",
      "2026-11-20",
      "#needs",
    );
    S.activity = [
      {
        title: "Medicine requirements received",
        sub: "Barangay Sabang submitted its November requirements",
        date: "2026-11-27",
      },
      {
        title: "Endorsement sent to DOH",
        sub: "EN-2026-041 is waiting for DOH review",
        date: "2026-11-21",
      },
      {
        title: "Submission returned for clarification",
        sub: "Medicine requirement from Barangay Bolbok",
        date: "2026-11-19",
      },
      {
        title: "DOH feedback received",
        sub: "Endorsement EN-2026-040 approved",
        date: "2026-11-06",
      },
    ];
    return S;
  }

  /* ---------- storage (shared by the four portals in the same browser) ---------- */
  var mem = null,
    canStore = true;
  function load() {
    if (!canStore) return mem || (mem = seed());
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && o.v === 3) return o;
      }
    } catch (e) {
      canStore = false;
      return mem || (mem = seed());
    }
    var s = seed();
    persist(s);
    return s;
  }
  function persist(s) {
    mem = s;
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) {
      try {
        s.requests.forEach(function (r) {
          if (r.doc) r.doc.data = null;
        });
        localStorage.setItem(KEY, JSON.stringify(s));
      } catch (e2) {
        canStore = false;
      }
    }
  }
  if (/[?&]reset\b/.test(location.search)) {
    try {
      localStorage.removeItem(KEY);
      history.replaceState(null, "", location.pathname + location.hash);
    } catch (e) {}
  }
  var S = load();
  LL.S = function () {
    return S;
  };
  LL.reload = function () {
    S = load();
    return S;
  };
  function commit() {
    persist(S);
    LL.render();
  }

  /* ---------- lookups ---------- */
  function med(id) {
    for (var i = 0; i < S.meds.length; i++) if (S.meds[i].id === id) return S.meds[i];
    return { id: id, name: id, strength: "", form: "" };
  }
  function medName(id) {
    var m = med(id);
    return m.name + " " + m.strength;
  }
  function medFull(id) {
    var m = med(id);
    return m.name + " " + m.strength + " " + m.form.toLowerCase();
  }
  function resident(id) {
    return S.residents.filter(function (r) {
      return r.id === id;
    })[0];
  }
  function fullName(r) {
    return r ? r.first + (r.middle ? " " + r.middle.charAt(0) + "." : "") + " " + r.last : "–";
  }
  function request(id) {
    return S.requests.filter(function (r) {
      return r.id === id;
    })[0];
  }
  function submission(id) {
    return S.subs.filter(function (r) {
      return r.id === id;
    })[0];
  }
  function endorsement(id) {
    return S.ends.filter(function (r) {
      return r.id === id;
    })[0];
  }
  function total(items) {
    return sum(items, function (i) {
      return +i.qty;
    });
  }
  function endTotal(e) {
    return sum(e.entries, function (x) {
      return total(x.items);
    });
  }
  function totalsByMed(lists) {
    var t = {};
    lists.forEach(function (it) {
      it.forEach(function (i) {
        t[i.med] = (t[i.med] || 0) + +i.qty;
      });
    });
    return Object.keys(t)
      .map(function (k) {
        return { med: k, qty: t[k] };
      })
      .sort(function (a, b) {
        return b.qty - a.qty;
      });
  }
  function endItems(e) {
    return totalsByMed(
      e.entries.map(function (x) {
        return x.items;
      }),
    );
  }
  function cityNeeds(period) {
    return S.subs.filter(function (s) {
      return (
        s.period === period &&
        ["Submitted", "Under review", "Validated", "Endorsed"].indexOf(s.status) >= 0
      );
    });
  }
  function dohEnds(period) {
    return S.ends.filter(function (e) {
      return e.period === period && e.status !== "Returned" && e.status !== "Rejected";
    });
  }
  function usage(b, monthIdx) {
    var out = {};
    S.meds.slice(0, MEDLIST.length).forEach(function (m, i) {
      out[m.id] = Math.round(baseNeed(b, i, monthIdx) * 0.88);
    });
    if (b === HOME) {
      var x = S.use[MONTHS[monthIdx]] || {};
      Object.keys(x).forEach(function (k) {
        out[k] = (out[k] || 0) + x[k];
      });
    }
    return out;
  }
  function cityUsage(monthIdx) {
    var out = {};
    BARANGAYS.forEach(function (b) {
      var u = usage(b, monthIdx);
      Object.keys(u).forEach(function (k) {
        out[k] = (out[k] || 0) + u[k];
      });
    });
    return out;
  }
  function cityDemand(monthIdx) {
    var out = {};
    BARANGAYS.forEach(function (b) {
      brgyMeds(b).forEach(function (i) {
        var id = S.meds[i].id;
        out[id] = (out[id] || 0) + baseNeed(b, i, monthIdx);
      });
    });
    return out;
  }
  function prevNeed(b, id) {
    var i = +id.slice(1) - 1;
    return id.charAt(0) === "M" && i < MEDLIST.length ? baseNeed(b, i, 4) : 0;
  }
  function residentCount(b) {
    return b === HOME ? S.residents.length : 20 + Math.round(hash("res" + b) * 45);
  }

  /* medicine totals grouped by generic name */
  function byName(items) {
    var t = {};
    items.forEach(function (i) {
      var n = med(i.med).name;
      t[n] = (t[n] || 0) + +i.qty;
    });
    return t;
  }
  function topNames(items, n) {
    var t = byName(items);
    return Object.keys(t)
      .sort(function (a, b) {
        return t[b] - t[a];
      })
      .slice(0, n);
  }

  /* ---------- notifications ---------- */
  function note(to, icon, tone, text, link, ref) {
    S.notes.push({
      id: S.seq.note++,
      to: to,
      icon: icon,
      tone: tone,
      text: text,
      date: today(),
      link: link,
      ref: ref || "",
      read: false,
    });
  }
  function activity(title, subt) {
    S.activity.unshift({ title: title, sub: subt, date: today() });
    S.activity = S.activity.slice(0, 30);
  }
  function myNotes(to) {
    return S.notes
      .filter(function (n) {
        return n.to === to;
      })
      .sort(function (a, b) {
        return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id;
      });
  }
  function notifyReq(r, icon, tone, text) {
    note("res:" + r.resident, icon, tone, text, "#reqd", r.id);
  }
  function subRequests(s) {
    return s.requests.map(request).filter(Boolean);
  }

  /* ---------- workflow: resident → barangay → city → DOH ---------- */
  var A = {};
  /* reference ID: given at registration and used only to track the account (random, so it cannot be guessed) */
  A.newRef = function () {
    var abc = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ",
      ref;
    do {
      var b = new Uint8Array(8);
      window.crypto.getRandomValues(b);
      var t = Array.prototype.map
        .call(b, function (n) {
          return abc.charAt(n % 32);
        })
        .join("");
      ref = "REF-" + t.slice(0, 4) + "-" + t.slice(4);
    } while (
      S.residents.some(function (r) {
        return r.ref === ref;
      }) ||
      (S.closedRefs && S.closedRefs[ref])
    );
    return ref;
  };
  /* barangay approval: the Resident ID is generated here */
  A.approveResident = function (id) {
    var r =
      resident(id) ||
      S.residents.filter(function (x) {
        return x.ref === id;
      })[0];
    if (!r || r.status !== "Pending") return r;
    var old = r.id,
      nid = /^LL-/.test(old) ? old : "LL-" + pad(S.seq.res++, 4);
    S.requests.forEach(function (q) {
      if (q.resident === old) q.resident = nid;
    });
    S.dist.forEach(function (d) {
      if (d.resident === old) d.resident = nid;
    });
    if (S.notDup)
      Object.keys(S.notDup).forEach(function (k) {
        var n = k
          .split("|")
          .map(function (x) {
            return x === old ? nid : x;
          })
          .join("|");
        if (n !== k) {
          S.notDup[n] = S.notDup[k];
          delete S.notDup[k];
        }
      });
    r.id = nid;
    r.status = "Verified";
    r.approved = today();
    r.updated = today();
    note(
      "res:" + nid,
      "circle-check",
      "ok",
      "Your account was verified by the Barangay Health Office",
      "#profile",
    );
    return r;
  };
  A.findMed = function (name, strength, form) {
    var k = (name + "|" + strength + "|" + form).toLowerCase().replace(/\s+/g, "");
    for (var i = 0; i < S.meds.length; i++) {
      var m = S.meds[i];
      if ((m.name + "|" + m.strength + "|" + m.form).toLowerCase().replace(/\s+/g, "") === k)
        return m.id;
    }
    var id = "C" + pad(S.seq.med++, 2);
    S.meds.push({ id: id, name: name, strength: strength, form: form });
    return id;
  };
  A.submitRequest = function (rid, d) {
    var id = "REQ-" + pad(S.seq.req++, 4),
      r = resident(rid);
    S.requests.unshift({
      id: id,
      resident: rid,
      med: d.med,
      qty: d.qty,
      date: today(),
      status: "Pending",
      feedback: "Sent. Waiting for the barangay to receive it.",
      released: null,
      condition: d.condition,
      allergy: d.allergy,
      others: d.others,
      notes: d.notes,
      doc: d.doc,
      checks: [false, false, false, false],
      ocr: false,
      sub: null,
      history: [{ s: "Submitted", d: today(), by: "Resident" }],
    });
    note(
      "bho",
      "inbox",
      "info",
      "New resident request: " + fullName(r) + " · " + medName(d.med),
      "#reqd",
      id,
    );
    note("res:" + rid, "send", "info", id + " sent to the Barangay Health Office", "#reqd", id);
    commit();
    return id;
  };
  function setReq(r, status, feedback, by) {
    r.status = status;
    if (feedback != null) r.feedback = feedback;
    r.history.push({
      s: status,
      d: today(),
      by: by || "Barangay Health Office",
      note: feedback || "",
    });
  }
  A.receiveRequest = function (id) {
    var r = request(id);
    setReq(r, "Processing", "Received by the Barangay Health Office. Under verification.");
    notifyReq(r, "inbox", "info", id + " received by the Barangay Health Office");
    commit();
  };
  A.requestStatus = function (id, status, reason) {
    var r = request(id);
    var msg =
      reason ||
      {
        Pending: "Waiting for barangay review.",
        Processing: "Under barangay verification.",
        Verified: "Received and verified by the Barangay Health Office.",
        Rejected: "Rejected by the Barangay Health Office.",
        "More info needed": "Please provide more information.",
      }[status];
    if (status === "Verified") r.checks = [true, true, true, true];
    /* kung binago ang status, kanselado na ang pick-up notice */
    if (r.ready && status !== "Verified" && status !== "Completed") {
      r.ready = false;
      r.pickupBy = null;
      S.dist = S.dist.filter(function (x) {
        return !(x.req === r.id && x.status === "Pending");
      });
    }
    setReq(r, status, msg);
    var t = {
      Verified: ["circle-check", "ok", id + " verified by the barangay"],
      Rejected: ["circle-x", "bad", id + " was rejected"],
      "More info needed": ["circle-help", "wait", "More information needed for " + id],
    }[status] || ["info", "info", id + " status: " + status];
    notifyReq(r, t[0], t[1], t[2]);
    commit();
  };
    /* Verified na ang request: sabihan ang resident na pwede nang kunin ang gamot */
  A.notifyReady = function (id, pickupBy) {
    var r = request(id);
    if (!r || r.status !== "Verified" || r.ready) return;
    var msg =
      "Your medicine is ready for pick-up at the Barangay Health Center." +
      (pickupBy ? " Please pick it up on or before " + dLong(pickupBy) + "." : "");
    r.ready = true;
    r.readyDate = today();
    r.pickupBy = pickupBy || null;
    r.feedback = msg;
    r.history.push({ s: "Ready for pick-up", d: today(), by: "Barangay Health Office", note: msg });
    /* lalabas sa Distribution bilang "Pending" para ma-Release pagdating ng resident */
    var has = S.dist.some(function (x) {
      return x.req === r.id && x.status === "Pending";
    });
    if (!has)
      S.dist.push({
        date: today(),
        resident: r.resident,
        med: r.med,
        qty: r.qty,
        status: "Pending",
        req: r.id,
      });
    notifyReq(
      r,
      "package-check",
      "ok",
      "Ready for pick-up: " +
        id +
        " · " +
        medName(r.med) +
        (pickupBy ? " (until " + dLong(pickupBy) + ")" : ""),
    );
    commit();
  };
  A.replyRequest = function (id, text, doc) {
    var r = request(id);
    if (doc) r.doc = doc;
    r.reply = text;
    r.ocr = false;
    setReq(
      r,
      "Processing",
      text ? "Resident reply: " + text : "Additional document sent. Under barangay verification.",
      "Resident",
    );
    note(
      "bho",
      "inbox",
      "info",
      id + ": " + fullName(resident(r.resident)) + " sent additional information",
      "#reqd",
      id,
    );
    commit();
  };
  A.submitToCity = function (d) {
    var s = d.id ? submission(d.id) : null;
    if (s) {
      s.items = d.items;
      s.remarks = d.remarks;
      s.status = "Submitted";
      s.date = today();
      s.feedback = "";
      s.history.push({ s: "Resubmitted", d: today(), by: "Brgy. " + HOME });
    } else {
      s = {
        id: "BR-MN-2026-" + pad(S.seq.sub++, 3),
        brgy: HOME,
        period: d.period,
        date: today(),
        status: "Submitted",
        feedback: "",
        remarks: d.remarks,
        preparedBy: d.by,
        items: d.items,
        requests: d.requests,
        end: null,
        history: [{ s: "Submitted", d: today(), by: "Brgy. " + HOME }],
      };
      S.subs.push(s);
      d.requests.forEach(function (q) {
        var r = request(q);
        r.sub = s.id;
        notifyReq(
          r,
          "send",
          "info",
          q + " was included in the barangay submission to the City Health Office",
        );
      });
    }
    note(
      "cho",
      "inbox",
      "info",
      "Barangay " + s.brgy + " submitted medicine requirements " + s.id,
      "#validation",
      s.id,
    );
    activity("Medicine requirements received", "Barangay " + s.brgy + " submitted " + s.id);
    commit();
    return s.id;
  };
  function toBrgy(s, icon, tone, text) {
    if (s.brgy === HOME) note("bho", icon, tone, text, "#city", s.id);
  }
  A.cityReceive = function (id) {
    var s = submission(id);
    s.status = "Under review";
    s.history.push({ s: "Under review", d: today(), by: "City Health Office" });
    toBrgy(s, "inbox", "info", "City Health Office received " + id);
    subRequests(s).forEach(function (r) {
      notifyReq(r, "inbox", "info", r.id + " is now under City Health Office review");
    });
    activity("Submission received", id + " from Barangay " + s.brgy + " is under review");
    commit();
  };
  A.cityDecide = function (id, status, fb) {
    var s = submission(id);
    s.status = status;
    s.feedback = fb || (status === "Validated" ? "Validated by the City Health Office." : "");
    s.history.push({ s: status, d: today(), by: "City Health Office", note: fb || "" });
    toBrgy(
      s,
      status === "Validated" ? "circle-check" : "circle-x",
      status === "Validated" ? "ok" : "bad",
      "City Health Office: " +
        id +
        " " +
        { Validated: "validated", Returned: "returned for correction", Rejected: "rejected" }[
          status
        ] +
        (fb ? " – " + fb : ""),
    );
    subRequests(s).forEach(function (r) {
      notifyReq(
        r,
        "building-2",
        status === "Validated" ? "ok" : "wait",
        "City Health Office " +
          { Validated: "validated", Returned: "returned", Rejected: "did not approve" }[status] +
          " the barangay submission with " +
          r.id,
      );
    });
    if (status === "Rejected") {
      s.rejected = s.requests.slice();
      subRequests(s).forEach(function (r) {
        r.sub = null;
      });
      s.requests = [];
    }
    activity("Submission " + status.toLowerCase(), id + " from Barangay " + s.brgy);
    commit();
  };
  A.endorse = function (d) {
    var e = d.id ? endorsement(d.id) : null,
      isNew = !e;
    if (isNew) {
      e = {
        id: "EN-2026-" + pad(S.seq.en++, 3),
        period: d.period,
        date: today(),
        status: "Submitted",
        remarks: d.remarks,
        dohRemarks: "",
        entries: [],
        history: [],
      };
      S.ends.push(e);
    } else {
      e.entries.forEach(function (x) {
        var s = x.sub && submission(x.sub);
        if (s && d.subs.indexOf(s.id) < 0) {
          s.end = null;
          s.status = "Validated";
        }
      });
      e.remarks = d.remarks;
      e.status = "Submitted";
      e.date = today();
      e.dohRemarks = "";
    }
    e.entries = d.subs.map(function (i) {
      var s = submission(i);
      s.status = "Endorsed";
      s.end = e.id;
      s.history.push({ s: "Endorsed", d: today(), by: "City Health Office", note: e.id });
      toBrgy(s, "send", "ok", s.id + " was endorsed to DOH in " + e.id);
      subRequests(s).forEach(function (r) {
        notifyReq(r, "send", "info", r.id + " was endorsed to DOH");
      });
      return {
        brgy: s.brgy,
        sub: s.id,
        items: s.items.map(function (x) {
          return { med: x.med, qty: x.qty };
        }),
      };
    });
    e.history.push({
      s: isNew ? "Submitted" : "Resubmitted",
      d: today(),
      by: "City Health Office",
    });
    note(
      "doh",
      "inbox",
      "info",
      "Lipa City Health Office submitted endorsement " + e.id,
      "#detail",
      e.id,
    );
    activity("Endorsement sent to DOH", e.id + " covering " + e.entries.length + " barangays");
    commit();
    return e.id;
  };
  A.dohReceive = function (id) {
    var e = endorsement(id);
    e.status = "In review";
    e.history.push({ s: "In review", d: today(), by: "DOH" });
    note("cho", "inbox", "info", "DOH received endorsement " + id, "#endorsements", id);
    activity("DOH received endorsement", id + " is under DOH review");
    commit();
  };
  A.dohDecide = function (id, status, rem) {
    var e = endorsement(id);
    e.status = status;
    e.dohRemarks = rem || { Approved: "Approved by DOH." }[status] || "";
    e.history.push({ s: status, d: today(), by: "DOH", note: rem || "" });
    var word = {
      Approved: "approved",
      Returned: "returned for clarification",
      Rejected: "rejected",
    }[status];
    note(
      "cho",
      status === "Approved" ? "circle-check" : "circle-x",
      status === "Approved" ? "ok" : "bad",
      "DOH " + word + " endorsement " + id + (rem ? " – " + rem : ""),
      "#endorsements",
      id,
    );
    activity("DOH feedback received", "Endorsement " + id + " " + word);
    e.entries.forEach(function (x) {
      var s = x.sub && submission(x.sub);
      if (!s) return;
      toBrgy(
        s,
        "file-check",
        status === "Approved" ? "ok" : "wait",
        "DOH " + word + " " + id + ", which includes " + s.id,
      );
      subRequests(s).forEach(function (r) {
        notifyReq(
          r,
          "file-check",
          status === "Approved" ? "ok" : "wait",
          "DOH " + word + " the endorsement that includes " + r.id,
        );
      });
      if (status === "Rejected") {
        s.status = "Validated";
        s.end = null;
        s.history.push({ s: "DOH rejected", d: today(), by: "DOH", note: rem || "" });
      }
    });
    commit();
  };
  A.release = function (d) {
    var r = S.requests.filter(function (q) {
      return q.resident === d.resident && q.med === d.med && q.status === "Verified";
    })[0];
    var pend = S.dist.filter(function (x) {
      return x.resident === d.resident && x.med === d.med && x.status === "Pending";
    })[0];
    if (pend) {
      pend.qty = d.qty;
      pend.date = d.date;
      pend.status = d.status;
    } else
      S.dist.push({
        date: d.date,
        resident: d.resident,
        med: d.med,
        qty: d.qty,
        status: d.status,
        req: r ? r.id : null,
      });
    if (d.status === "Completed") {
      var m = d.date.slice(0, 7);
      S.use[m] = S.use[m] || {};
      S.use[m][d.med] = (S.use[m][d.med] || 0) + d.qty;
      if (r) {
        r.released = d.date;
        setReq(r, "Completed", "Released on " + dLong(d.date) + ".");
        notifyReq(r, "pill", "ok", r.id + " released to you");
      }
    } else if (r) {
      notifyReq(r, "pill", "info", r.id + " is being prepared for release");
    }
    commit();
  };
  LL.A = A;
  LL.commit = commit;

  /* ---------- UI helpers ---------- */
  var BADGE = {
    Pending: ["wait", "hourglass"],
    "Pending review": ["wait", "hourglass"],
    Processing: ["proc", "settings-2"],
    Verified: ["ok", "circle-check"],
    Completed: ["ok", "circle-check"],
    "Ready for pick-up": ["ok", "package-check"],
    Rejected: ["bad", "circle-x"],
    "More info needed": ["bad", "circle-help"],
    Draft: ["neu", "circle-minus"],
    Submitted: ["wait", "send"],
    "Under review": ["proc", "loader"],
    "In review": ["proc", "loader"],
    Validated: ["ok", "circle-check"],
    Endorsed: ["proc", "send"],
    Returned: ["bad", "rotate-ccw"],
    "Needs correction": ["bad", "circle-x"],
    Approved: ["ok", "circle-check"],
    Active: ["ok", "circle-check"],
    Inactive: ["neu", "circle-minus"],
    Ready: ["ok", "circle-check"],
    "High demand": ["bad", "circle-alert"],
    "Rising demand": ["wait", "trending-up"],
    Received: ["ok", "circle-check"],
    "Not submitted": ["neu", "circle-minus"],
  };
  function icon(n) {
    return '<i data-lucide="' + n + '"></i>';
  }
  function badge(status, label, noIcon) {
    var b = BADGE[status] || ["neu", "circle-minus"];
    return (
      '<span class="b ' +
      b[0] +
      '">' +
      (noIcon ? "" : icon(b[1])) +
      esc(label || status) +
      "</span>"
    );
  }
  function stat(t, ic, tone, n, small, href, style) {
    var tag = href ? "a" : "div";
    return (
      "<" +
      tag +
      ' class="stat card"' +
      (href ? ' href="' + url(href) + '"' : "") +
      '><div class="t">' +
      t +
      '<span class="ic ' +
      tone +
      '">' +
      icon(ic) +
      '</span></div><div class="n"' +
      (style ? ' style="' + style + '"' : "") +
      ">" +
      n +
      "</div>" +
      (small ? "<small>" + small + "</small>" : "") +
      "</" +
      tag +
      ">"
    );
  }
  function table(head, rows, o) {
    o = o || {};
    return (
      '<div class="tw' +
      (o.scroll ? " ll-scroll" : "") +
      '"><table><thead><tr>' +
      head
        .map(function (h) {
          var n = h.charAt(0) === "#";
          return "<th" + (n ? ' class="num"' : "") + ">" + (n ? h.slice(1) : h) + "</th>";
        })
        .join("") +
      "</tr></thead><tbody>" +
      (rows.length
        ? rows.join("")
        : '<tr><td colspan="' +
          head.length +
          '">' +
          (o.empty || "No records yet.") +
          "</td></tr>") +
      "</tbody>" +
      (o.foot ? "<tfoot>" + o.foot + "</tfoot>" : "") +
      "</table></div>"
    );
  }
  function opts(list, sel) {
    return list
      .map(function (o) {
        var v = Array.isArray(o) ? o[0] : o,
          l = Array.isArray(o) ? o[1] : o;
        return (
          '<option value="' +
          esc(v) +
          '"' +
          (String(v) === String(sel) ? " selected" : "") +
          ">" +
          esc(l) +
          "</option>"
        );
      })
      .join("");
  }
  function dl(pairs) {
    return (
      '<dl class="kv">' +
      pairs
        .map(function (p) {
          return "<dt>" + p[0] + "</dt><dd>" + p[1] + "</dd>";
        })
        .join("") +
      "</dl>"
    );
  }
  function btn(label, act, id, cls, ic) {
    return (
      '<button type="button" class="btn' +
      (cls ? " " + cls : "") +
      '" data-act="' +
      act +
      '"' +
      (id != null ? ' data-id="' + esc(id) + '"' : "") +
      ">" +
      (ic ? icon(ic) : "") +
      label +
      "</button>"
    );
  }

  /* charts (same markup as the original portals) */
  function niceMax(v, div) {
    v = Math.max(v, div);
    var raw = v / div,
      p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)),
      f = raw / p;
    var s = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
    if (s < 1) s = 1;
    return Math.ceil(s) * div;
  }
  function card(title, subt, body) {
    return (
      '<div class="card viz "><h2>' +
      title +
      '</h2><p class="vsub">' +
      subt +
      "</p>" +
      body +
      "</div>"
    );
  }
  function donut(segs, center, word) {
    var t = sum(segs, function (s) {
        return s.v;
      }),
      off = 0;
    var live = segs.filter(function (s) {
      return s.v > 0;
    });
    var c = live
      .map(function (s) {
        var p = (s.v / t) * 100;
        var tip = esc(s.label) + ": " + num(s.v) + " " + word + " (" + Math.round(p) + "%)";
        var h =
          '<circle class="' +
          s.cls +
          '" cx="60" cy="60" r="48" pathLength="100" stroke-dasharray="' +
          Math.max(0.2, p - (live.length > 1 ? 0.7 : 0)).toFixed(3) +
          ' 100" stroke-dashoffset="-' +
          off.toFixed(3) +
          '" data-tip="' +
          tip +
          '" tabindex="0" aria-label="' +
          tip +
          '"/>';
        off += p;
        return h;
      })
      .join("");
    return (
      '<div class="vdonut"><div class="ring"><svg viewBox="0 0 120 120" role="img"><g transform="rotate(-90 60 60)">' +
      c +
      '</g></svg><div class="mid"><strong>' +
      num(t) +
      "</strong><span>" +
      (center || word) +
      "</span></div></div><ul>" +
      segs
        .map(function (s) {
          return (
            '<li><i class="' +
            s.cls +
            '"></i><span>' +
            esc(s.label) +
            "</span><b>" +
            num(s.v) +
            "</b><small>" +
            (t ? Math.round((s.v / t) * 100) : 0) +
            "%</small></li>"
          );
        })
        .join("") +
      "</ul></div>"
    );
  }
  function hbars(rows, word, o) {
    o = o || {};
    if (!rows.length) return '<p class="vsub">No data yet.</p>';
    var m = Math.max.apply(
      null,
      rows
        .map(function (r) {
          return r.v;
        })
        .concat([1]),
    );
    return (
      '<div class="hbars' +
      (o.scroll ? " ll-scroll" : "") +
      '">' +
      rows
        .map(function (r) {
          var tip = esc(r.label) + ": " + (o.pre || "") + num(r.v) + (o.post || "") + " " + word;
          return (
            '<div class="hb"><span>' +
            esc(r.label) +
            '</span><div class="tk"><i class="' +
            (r.cls || o.cls || "c1") +
            '" style="width:' +
            ((r.v / m) * 100).toFixed(2) +
            '%" data-tip="' +
            tip +
            '" tabindex="0" aria-label="' +
            tip +
            '"></i></div><b>' +
            (o.pre || "") +
            num(r.v) +
            (o.post || "") +
            "</b></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function legend(items) {
    return (
      '<div class="vleg">' +
      items
        .map(function (i) {
          return '<span><i class="' + i[0] + '"></i>' + esc(i[1]) + "</span>";
        })
        .join("") +
      "</div>"
    );
  }
  function stacked(rows, word, o) {
    o = o || {};
    var m = Math.max.apply(
      null,
      rows
        .map(function (r) {
          return sum(r.parts, function (p) {
            return p.v;
          });
        })
        .concat([1]),
    );
    return (
      '<div class="hbars' +
      (o.scroll ? " ll-scroll" : "") +
      '">' +
      rows
        .map(function (r) {
          var t = sum(r.parts, function (p) {
            return p.v;
          });
          return (
            '<div class="hb"><span>' +
            esc(r.label) +
            '</span><div class="tk"><div class="stk" style="width:' +
            ((t / m) * 100).toFixed(2) +
            '%">' +
            r.parts
              .map(function (p, i) {
                if (!p.v) return "";
                var tip = esc(r.label) + " · " + esc(p.label) + ": " + num(p.v) + " " + word;
                return (
                  '<i class="c' +
                  (i + 1) +
                  '" style="flex:' +
                  p.v +
                  ' 1 0" data-tip="' +
                  tip +
                  '" tabindex="0" aria-label="' +
                  tip +
                  '"></i>'
                );
              })
              .join("") +
            "</div></div><b>" +
            num(t) +
            "</b></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function axis(max, div) {
    var h = "";
    for (var i = 0; i <= div; i++)
      h +=
        '<span style="top:' +
        ((i * 100) / div).toFixed(2) +
        '%">' +
        num(Math.round(max - (max / div) * i)) +
        "</span>";
    return h;
  }
  function grid(div) {
    var h = "";
    for (var i = 0; i <= div; i++)
      h += '<i class="gl" style="top:' + ((i * 100) / div).toFixed(2) + '%"></i>';
    return h;
  }
  function columns(groups, word) {
    if (!groups.length) return '<p class="vsub">No data yet.</p>';
    var m = 0;
    groups.forEach(function (g) {
      g.bars.forEach(function (b) {
        m = Math.max(m, b.v);
      });
    });
    m = niceMax(m, 4);
    return (
      '<div class="plot"><div class="yax">' +
      axis(m, 4) +
      '</div><div class="area">' +
      grid(4) +
      '<div class="cwrap">' +
      groups
        .map(function (g) {
          return (
            '<div class="grp">' +
            g.bars
              .map(function (b) {
                var tip = esc(b.tip || g.label + ": " + num(b.v) + " " + word);
                return (
                  '<i class="' +
                  b.cls +
                  '" style="height:' +
                  ((b.v / m) * 100).toFixed(2) +
                  '%" data-tip="' +
                  tip +
                  '" tabindex="0" aria-label="' +
                  tip +
                  '"><em>' +
                  num(b.v) +
                  "</em></i>"
                );
              })
              .join("") +
            "</div>"
          );
        })
        .join("") +
      '</div></div></div><div class="xax">' +
      groups
        .map(function (g) {
          return "<span>" + esc(g.label) + "</span>";
        })
        .join("") +
      "</div>"
    );
  }
  function line(pts, word) {
    var m = niceMax(
        Math.max.apply(
          null,
          pts.map(function (p) {
            return p.v;
          }),
        ),
        3,
      ),
      n = pts.length;
    var xy = pts.map(function (p, i) {
      return [(((i + 0.5) * 100) / n).toFixed(2), (100 - (p.v / m) * 100).toFixed(2)];
    });
    var poly = xy
      .map(function (a) {
        return a[0] + "," + a[1];
      })
      .join(" ");
    var h =
      '<div class="plot"><div class="yax">' +
      axis(m, 3) +
      '</div><div class="area">' +
      grid(3) +
      '<svg class="c1" viewBox="0 0 100 100" preserveAspectRatio="none" role="img"><path d="M' +
      xy[0][0] +
      ",100 " +
      xy
        .map(function (a) {
          return "L" + a[0] + "," + a[1];
        })
        .join(" ") +
      " L" +
      xy[n - 1][0] +
      ',100 Z"/><polyline points="' +
      poly +
      '"/></svg>';
    h += xy
      .map(function (a) {
        return '<i class="pt c1" style="left:' + a[0] + "%;top:" + a[1] + '%"></i>';
      })
      .join("");
    [0, n - 1].forEach(function (i) {
      h +=
        '<em class="pl" style="left:' +
        xy[i][0] +
        "%;top:" +
        xy[i][1] +
        '%">' +
        num(pts[i].v) +
        "</em>";
    });
    h += pts
      .map(function (p, i) {
        var tip = p.label + ": " + num(p.v) + " " + word;
        return (
          '<span class="hit" style="left:' +
          ((i * 100) / n).toFixed(2) +
          "%;width:" +
          (100 / n).toFixed(2) +
          '%" data-tip="' +
          tip +
          '" tabindex="0" aria-label="' +
          tip +
          '"></span>'
        );
      })
      .join("");
    return (
      h +
      '</div></div><div class="xax">' +
      pts
        .map(function (p) {
          return "<span>" + p.label + "</span>";
        })
        .join("") +
      "</div>"
    );
  }

  /* ---------- process tracking ---------- */
  function step(state, title, small) {
    var ic = { ok: "check", wait: "hourglass", bad: "circle-x", "": "circle" }[state];
    return (
      '<li><span class="d ' +
      state +
      '">' +
      icon(ic) +
      "</span><span><b>" +
      title +
      "</b><small>" +
      esc(small) +
      "</small></span></li>"
    );
  }
  function hAt(h, s) {
    for (var i = h.length - 1; i >= 0; i--) if (h[i].s === s) return h[i];
    return null;
  }
  function dateOf(h, s) {
    var x = hAt(h, s);
    return x ? dShort(x.d) : "";
  }
  function subStepList(s) {
    var out = [],
      e = s && s.end ? endorsement(s.end) : null;
    var received =
      s && ["Under review", "Validated", "Endorsed", "Returned", "Rejected"].indexOf(s.status) >= 0;
    out.push(
      !s
        ? ["", "Passed to City Health Office", "Not yet"]
        : ["ok", "Passed to City Health Office", s.id + " · " + dShort(s.date)],
    );
    out.push(
      !s
        ? ["", "Received by City Health Office", "Not yet"]
        : received
          ? [
              "ok",
              "Received by City Health Office",
              dateOf(s.history, "Under review") || "Received",
            ]
          : ["wait", "Received by City Health Office", "Waiting for the city to receive it"],
    );
    if (s && (s.status === "Returned" || s.status === "Rejected"))
      out.push(["bad", "City validation", s.status + (s.feedback ? ": " + s.feedback : "")]);
    else if (s && (s.status === "Validated" || s.status === "Endorsed"))
      out.push([
        "ok",
        "Validated by City Health Office",
        dateOf(s.history, "Validated") || "Validated",
      ]);
    else
      out.push([
        s && received ? "wait" : "",
        "City validation",
        s && received ? "Under review" : "Not yet",
      ]);
    out.push(
      e
        ? ["ok", "Endorsed to DOH", e.id + " · " + dShort(e.date)]
        : [
            s && s.status === "Validated" ? "wait" : "",
            "Endorsed to DOH",
            s && s.status === "Validated" ? "Waiting for endorsement" : "Not yet",
          ],
    );
    out = out.concat(dohSteps(e));
    return out;
  }
  function dohSteps(e) {
    if (!e)
      return [
        ["", "Received by DOH", "Not yet"],
        ["", "DOH decision", "Not yet"],
      ];
    var out = [
      e.status === "Submitted"
        ? ["wait", "Received by DOH", "Waiting for DOH to receive it"]
        : ["ok", "Received by DOH", dateOf(e.history, "In review") || "Received"],
    ];
    if (e.status === "Approved") out.push(["ok", "Approved by DOH", dateOf(e.history, "Approved")]);
    else if (e.status === "Returned" || e.status === "Rejected")
      out.push(["bad", "DOH decision", e.status + (e.dohRemarks ? ": " + e.dohRemarks : "")]);
    else
      out.push([
        e.status === "In review" ? "wait" : "",
        "DOH decision",
        e.status === "In review" ? "Under review" : "Not yet",
      ]);
    return out;
  }
  function tl(list) {
    return (
      '<ul class="tl">' +
      list
        .map(function (x) {
          return step(x[0], x[1], x[2]);
        })
        .join("") +
      "</ul>"
    );
  }
  function reqTrack(r) {
    var h = r.history,
      st = r.status,
      out = [["ok", "Submitted by resident", dShort(r.date)]];
    var rec = st !== "Pending";
    out.push(
      rec
        ? ["ok", "Received by Barangay Health Office", dateOf(h, "Processing") || dShort(r.date)]
        : ["wait", "Received by Barangay Health Office", "Waiting for the barangay to receive it"],
    );
    if (st === "Rejected") {
      out.push(["bad", "Barangay verification", r.feedback]);
      return tl(out);
    }
    if (st === "More info needed")
      out.push(["wait", "Barangay verification", "More information requested · " + dateOf(h, st)]);
    else if (st === "Verified" || st === "Completed")
      out.push(["ok", "Verified by barangay", dateOf(h, "Verified")]);
    else
      out.push([
        rec ? "wait" : "",
        "Barangay verification",
        rec ? "Under verification" : "Not yet",
      ]);
    var s = r.sub ? submission(r.sub) : null;
    var chain = subStepList(s);
    if (!s && st === "Verified")
      chain[0] = [
        "wait",
        "Passed to City Health Office",
        "Waiting for the monthly barangay submission",
      ];
    if (!s && st === "Completed") chain = [];
    out = out.concat(chain);
    if (r.ready)
      out.push(
        st === "Completed"
          ? ["ok", "Ready for pick-up", dateOf(h, "Ready for pick-up")]
          : [
              "wait",
              "Ready for pick-up",
              "Waiting for the resident" + (r.pickupBy ? " · until " + dShort(r.pickupBy) : ""),
            ],
      );
    else if (st !== "Completed") out.push(["", "Ready for pick-up", "Not yet"]);
    out.push(
      st === "Completed"
        ? ["ok", "Released to resident", dShort(r.released)]
        : ["", "Released to resident", "Not yet"],
    );
    return tl(out);
  }
  function subTrack(s) {
    return tl([["ok", "Prepared by Barangay " + s.brgy, s.preparedBy]].concat(subStepList(s)));
  }
  function endTrack(e) {
    return tl(
      [
        ["ok", "Prepared by City Health Office", e.entries.length + " barangays"],
        ["ok", "Submitted to DOH", dShort(e.date)],
      ].concat(dohSteps(e)),
    );
  }

  /* ---------- printable forms ---------- */
  function docPreview(r) {
    var d = r.doc;
    if (!d) return '<p class="sub">No document was uploaded with this request.</p>';
    if (d.data && d.data.indexOf("data:image") === 0)
      return '<img class="ll-img" alt="' + esc(d.name) + '" src="' + d.data + '">';
    if (d.data && d.data.indexOf("data:application/pdf") === 0)
      return (
        '<p><a class="btn s sm" download="' +
        esc(d.name) +
        '" href="' +
        d.data +
        '">' +
        icon("download") +
        "Download " +
        esc(d.name) +
        "</a></p>"
      );
    var p = resident(r.resident),
      m = med(r.med);
    return (
      '<div class="ll-paper"><b>Sample prescription</b><br><small>' +
      esc(d.name) +
      " · " +
      dLong(r.date) +
      "</small>" +
      dl([
        ["Patient", esc(fullName(p))],
        ["Medicine", esc(m.name + " " + m.strength + " " + m.form.toLowerCase())],
        ["Quantity", num(r.qty)],
        ["Prescriber", "Dr. R. Villanueva"],
      ]) +
      "</div>"
    );
  }
  function requestForm(r) {
    var p = resident(r.resident),
      m = med(r.med);
    return (
      dl([
        ["Request ID", r.id],
        ["Date submitted", dLong(r.date)],
        ["Status", badge(r.status)],
        ["Resident", esc(fullName(p)) + " (" + r.resident + ")"],
        ["Address", esc(p.street + ", " + p.purok + ", Brgy. " + HOME + ", Lipa City")],
        ["Mobile", esc(p.mobile)],
      ]) +
      table(
        ["Medicine", "Strength", "Form", "#Quantity"],
        [
          "<tr><td>" +
            esc(m.name) +
            "</td><td>" +
            esc(m.strength) +
            "</td><td>" +
            esc(m.form) +
            '</td><td class="num">' +
            num(r.qty) +
            "</td></tr>",
        ],
      ) +
      dl([
        ["Health condition", esc(r.condition || "–")],
        ["Known allergies", esc(r.allergy || "–")],
        ["Other medicines", esc(r.others || "–")],
        ["Notes", esc(r.notes || "–")],
        ["Barangay feedback", esc(r.feedback)],
      ]) +
      "<h3>Prescription or supporting document</h3>" +
      docPreview(r) +
      "<h3>Request tracking</h3>" +
      reqTrack(r)
    );
  }
  function itemsTable(items, edit) {
    return table(
      ["Medicine", "Form", "#Quantity"],
      items.map(function (i) {
        var m = med(i.med);
        return (
          "<tr><td>" +
          esc(m.name + " " + m.strength) +
          "</td><td>" +
          esc(m.form) +
          '</td><td class="num">' +
          (edit
            ? '<input class="ll-qty" type="number" min="0" data-med="' +
              i.med +
              '" value="' +
              i.qty +
              '" aria-label="Quantity of ' +
              esc(m.name) +
              '">'
            : num(i.qty)) +
          "</td></tr>"
        );
      }),
      {
        foot: edit
          ? ""
          : '<tr><td>Total medicine</td><td></td><td class="num">' +
            num(total(items)) +
            "</td></tr>",
      },
    );
  }
  function subForm(s, edit) {
    var reqs = subRequests(s);
    return (
      dl([
        ["Submission ID", s.id],
        ["From", "Barangay " + esc(s.brgy) + " Health Office"],
        ["To", "Lipa City Health Office"],
        ["Period", monthName(s.period)],
        ["Prepared by", esc(s.preparedBy)],
        ["Date submitted", dLong(s.date)],
        ["Status", badge(s.status, s.status === "Submitted" ? "Pending review" : null)],
      ]) +
      "<h3>Medicine requirements</h3>" +
      itemsTable(s.items, edit) +
      (reqs.length
        ? "<h3>Included resident requests (" +
          reqs.length +
          ")</h3>" +
          table(
            ["Request", "Resident", "Purok", "Medicine", "#Qty"],
            reqs.map(function (r) {
              var p = resident(r.resident);
              return (
                "<tr><td>" +
                r.id +
                "</td><td>" +
                esc(fullName(p)) +
                "</td><td>" +
                esc(p.purok) +
                "</td><td>" +
                esc(medName(r.med)) +
                '</td><td class="num">' +
                num(r.qty) +
                "</td></tr>"
              );
            }),
            { scroll: true },
          )
        : "") +
      (edit
        ? ""
        : "<h3>Barangay remarks</h3><p>" +
          esc(s.remarks || "–") +
          "</p>" +
          (s.feedback
            ? '<div class="note">' +
              icon("info") +
              "<span><b>City feedback:</b> " +
              esc(s.feedback) +
              "</span></div>"
            : "")) +
      "<h3>Submission tracking</h3>" +
      subTrack(s)
    );
  }
  function endForm(e) {
    var it = endItems(e);
    return (
      dl([
        ["Endorsement ID", e.id],
        ["From", "Lipa City Health Office"],
        ["To", "Department of Health"],
        ["Coverage", monthName(e.period)],
        ["Date submitted", dLong(e.date)],
        ["Barangays covered", e.entries.length + " of " + BARANGAYS.length],
        ["Total medicine", num(endTotal(e))],
        ["Status", badge(e.status, e.status === "Submitted" ? "Pending" : null)],
      ]) +
      "<h3>Consolidated medicine requirements</h3>" +
      itemsTable(it) +
      "<h3>Barangays included</h3>" +
      table(
        ["Barangay", "Submission", "#Total medicine", ""],
        e.entries.map(function (x) {
          return (
            "<tr><td>" +
            esc(x.brgy) +
            "</td><td>" +
            (x.sub || "Monthly record") +
            '</td><td class="num">' +
            num(total(x.items)) +
            "</td><td>" +
            (x.sub && submission(x.sub)
              ? btn("Open form", "viewSub", x.sub, "o sm", "file-text")
              : "") +
            "</td></tr>"
          );
        }),
        { scroll: true },
      ) +
      "<h3>City remarks</h3><p>" +
      esc(e.remarks || "–") +
      "</p>" +
      (e.dohRemarks
        ? '<div class="note">' +
          icon("info") +
          "<span><b>DOH feedback:</b> " +
          esc(e.dohRemarks) +
          "</span></div>"
        : "") +
      "<h3>Endorsement tracking</h3>" +
      endTrack(e)
    );
  }

  /* ---------- dialog ---------- */
  var modalActions = [];
  function modalEl() {
    var m = $("#llm");
    if (!m) {
      m = document.createElement("div");
      m.id = "llm";
      m.className = "modal llm";
      m.setAttribute("role", "dialog");
      m.setAttribute("aria-modal", "true");
      document.body.appendChild(m);
    }
    return m;
  }
  function modal(o) {
    var m = modalEl();
    modalActions = o.actions || [];
    m.innerHTML =
      '<div class="box w"><h2 style="font-size:20px">' +
      o.title +
      '</h2><div class="ll-body">' +
      o.body +
      '</div><p class="ll-err" role="alert" hidden></p><div class="row ll-foot" style="justify-content:flex-end">' +
      (o.print
        ? '<button type="button" class="btn o" data-ll="print">' +
          icon("printer") +
          "Print / Save as PDF</button>"
        : "") +
      (o.csv
        ? '<button type="button" class="btn o" data-ll="csv">' +
          icon("file-spreadsheet") +
          "Export Excel (CSV)</button>"
        : "") +
      '<button type="button" class="btn o" data-ll="close">' +
      (o.close || "Close") +
      "</button>" +
      modalActions
        .map(function (a, i) {
          return (
            '<button type="button" class="btn' +
            (a.cls ? " " + a.cls : "") +
            '" data-ll="' +
            i +
            '">' +
            (a.icon ? icon(a.icon) : "") +
            a.label +
            "</button>"
          );
        })
        .join("") +
      "</div></div>";
    m.classList.add("open");
    m._csv = o.csv;
    m.querySelector(".box").scrollTop = 0;
    icons();
  }
  function closeModal() {
    var m = $("#llm");
    if (m) {
      m.classList.remove("open");
      m.innerHTML = "";
    }
  }
  function modalError(t) {
    var e = $("#llm .ll-err");
    if (e) {
      e.textContent = t;
      e.hidden = false;
      e.scrollIntoView({ block: "nearest" });
    }
  }
  function downloadCSV(c) {
    var txt = c.rows
      .map(function (r) {
        return r
          .map(function (v) {
            v = String(v);
            if (/^[=+\-@]/.test(v)) v = "'" + v;
            return '"' + v.replace(/"/g, '""') + '"';
          })
          .join(",");
      })
      .join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + txt], { type: "text/csv" }));
    a.download = c.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  function report(title, period, head, rows) {
    modal({
      title: title,
      print: true,
      csv: {
        name: title.replace(/[^A-Za-z0-9]+/g, "-") + "-" + period + ".csv",
        rows: [
          head.map(function (h) {
            return h.replace("#", "");
          }),
        ].concat(rows),
      },
      body:
        '<p class="sub">Lingap Lipa · ' +
        (period.length === 7 ? monthName(period) : period) +
        " · Generated " +
        dLong(today()) +
        "</p>" +
        table(
          head,
          rows.map(function (r) {
            return (
              "<tr>" +
              r
                .map(function (v, i) {
                  return head[i].charAt(0) === "#"
                    ? '<td class="num">' + num(v) + "</td>"
                    : "<td>" + esc(v) + "</td>";
                })
                .join("") +
              "</tr>"
            );
          }),
        ),
    });
  }
  function message(title, text, actions) {
    modal({ title: title, body: '<p class="sub">' + text + "</p>", actions: actions });
  }

  /* ---------- document upload ---------- */
  function readFile(file, cb) {
    if (!file) return cb(null);
    var out = { name: file.name, data: null };
    var fr = new FileReader();
    fr.onload = function () {
      if (/^image\//.test(file.type)) {
        var img = new Image();
        img.onload = function () {
          var k = Math.min(1, 900 / Math.max(img.width, img.height)),
            c = document.createElement("canvas");
          c.width = Math.round(img.width * k);
          c.height = Math.round(img.height * k);
          var x = c.getContext("2d");
          x.fillStyle = "#fff";
          x.fillRect(0, 0, c.width, c.height);
          x.drawImage(img, 0, 0, c.width, c.height);
          out.data = c.toDataURL("image/jpeg", 0.72);
          cb(out);
        };
        img.onerror = function () {
          cb(out);
        };
        img.src = fr.result;
      } else {
        if (file.type === "application/pdf" && file.size < 900000) out.data = fr.result;
        cb(out);
      }
    };
    fr.onerror = function () {
      cb(out);
    };
    fr.readAsDataURL(file);
  }

  /* ---------- page engine, session and login ---------- */
  var cfg = null,
    user = null,
    ui = {};
  LL.ui = ui;
  function icons() {
    if (window.lucide) window.lucide.createIcons();
  }
  function sess(v) {
    try {
      var k = "ll.session." + cfg.portal;
      if (v === undefined) return sessionStorage.getItem(k);
      if (v === null) sessionStorage.removeItem(k);
      else sessionStorage.setItem(k, v);
    } catch (e) {
      return v === undefined ? null : v;
    }
  }
  function section(id) {
    return document.getElementById(id);
  }
  function render(force) {
    if (!cfg || !user) return;
    var a = document.activeElement,
      fk = a && a.getAttribute && a.getAttribute("data-f"),
      pos = null;
    try {
      pos = fk && a.selectionStart;
    } catch (e) {}
    function kk(el) {
      var s = el.closest("section");
      return (s ? s.id : "") + ":" + el.getAttribute("data-k");
    }
    var keep = {};
    $$("main [data-k]").forEach(function (el) {
      keep[kk(el)] = el.type === "checkbox" ? el.checked : el.value;
    });
    var scrolls = $$("main .ll-scroll").map(function (el) {
      return el.scrollTop;
    });
    Object.keys(cfg.pages).forEach(function (id) {
      var p = cfg.pages[id],
        el = section(id);
      if (!el) return;
      var isForm = cfg.forms && cfg.forms.indexOf(id) >= 0;
      if (isForm && el.dataset.llr && force !== true && force !== id) return;
      el.innerHTML = p(user);
      el.dataset.llr = "1";
    });
    if (force !== true)
      $$("main [data-k]").forEach(function (el) {
        var k = kk(el);
        if (k in keep) {
          if (el.type === "checkbox") el.checked = keep[k];
          else el.value = keep[k];
        }
      });
    header();
    if (cfg.after) cfg.after(user);
    icons();
    $$("main .ll-scroll").forEach(function (el, i) {
      if (scrolls[i]) el.scrollTop = scrolls[i];
    });
    if (fk) {
      var n = $('main [data-f="' + fk + '"]');
      if (n) {
        n.focus();
        try {
          if (pos != null) n.setSelectionRange(pos, pos);
        } catch (e) {}
      }
    }
  }
  LL.render = render;
  LL.reset = function (id) {
    if (cfg && cfg.onReset) cfg.onReset(id);
    var el = section(id);
    if (el) {
      el.innerHTML = "";
      delete el.dataset.llr;
    }
    render();
    icons();
  };
  function header() {
    var who = cfg.who(user);
    $("header .me .av").textContent = who.initials;
    $("header .me b").textContent = who.name;
    $("header .me small").textContent = who.role;
    var list = myNotes(cfg.noteKey(user)),
      unread = list.filter(function (n) {
        return !n.read;
      }).length;
    var dot = $("header .dot");
    if (dot) {
      dot.textContent = unread;
      dot.hidden = !unread;
    }
    var dd = $("header .dd.n");
    if (dd)
      dd.innerHTML =
        "<h4>Notifications</h4>" +
        (list.slice(0, 4).map(noteHtml).join("") ||
          '<p class="ll-empty">No notifications yet.</p>') +
        '<a class="all" href="notifications.html">View all notifications</a>';
  }
  function noteHtml(n) {
    return (
      '<a class="ni' +
      (n.read ? "" : " ll-unread") +
      '" href="' +
      url(n.link) +
      '" data-act="note" data-id="' +
      n.id +
      '"><span class="i ' +
      n.tone +
      '">' +
      icon(n.icon) +
      "</span><span>" +
      esc(n.text) +
      "<small>" +
      when(n.date) +
      "</small></span></a>"
    );
  }
  function notifList(u) {
    var l = myNotes(cfg.noteKey(u));
    return l.map(noteHtml).join("") || '<p class="ll-empty">No notifications yet.</p>';
  }
  /* each page is its own file: translate the "#page" names used in the app into file names */
  var ROUTES = {
    "#dash": "index.html",
    "#residents": "residents.html",
    "#health": "health-profile.html",
    "#requests": "medicine-requests.html",
    "#reqd": "request-details.html",
    "#distribution": "distribution.html",
    "#consumption": "consumption.html",
    "#reports": "monthly-reports.html",
    "#city": "city-submissions.html",
    "#notifs": "notifications.html",
    "#personnel": "personnel.html",
    "#settings": "settings.html",
  };
  function url(hash) {
    return ROUTES[hash] || hash;
  }
  function go(hash) {
    $$("#nt,#pm,#sbm").forEach(function (c) {
      c.checked = false;
    });
    if (section(hash.slice(1))) {
      var m = $("main");
      if (m) m.scrollTop = 0;
      window.scrollTo(0, 0);
    } else location.href = url(hash);
  }
  function lock(msg) {
    user = null;
    sess(null);
    closeModal();
    document.body.classList.add("ll-locked");
    document.body.classList.remove("ll-guest");
    $$("input.chk").forEach(function (c) {
      if (c.id !== "dk") c.checked = false;
    });
    var box = $("#llLogin");
    if (!box) {
      box = document.createElement("div");
      box.id = "llLogin";
      box.className = "modal out ll-login";
      document.body.appendChild(box);
    }
    var L = cfg.login;
    box.innerHTML =
      '<form class="box" novalidate><span aria-label="Lingap Lipa" class="lg big" role="img"></span><h2 style="font-size:20px">' +
      L.title +
      '</h2><p class="sub">' +
      L.sub +
      "</p>" +
      (msg ? '<div class="note">' + icon("circle-check") + "<span>" + msg + "</span></div>" : "") +
      '<div class="ll-fields">' +
      L.fields
        .map(function (f) {
          return (
            '<label class="f">' +
            f[1] +
            '<input name="' +
            f[0] +
            '" type="' +
            f[2] +
            '" placeholder="' +
            f[3] +
            '" autocomplete="off" required></label>'
          );
        })
        .join("") +
      "</div>" +
      '<p class="ll-err" role="alert" hidden></p><div class="row" style="justify-content:center"><button type="submit" class="btn">' +
      icon("log-in") +
      "Log in</button>" +
      (L.extra || "") +
      "</div></form>";
    box.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      S = load();
      var v = {};
      L.fields.forEach(function (f) {
        v[f[0]] = e.target.elements[f[0]].value.trim();
      });
      var err = box.querySelector(".ll-err");
      if (
        L.fields.some(function (f) {
          return !v[f[0]];
        })
      ) {
        err.textContent =
          "Please fill in " +
          L.fields
            .map(function (f) {
              return f[1].toLowerCase();
            })
            .join(" and ") +
          ".";
        err.hidden = false;
        return;
      }
      var res = L.verify(v);
      if (res.error) {
        err.textContent = res.error;
        err.hidden = false;
        return;
      }
      sess(res.id);
      unlock(res.id, true);
    });
    box.style.display = "";
    icons();
  }
  function unlock(id, fresh) {
    var u = cfg.user(id);
    if (!u) return false;
    user = u;
    Object.keys(ui).forEach(function (k) {
      delete ui[k];
    });
    if (!fresh && cfg.restore) cfg.restore(ui);
    document.body.classList.remove("ll-locked", "ll-guest");
    var box = $("#llLogin");
    if (box) box.remove();
    if (cfg.onLogin && fresh) cfg.onLogin();
    if (fresh) go("#dash");
    render(true);
    return true;
  }
  LL.start = function (c) {
    cfg = c;
    var out = $("#out");
    if (out) out.remove();
    var acts = c.actions;
    document.addEventListener("click", function (e) {
      var t = e.target;
      var lo = t.closest('a[href="#out"],[data-act="logout"]');
      if (lo) {
        e.preventDefault();
        lock("You have been logged out.");
        history.replaceState(null, "", location.pathname + location.search);
        return;
      }
      var m = t.closest("[data-ll]");
      if (m) {
        var k = m.getAttribute("data-ll");
        if (k === "close") closeModal();
        else if (k === "print") {
          document.body.classList.add("ll-printing");
          window.print();
          document.body.classList.remove("ll-printing");
        } else if (k === "csv") downloadCSV($("#llm")._csv);
        else {
          var a = modalActions[+k];
          if (a) a.fn($("#llm"));
        }
        return;
      }
      if (t.id === "llm") {
        closeModal();
        return;
      }
      var el = t.closest("[data-act]");
      if (!el) return;
      var act = el.getAttribute("data-act"),
        id = el.getAttribute("data-id");
      if (act === "note") {
        e.preventDefault();
        var n = S.notes.filter(function (x) {
          return String(x.id) === id;
        })[0];
        if (n) {
          n.read = true;
          if (n.ref && cfg.openRef) cfg.openRef(n.ref);
          persist(S);
          render();
          go(n.link);
        }
        return;
      }
      if (act === "viewSub") {
        e.preventDefault();
        var s = submission(id),
          back = $("#llm.open .ll-body") ? $("#llm").innerHTML : null,
          prev = modalActions;
        modal({
          title: "Barangay medicine requirements",
          body: subForm(s),
          print: true,
          actions: back
            ? [
                {
                  label: "Back",
                  cls: "s",
                  icon: "arrow-left",
                  fn: function (m) {
                    m.innerHTML = back;
                    modalActions = prev;
                    icons();
                  },
                },
              ]
            : [],
        });
        return;
      }
      if (acts[act]) {
        e.preventDefault();
        acts[act](id, el, e, user);
      }
    });
    function onField(e) {
      var f = e.target.getAttribute && e.target.getAttribute("data-f");
      if (!f) return;
      var v = e.target.value;
      if (ui[f] === v) return;
      ui[f] = v;
      render();
    }
    document.addEventListener("input", function (e) {
      if (e.target.tagName === "INPUT" && /^(text|search)$/.test(e.target.type)) onField(e);
    });
    document.addEventListener("change", function (e) {
      onField(e);
      var el = e.target.closest("[data-change]");
      if (el && acts[el.getAttribute("data-change")])
        acts[el.getAttribute("data-change")](el.getAttribute("data-id"), el, e, user);
    });
    addEventListener("storage", function (e) {
      if (e.key === KEY) {
        S = load();
        if (user) {
          if (!cfg.user(user.id || user.email)) lock("Your session ended.");
          else {
            user = cfg.user(user.id || user.email);
            render();
          }
        }
      }
    });
    addEventListener("hashchange", function () {
      $$("#nt,#pm").forEach(function (x) {
        x.checked = false;
      });
      if (cfg.onHash) cfg.onHash(location.hash, user);
    });
    var id = sess();
    if (!(id && unlock(id, false))) lock();
  };

  Object.assign(LL, {
    $: $,
    $$: $$,
    esc: esc,
    num: num,
    sum: sum,
    pad: pad,
    today: today,
    dShort: dShort,
    dLong: dLong,
    when: when,
    monthName: monthName,
    monthShort: monthShort,
    age: age,
    byName: byName,
    topNames: topNames,
    BARANGAYS: BARANGAYS,
    HOME: HOME,
    PUROKS: PUROKS,
    MONTHS: MONTHS,
    PERIOD: PERIOD,
    med: med,
    medName: medName,
    medFull: medFull,
    resident: resident,
    fullName: fullName,
    request: request,
    submission: submission,
    endorsement: endorsement,
    total: total,
    endTotal: endTotal,
    totalsByMed: totalsByMed,
    endItems: endItems,
    cityNeeds: cityNeeds,
    dohEnds: dohEnds,
    usage: usage,
    cityUsage: cityUsage,
    cityDemand: cityDemand,
    prevNeed: prevNeed,
    residentCount: residentCount,
    subRequests: subRequests,
    note: note,
    activity: activity,
    notifList: notifList,
    persist: function () {
      persist(S);
    },
    icon: icon,
    badge: badge,
    stat: stat,
    table: table,
    opts: opts,
    dl: dl,
    btn: btn,
    card: card,
    donut: donut,
    hbars: hbars,
    legend: legend,
    stacked: stacked,
    columns: columns,
    line: line,
    tl: tl,
    reqTrack: reqTrack,
    subTrack: subTrack,
    endTrack: endTrack,
    docPreview: docPreview,
    requestForm: requestForm,
    itemsTable: itemsTable,
    subForm: subForm,
    endForm: endForm,
    modal: modal,
    closeModal: closeModal,
    modalError: modalError,
    message: message,
    report: report,
    downloadCSV: downloadCSV,
    readFile: readFile,
    go: go,
    url: url,
    icons: icons,
    lock: lock,
    setUser: function () {
      if (user) {
        user = cfg.user(user.id || user.email);
        render();
      }
    },
  });
})();
