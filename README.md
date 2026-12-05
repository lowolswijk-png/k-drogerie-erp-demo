# K drogerie Operations — proof of concept

Nederlandstalige ERP-demo met orders, labelvoorbereiding, pakbonnen, CSV-export, productprijzen, restpartijen, voorraadcorrecties en gesimuleerde kanaalsynchronisatie.

Start lokaal met `npm start` en open http://localhost:3000. Geen dependencies vereist. Render: Node web service, build `npm run build`, start `npm start`; of static site met publish path `.` en dezelfde buildopdracht.

Alle klanten, orders, voorraadstanden, omzet en activiteiten zijn demodata. Wijzigingen worden per browser bewaard in localStorage. Er is geen gedeelde database, authenticatie, echte labelgeneratie of live Shopify/n8n/marktplaatsintegratie. Voorraad is uitgedrukt in verkoopverpakkingen. Verzenden wijzigt alleen de demo-orderstatus; voorraadboekingen moeten bij echte integratie met Shopify worden afgestemd.

Logo afkomstig van https://kdrogerie.be/cdn/shop/files/Logo_135x135_1.svg (officiële webshop). De getoonde productnamen zijn geïnspireerd op het publieke assortiment; prijzen en voorraad zijn voorbeelden.

Volgende fase: authenticatie, gedeelde database, SKU/EAN- en bundelmapping, batch/houdbaarheidsbeheer, idempotente n8n-webhooks, reserveringen en retouren, vervoerderskoppeling en foutafhandeling. Bevestig eerst de voorraadverantwoordelijkheid tussen Shopify en ERP.
