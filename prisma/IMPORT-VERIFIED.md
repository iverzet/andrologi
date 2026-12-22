# Import manual pentru andrologi.ro

Lotul din 21 decembrie 2026 conține 3 profiluri noi de medici. Sursa și adresa fiecărui profil sunt în `verified-batch.ts`. Nu se importă fotografii, tarife sau date de contact.

## Control înainte de publicare

1. Revizuiește sursele și compară din nou numele și slugurile cu sitemapul. La pregătire existau 112 URL-uri /medici/, inclusiv clinici. Această cifră nu reprezintă un total SQL.
2. Verifică dacă secretul de repository `DATABASE_URL` indică proiectul Neon corect. Nu îl introduce în formularul de rulare.
3. După merge, rulează o singură dată workflow-ul `import-verified.yml` din main cu confirmarea `PUBLICA-3`. Comanda obișnuită de import a întregului catalog nu se folosește pentru acest lot.
4. Verifică totalurile înainte și după în jurnalul tranzacției, apoi sitemapul, profilurile și paginile orașelor. Dacă fluxul se întrerupe, verifică mai întâi baza. O nouă execuție refuză inclusiv slugurile nepublicate.

## Revenire

Doar după confirmarea importului reușit, verifică identitatea și proveniența tuturor profilurilor. Setează exclusiv `isPublished=false` pe slugurile din acest lot folosind contul administrativ autorizat. Nu șterge date. Nu aplica revenirea dacă importul a fost oprit la un conflict.

## Profiluri propuse

- [Dr. Cristian Neciu](https://inovamed.ro/) • Cluj-Napoca • `dr-cristian-neciu-andrologie-cluj-napoca`
- [Dr. Dahmash Ismail](https://dr.aljobory-medicalcenter.ro/androlog-timisoara/) • Timișoara • `dr-dahmash-ismail-andrologie-timisoara`
- [Dr. Vlad Tucicovschi](https://www.gynatal.ro/ro/servicii-complementare/urologie/) • Timișoara • `dr-vlad-tucicovschi-andrologie-timisoara`
