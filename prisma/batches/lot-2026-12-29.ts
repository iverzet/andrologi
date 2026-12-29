import type { Batch } from "../import-batch-core";

// Lot probă andrologi.ro, verificat 2026-12-29 pe paginile oficiale ale furnizorilor.
// 3 fișe VALIDATA (publicabile), 2 NECESITA_APROBARE (doar propuneri, nepublicate automat).
// Nicio fotografie: niciuna nu are drepturi clare de republicare.
// CIP necunoscut pentru toți: Registrul Medicilor (CMR) neverificat pentru acest lot.
const V = "2026-12-29";

export const batch20261229: Batch = {
  id: "lot-2026-12-29",
  site: "andrologi.ro",
  providers: [
    {
      name: "Dr. Ion Dragomirișteanu",
      slug: "dr-ion-dragomiristeanu-andrologie-ovidiu",
      kind: "DOCTOR",
      state: "VALIDATA",
      description:
        "Dr. Ion Dragomirișteanu este medic primar urologie la Ovidius Clinical Hospital (Ovidiu), " +
        "cu sănătatea sexuală masculină ca domeniu de interes și competență, conform profilului " +
        "publicat de spital. Specialitatea este cea declarată de furnizor; Registrul Medicilor " +
        "nu a fost verificat pentru această fișă.",
      sourceUrl: "https://ovidius-ch.ro/medici/35-dr-ion-dragomiristeanu",
      verifiedAt: V,
      officialSpecialty: "Medic primar urologie",
      officialSpecialtySource: "https://ovidius-ch.ro/medici/35-dr-ion-dragomiristeanu",
      specialtyVerifiedInRegistry: false,
      practiceAreas: ["Sănătate sexuală masculină"],
      practices: [{
        clinicName: "Ovidius Clinical Hospital",
        city: "Ovidiu", county: "Constanța",
        address: "DN 2A, km 202+880, Ovidiu",
        phone: "0241 480 400", bookingPhone: "0241 480 400",
        sourceUrl: "https://ovidius-ch.ro/medici/35-dr-ion-dragomiristeanu",
        verifiedAt: V,
        services: [
          { name: "Diagnosticul și tratamentul afecțiunilor aparatului genital masculin",
            category: "SANATATE_SEXUALA",
            sourceUrl: "https://ovidius-ch.ro/medici/35-dr-ion-dragomiristeanu", verifiedAt: V },
          { name: "Consultație urologie", category: "UROLOGIE",
            sourceUrl: "https://ovidius-ch.ro/specialitati/37-urologie", verifiedAt: V },
        ],
      }],
      proposals: [
        { field: "arie_practica_andrologica", proposedValue: "Sănătate sexuală masculină",
          sourceUrl: "https://ovidius-ch.ro/specialitati/37-urologie", verifiedAt: V,
          reason: "Ambulatoriul listează andrologie, dar serviciul nu e atribuit nominal medicului; fișa spune sănătate sexuală, nu androlog. Prețul din colectare rămâne neverificat, nepublicat." },
        { field: "identificator_profesional", proposedValue: "Necunoscut — Registrul Medicilor neverificat",
          sourceUrl: "https://ovidius-ch.ro/medici/35-dr-ion-dragomiristeanu", verifiedAt: V },
        { field: "fotografie", proposedValue: "Fără foto — drepturi de republicare neclare",
          sourceUrl: "https://ovidius-ch.ro/medici/35-dr-ion-dragomiristeanu", verifiedAt: V },
      ],
    },
    {
      name: "Dr. Ovidiu-Cătălin Nechita",
      slug: "dr-ovidiu-catalin-nechita-andrologie-bucuresti",
      kind: "DOCTOR",
      state: "VALIDATA",
      description:
        "Dr. Ovidiu-Cătălin Nechita este medic specialist urologie cu competență în andrologie, " +
        "conform paginii publicate de Regina Maria, unde consultul de andrologie este listat " +
        "nominal, cu preț și programare. Consultă și la Spitalul Medicover Pipera, al cărui " +
        "profil menționează formarea în andrologie și infertilitate masculină. Specialitatea " +
        "este cea declarată de furnizori; Registrul Medicilor nu a fost verificat pentru această fișă.",
      sourceUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin",
      verifiedAt: V,
      officialSpecialty: "Medic specialist urologie",
      officialSpecialtySource: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin",
      specialtyVerifiedInRegistry: false,
      practiceAreas: ["Andrologie", "Infertilitate masculină"],
      practices: [
        {
          clinicName: "Regina Maria Fertility Institute",
          city: "București", county: "București",
          address: "Regina Maria Fertility Institute, București",
          phone: "021 9268", bookingPhone: "021 9268",
          bookingUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin",
          sourceUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin",
          verifiedAt: V,
          services: [
            { name: "Consult andrologie", category: "ANDROLOGIE", price: 395, currency: "RON",
              priceSourceUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin",
              priceVerifiedAt: V,
              sourceUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin", verifiedAt: V },
          ],
        },
        {
          clinicName: "Spitalul Medicover Pipera",
          city: "București", county: "București",
          address: "Str. Fabrica de Glucoză nr. 11G, sector 2, București",
          phone: "021 9896", bookingPhone: "021 9896",
          sourceUrl: "https://www.medicover.ro/medici/ovidiu-catalin-nechita,4763,d,256",
          verifiedAt: V,
          services: [
            { name: "Consultație urologie", category: "UROLOGIE",
              sourceUrl: "https://www.medicover.ro/medici/ovidiu-catalin-nechita,4763,d,256", verifiedAt: V },
          ],
        },
      ],
      proposals: [
        { field: "adresa_regina_maria", proposedValue: "Adresă stradală neextrasă; afișat clinică + București",
          sourceUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin", verifiedAt: V,
          reason: "De completat adresa stradală de pe pagina oficială a clinicii." },
        { field: "identificator_profesional", proposedValue: "Necunoscut — Registrul Medicilor neverificat",
          sourceUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin", verifiedAt: V },
        { field: "fotografie", proposedValue: "Fără foto — drepturi de republicare neclare",
          sourceUrl: "https://www.reginamaria.ro/medici/dr-nechita-ovidiu-catalin", verifiedAt: V },
      ],
    },
    {
      name: "Dr. Dragoș Mihail Trifu",
      slug: "dr-dragos-mihail-trifu-andrologie-cluj-napoca",
      kind: "DOCTOR",
      state: "VALIDATA",
      description:
        "Dr. Dragoș Mihail Trifu este medic urolog la EndoPlus Clinic (Cluj-Napoca), cu " +
        "consultații de urologie și andrologie și terapie ESWT pentru disfuncție erectilă, " +
        "conform CV-ului publicat de clinică. Gradul profesional diferă între surse și rămâne " +
        "de confirmat în Registrul Medicilor.",
      sourceUrl: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf",
      verifiedAt: V,
      officialSpecialty: "Medic urologie",
      officialSpecialtySource: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf",
      specialtyVerifiedInRegistry: false,
      practiceAreas: ["Andrologie", "Disfuncție erectilă"],
      practices: [{
        clinicName: "EndoPlus Clinic",
        city: "Cluj-Napoca", county: "Cluj",
        address: "Str. Emil Racoviță nr. 54, Cluj-Napoca",
        phone: "0364 105 543", bookingPhone: "0364 105 543",
        sourceUrl: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf",
        verifiedAt: V,
        services: [
          { name: "Consultație andrologie", category: "ANDROLOGIE",
            sourceUrl: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf", verifiedAt: V },
          { name: "ESWT pentru disfuncție erectilă", category: "DISFUNCTIE_ERECTILA",
            sourceUrl: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf", verifiedAt: V },
          { name: "Ecografie aparat uro-genital", category: "DIAGNOSTIC",
            sourceUrl: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf", verifiedAt: V },
        ],
      }],
      proposals: [
        { field: "afiliere_endoplus", proposedValue: "EndoPlus Clinic — de reconfirmat (nu mai apare în lista de pe homepage)",
          sourceUrl: "https://www.uro-cluj.ro/", verifiedAt: V },
        { field: "identificator_profesional", proposedValue: "Necunoscut — Registrul Medicilor neverificat; grad specialist/primar diferă între surse",
          sourceUrl: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf", verifiedAt: V },
        { field: "fotografie", proposedValue: "Fără foto — drepturi de republicare neclare",
          sourceUrl: "https://www.uro-cluj.ro/wp-content/uploads/CVDragosTrifu.pdf", verifiedAt: V },
      ],
    },
    {
      name: "Prof. univ. dr. Bogdan Doroftei",
      slug: "dr-bogdan-doroftei-andrologie-iasi",
      kind: "DOCTOR",
      state: "NECESITA_APROBARE",
      description: "Fișă nepublicată: necesită aprobare (calificare andrologică din teză, fără serviciu andrologic nominal curent).",
      sourceUrl: "https://origyn.ro/echipa-medicala",
      verifiedAt: V,
      officialSpecialty: "Medic primar obstetrică-ginecologie",
      officialSpecialtySource: "https://origyn.ro/echipa-medicala",
      specialtyVerifiedInRegistry: false,
      practiceAreas: ["Infertilitate masculină"],
      practices: [{
        clinicName: "Origyn Fertility Center",
        city: "Iași", county: "Iași",
        address: "Complexul Palas Iași, et. 1, United Business Center (Str. Palat nr. 3C), Iași",
        phone: "0751 263 263", bookingPhone: "0751 263 263",
        sourceUrl: "https://origyn.ro/echipa-medicala", verifiedAt: V,
        services: [{ name: "Evaluare infertilitate masculină (la nivel de clinică)",
          category: "INFERTILITATE_MASCULINA",
          sourceUrl: "https://origyn.ro/echipa-medicala", verifiedAt: V }],
      }],
      proposals: [
        { field: "publicare", proposedValue: "Necesită aprobare: medic sau doar clinică fără medic nominal",
          sourceUrl: "https://origyn.ro/echipa-medicala", verifiedAt: V,
          reason: "Calificarea în andrologie/infertilitate masculină e din teza de abilitare UMF Iași; pe origyn.ro nu există serviciu andrologic nominal curent." },
      ],
    },
    {
      name: "Conf. univ. dr. Daniel Porav-Hodade",
      slug: "dr-daniel-porav-hodade-andrologie-targu-mures",
      kind: "DOCTOR",
      state: "NECESITA_APROBARE",
      description: "Fișă nepublicată: necesită aprobare (andrologie confirmată în CV, fără locație de programare publică).",
      sourceUrl: "https://www.umfst.ro/fileadmin/f_medicina/Cadre_didactice/2025-2026/Departament_M4/Urologie/CV_Porav-Hodade Daniel.pdf",
      verifiedAt: V,
      officialSpecialty: "Medic primar urologie",
      officialSpecialtySource: "https://www.umfst.ro/fileadmin/f_medicina/Cadre_didactice/2025-2026/Departament_M4/Urologie/CV_Porav-Hodade Daniel.pdf",
      specialtyVerifiedInRegistry: false,
      practiceAreas: ["Andrologie", "Disfuncție erectilă"],
      practices: [],
      proposals: [
        { field: "publicare", proposedValue: "Necesită aprobare: fără practică/programare publică confirmată",
          sourceUrl: "https://www.umfst.ro/fileadmin/f_medicina/Cadre_didactice/2025-2026/Departament_M4/Urologie/CV_Porav-Hodade Daniel.pdf",
          verifiedAt: V,
          reason: "Adresa/telefonul din colectare sunt ale universității; nu se publică fișă de programare pe adresa universității." },
      ],
    },
  ],
};
