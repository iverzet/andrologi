import type { Batch } from "../import-batch-core";

// Lot andrologi.ro 2026-12-31, verificat pe paginile oficiale ale furnizorilor.
// 6 fișe VALIDATA (publicabile automat, modelul cu interacțiune minimă aprobat
// de Mihai), 1 NECESITA_APROBARE (Amel Cirla — unitate/adresă Regina Maria în
// Dolj neconfirmate nominal pe pagina oficială dinamică).
// Ținta de 50 nu a fost atinsă fără coborârea criteriului: serviciul andrologic
// explicit nominal pe pagină oficială e rar (vezi raportul lotului).
// Nicio fotografie: niciuna nu are drepturi clare de republicare.
// CIP necunoscut pentru toți: Registrul Medicilor (CMR) neverificat pentru acest lot.
// Deduplicare față de sitemap-ul live + lotul 2026-12-30 (2026-12-31): niciun slug din lot nu există.
const V = "2026-12-31";

export const batch20261231: Batch = {
  "id": "lot-2026-12-31",
  "site": "andrologi.ro",
  "providers": [
    {
      "name": "Dr. Vlad Tucicovschi",
      "slug": "dr-vlad-tucicovschi-andrologie-timisoara",
      "kind": "DOCTOR",
      "state": "VALIDATA",
      "description": "Dr. Vlad Tucicovschi conduce echipa de urologie a Clinicii Gynatal (Timișoara), unde urologia și andrologia sunt specializate în diagnosticul și tratamentul infertilității masculine, inclusiv recoltare chirurgicală de spermatozoizi (TESE/PESA), conform paginii oficiale a furnizorului. Specialitatea este cea declarată de furnizor; Registrul Medicilor nu a fost verificat pentru această fișă.",
      "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
      "verifiedAt": V,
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Urologie și andrologie pentru infertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.gynatal.ro/en/complementary-services/urology/",
          "verifiedAt": V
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
      "verifiedAt": V,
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Andrologie și fertilitate masculină",
              "category": "ANDROLOGIE",
              "sourceUrl": "https://drmaximsibiu.ro/",
              "verifiedAt": V
            },
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://drmaximsibiu.ro/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://drmaximsibiu.ro/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://drmaximsibiu.ro/",
          "verifiedAt": V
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
      "verifiedAt": V,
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": V
            },
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": V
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
      "verifiedAt": V,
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Disfuncție erectilă",
              "category": "DISFUNCTIE_ERECTILA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": V
            },
            {
              "name": "Infertilitate masculină",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://anastasios.ro/zalau/urologie",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://anastasios.ro/zalau/urologie",
          "verifiedAt": V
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
      "verifiedAt": V,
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Investigarea infertilității masculine (endocrinologie)",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://umanafertility.ro/medici/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": V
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
      "verifiedAt": V,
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
          "verifiedAt": V,
          "services": [
            {
              "name": "Infertilitate masculină (evaluarea bărbatului în cuplu)",
              "category": "INFERTILITATE_MASCULINA",
              "sourceUrl": "https://umanafertility.ro/medici/",
              "verifiedAt": V
            }
          ]
        }
      ],
      "proposals": [
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://umanafertility.ro/medici/",
          "verifiedAt": V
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
      "verifiedAt": V,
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
          "verifiedAt": V,
          "reason": "Fără clinică/adresă verificată fișa nu e publicabilă complet"
        },
        {
          "field": "identificator_profesional",
          "proposedValue": "Necunoscut — Registrul Medicilor neverificat",
          "sourceUrl": "https://www.reginamaria.ro/medici/dr-cirla-amel",
          "verifiedAt": V
        },
        {
          "field": "fotografie",
          "proposedValue": "Fără foto — drepturi de republicare neclare",
          "sourceUrl": "https://www.reginamaria.ro/medici/dr-cirla-amel",
          "verifiedAt": V
        }
      ]
    }
  ]
};
