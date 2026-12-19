/* ===== Reise 2: Mallorca, Valencia, Alicante (25.12.2026 bis 01.01.2027). Koordinaten aus OpenStreetMap (Nominatim). Texte direkt auf Deutsch.
   Welche Reise gilt, entscheidet S.trip.id ('t1' Barcelona, 't2' diese Reise). CITY zeigt auf die gewählte Reise. ===== */
var TRIPS={t1:{id:'t1',name:'Barcelona',depart:'2026-10-20',back:'2026-10-25',city:'Barcelona',legs:[{city:'Hannover',code:'HAJ',region:'DE'},{city:'Barcelona',code:'BCN',region:'EU'},{city:'Hannover',code:'HAJ',region:'DE'}]},
 t2:{id:'t2',name:'Mallorca · Valencia · Alicante',short:'Spanien',depart:'2026-12-25',back:'2027-01-01',city:'Spanien',legs:[{city:'Hannover',code:'HAJ',region:'DE'},{city:'Palma',code:'PMI',region:'EU'},{city:'Valencia',code:'VLC',region:'EU'},{city:'Alicante',code:'ALC',region:'EU'},{city:'Hannover',code:'HAJ',region:'DE'}]}};
var TRIP_ID=(function(){try{var s=JSON.parse(localStorage.getItem('kofferforscher.v1')||'null');return s&&s.trip&&s.trip.id==='t2'?'t2':'t1'}catch(e){return 't1'}})();
/* Ort: P(id, Name, lat, lng, Art, Zeit, Kinder-Satz, Info für Eltern, Thema, Frage[4]) */
function P(id,n,lat,lng,k,t,kid,why,th,q,extra){var o={id:id,n:n,lat:lat,lng:lng,k:k,t:t,c:'Preis vor Ort prüfen',kid:kid,why:why,tip:'',th:th,q:q};if(extra)for(var x in extra)o[x]=extra[x];return o}
var CITY_MAL=[
{id:'m1',dow:'Fr',date:'25 Dez',city:'Palma',title:'Weihnachts-Flug nach Palma',area:'Hannover · Palma',start:'Flughafen Hannover (HAJ)',budget:'',
 lede:'Reisetag: Koffer, Flug und am Abend die ersten Lichter in Palma.',
 stops:[
 P('m_haj','Flughafen Hannover',52.46145,9.68674,'see','Start','Such die Anzeigetafel und finde dein Flugziel: PMI.','Departure airport.','stadt',['Wohin fliegt ihr heute?','Nach Palma auf Mallorca','Nach Island','Nach Amerika']),
 P('m_pmi','Flughafen Palma (PMI)',39.55322,2.72903,'see','Ankunft','Schau aus dem Fenster: Wie sieht Mallorca von oben aus?','Arrival airport. Check transfer to the hotel in advance.','hoch',['Auf welcher Insel landet ihr?','Mallorca','Sylt','Kreta']),
 P('m_born','Passeig del Born',39.57011,2.64678,'see','Abend','Zähl die Lichter an den Bäumen.','Tree-lined boulevard in the old town, usually decorated at Christmas.','stadt',['Was ist der Passeig del Born?','Eine Allee mit Bäumen mitten in Palma','Ein Berg','Ein Strand']),
 P('m_seu','Kathedrale La Seu',39.56747,2.64817,'view','Abend','Schau am Abend zur Kathedrale hoch. Sie leuchtet über dem Meer.','Gothic cathedral on the seafront, lit up at night. Gaudí worked on its interior in the early 1900s.','kunst',['Wo steht die Kathedrale von Palma?','Direkt am Meer','Mitten im Wald','Auf einem Vulkan'])],
 extras:[P('m_cort','Plaça de Cort',39.56961,2.65006,'see','','Such den uralten Olivenbaum auf dem Platz.','Square in front of the city hall with a very old olive tree.','stadt',['Was wächst auf der Plaça de Cort?','Ein alter Olivenbaum','Ein Palmenwald','Ein Apfelbaum'],{cat:'Geheimtipp'})],
 rain:['Im Flughafen: Bingo und Abflugtafel in der App.','Am Abend nach der Landung direkt ins Hotel und früh schlafen.'],
 facts:['Mallorca ist die größte Insel der Balearen.','Von Hannover nach Palma fliegt man etwa 2 Stunden und 45 Minuten.'],
 spot:['Ein Flugzeug mit Weihnachtsmütze','Ein Schild mit PMI','Eine Palme','Weihnachtslichter','Ein Boot im Hafen']},

{id:'m2',dow:'Sa',date:'26 Dez',city:'Palma',title:'Palma: Burg, Park und Strand',area:'Palma',start:'Altstadt von Palma',budget:'',
 lede:'Ein runder Burgturm, ein Park mit Miró-Mosaik und ein Markt. Denk an die Feiertage: am 26.12. haben manche Läden zu.',
 stops:[
 P('m_almud','Königspalast Almudaina',39.56797,2.64720,'see','10:00','Such die Wachen und die alten Mauern. Das war einmal eine Burg.','Royal palace next to the cathedral.','stadt',['Wer wohnt manchmal im Palau de l’Almudaina?','Der spanische König','Ein Pirat','Ein Bäcker']),
 P('m_mar','Parc de la Mar',39.56585,2.64849,'play','10:45','Such den See unter der Kathedrale und das bunte Mosaik von Joan Miró.','Park with a lake below the cathedral and a Miró mosaic.','park',['Was spiegelt sich im See vom Parc de la Mar?','Die Kathedrale','Der Eiffelturm','Ein Zug']),
 P('m_olivar','Mercat de l’Olivar',39.57386,2.65350,'eat','12:30','Sucht euch am Markt eine Frucht aus, die ihr noch nie gegessen habt.','Covered market, check holiday opening hours for 26.12.','essen',['Was verkauft man auf dem Mercat de l’Olivar?','Obst, Fisch und Gemüse','Autos','Schuhe']),
 P('m_bellver','Burg Bellver',39.56386,2.61878,'view','14:30','Diese Burg ist rund wie ein Kuchen. Geh einmal im Kreis herum.','Round Gothic castle on a hill above the bay.','hoch',['Wie sieht die Burg Bellver aus?','Rund','Eckig wie ein Würfel','Wie ein Stern']),
 P('m_strand','Strand Can Pere Antoni',39.56251,2.66197,'play','16:30','Such die schönste Muschel am Stadtstrand.','City beach, a short bus or taxi ride from the centre.','meer',['Was kannst du am Stadtstrand finden?','Muscheln und Sand','Schnee','Gletscher'])],
 extras:[P('m_baluard','Es Baluard',39.57016,2.64103,'see','','Auf dem Dach siehst du das Meer und den Hafen.','Modern art museum in an old bastion with a rooftop view.','kunst',['Wo steht das Museum Es Baluard?','In einer alten Festungsmauer','Auf einem Schiff','Im Wald'],{cat:'Aussicht'}),
  P('m_major','Plaça Major',39.57137,2.65173,'see','','Ein ruhiger Platz mit Bögen. Such den Turm der Uhr.','Arcaded square in the centre.','stadt',['Was bedeutet „Plaça“?','Platz','Strand','Berg'],{cat:'Gratis'})],
 rain:['Es Baluard Museum.','Mercat de l’Olivar ist überdacht.'],
 facts:['Joan Miró lebte lange auf Mallorca.','Die Burg Bellver hat einen runden Innenhof.','Die Kathedrale von Palma steht direkt am Meer.'],
 spot:['Ein rundes Gebäude','Ein bunter Mosaik-Vogel','Eine Orange am Marktstand','Ein Leuchtturm im Hafen','Eine Möwe']},

{id:'m3',dow:'So',date:'27 Dez',city:'Valencia',title:'Flug nach Valencia und Altstadt',area:'Palma · Valencia',start:'Flughafen Palma, morgens',budget:'',
 lede:'Morgens fliegt ihr von Palma nach Valencia. Am Nachmittag: Platz, Markt und die Seidenbörse. Heute ist Sonntag: Öffnungszeiten vorher prüfen.',
 stops:[
 P('m_ajunt','Plaça de l’Ajuntament',39.47064,-0.37682,'see','15:00','Das Rathaus-Haus ist riesig. Such die Blumenstände auf dem Platz.','Main square of Valencia with the city hall.','stadt',['Was steht auf der Plaça de l’Ajuntament?','Das Rathaus','Ein Vulkan','Ein Bahnhof']),
 P('m_mercat','Mercat Central',39.47349,-0.37890,'eat','16:00','Such einen Fisch, der dich anschaut, und eine Orange so groß wie dein Kopf.','One of the largest fresh markets in Europe. 27.12 is a Sunday: check opening hours first.','essen',['Wofür ist Valencia berühmt?','Orangen und Paella','Schnee','Skifahren']),
 P('m_llotja','Seidenbörse La Llotja',39.47443,-0.37826,'see','17:00','Die Säulen innen sind gedreht wie Seile.','Gothic silk exchange, UNESCO World Heritage.','kunst',['Womit handelte man in der Llotja?','Mit Seide','Mit Autos','Mit Eis']),
 P('m_serr','Stadttor Torres de Serrans',39.47928,-0.37617,'view','18:00','Klettere hinauf und schau über die Stadt.','Medieval city gate with a viewing platform.','hoch',['Was waren die Torres de Serrans früher?','Ein Stadttor','Ein Bahnhof','Ein Schwimmbad'])],
 extras:[P('m_cath','Kathedrale und Micalet-Turm',39.47556,-0.37511,'see','','Die Kathedrale soll den Heiligen Gral aufbewahren.','Cathedral with the Miguelete bell tower.','stadt',['Wie heißt der Glockenturm der Kathedrale?','Micalet','Eiffelturm','Big Ben'],{cat:'Geheimtipp'}),
  P('m_virgen','Plaça de la Mare de Déu',39.47638,-0.37528,'play','','Der Platz mit dem Brunnen ist ein beliebter Treffpunkt.','Square next to the cathedral.','stadt',['Was heißt „Plaça“?','Platz','Strand','Haus'],{cat:'Gratis'})],
 rain:['Mercat Central ist überdacht.','Die Kathedrale von innen.'],
 facts:['Die Paella wurde in Valencia erfunden.','Der Mercat Central ist eine der größten Markthallen Europas.','Die Llotja gehört zum UNESCO-Welterbe.'],
 spot:['Eine Orange','Ein gedrehtes Seil aus Stein','Ein Stadttor','Eine Taube','Eine Fahne']},

{id:'m4',dow:'Mo',date:'28 Dez',city:'Valencia',title:'Stadt der Künste und Wissenschaften',area:'Valencia',start:'Ciutat de les Arts i les Ciències',budget:'',
 lede:'Ein Tag wie auf einem anderen Planeten: Riesen-Aquarium, Planetarium und ein Riesen-Spielplatz im alten Flussbett.',
 stops:[
 P('m_hemis','Hemisfèric',39.45668,-0.35388,'see','10:00','Das Gebäude sieht aus wie ein riesiges Auge.','Planetarium and IMAX cinema shaped like an eye.','kunst',['Wie sieht das Hemisfèric aus?','Wie ein riesiges Auge','Wie ein Würfel','Wie ein Haus']),
 P('m_ciencias','Wissenschaftsmuseum',39.45564,-0.35130,'see','11:00','Das Dach sieht aus wie das Skelett eines Wals.','Science museum, hands-on exhibits.','kunst',['Was ist das Museu de les Ciències?','Ein Wissenschaftsmuseum zum Anfassen','Eine Schule','Ein Zoo']),
 P('m_ocean','Oceanogràfic',39.45304,-0.34718,'see','12:30','Such den Tunnel, in dem die Haie über deinen Kopf schwimmen.','Large aquarium, check opening hours and tickets in advance.','meer',['Was findest du im Oceanogràfic?','Meerestiere','Dinosaurier','Autos']),
 P('m_gulliver','Parc Gulliver',39.46249,-0.35950,'play','15:30','Klettere auf den schlafenden Riesen und rutsch an ihm herunter.','Giant Gulliver playground in the old river bed.','park',['Wer liegt im Parc Gulliver?','Ein Riese','Ein Wal','Ein Bär']),
 P('m_turia','Jardí del Túria',39.46614,-0.36189,'play','17:00','Hier floss früher ein Fluss. Heute ist es ein langer Park zum Rennen und Radfahren.','Former river bed turned into a long park.','park',['Was war der Jardí del Túria früher?','Ein Flussbett','Ein Flughafen','Ein See'])],
 extras:[P('m_bioparc','Bioparc Valencia',39.47833,-0.41121,'see','','Ein Zoo ohne Gitter: Die Tiere leben wie in Afrika.','Zoo with open habitats.','park',['Was ist der Bioparc?','Ein Zoo','Ein Bahnhof','Eine Schule'],{cat:'Kinderspaß'})],
 rain:['Hemisfèric, Wissenschaftsmuseum und Oceanogràfic sind drinnen.'],
 facts:['Das Oceanogràfic gehört zu den größten Aquarien Europas.','Der Fluss Túria wurde nach einer Flut 1957 umgeleitet.'],
 spot:['Ein Hai','Ein Skelett-Dach','Ein Riese aus Holz','Eine Radfahrerin','Ein weißer Bogen']},

{id:'m5',dow:'Di',date:'29 Dez',city:'Alicante',title:'Mit dem Zug nach Alicante',area:'Valencia · Alicante',start:'Bahnhof Valencia Joaquín Sorolla',budget:'',
 lede:'Mittags im Zug am Meer entlang. Nachmittags: Promenade und Strand in Alicante.',
 stops:[
 P('m_vlcstat','Bahnhof Valencia Joaquín Sorolla',39.45955,-0.38089,'see','Mittag','Welche Farbe hat euer Zug?','Train station for the AVE / regional trains to Alicante. Check times.','stadt',['Womit fahrt ihr heute nach Alicante?','Mit dem Zug','Mit dem Fahrrad','Mit dem Schiff']),
 P('m_esplan','Explanada de España',38.34314,-0.48329,'view','15:30','Der Boden ist ein Wellen-Muster aus Millionen kleiner Steine. Lauf wie ein Seemann!','Palm-lined seafront promenade with a wavy mosaic pavement.','meer',['Wie sieht der Boden der Explanada aus?','Wie Meereswellen','Wie ein Schachbrett','Wie Gras']),
 P('m_postiguet','Strand Postiguet',38.34620,-0.47630,'play','16:30','Such am Strand drei verschiedene Steine.','City beach below the castle.','meer',['Was liegt über dem Postiguet-Strand?','Eine Burg','Ein Gletscher','Ein Wald'])],
 extras:[],
 rain:['Mercat Central in Alicante ist überdacht.'],
 facts:['Auf der Explanada liegen Millionen bunter Marmor-Steine.','Alicante heißt auf Valencianisch „Alacant“.'],
 spot:['Eine Palme','Ein Schiff','Eine Welle auf dem Boden','Ein Eis','Ein Zug']},

{id:'m6',dow:'Mi',date:'30 Dez',city:'Alicante',title:'Burg, Altstadt und Meer',area:'Alicante',start:'Fuß des Burgbergs Benacantil',budget:'',
 lede:'Hoch zur Burg, runter durch die bunten Gassen und zum Markt.',
 stops:[
 P('m_castell','Burg Santa Bárbara',38.34911,-0.47750,'view','10:00','Die Burg liegt hoch über der Stadt. Findest du euer Hotel von oben?','Hilltop castle with a view; a lift from the beach side often runs, check times.','hoch',['Wo steht die Burg Santa Bárbara?','Auf einem Berg über der Stadt','Im Wasser','In einem Tunnel']),
 P('m_ereta','Parc de l’Ereta',38.34766,-0.48102,'play','12:00','Ein Park am Hang unter der Burg.','Park on the castle hillside.','park',['Wo liegt der Parc de l’Ereta?','Unter der Burg','Auf dem Meer','In der Wüste']),
 P('m_santacruz','Altstadt Santa Cruz',38.34787,-0.48251,'see','13:00','Zähl die bunten Häuser und Blumentöpfe.','Colourful old quarter with steep lanes.','stadt',['Wie sehen die Häuser in Santa Cruz aus?','Bunt','Alle schwarz','Alle aus Eis']),
 P('m_nicolau','Kathedrale Sant Nicolau',38.34561,-0.48233,'see','14:00','Such den hohen Turm und die blaue Kuppel.','Co-cathedral in the old town.','stadt',['Was ist Sant Nicolau?','Eine Kirche','Ein Schwimmbad','Ein Zug']),
 P('m_mercatal','Mercat Central Alicante',38.34813,-0.48614,'eat','15:30','Such Turrón, die Weihnachts-Süßigkeit aus Mandeln und Honig.','Market hall; look for local turrón.','essen',['Woraus besteht Turrón?','Aus Mandeln und Honig','Aus Fisch','Aus Käse'])],
 extras:[P('m_marq','MARQ Museum',38.35388,-0.47621,'see','','Hier findest du uralte Funde aus der Gegend.','Archaeological museum.','kunst',['Was zeigt ein Archäologie-Museum?','Alte Funde aus der Erde','Neue Autos','Spielzeug'],{cat:'Aussicht'}),
  P('m_tabarca','Insel Tabarca',38.16491,-0.47316,'see','','Mit dem Boot zu einer winzigen Insel. Nur bei gutem Wetter.','Small island reached by boat; optional.','meer',['Was ist Tabarca?','Eine kleine Insel','Ein Berg','Ein Fluss'],{cat:'Geheimtipp'})],
 rain:['MARQ Museum und Mercat Central.'],
 facts:['Turrón gibt es in Alicante und Jijona.','Die Burg liegt auf dem Berg Benacantil.'],
 spot:['Eine blaue Kuppel','Ein bunter Türrahmen','Eine Katze','Ein Stück Turrón','Das Meer von oben']},

{id:'m7',dow:'Do',date:'31 Dez',city:'Alicante',title:'Silvester und Nachtflug',area:'Alicante',start:'Rathaus Alicante',budget:'',
 lede:'Letzter Tag in Spanien. In der Nacht geht der Flug nach Hannover. Zu Silvester isst man in Spanien um Mitternacht zwölf Trauben.',
 stops:[
 P('m_rathaus','Rathaus Alicante',38.34536,-0.48094,'see','10:30','Auf der Treppe markiert eine Stelle „Höhe Null“. Von hier misst man ganz Spanien.','Plaça de l’Ajuntament; the "Cota Cero" marker is on the stairs.','stadt',['Was misst man vom Rathaus Alicante aus?','Die Höhe über dem Meer','Das Gewicht','Die Zeit']),
 P('m_canal','Parc Canalejas',38.34034,-0.48750,'play','13:00','Ein Park mitten in der Stadt. Such die höchste Palme.','Small city park, good for a last run-around.','park',['Was ist ein Park?','Ein Garten in der Stadt','Ein Schiff','Ein Berg']),
 P('m_alc','Flughafen Alicante (ALC)',38.28441,-0.56575,'see','Nacht','Der Nachtflug bringt euch nach Hause. Zähl die Sterne.','Departure airport for the night flight.','hoch',['Wohin fliegt ihr?','Nach Hannover','Nach Mallorca','Zum Mond'])],
 extras:[],
 rain:['Rathaus und Mercat Central.'],
 facts:['In Spanien isst man um Mitternacht zwölf Trauben, eine zu jedem Glockenschlag.','Der Nachtflug landet erst am 1. Januar.'],
 spot:['Eine Weintraube','Ein Feuerwerk-Plakat','Ein Stern','Ein Koffer','Ein Hotelschlüssel']},

{id:'m8',dow:'Fr',date:'1 Jan',city:'Hannover',title:'Willkommen zu Hause',area:'Hannover',start:'Flughafen Hannover (HAJ)',budget:'',
 lede:'Frohes neues Jahr! Gelandet, ausruhen und zurückschauen: Was war dein schönster Moment?',
 stops:[
 P('m_masch','Maschsee',52.35281,9.74437,'play','Mittag','Mach zum Abschluss einen Spaziergang am See.','Optional walk after landing.','meer',['Was ist der Maschsee?','Ein See in Hannover','Ein Berg','Eine Insel']),
 P('m_rathaus_h','Neues Rathaus Hannover',52.36722,9.73735,'view','Nachmittag','In die Kuppel fährt ein Aufzug, der schräg nach oben fährt.','City hall with a curved dome lift.','stadt',['Was ist besonders am Aufzug im Neuen Rathaus?','Er fährt schräg','Er fliegt','Er ist aus Glas'])],
 extras:[P('m_herrenh','Herrenhäuser Gärten',52.39074,9.70159,'play','','Große Gärten mit Springbrunnen.','Baroque gardens.','park',['Was gibt es in den Herrenhäuser Gärten?','Gärten und Brunnen','Wüsten','Gletscher'],{cat:'Kinderspaß'})],
 rain:['Zu Hause: Reise-Buch und Postkarten ansehen.'],
 facts:['Der Maschsee wurde von Menschen angelegt.','Du hast auf dieser Reise Spanien kennengelernt.'],
 spot:['Etwas aus dem Koffer','Ein Foto vom Urlaub','Ein Souvenir','Schnee oder Regen?','Dein Bett']}
];
TRANSIT['m1:m_pmi']='Flug Hannover → Palma';TRANSIT['m1:m_born']='Vom Flughafen mit Taxi oder Bus ins Zentrum';TRANSIT['m2:m_bellver']='Bus oder Taxi hinauf zur Burg';TRANSIT['m2:m_strand']='Bus oder Taxi zum Strand';TRANSIT['m3:m_ajunt']='Flug Palma → Valencia (morgens), dann in die Stadt';TRANSIT['m4:m_gulliver']='Zu Fuß oder mit dem Bus am Park entlang';TRANSIT['m4:m_turia']='Zu Fuß durch den Park';TRANSIT['m4:m_bioparc']='Bus oder Taxi';TRANSIT['m5:m_esplan']='Zug Valencia → Alicante, dann zu Fuß in die Stadt';TRANSIT['m7:m_alc']='Taxi oder Bus zum Flughafen';TRANSIT['m8:m_masch']='Vom Flughafen nach Hause, später mit Bus oder Bahn';
var CITY_BCN=CITY;
var CITY=TRIP_ID==='t2'?CITY_MAL:CITY_BCN;
