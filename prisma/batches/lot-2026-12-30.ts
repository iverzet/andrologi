import type { Batch } from "../import-batch-core";

// Lot andrologi.ro 2026-12-30, verificat pe paginile oficiale ale furnizorilor
// (raport loturi-medici-2026-12-30 + completări adresă/telefon din pagini oficiale
// de contact, 2026-12-30). 26 fișe VALIDATA (publicabile automat, modelul cu
// interacțiune minimă aprobat de Mihai), 3 NECESITA_APROBARE (doar propuneri).
// Reținute: Carmen Lapușan și Roxana Andra Coman (specialitate confirmată pe
// pagina echipei EndoPlus, dar andrologia neconfirmată individual) și Cristina
// Bujoreanu (specialitate nedeclarată, absentă din echipa curentă EndoPlus).
// Daniel Damian, Seyed Aghamiri, Ioan Coman și Adrian Grivei au fost confirmați
// nominal pe pagini oficiale (specialitate + andrologie/infertilitate masculină).
// Nicio fotografie: niciuna nu are drepturi clare de republicare.
// CIP necunoscut pentru toți: Registrul Medicilor (CMR) neverificat pentru acest lot.
// Deduplicare față de sitemap-ul live (2026-12-30): niciun slug din lot nu există.
const V = "2026-12-30";

