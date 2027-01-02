import type { Batch } from "../import-batch-core";

// Lot andrologi.ro 2027-01-02, verificat pe paginile oficiale ale furnizorilor.
// 20 fișe noi VALIDATA (4 medici nominali + 16 servicii/clinici cu andrologie /
// infertilitate masculină / disfuncție erectilă declarate oficial, adresă oficială
// completă) + restanța lotului 2026-12-31 nepublicată (6 VALIDATA + 1
// NECESITA_APROBARE Amel Cirla, surse reverificate accesibile 2027-01-02,
// verifiedAt păstrat 2026-12-31). Total publicabil: 26. Ținta de 50 nu a fost
// atinsă fără coborârea criteriului.
// Nicio fotografie: niciuna nu are drepturi clare de republicare.
// CIP necunoscut: Registrul Medicilor (CMR) neverificat.
// Deduplicare față de catalogul live (141 fișe: 115 sitemap + 26 lot 2026-12-30)
// și lista de 151 sluguri cunoscute: niciun slug din lot nu există live.
export const batch20270102: Batch = {
  "id": "lot-2027-01-02",
  "site": "andrologi.ro",
  "providers": [
    {
      "name": "Metropolitan Hospital București — Urologie și Andrologie",
      "slug": "metropolitan-hospital-bucuresti-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Metropolitan Hospital (Affidea Hospitals | Metropolitan, București) declară pe pagina oficială servicii de urologie și andrologie, inclusiv pentru infertilitatea masculină. Fișă de serviciu/clinică, fără medic androlog nominal; Registrul Medicilor nu a fost verificat.",
      "sourceUrl": "https://metropolitan-hospital.ro/en/specialitati/urologie/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Metropolitan Hospital",
          "city": "București",
          "county": "București",
          "address": "Str. Șerban Vodă nr. 95-101, București",
          "phone": "021 9676",
          "bookingPhone": "021 9676",
          "sourceUrl": "https://metropolitan-hospital.ro/en/specialitati/urologie/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Urologie și andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://metropolitan-hospital.ro/en/specialitati/urologie/",
              "verifiedAt": "2027-01-02"
            },
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://metropolitan-hospital.ro/en/specialitati/urologie/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://metropolitan-hospital.ro/en/specialitati/urologie/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Clinica Wellborn Băneasa — Urologie-Andrologie",
      "slug": "clinica-wellborn-baneasa-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Clinica Wellborn Băneasa (București) declară pe pagina oficială Departamentul de Urologie-Andrologie, cu accent deosebit pe infertilitatea masculină. Fișă de serviciu/clinică; medicii listați sunt deja în catalog separat.",
      "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Clinica Wellborn Băneasa",
          "city": "București",
          "county": "București",
          "address": "Str. Brodina nr. 3, sector 1, București",
          "phone": "031.9105",
          "bookingPhone": "031.9105",
          "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Urologie-Andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
              "verifiedAt": "2027-01-02"
            },
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Clinica Wellborn Militari — Andrologie și Urologie",
      "slug": "clinica-wellborn-militari-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Clinica Wellborn Militari (București) declară pe pagina oficială Departamentul de Andrologie și Urologie. Fișă de serviciu/clinică; medicul listat este deja în catalog separat.",
      "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "Clinica Wellborn Militari",
          "city": "București",
          "county": "București",
          "address": "Str. Dezrobirii nr. 27-29, sector 6, București",
          "phone": "031.9105",
          "bookingPhone": "031.9105",
          "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Andrologie și urologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Centrul FIV SANADOR Floreasca — Andrologie",
      "slug": "centrul-fiv-sanador-floreasca-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Centrul FIV SANADOR, în Spitalul de Zi SANADOR Floreasca (București), declară pe pagina oficială consultații de urologie, andrologie și obstetrică-ginecologie, în contextul fertilității. Fișă de serviciu/clinică, fără medic androlog nominal.",
      "sourceUrl": "https://www.sanador.ro/spital-zi-floreasca",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Centrul FIV SANADOR Floreasca",
          "city": "București",
          "county": "București",
          "address": "Calea Floreasca nr. 165, București",
          "phone": "021.9699",
          "bookingPhone": "021.9699",
          "sourceUrl": "https://www.sanador.ro/spital-zi-floreasca",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Consultații de andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.sanador.ro/spital-zi-floreasca",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.sanador.ro/spital-zi-floreasca",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Gynera Fertility Center București — Urologie și Andrologie",
      "slug": "gynera-fertility-center-bucuresti-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Gynera Fertility Center (București) declară pe pagina oficială servicii de urologie și andrologie, inclusiv pentru disfuncție erectilă și infertilitate. Fișă de serviciu/clinică, fără medic androlog nominal nou.",
      "sourceUrl": "https://gynera.ro/en/complementary-services/urology-andrology/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Gynera Fertility Center",
          "city": "București",
          "county": "București",
          "address": "Șos. Pipera nr. 43, Floreasca Park, Building A, București",
          "phone": "+40 727 833 833",
          "bookingPhone": "+40 727 833 833",
          "sourceUrl": "https://gynera.ro/en/complementary-services/urology-andrology/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Urologie și andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://gynera.ro/en/complementary-services/urology-andrology/",
              "verifiedAt": "2027-01-02"
            },
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://gynera.ro/en/complementary-services/urology-andrology/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://gynera.ro/en/complementary-services/urology-andrology/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "LaurusMedical Ploiești — Sexologie-Andrologie",
      "slug": "laurusmedical-ploiesti-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "LaurusMedical Ploiești declară pe pagina oficială investigație de sexologie-andrologie. Fișă de serviciu/clinică, fără medic androlog nominal; locația din Focșani este deja în catalog separat.",
      "sourceUrl": "https://www.laurusmedical.ro/en/ploiesti/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Sănătate sexuală masculină"
      ],
      "practices": [
        {
          "clinicName": "LaurusMedical Ploiești",
          "city": "Ploiești",
          "county": "Prahova",
          "address": "Str. Mihai Bravu nr. 5, Ploiești",
          "phone": "0244 535 888",
          "bookingPhone": "0244 535 888",
          "sourceUrl": "https://www.laurusmedical.ro/en/ploiesti/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Investigație sexologie-andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.laurusmedical.ro/en/ploiesti/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.laurusmedical.ro/en/ploiesti/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Dr. Ștefan-Claudiu Cîrciumaru",
      "slug": "dr-stefan-claudiu-circiumaru-andrologie-voluntari",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Ștefan-Claudiu Cîrciumaru este medic specialist urolog la Balcangiu-Stroescu Clinic (Voluntari), cu evaluarea și tratamentul disfuncției erectile declarate nominal pe pagina oficială a clinicii. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Balcangiu-Stroescu Clinic",
          "city": "Voluntari",
          "county": "Ilfov",
          "address": "Strada Erou Iancu Nicolae nr. 29, Voluntari",
          "phone": "+40 747 777 107",
          "bookingPhone": "+40 747 777 107",
          "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Evaluarea și tratamentul disfuncției erectile",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
          "verifiedAt": "2027-01-02"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
          "verifiedAt": "2027-01-02"
        }
      ],
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://balcangiu-stroescu.ro/en/team",
      "specialtyVerifiedInRegistry": false
    },
    {
      "name": "Dr. Valentin Iordache",
      "slug": "dr-valentin-iordache-andrologie-voluntari",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Valentin Iordache este medic primar urolog la Balcangiu-Stroescu Clinic (Voluntari), cu evaluarea și tratamentul disfuncției erectile declarate nominal pe pagina oficială a clinicii. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Balcangiu-Stroescu Clinic",
          "city": "Voluntari",
          "county": "Ilfov",
          "address": "Strada Erou Iancu Nicolae nr. 29, Voluntari",
          "phone": "+40 747 777 107",
          "bookingPhone": "+40 747 777 107",
          "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Evaluarea și tratamentul disfuncției erectile",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
          "verifiedAt": "2027-01-02"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://balcangiu-stroescu.ro/en/team",
          "verifiedAt": "2027-01-02"
        }
      ],
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://balcangiu-stroescu.ro/en/team",
      "specialtyVerifiedInRegistry": false
    },
    {
      "name": "Umana Fertility București — Laborator de Andrologie",
      "slug": "umana-fertility-bucuresti-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Umana Fertility București declară pe pagina oficială laboratorul de andrologie, unde este investigată sănătatea reproductivă masculină. Fișă de serviciu/clinică; medicii listați sunt deja în catalog separat.",
      "sourceUrl": "https://umanafertility.ro/medici/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Umana Fertility București",
          "city": "București",
          "county": "București",
          "address": "Str. Sergent Constantin Ghercu nr. 1A, sector 6, București",
          "phone": "031 9897",
          "bookingPhone": "031 9897",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Laborator de andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://umanafertility.ro/medici/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Regina Maria Policlinica Băneasa — Andrologie",
      "slug": "regina-maria-policlinica-baneasa-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Regina Maria Policlinica Băneasa (București) declară pe pagina oficială consult și control de andrologie. Fișă de serviciu/clinică, fără medic androlog nominal.",
      "sourceUrl": "https://www.reginamaria.ro/clinici/policlinica-baneasa/investigatii?page=1",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "Regina Maria Policlinica Băneasa",
          "city": "București",
          "county": "București",
          "address": "Str. Ion Ionescu de la Brad nr. 1A, sector 1, București",
          "phone": "021 9268",
          "bookingPhone": "021 9268",
          "sourceUrl": "https://www.reginamaria.ro/clinici/policlinica-baneasa/investigatii?page=1",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Consult andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.reginamaria.ro/clinici/policlinica-baneasa/investigatii?page=1",
              "verifiedAt": "2027-01-02"
            },
            {
              "name": "Control andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.reginamaria.ro/clinici/policlinica-baneasa/investigatii?page=1",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.reginamaria.ro/clinici/policlinica-baneasa/investigatii?page=1",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Centrul Medical Anastasios Cluj-Napoca — Andrologie",
      "slug": "centrul-medical-anastasios-cluj-napoca-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Centrul Medical Anastasios Cluj-Napoca declară pe pagina oficială consultație de andrologie, sexologie și fertilitate masculină. Fișă de serviciu/clinică; medicii urologi listați sunt deja în catalog separat.",
      "sourceUrl": "https://anastasios.ro/cluj/urologie",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină",
        "Sănătate sexuală masculină"
      ],
      "practices": [
        {
          "clinicName": "Centrul Medical Anastasios Cluj-Napoca",
          "city": "Cluj-Napoca",
          "county": "Cluj",
          "address": "Strada Lunii nr. 2A, Cluj-Napoca",
          "phone": "0771 547 033",
          "bookingPhone": "0771 547 033",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Consultație andrologie, sexologie, fertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://anastasios.ro/cluj/urologie",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Centrul Medical Promedis Cluj-Napoca — Andrologie",
      "slug": "centrul-medical-promedis-cluj-napoca-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Centrul Medical Promedis Cluj-Napoca declară pe pagina oficială urologie și andrologie, cu consultații de andrologie pentru investigarea problemelor de infertilitate. Fișă de serviciu/clinică, fără medic androlog nominal.",
      "sourceUrl": "https://promedis.ro/servicii/urologie/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Centrul Medical Promedis",
          "city": "Cluj-Napoca",
          "county": "Cluj",
          "address": "Str. București nr. 80-82, Cluj-Napoca",
          "phone": "+40 751 778 573",
          "bookingPhone": "+40 751 778 573",
          "sourceUrl": "https://promedis.ro/servicii/urologie/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Consultații andrologie – investigarea problemelor de infertilitate",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://promedis.ro/servicii/urologie/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://promedis.ro/servicii/urologie/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Telios Care Florești — Sănătate Sexuală Masculină",
      "slug": "telios-care-floresti-sanatate-sexuala-masculina",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Telios Care (Florești, Cluj) declară pe pagina oficială servicii de sănătate sexuală masculină prin telemedicină, inclusiv disfuncție erectilă. Fișă de serviciu/clinică, fără medic nominal.",
      "sourceUrl": "https://www.telios.ro/en/sanatate-sexuala-barbati",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Disfuncție erectilă",
        "Sănătate sexuală masculină"
      ],
      "practices": [
        {
          "clinicName": "Telios Care",
          "city": "Florești",
          "county": "Cluj",
          "address": "Str. Avram Iancu nr. 500, Florești",
          "phone": "+40 373 78 78 00",
          "bookingPhone": "+40 373 78 78 00",
          "sourceUrl": "https://www.telios.ro/en/sanatate-sexuala-barbati",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Sănătate sexuală masculină – disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://www.telios.ro/en/sanatate-sexuala-barbati",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.telios.ro/en/sanatate-sexuala-barbati",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Regina Maria Campus Medical Iași — Andrologie",
      "slug": "regina-maria-campus-medical-iasi-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Regina Maria Campus Medical Iași declară pe pagina oficială consult de andrologie. Fișă de serviciu/clinică, fără medic androlog nominal.",
      "sourceUrl": "https://www.reginamaria.ro/clinici/campus-medical-iasi/investigatii",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "Regina Maria Campus Medical Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Grigore Ureche nr. 3, bloc W. Ghe Sontu, parter, Iași",
          "phone": "021 9268",
          "bookingPhone": "021 9268",
          "sourceUrl": "https://www.reginamaria.ro/clinici/campus-medical-iasi/investigatii",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Consult andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.reginamaria.ro/clinici/campus-medical-iasi/investigatii",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.reginamaria.ro/clinici/campus-medical-iasi/investigatii",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Spitalul de Urologie Elytis Iași — Infertilitate Masculină",
      "slug": "spitalul-de-urologie-elytis-iasi-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Spitalul de Urologie Elytis Iași declară pe pagina oficială tratament modern pentru infertilitatea masculină, cu evaluare andrologică. Fișă de serviciu/clinică, fără medic androlog nominal.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu nr. 43 A, Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Infertilitate masculină – evaluare andrologică",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Dr. Nicolae Stoican",
      "slug": "dr-nicolae-stoican-andrologie-suceava",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Nicolae Stoican este medic primar urolog la Artio Medica (Suceava), unde pagina oficială declară terapia cu unde de șoc (LI-ESWT) folosită în disfuncția erectilă. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://artio.ro/urologie/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Artio Medica",
          "city": "Suceava",
          "county": "Suceava",
          "address": "Strada Alexandru cel Bun nr. 5A, Suceava",
          "phone": "0771 153 048",
          "bookingPhone": "0771 153 048",
          "sourceUrl": "https://artio.ro/urologie/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Terapie cu unde de șoc (LI-ESWT) în disfuncția erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://artio.ro/urologie/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://artio.ro/urologie/",
          "verifiedAt": "2027-01-02"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://artio.ro/urologie/",
          "verifiedAt": "2027-01-02"
        }
      ],
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://artio.ro/urologie/",
      "specialtyVerifiedInRegistry": false
    },
    {
      "name": "Dr. Valentin Vărgatu",
      "slug": "dr-valentin-vargatu-andrologie-ramnicu-valcea",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Valentin Vărgatu este medic specialist urolog la Clinica Medstoria (Râmnicu Vâlcea), unde pagina oficială declară tratamentul disfuncției erectile. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://clinicamedstoria.ro/urologie/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Clinica Medstoria",
          "city": "Râmnicu Vâlcea",
          "county": "Vâlcea",
          "address": "Str. Patriarh Iustinian Marina nr. 45, Râmnicu Vâlcea",
          "phone": "0744 73 72 73",
          "bookingPhone": "0744 73 72 73",
          "sourceUrl": "https://clinicamedstoria.ro/urologie/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Tratamentul disfuncției erectile",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://clinicamedstoria.ro/urologie/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://clinicamedstoria.ro/urologie/",
          "verifiedAt": "2027-01-02"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://clinicamedstoria.ro/urologie/",
          "verifiedAt": "2027-01-02"
        }
      ],
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://clinicamedstoria.ro/urologie/",
      "specialtyVerifiedInRegistry": false
    },
    {
      "name": "Ovidius Clinical Hospital Ovidiu — Urologie și Andrologie",
      "slug": "ovidius-clinical-hospital-ovidiu-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Ovidius Clinical Hospital (Ovidiu, Constanța) declară pe pagina oficială urologie și andrologie, inclusiv injecție intracavernoasă pentru tratamentul disfuncției erectile; catalogul oficial de prețuri are secțiune de andrologie. Fișă de serviciu/clinică, fără medic androlog nominal.",
      "sourceUrl": "https://ovidius-ch.ro/en/specialitati/37-urology",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Ovidius Clinical Hospital",
          "city": "Ovidiu",
          "county": "Constanța",
          "address": "DN 2A, km 202+880, Ovidiu",
          "phone": "0241 480 400",
          "bookingPhone": "0241 480 400",
          "sourceUrl": "https://ovidius-ch.ro/en/specialitati/37-urology",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://ovidius-ch.ro/en/specialitati/37-urology",
              "verifiedAt": "2027-01-02"
            },
            {
              "name": "Injecție intracavernoasă – tratament disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://ovidius-ch.ro/en/specialitati/37-urology",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://ovidius-ch.ro/en/specialitati/37-urology",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Eva Med Center Constanța — Laborator de Andrologie",
      "slug": "eva-med-center-constanta-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Eva Med Center Constanța declară pe pagina oficială laboratorul de andrologie (spermogramă, test Halosperm). Fișă de serviciu/clinică, fără medic androlog nominal.",
      "sourceUrl": "https://evamedcenter.ro/servicii/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Eva Med Center",
          "city": "Constanța",
          "county": "Constanța",
          "address": "Bd. Mamaia nr. 281, et. 1, Constanța",
          "phone": "0784 611 611",
          "bookingPhone": "0784 611 611",
          "sourceUrl": "https://evamedcenter.ro/servicii/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Laborator de andrologie – spermogramă, test Halosperm",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://evamedcenter.ro/servicii/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://evamedcenter.ro/servicii/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Lux-Ro Centru de Diagnostic Botoșani — Urologie",
      "slug": "lux-ro-centru-diagnostic-botosani-andrologie",
      "kind": "CLINIC",
      "state": "VALIDATA",
      "description": "Lux-Ro Centru de Diagnostic Botoșani declară pe pagina oficială de urologie disfuncția erectilă și infertilitatea masculină. Fișă de serviciu/clinică, fără medic nominal.",
      "sourceUrl": "https://lux-ro.ro/urologie/",
      "verifiedAt": "2027-01-02",
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Lux-Ro Centru de Diagnostic",
          "city": "Botoșani",
          "county": "Botoșani",
          "address": "Str. Poștei nr. 9, Botoșani",
          "phone": "0725 511 342",
          "bookingPhone": "0725 511 342",
          "sourceUrl": "https://lux-ro.ro/urologie/",
          "verifiedAt": "2027-01-02",
          "services": [
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://lux-ro.ro/urologie/",
              "verifiedAt": "2027-01-02"
            },
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://lux-ro.ro/urologie/",
              "verifiedAt": "2027-01-02"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://lux-ro.ro/urologie/",
          "verifiedAt": "2027-01-02"
        }
      ]
    },
    {
      "name": "Dr. Vlad Tucicovschi",
      "slug": "dr-vlad-tucicovschi-andrologie-timisoara",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Vlad Tucicovschi conduce echipa de urologie a Clinicii Gynatal (Timișoara), unde urologia și andrologia sunt specializate în diagnosticul și tratamentul infertilității masculine, inclusiv recoltare chirurgicală de spermatozoizi (TESE/PESA), conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
      "verifiedAt": "2026-12-31",
      "officialSpecialty": "Urologie (lider al echipei de urologie, grad nedeclarat pe pagină)",
      "officialSpecialtySource": "https://www.gynatal.ro/en/complementary-services/urology/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Clinica Gynatal",
          "city": "Timișoara",
          "county": "Timiș",
          "address": "Str. Protopop George Dragomir nr. 1, Timișoara",
          "phone": "0256 240 250",
          "bookingPhone": "0256 240 250",
          "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
          "verifiedAt": "2026-12-31",
          "services": [
            {
              "name": "Urologie și andrologie pentru infertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
              "verifiedAt": "2026-12-31"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
          "verifiedAt": "2026-12-31"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
          "verifiedAt": "2026-12-31"
        }
      ]
    },
    {
      "name": "Dr. Radu Maxim",
      "slug": "dr-radu-maxim-andrologie-sibiu",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Radu Maxim este medic primar urolog la Clinica Simbio Med (Sibiu), cu domenii declarate andrologie și fertilitate masculină: disfuncție erectilă, varicocel și evaluarea bărbatului în cuplul care își dorește un copil, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://drmaximsibiu.ro/",
      "verifiedAt": "2026-12-31",
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://drmaximsibiu.ro/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină",
        "Disfuncție erectilă"
      ],
      "practices": [
        {
          "clinicName": "Clinica Simbio Med",
          "city": "Sibiu",
          "county": "Sibiu",
          "address": "Strada Școala de Înot nr. 1, ap. 30, 550400 Sibiu",
          "phone": "0756 516 516",
          "bookingPhone": "0756 516 516",
          "sourceUrl": "https://drmaximsibiu.ro/",
          "verifiedAt": "2026-12-31",
          "services": [
            {
              "name": "Andrologie și fertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://drmaximsibiu.ro/",
              "verifiedAt": "2026-12-31"
            },
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://drmaximsibiu.ro/",
              "verifiedAt": "2026-12-31"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://drmaximsibiu.ro/",
          "verifiedAt": "2026-12-31"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://drmaximsibiu.ro/",
          "verifiedAt": "2026-12-31"
        }
      ]
    },
    {
      "name": "Dr. Vlad-Ionuț Cojocariu",
      "slug": "dr-vlad-ionut-cojocariu-andrologie-zalau",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Vlad-Ionuț Cojocariu este medic urolog în echipa Centrului Medical Anastasios Zalău, unde pagina oficială de urologie listează nominal medicii care consultă și afecțiunile disfuncție erectilă și infertilitate masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://anastasios.ro/zalau/urologie",
      "verifiedAt": "2026-12-31",
      "officialSpecialty": "Medic urolog (grad nedeclarat pe pagină)",
      "officialSpecialtySource": "https://anastasios.ro/zalau/urologie",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Disfuncție erectilă",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Centrul Medical Anastasios Zalău",
          "city": "Zalău",
          "county": "Sălaj",
          "address": "Strada Simion Bărnuțiu nr. 2, Bloc Scala, Sc. A, Et. 1, Ap. 37, Zalău",
          "phone": "0772 152 442",
          "bookingPhone": "0772 152 442",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": "2026-12-31",
          "services": [
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": "2026-12-31"
            },
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": "2026-12-31"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": "2026-12-31"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": "2026-12-31"
        }
      ]
    },
    {
      "name": "Dr. Cristian Neciu",
      "slug": "dr-cristian-neciu-andrologie-zalau",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Cristian Neciu este medic specialist urologie în echipa Centrului Medical Anastasios Zalău, unde pagina oficială de urologie listează nominal medicii care consultă și afecțiunile disfuncție erectilă și infertilitate masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://anastasios.ro/zalau/urologie",
      "verifiedAt": "2026-12-31",
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://anastasios.ro/zalau/urologie",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Disfuncție erectilă",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Centrul Medical Anastasios Zalău",
          "city": "Zalău",
          "county": "Sălaj",
          "address": "Strada Simion Bărnuțiu nr. 2, Bloc Scala, Sc. A, Et. 1, Ap. 37, Zalău",
          "phone": "0772 152 442",
          "bookingPhone": "0772 152 442",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": "2026-12-31",
          "services": [
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": "2026-12-31"
            },
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": "2026-12-31"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": "2026-12-31"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": "2026-12-31"
        }
      ]
    },
    {
      "name": "Dr. Daniel Diaconu",
      "slug": "dr-daniel-diaconu-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Daniel Diaconu este medic specialist endocrinologie la Umana Fertility (București) și declară pe pagina oficială că și-a dedicat expertiza investigării infertilității din perspectiva endocrinologiei, atât pentru femei, cât și pentru bărbați. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://umanafertility.ro/medici/",
      "verifiedAt": "2026-12-31",
      "officialSpecialty": "Medic specialist endocrinologie",
      "officialSpecialtySource": "https://umanafertility.ro/medici/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Umana Fertility",
          "city": "București",
          "county": "București",
          "address": "The Bridge II, Str. Sergent Constantin Ghercu nr. 1A, sector 6, București",
          "phone": "031 9897",
          "bookingPhone": "031 9897",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2026-12-31",
          "services": [
            {
              "name": "Investigarea infertilității masculine (endocrinologie)",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://umanafertility.ro/medici/",
              "verifiedAt": "2026-12-31"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2026-12-31"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2026-12-31"
        }
      ]
    },
    {
      "name": "Dr. Florin Tănase",
      "slug": "dr-florin-tanase-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Florin Tănase este medic primar urologie la Umana Fertility (București); pagina oficială îl prezintă în echipa clinicii de fertilitate declarând că diagnosticul de infertilitate este atribuit bărbatului din cuplu în aproape jumătate din cazuri și că ajută pacienții și cuplul să aibă un copil. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://umanafertility.ro/medici/",
      "verifiedAt": "2026-12-31",
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://umanafertility.ro/medici/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Umana Fertility",
          "city": "București",
          "county": "București",
          "address": "The Bridge II, Str. Sergent Constantin Ghercu nr. 1A, sector 6, București",
          "phone": "031 9897",
          "bookingPhone": "031 9897",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2026-12-31",
          "services": [
            {
              "name": "Infertilitate masculină (evaluarea bărbatului în cuplu)",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://umanafertility.ro/medici/",
              "verifiedAt": "2026-12-31"
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2026-12-31"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": "2026-12-31"
        }
      ]
    },
    {
      "name": "Dr. Amel Cirla",
      "slug": "dr-amel-cirla-andrologie-craiova",
      "kind": "DOCTOR",
      "state": "NECESITA_APROBARE",
      "description": "Dr. Amel Cirla este medic primar endocrinologie în rețeaua Regina Maria (consultații în județul Dolj), cu arii de interes declarate pe pagina oficială: patologie testiculară, infertilitate de cuplu și disfuncții erectile. Unitatea și adresa exactă nu se extrag din pagina oficială dinamică, deci fișa nu se publică automat. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.reginamaria.ro/medici/dr-cirla-amel",
      "verifiedAt": "2026-12-31",
      "officialSpecialty": "Medic primar endocrinologie",
      "officialSpecialtySource": "https://www.reginamaria.ro/medici/dr-cirla-amel",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Disfuncție erectilă",
        "Infertilitate masculină"
      ],
      "practices": [],
      "proposals": [
        {
          "field": "locatie",
          "proposedValue": "Unitate Regina Maria în Dolj neconfirmată nominal pe pagina oficială (doar județul Dolj); adresă de confirmat înainte de publicare",
          "sourceUrl": "https://www.reginamaria.ro/medici/dr-cirla-amel",
          "verifiedAt": "2026-12-31",
          "reason": "Fără clinică/adresă verificată fișa nu e publicabilă complet"
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.reginamaria.ro/medici/dr-cirla-amel",
          "verifiedAt": "2026-12-31"
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.reginamaria.ro/medici/dr-cirla-amel",
          "verifiedAt": "2026-12-31"
        }
      ]
    }
  ]
};