export const batch20261230: Batch = {
  "id": "lot-2026-12-30",
  "site": "andrologi.ro",
  "providers": [
    {
      "name": "Dr. Stelian Ianiotescu",
      "slug": "dr-stelian-ianiotescu-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Stelian Ianiotescu este medic specialist urologie la Spitalul Wellborn Băneasa (București), medic în departamentul de Andrologie-Urologie, cu accent pe infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul Wellborn Băneasa",
          "city": "București",
          "county": "București",
          "address": "Str. Brodina nr. 3, sector 1, București",
          "phone": "031 9105",
          "bookingPhone": "031 9105",
          "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
          "verifiedAt": V,
          "services": [
            {
              "name": "Evaluare și tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
              "verifiedAt": V
            }
          ]
        },
        {
          "clinicName": "Spitalul Wellborn Militari",
          "city": "București",
          "county": "București",
          "address": "Str. Dezrobirii nr. 27-29, sector 6, București",
          "phone": "031 9105",
          "bookingPhone": "031 9105",
          "sourceUrl": "https://www.wellborn.ro/pagina-contact",
          "verifiedAt": V,
          "services": [
            {
              "name": "Evaluare și tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.wellborn.ro/spitale-clinici-laboratoare/andrologie-urologie-1",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Bogdan Gabriel Buzescu",
      "slug": "dr-bogdan-gabriel-buzescu-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Bogdan Gabriel Buzescu este medic specialist urologie la Spitalul Wellborn Militari (București), specializat în andrologie și fertilitate masculină, în echipa de reproducere umană asistată, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.wellborn.ro/articol-programul-fiv-2026-wellborn-speranta-viata-si-reusita",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://www.wellborn.ro/articol-programul-fiv-2026-wellborn-speranta-viata-si-reusita",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul Wellborn Militari",
          "city": "București",
          "county": "București",
          "address": "Str. Dezrobirii nr. 27-29, sector 6, București",
          "phone": "031 9105",
          "bookingPhone": "031 9105",
          "sourceUrl": "https://www.wellborn.ro/pagina-contact",
          "verifiedAt": V,
          "services": [
            {
              "name": "Andrologie și fertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.wellborn.ro/articol-programul-fiv-2026-wellborn-speranta-viata-si-reusita",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.wellborn.ro/articol-programul-fiv-2026-wellborn-speranta-viata-si-reusita",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.wellborn.ro/articol-programul-fiv-2026-wellborn-speranta-viata-si-reusita",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Sorin Nedelea",
      "slug": "dr-sorin-nedelea-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Sorin Nedelea este medic primar urologie la Clinica Gynera (București), specializat în andrologie, infertilitate masculină și microchirurgie, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://gynera.ro/en/our-team/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://gynera.ro/en/our-team/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Clinica Gynera",
          "city": "București",
          "county": "București",
          "address": "Șos. Pipera nr. 43, Floreasca Park, Clădirea A, sector 2, București",
          "phone": "0727 833 833",
          "bookingPhone": "0727 833 833",
          "sourceUrl": "https://gynera.ro/ro/contactati-ne/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Andrologie și infertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://gynera.ro/en/our-team/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://gynera.ro/en/our-team/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://gynera.ro/en/our-team/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Daniel Damian",
      "slug": "dr-daniel-damian-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Daniel Damian este medic primar urologie la Clinica Gynera (București), medic primar urolog specializat în infertilitatea masculină (pagina echipei Gynera), conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://gynera.ro/en/our-team/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://gynera.ro/en/our-team/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Clinica Gynera",
          "city": "București",
          "county": "București",
          "address": "Șos. Pipera nr. 43, Floreasca Park, Clădirea A, sector 2, București",
          "phone": "0727 833 833",
          "bookingPhone": "0727 833 833",
          "sourceUrl": "https://gynera.ro/ro/contactati-ne/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://gynera.ro/en/our-team/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://gynera.ro/en/our-team/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://gynera.ro/en/our-team/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Mihai Bucur",
      "slug": "dr-mihai-bucur-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Mihai Bucur este urologie la Clinica SANADOR Floreasca (București), competență în andrologie și infertilitate masculină, la Clinica SANADOR Floreasca, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
      "verifiedAt": V,
      "officialSpecialty": "Urologie",
      "officialSpecialtySource": "https://www.sanador.ro/urologie-bucuresti",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Clinica SANADOR Floreasca",
          "city": "București",
          "county": "București",
          "address": "Calea Floreasca nr. 165, sector 1, București",
          "phone": "021 9699",
          "bookingPhone": "021 9699",
          "sourceUrl": "https://www.sanador.ro/clinica-sanador-floreasca",
          "verifiedAt": V,
          "services": [
            {
              "name": "Competență în andrologie și infertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Mircea Merticariu",
      "slug": "dr-mircea-merticariu-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Mircea Merticariu este urologie la Clinica SANADOR Floreasca (București), competență în andrologie și infertilitate masculină, la Clinica SANADOR Floreasca, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
      "verifiedAt": V,
      "officialSpecialty": "Urologie",
      "officialSpecialtySource": "https://www.sanador.ro/urologie-bucuresti",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Clinica SANADOR Floreasca",
          "city": "București",
          "county": "București",
          "address": "Calea Floreasca nr. 165, sector 1, București",
          "phone": "021 9699",
          "bookingPhone": "021 9699",
          "sourceUrl": "https://www.sanador.ro/clinica-sanador-floreasca",
          "verifiedAt": V,
          "services": [
            {
              "name": "Competență în andrologie și infertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.sanador.ro/urologie-bucuresti",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Vlad Horia Schițcu",
      "slug": "dr-vlad-horia-schitcu-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Vlad Horia Schițcu este medic primar urologie la Centrul Medical Anastasios Cluj-Napoca (Cluj-Napoca), medic urolog în echipa clinicii, unde consultația de andrologie, sexologie și fertilitate masculină este serviciu listat, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://anastasios.ro/cluj/urologie",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://anastasios.ro/cluj/urologie",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Sănătate sexuală masculină",
        "Infertilitate masculină"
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Consultație andrologie, sexologie, fertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://anastasios.ro/cluj/urologie",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Nucu Alexandru Marica",
      "slug": "dr-nucu-alexandru-marica-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Nucu Alexandru Marica este medic specialist urologie la Centrul Medical Anastasios Cluj-Napoca (Cluj-Napoca), medic urolog în echipa clinicii, unde consultația de andrologie, sexologie și fertilitate masculină este serviciu listat, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://anastasios.ro/cluj/urologie",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://anastasios.ro/cluj/urologie",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Sănătate sexuală masculină",
        "Infertilitate masculină"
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Consultație andrologie, sexologie, fertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://anastasios.ro/cluj/urologie",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Bogdan Ene",
      "slug": "dr-bogdan-ene-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Bogdan Ene este medic primar urologie la Centrul Medical Anastasios Cluj-Napoca (Cluj-Napoca), medic urolog în echipa clinicii, unde consultația de andrologie, sexologie și fertilitate masculină este serviciu listat, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://anastasios.ro/cluj/urologie",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://anastasios.ro/cluj/urologie",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Sănătate sexuală masculină",
        "Infertilitate masculină"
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Consultație andrologie, sexologie, fertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://anastasios.ro/cluj/urologie",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/cluj/urologie",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Victor Silvestru",
      "slug": "dr-victor-silvestru-andrologie-bacau",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Victor Silvestru este medic primar urologie la Centrul Medical Anastasios Bacău (Bacău), medic urolog în echipa clinicii, unde consultația de andrologie (disfuncție erectilă, ejaculare precoce, infertilitate) este serviciu listat, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://anastasios.ro/bacau/urologie",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://anastasios.ro/bacau/urologie",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie",
        "Disfuncție erectilă",
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Centrul Medical Anastasios Bacău",
          "city": "Bacău",
          "county": "Bacău",
          "address": "Strada Vadul Bistriței nr. 29, Bacău",
          "phone": "0771 547 058",
          "bookingPhone": "0771 547 058",
          "sourceUrl": "https://anastasios.ro/bacau/urologie",
          "verifiedAt": V,
          "services": [
            {
              "name": "Consultație andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://anastasios.ro/bacau/urologie",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/bacau/urologie",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/bacau/urologie",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Adelina Miron",
      "slug": "dr-adelina-miron-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Adelina Miron este medic primar urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "statut_colaborator",
          "proposedValue": "Medic primar colaborator, conform paginii Elytis; locația de consultație individuală nu e precizată separat de adresa spitalului",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Anca Mihaela Mircea",
      "slug": "dr-anca-mihaela-mircea-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Anca Mihaela Mircea este medic specialist urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Bogdan Novac",
      "slug": "dr-bogdan-novac-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Bogdan Novac este medic primar urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Cosmin Alexandru Agache",
      "slug": "dr-cosmin-alexandru-agache-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Cosmin Alexandru Agache este medic primar urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Maximilian Hogea",
      "slug": "dr-maximilian-hogea-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Maximilian Hogea este medic primar urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "statut_colaborator",
          "proposedValue": "Medic primar colaborator, conform paginii Elytis; locația de consultație individuală nu e precizată separat de adresa spitalului",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Ion Chiriac",
      "slug": "dr-ion-chiriac-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Ion Chiriac este medic specialist urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Pavel Onofrei",
      "slug": "dr-pavel-onofrei-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Pavel Onofrei este medic primar urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Vadim Macovei",
      "slug": "dr-vadim-macovei-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Vadim Macovei este medic specialist urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Viorel Dragoș Radu",
      "slug": "dr-viorel-dragos-radu-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Viorel Dragoș Radu este medic primar urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "statut_colaborator",
          "proposedValue": "Medic primar colaborator, conform paginii Elytis; locația de consultație individuală nu e precizată separat de adresa spitalului",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Viorica-Andreea Ion",
      "slug": "dr-viorica-andreea-ion-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Viorica-Andreea Ion este medic specialist urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Vlad Rădășanu",
      "slug": "dr-vlad-radasanu-andrologie-iasi",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Vlad Rădășanu este medic primar urologie la Spitalul de Urologie Elytis Iași (Iași), listat nominal la „Medici care tratează” infertilitatea masculină, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Infertilitate masculină"
      ],
      "practices": [
        {
          "clinicName": "Spitalul de Urologie Elytis Iași",
          "city": "Iași",
          "county": "Iași",
          "address": "Strada Gheorghe Săulescu 43 A, 700010 Iași",
          "phone": "031 9006",
          "bookingPhone": "031 9006",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Tratamentul infertilității masculine",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitaldeurologie.ro/afectiuni/infertilitate-masculiina-tratament-modern-elytis/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Seyed Aghamiri",
      "slug": "dr-seyed-aghamiri-andrologie-bucuresti",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Seyed Aghamiri este medic primar urologie-andrologie la Fundația „Dr. Victor Babeș” – Spital General (București), medic primar Urologie-Andrologie în departamentul de urologie al Spitalului General, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.fundatia-victor-babes.ro/urologie/urologie.php",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie-andrologie",
      "officialSpecialtySource": "https://www.fundatia-victor-babes.ro/urologie/urologie.php",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "Fundația „Dr. Victor Babeș” – Spital General",
          "city": "București",
          "county": "București",
          "address": "Șos. Mihai Bravu nr. 281, sector 3, București",
          "phone": "021 317 95 03",
          "bookingPhone": "021 317 95 03",
          "sourceUrl": "https://www.fundatia-victor-babes.ro/contact-spital-general.php",
          "verifiedAt": V,
          "services": [
            {
              "name": "Consultație urologie-andrologie",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.fundatia-victor-babes.ro/urologie/urologie.php",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.fundatia-victor-babes.ro/urologie/urologie.php",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.fundatia-victor-babes.ro/urologie/urologie.php",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Alexandru Cealan",
      "slug": "dr-alexandru-cealan-andrologie-brasov",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Alexandru Cealan este medic primar urologie la Spitalul Sf. Constantin Brașov (Brașov), coordonator al Departamentului de Urologie, cu andrologia între ariile de expertiză, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://spitalulsfconstantin.ro/echipa-medicala/dr-alexandru-cealan/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://spitalulsfconstantin.ro/echipa-medicala/dr-alexandru-cealan/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "Spitalul Sf. Constantin Brașov",
          "city": "Brașov",
          "county": "Brașov",
          "address": "Calea București nr. 318, Brașov",
          "phone": "0268 300 300",
          "bookingPhone": "0268 300 300",
          "sourceUrl": "https://spitalulsfconstantin.ro/contact/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Andrologie (arie de expertiză în ambulator)",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://spitalulsfconstantin.ro/echipa-medicala/dr-alexandru-cealan/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "locatie_ambulatoriu",
          "proposedValue": "Spitalul are mai multe locații în Brașov; afișată adresa spitalului (Calea București 318), locația de ambulatoriu a medicului neprecizată nominal",
          "sourceUrl": "https://spitalulsfconstantin.ro/contact/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://spitalulsfconstantin.ro/echipa-medicala/dr-alexandru-cealan/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://spitalulsfconstantin.ro/echipa-medicala/dr-alexandru-cealan/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Prof. univ. dr. Ioan Coman",
      "slug": "dr-ioan-coman-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Prof. univ. dr. Ioan Coman este medic primar urologie la EndoPlus Clinic (Cluj-Napoca), medic primar urolog, cu andrologia între ariile de interes declarate pe pagina echipei EndoPlus, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "EndoPlus Clinic",
          "city": "Cluj-Napoca",
          "county": "Cluj",
          "address": "Str. Emil Racoviță nr. 54, Cluj-Napoca",
          "phone": "0364 105 543",
          "bookingPhone": "0364 105 543",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Andrologie (arie de interes)",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "adresa_endoplus",
          "proposedValue": "Pagina de contact EndoPlus indică Str. Emil Racoviță nr. 54; pagina „About Us” indică Bld. N. Titulescu nr. 18 (sediu) — de reconfirmat care e adresa de consultație",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Carmen Lapușan",
      "slug": "dr-carmen-lapusan-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "NECESITA_APROBARE",
      "description": "Fișă nepublicată: necesită aprobare. Necesită aprobare: andrologia nu e confirmată individual (arii declarate: urologie generală, infecții urinare); atribuirea era doar la nivel de clinică.",
      "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "verifiedAt": V,
      "officialSpecialty": "Medic primar urologie",
      "officialSpecialtySource": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [],
      "practices": [
        {
          "clinicName": "EndoPlus Clinic",
          "city": "Cluj-Napoca",
          "county": "Cluj",
          "address": "Str. Emil Racoviță nr. 54, Cluj-Napoca",
          "phone": "0364 105 543",
          "bookingPhone": "0364 105 543",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Consultație urologie",
              "category": "UROLOGIE",
              "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "publicare",
          "proposedValue": "Necesită aprobare: andrologia nu e confirmată individual (arii declarate: urologie generală, infecții urinare); atribuirea era doar la nivel de clinică",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "adresa_endoplus",
          "proposedValue": "Pagina de contact EndoPlus indică Str. Emil Racoviță nr. 54; pagina „About Us” indică Bld. N. Titulescu nr. 18 (sediu) — de reconfirmat care e adresa de consultație",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Cristina Bujoreanu",
      "slug": "dr-cristina-bujoreanu-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "NECESITA_APROBARE",
      "description": "Fișă nepublicată: necesită aprobare. Necesită aprobare: specialitatea nu e declarată pe pagina verificată și nu apare în echipa curentă EndoPlus (pagina Our Team, 2026-12-30); afilierea și serviciul andrologic individual neconfirmate.",
      "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "verifiedAt": V,
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [],
      "practices": [],
      "proposals": [
        {
          "field": "publicare",
          "proposedValue": "Necesită aprobare: specialitatea nu e declarată pe pagina verificată și nu apare în echipa curentă EndoPlus (pagina Our Team, 2026-12-30); afilierea și serviciul andrologic individual neconfirmate",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "adresa",
          "proposedValue": "Adresă de practică neconfirmată pentru această fișă",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Roxana Andra Coman",
      "slug": "dr-roxana-andra-coman-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "NECESITA_APROBARE",
      "description": "Fișă nepublicată: necesită aprobare. Necesită aprobare: andrologia nu e confirmată individual (arii declarate: urologie generală, oncologie urologică, endourologie, chirurgie laparoscopică); atribuirea era doar la nivel de clinică.",
      "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [],
      "practices": [
        {
          "clinicName": "EndoPlus Clinic",
          "city": "Cluj-Napoca",
          "county": "Cluj",
          "address": "Str. Emil Racoviță nr. 54, Cluj-Napoca",
          "phone": "0364 105 543",
          "bookingPhone": "0364 105 543",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Consultație urologie",
              "category": "UROLOGIE",
              "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "publicare",
          "proposedValue": "Necesită aprobare: andrologia nu e confirmată individual (arii declarate: urologie generală, oncologie urologică, endourologie, chirurgie laparoscopică); atribuirea era doar la nivel de clinică",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "adresa_endoplus",
          "proposedValue": "Pagina de contact EndoPlus indică Str. Emil Racoviță nr. 54; pagina „About Us” indică Bld. N. Titulescu nr. 18 (sediu) — de reconfirmat care e adresa de consultație",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Adrian Grivei",
      "slug": "dr-adrian-grivei-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Adrian Grivei este medic specialist urologie la EndoPlus Clinic (Cluj-Napoca), medic specialist urolog, cu andrologia între ariile de interes declarate pe pagina echipei EndoPlus, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "EndoPlus Clinic",
          "city": "Cluj-Napoca",
          "county": "Cluj",
          "address": "Str. Emil Racoviță nr. 54, Cluj-Napoca",
          "phone": "0364 105 543",
          "bookingPhone": "0364 105 543",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Andrologie (arie de interes)",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "adresa_endoplus",
          "proposedValue": "Pagina de contact EndoPlus indică Str. Emil Racoviță nr. 54; pagina „About Us” indică Bld. N. Titulescu nr. 18 (sediu) — de reconfirmat care e adresa de consultație",
          "sourceUrl": "https://www.uro-cluj.ro/en/rcontact/",
          "verifiedAt": V
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.uro-cluj.ro/en/cat/endoplus-team/",
          "verifiedAt": V
        }
      ]
    },
    {
      "name": "Dr. Călin Ionuț Semeniuc",
      "slug": "dr-calin-ionut-semeniuc-andrologie-cluj-napoca",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Călin Ionuț Semeniuc este medic specialist urologie la Pro Medical Center (Cluj-Napoca), medic specialist urolog, cu andrologia între ariile de interes, conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://promedicalcenter.ro/en/doctor/dr-semeniuc-calin-ionut/",
      "verifiedAt": V,
      "officialSpecialty": "Medic specialist urologie",
      "officialSpecialtySource": "https://promedicalcenter.ro/en/doctor/dr-semeniuc-calin-ionut/",
      "specialtyVerifiedInRegistry": false,
      "practiceAreas": [
        "Andrologie"
      ],
      "practices": [
        {
          "clinicName": "Pro Medical Center",
          "city": "Cluj-Napoca",
          "county": "Cluj",
          "address": "Strada Cometei 38A, Cluj-Napoca",
          "phone": "0264 430 175",
          "bookingPhone": "0264 430 175",
          "sourceUrl": "https://promedicalcenter.ro/en/contact/",
          "verifiedAt": V,
          "services": [
            {
              "name": "Andrologie (arie de interes)",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://promedicalcenter.ro/en/doctor/dr-semeniuc-calin-ionut/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://promedicalcenter.ro/en/doctor/dr-semeniuc-calin-ionut/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://promedicalcenter.ro/en/doctor/dr-semeniuc-calin-ionut/",
          "verifiedAt": V
        }
      ]
    }
  ]
};
