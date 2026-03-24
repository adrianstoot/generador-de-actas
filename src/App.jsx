import { useState, useRef, useMemo, useCallback, useEffect } from "react";

// ══════════════════════════════════════════════════════════════
// BASE DE DATOS EDIFICIOS (155 comunidades reales del Excel)
// ══════════════════════════════════════════════════════════════
const COMUNIDADES = [
  {id:"001",n:"PZA.ESPAÑA, 5",dir:"PZA ESPAÑA, 5",pob:"GANDIA",cif:"H96263793"},
  {id:"002",n:"BERMUDAS",dir:"FORMENTERA 42-44-46-48-50",pob:"PLAYA DE GANDIA",cif:"E46419941"},
  {id:"003",n:"PROA",dir:"Pº NEPTUNO, 47-49, ISLAS CANARIAS 1",pob:"PLAYA DE GANDIA",cif:"H97132064"},
  {id:"004",n:"MOLI-SANTA MARIA",dir:"CRTA.VELLA DEL GRAU S/N",pob:"GRAO DE GANDIA",cif:"H97134167"},
  {id:"005",n:"PLAYA",dir:"AVDA. DE LA PAZ-AVDA.BENIOPA, 33-35",pob:"GANDIA",cif:"H97133989"},
  {id:"006",n:"CIUDAD DE BARCELONA, 2",dir:"CIUDAD DE BARCELONA, 2",pob:"GANDIA",cif:"H96880713"},
  {id:"007",n:"BALADRE",dir:"C/SERPIS-ARAGON-CASTELLA LLEÓ",pob:"PLAYA DE GANDIA",cif:"H46702650"},
  {id:"008",n:"CANCUN 1",dir:"CAMI DE MORVEDRE, 20",pob:"PLAYA DE GANDIA",cif:"H97133826"},
  {id:"009",n:"DEVESA, 8",dir:"C/DEVESA, 8-VALENCIA 76-78",pob:"PLAYA DE GANDIA",cif:"H97133834"},
  {id:"010",n:"LIBELULA",dir:"CASTILLA MANCHA, 22,20,18-MENORCA 29",pob:"PLAYA DE GANDIA",cif:"E46445514"},
  {id:"011",n:"AZUL VI",dir:"C/MARENYS, 1-3-5, ESQ.C/DENIA",pob:"PLAYA DAIMUZ",cif:"H97289375"},
  {id:"012",n:"INFANTE",dir:"Pº NEPTUNO, 66-AVDA.ESPAÑOLA, 2",pob:"PLAYA DE GANDIA",cif:"H97133914"},
  {id:"013",n:"GARAJE LUBEL",dir:"GERMANIAS 37-AVDA.ALICANTE 47",pob:"GANDIA",cif:"E46421947"},
  {id:"014",n:"GARAJE LUBEL II",dir:"GERMANIAS 104-102-100-98",pob:"GANDIA",cif:"E46421947"},
  {id:"015",n:"NOCHE Y DIA",dir:"AVDA. DEL NORTE, 3-FORMENTERA 47",pob:"PLAYA DE GANDIA",cif:"H46424032"},
  {id:"016",n:"FINCA FERRER",dir:"FFCC DE ALCOY, 24,26,28 Y 30",pob:"GANDIA",cif:"H46421237"},
  {id:"017",n:"FFCC DE ALCOY, 24,26,28 Y 30",dir:"FFCC DE ALCOY, 24,26,28 Y 30",pob:"GANDIA",cif:"H46421237"},
  {id:"018",n:"REP.ARGENTINA, 57",dir:"REP. ARGENTINA, 57",pob:"GANDIA",cif:"H96421268"},
  {id:"019",n:"MARINA GAVIOTA I",dir:"AVDA.DE LES CORTS VALENCIANES, 2-4-6",pob:"PLAYA DAIMUZ",cif:"H97367585"},
  {id:"020",n:"SIRAMAR II",dir:"PZA.GARCIA, 23",pob:"GRAO DE GANDIA",cif:"H97424272"},
  {id:"021",n:"SAN FRANCISCO",dir:"PZA.GARCIA, 23",pob:"GRAO DE GANDIA",cif:"H97424272"},
  {id:"022",n:"FINAMAR II",dir:"ROGER DE LAURIA-BENIFLA",pob:"PLAYA DE GANDIA",cif:"H96023437"},
  {id:"023",n:"LAS JOVITAS",dir:"MENORCA, 8",pob:"PLAYA DE GANDIA",cif:"H46896965"},
  {id:"024",n:"ARGENTINA, A - P.LIBERNETO",dir:"REP.ARGENTINA - C/TRANSPORT",pob:"GANDIA",cif:"H96421565"},
  {id:"025",n:"GARAJE LIBELULA",dir:"ISLAS CANARIAS, 12, LEGAZPI, 1",pob:"PLAYA DE GANDIA",cif:"E46445514"},
  {id:"026",n:"ARALLO IV",dir:"TOSSAL, 2",pob:"GANDIA",cif:"E4345757"},
  {id:"027",n:"BAIREN-BLOQUE I",dir:"LAVAL, 13",pob:"GANDIA",cif:"H96106687"},
  {id:"028",n:"BAIREN-BLOQUE II",dir:"BENICANENA, 66",pob:"GANDIA",cif:"H96106687"},
  {id:"029",n:"GARAJE BAIREN I Y II",dir:"BENICANENA, 66",pob:"GANDIA",cif:"H96106687"},
  {id:"030",n:"ALFAHUIR, 4",dir:"ALFAHUIR, 4",pob:"GANDIA",cif:"H46625562"},
  {id:"031",n:"RESIDENCIAL LA SEDA",dir:"—",pob:"ALMOINES",cif:"—"},
  {id:"032",n:"TORRES DEL MAR",dir:"PASEO NEPTUNO, 94",pob:"PLAYA DE GANDIA",cif:"E46104489"},
  {id:"033",n:"LA GOLETA",dir:"C/ DEL CARMEN, 1",pob:"PLAYA DE DAIMUZ",cif:"H97627400"},
  {id:"034",n:"ATLANTIDA",dir:"CAST. LA MANCHA, 2-4-6-8",pob:"PLAYA DE GANDIA",cif:"E46324844"},
  {id:"035",n:"DESIG DE LA VILA",dir:"M.SANCHIS GUARNER, 22",pob:"GANDIA",cif:"H97660377"},
  {id:"036",n:"GARAJE EL REGUARD",dir:"RUPERT CHAPI, 3",pob:"GANDIA",cif:"H46707501"},
  {id:"037",n:"PZA.CRISTO REY, 5",dir:"PZA.CRISTO REY, 5",pob:"GANDIA",cif:"H46707501"},
  {id:"038",n:"DAMIUS MEDITERRANEO I",dir:"AV. LES CORTS VALENCIANES, 1",pob:"PLAYA DAIMUZ",cif:"H97775159"},
  {id:"039",n:"COMPLEJO MAR DOS",dir:"RUPERT CHAPI, 3",pob:"GANDIA",cif:"H46699531"},
  {id:"040",n:"EL REGUARD",dir:"RUPERT CHAPI, 3",pob:"GANDIA",cif:"H46699531"},
  {id:"041",n:"MANILA I",dir:"Pº NEPTUNO, 90",pob:"PLAYA DE GANDIA",cif:"H46820884"},
  {id:"042",n:"A.EMPRESARIS CIUTAT TRANSPORT",dir:"POLIGONO BENIETO",pob:"GANDIA",cif:"G97673313"},
  {id:"043",n:"PARCELISTAS MONTEPINO",dir:"URB. MONTEPINO",pob:"MARCHUQUERA ALTA",cif:"E46329587"},
  {id:"044",n:"GARAJE MARINA GAVIOTA",dir:"REP. ARGENTINA, 4",pob:"GANDIA",cif:"H97367585"},
  {id:"045",n:"AVENIDA BENIOPA, 7",dir:"LEGAZPI, 21",pob:"PLAYA DE GANDIA",cif:"E46423745"},
  {id:"046",n:"ARALLO V-VI",dir:"REP. ARGENTINA, 30-FERROC.ALCOY, 69",pob:"GANDIA",cif:"H46725271"},
  {id:"047",n:"LES ALQUERIES",dir:"C/ ESTATUT, 33",pob:"GANDIA",cif:"H97546022"},
  {id:"048",n:"GARAJE MARINA GAVIOTA II",dir:"AVDA.ALICANTE, 4",pob:"GANDIA",cif:"H97367585"},
  {id:"049",n:"GARAJE BRISA",dir:"MARE NOSTRUM",pob:"PLAYA DE GANDIA",cif:"G46022979"},
  {id:"050",n:"CAN CUN 2",dir:"PZA. CIUDAD DUCAL 1-2-3-4",pob:"PLAYA DE GANDIA",cif:"E46423398"},
  {id:"051",n:"SANTA MARTA",dir:"—",pob:"GANDIA",cif:"H97729446"},
  {id:"052",n:"GARAJE CAN CUN 2",dir:"Pº NEPTUNO, 55-60",pob:"PLAYA DE GANDIA",cif:"E46423398"},
  {id:"053",n:"RESIDENCIAL ALBATROS",dir:"C/ MATISSE, PARCELA 48",pob:"OLIVA NOVA",cif:"H97927891"},
  {id:"054",n:"CAN CUN 3",dir:"DEVESA 42-44-46-48",pob:"PLAYA DE GANDIA",cif:"H46625554"},
  {id:"055",n:"SAN RAFAEL, 17",dir:"SAN RAFAEL, 17",pob:"GANDIA",cif:"H98038364"},
  {id:"056",n:"FINAMAR I",dir:"AVDA.ALICANTE, 9",pob:"GANDIA",cif:"H98063834"},
  {id:"057",n:"MIRADOR DEL SERPIS II",dir:"AV. DEL GRAU, 58",pob:"GANDIA",cif:"H97905590"},
  {id:"058",n:"CASAS DE MARTORELL",dir:"SAN MARTIN DE PORRES-XATIVA",pob:"GANDIA",cif:"H98027410"},
  {id:"059",n:"BARCO II",dir:"AV.MEDITERRANEA, 19",pob:"PLAYA DAIMUZ",cif:"H98139574"},
  {id:"060",n:"HOSTAL PRADO",dir:"—",pob:"GANDIA",cif:"H98329026"},
  {id:"061",n:"TOSSAL, 11",dir:"TOSSAL, 11",pob:"GANDIA",cif:"—"},
  {id:"062",n:"FORMENTERA",dir:"FORMENTERA, 27",pob:"PLAYA DE GANDIA",cif:"H46733440"},
  {id:"063",n:"ATHENEA-BLOQUE A",dir:"Pº NEPTUNO, 91-UNIDAD, 12",pob:"PLAYA DE GANDIA",cif:"H98279881"},
  {id:"064",n:"EL PRADO",dir:"PZA.PRADO, 19",pob:"GANDIA",cif:"H98329026"},
  {id:"065",n:"ATHENEA C",dir:"PASEO UNIVERSIDAD 10",pob:"GRAO DE GANDIA",cif:"H98279888"},
  {id:"066",n:"GERMANIAS, 60",dir:"Pº GERMANIAS, 60",pob:"GANDIA",cif:"E46423794"},
  {id:"067",n:"BAIREN (GERMANIAS, 64)",dir:"Pº GERMANIAS, 64",pob:"GANDIA",cif:"E46423174"},
  {id:"068",n:"PARPALLO I",dir:"R. ARGENTINA 106 AL 118",pob:"GANDIA",cif:"E46423984"},
  {id:"069",n:"MIRADOR DEL SERPIS I",dir:"AV. DEL GRAU, 60",pob:"GANDIA",cif:"H97551741"},
  {id:"070",n:"PARQUE SAN FELIPE",dir:"PLOT DE LA MOTA, 6",pob:"PLAYA GANDIA",cif:"H97551758"},
  {id:"071",n:"GARAJE DOS DE MAYO",dir:"J.DE JUANES 17-19 Y S.PEDRO 58",pob:"GANDIA",cif:"H46733481"},
  {id:"072",n:"PRADO VI",dir:"PZA.PRADO, 6",pob:"GANDIA",cif:"H98400328"},
  {id:"073",n:"JUAN DE JUANES",dir:"JUAN DE JUANES 14 AL 20",pob:"GANDIA",cif:"H97334881"},
  {id:"074",n:"PADUA, 21",dir:"PADUA, 21",pob:"GANDIA",cif:"E46423661"},
  {id:"075",n:"JUAN RAMON JIMENEZ, 45",dir:"JUAN R. JIMENEZ, 45",pob:"GANDIA",cif:"E46423661"},
  {id:"076",n:"GARAJE JUAN R. JIMENEZ 45",dir:"JUAN R. JIMENEZ, 45",pob:"GANDIA",cif:"E46423661"},
  {id:"077",n:"LOS IRIS - CHALETS",dir:"ARAGON, 18-RIOJA, 100",pob:"PLAYA DE GANDIA",cif:"H96672355"},
  {id:"078",n:"LOS IRIS",dir:"ARAGON, 18-RIOJA, 100",pob:"PLAYA DE GANDIA",cif:"H96672355"},
  {id:"079",n:"LIDER II",dir:"MENORCA, 30",pob:"PLAYA DE GANDIA",cif:"H46625520"},
  {id:"080",n:"BAIREN",dir:"LAVAL, 13 - BENICANENA, 66",pob:"GANDIA",cif:"H96106687"},
  {id:"081",n:"CALA BLANCA",dir:"BARRACAS, 83",pob:"PLAYA GANDIA",cif:"H98523902"},
  {id:"082",n:"LIDER I",dir:"GERMANIAS 104-102-100-98",pob:"GANDIA",cif:"E46423240"},
  {id:"083",n:"MAGISTRADO CATALA, 46-48",dir:"MAG. CATALA 46-48",pob:"GANDIA",cif:"E46423240"},
  {id:"084",n:"GARAJE MAG. CATALA 46-48",dir:"MAG. CATALA 46-48",pob:"GANDIA",cif:"E46423240"},
  {id:"085",n:"MANACOR",dir:"CANARIAS, 4-6-8",pob:"PLAYA DE GANDIA",cif:"H98583342"},
  {id:"086",n:"LA MINA, 19",dir:"LA MINA, 19",pob:"GANDIA",cif:"H98583342"},
  {id:"087",n:"RIBERA DEL SERPIS",dir:"AV. DEL GRAU 62-64",pob:"GANDIA",cif:"H97551857"},
  {id:"088",n:"DUNASOL",dir:"BENIFLA, 1-3",pob:"PLAYA DE DAIMUZ",cif:"H98843305"},
  {id:"089",n:"NEPTUNO ATHENEA - B",dir:"PASEO UNIVERSIDAD, 12",pob:"GRAO DE GANDIA",cif:"H98279881"},
  {id:"090",n:"NEPTUNO",dir:"PASEO 1-3-5-7",pob:"PLAYA DE GANDIA",cif:"E46423323"},
  {id:"091",n:"COMPRESOR NEPTUNO",dir:"ALCOY, 1-3-5-7",pob:"PLAYA DE GANDIA",cif:"E46423323"},
  {id:"092",n:"NIAGARA",dir:"MENORCA, 8",pob:"PLAYA DE GANDIA",cif:"H46896965"},
  {id:"093",n:"GARAJE 9 D'OCTUBRE, 52",dir:"NOU D'OCTUBRE, 52",pob:"GANDIA",cif:"H46812723"},
  {id:"094",n:"GARAJE ATHENEA A-B",dir:"GRAO ALANGRE",pob:"GRAO DE GANDIA",cif:"H46702650"},
  {id:"095",n:"PINOCHO",dir:"BENIARJO, 1",pob:"GANDIA",cif:"H98841793"},
  {id:"096",n:"NOU D'OCTUBRE, 52",dir:"NOU D'OCTUBRE, 52",pob:"GANDIA",cif:"H46812723"},
  {id:"097",n:"JAIME I EL CONQUISTADOR, 14",dir:"JAIME I, 14",pob:"GANDIA",cif:"H98934109"},
  {id:"098",n:"GARAJE FERROCARRIL ALCOY, 57",dir:"FC. ALCOY, 57",pob:"GANDIA",cif:"H98934109"},
  {id:"099",n:"PZA.ALQUERIA NOVA, 3-4",dir:"PZA.ALQUERIA NOVA, 3-4",pob:"GANDIA",cif:"H99121579"},
  {id:"100",n:"EDIFICIO CUQUE IRANZO, 22",dir:"Pº MARITIMO NEPTUNO, 35",pob:"PLAYA DE GANDIA",cif:"H99163693"},
  {id:"101",n:"GARAJE ZONAS COMUNES",dir:"GARAJE ZONAS COMUNES",pob:"GANDIA",cif:"H98013925"},
  {id:"102",n:"BARLOVENTO II",dir:"RODAFAM, 2",pob:"PLAYA DE GUARDAMAR",cif:"H99215719"},
  {id:"103",n:"REP. ARGENTINA, 103",dir:"REP. ARGENTINA, 103",pob:"GANDIA",cif:"H97338479"},
  {id:"104",n:"PRIMERO DE MAYO, 11",dir:"PRIMERO DE MAYO, 11",pob:"GANDIA",cif:"H97848758"},
  {id:"105",n:"PINTOR JOSE RIBERA, 16",dir:"PINTOR JOSE RIBERA, 16",pob:"GANDIA",cif:"H98976899"},
  {id:"106",n:"SAN VICENTE FERRER, 16",dir:"SAN VICENTE FERRER, 16",pob:"GANDIA",cif:"H98976899"},
  {id:"107",n:"MEDITERRANEA II",dir:"ROGER DE LAURIA, 76",pob:"PLAYA DE DAIMUZ",cif:"H99423874"},
  {id:"108",n:"BAHIA BLANCA",dir:"FRANCISCO PONS, 184",pob:"PLAYA DE GANDIA",cif:"H99768874"},
  {id:"109",n:"MAGISTRADO CATALA, 36",dir:"MAGISTRADO CATALA, 36",pob:"GANDIA",cif:"E46423273"},
  {id:"110",n:"PARPALLO - REP. ARGENTINA, 110",dir:"REP. ARGENTINA, 110",pob:"GANDIA",cif:"E46423273"},
  {id:"111",n:"REPUBLICA ARGENTINA, 104A",dir:"REP. ARGENTINA, 104",pob:"GANDIA",cif:"E46423273"},
  {id:"112",n:"ARGENTINA - P. SOROLLA, 26",dir:"R. ARGENTINA, 37-39 Y P.SOROLLA, 26",pob:"GANDIA",cif:"H46625679"},
  {id:"113",n:"GARAJE REP.ARG.-P.SOROLLA",dir:"R. ARGENTINA, 37-39 Y P.SOROLLA, 26",pob:"GANDIA",cif:"H46625679"},
  {id:"114",n:"PARIS, 18",dir:"PARIS, 18",pob:"GANDIA",cif:"H98447857"},
  {id:"115",n:"ROMA, 7",dir:"ROMA, 7",pob:"GANDIA",cif:"H01746658"},
  {id:"116",n:"VILLA PURETA",dir:"AV. DE BELLREGUARD, 13",pob:"PALMERA-BELLREGUARD",cif:"E46312582"},
  {id:"117",n:"REPRIMALA, 3",dir:"REPRIMALA, 3",pob:"VILLALONGA",cif:"H97338484"},
  {id:"118",n:"QUATRO",dir:"Pº MARITIMO NEPTUNO, 43",pob:"PLAYA DE GANDIA",cif:"H97143093"},
  {id:"119",n:"RESIDENCIAL ARCADIA",dir:"P. UNIVERSIDAD, 10-12",pob:"GRAO DE GANDIA",cif:"—"},
  {id:"120",n:"GARAJE ARCADIA (ZONAS COMUNES)",dir:"—",pob:"GRAO DE GANDIA",cif:"E46423252"},
  {id:"121",n:"RESIDENCIAL ARCADIA II",dir:"—",pob:"GRAO DE GANDIA",cif:"H97338495"},
  {id:"122",n:"BARCO VI",dir:"AV. DE LA MEDITERRANEA, 18",pob:"PLAYA DAIMUZ",cif:"E46432522"},
  {id:"123",n:"GARAJE GERMANIAS, 31",dir:"Pº GERMANIAS, 31",pob:"GANDIA",cif:"E46432522"},
  {id:"124",n:"GERMANIAS, 31",dir:"Pº GERMANIAS, 31",pob:"GANDIA",cif:"E46432522"},
  {id:"128",n:"SOROLLA",dir:"R.ARG.42-SOROLLA 24-22-20-18, FC.79",pob:"GANDIA",cif:"H46733473"},
  {id:"129",n:"GARAJE SOROLLA",dir:"R.ARG.30-SOR.-FC.ALCOY, 79",pob:"GANDIA",cif:"E46432670"},
  {id:"134",n:"VERSALLES",dir:"PLUS ULTRA, 45-47-49",pob:"GANDIA",cif:"—"},
  {id:"137",n:"GARAJE VERSALLES",dir:"PLUS ULTRA, 45-47-49",pob:"GANDIA",cif:"—"},
  {id:"138",n:"LOS ARCOS",dir:"CASTILLA LLEÓ, 30",pob:"PLAYA DE GANDIA",cif:"—"},
  {id:"141",n:"ROMA XI",dir:"CASTELLA LLEÓ, 26",pob:"PLAYA DE GANDIA",cif:"—"},
  {id:"143",n:"GERMANIAS, 69-SAN PEDRO, 40",dir:"GERMANIAS, 69-SAN PEDRO, 40",pob:"GANDIA",cif:"E46432654"},
  {id:"145",n:"AV.ALICANT, 45",dir:"AV.ALICANTE, 45",pob:"GANDIA",cif:"H98107428"},
  {id:"149",n:"VIROS",dir:"STO TOMAS DE VILLANUEVA, 2",pob:"GANDIA",cif:"E46432621"},
  {id:"150",n:"MAR DEL DUC",dir:"C/ RIOJA Y C/ LA COSTERA",pob:"PLAYA DE GANDIA",cif:"H46733432"},
  {id:"155",n:"PZA. DE LA MARINA, 5",dir:"PZA. DE LA MARINA, 5",pob:"GRAO DE GANDIA",cif:"E46432274"},
  {id:"157",n:"MIRADOR DEL SERPIS - ZONAS COMUNES",dir:"AV. DEL GRAU, 58-60",pob:"GANDIA",cif:"—"},
  {id:"158",n:"REPUBLICA ARGENTINA, 108 A",dir:"REP. ARGENTINA, 108",pob:"GANDIA",cif:"H96423984"},
  {id:"159",n:"REPUBLICA ARGENTINA, 108 B",dir:"REP. ARGENTINA, 108",pob:"GANDIA",cif:"H96876750"},
  {id:"166",n:"CANCUN 7",dir:"SERRANIA DEL TURIA, 4",pob:"PLAYA DE GANDIA",cif:"H96880705"},
  {id:"169",n:"LAFARGA",dir:"PZA.ESCUELAS PIAS, 8",pob:"GANDIA",cif:"H46537568"},
  {id:"186",n:"EMBARCADOR",dir:"C/ LLERA, 53",pob:"GRAO DE GANDIA",cif:"H96855900"},
  {id:"188",n:"GARAJE STA.CRUZ, 23",dir:"C/ SANTA CRUZ, 23",pob:"REAL DE GANDIA",cif:"H96711192"},
  {id:"190",n:"RESIDENCIAL NEPTUNO",dir:"C/ ESTANY, 1",pob:"PLAYA DE DAIMUZ",cif:"H97424600"},
  {id:"241",n:"P.LIBENIETO-MANZANA A-NAVE 1",dir:"P.I. BENIETO",pob:"GANDIA",cif:"H97424634"},
  {id:"242",n:"P.LIBENIETO-MANZANA A-NAVE 2",dir:"P.I. BENIETO",pob:"GANDIA",cif:"H97426993"},
  {id:"243",n:"P.LIBENIETO-MANZANA A-NAVE 3",dir:"P.I. BENIETO",pob:"GANDIA",cif:"—"},
  {id:"244",n:"P.LIBENIETO-MANZANA A-NAVE 4",dir:"P.I. BENIETO",pob:"GANDIA",cif:"—"},
  {id:"250",n:"GARAJES ATHENEA A-B-C-D-E-F",dir:"AV. DEL GRAO, 58-60",pob:"GRAO DE GANDIA",cif:"—"},
  {id:"443",n:"URB. MONTEPINO - AGUA",dir:"URB. MONTEPINO",pob:"MARCHUQUERA ALTA",cif:"E46329587"},
  {id:"555",n:"ANSAFOR SL",dir:"CLARIANO, 44, 4-7",pob:"GANDIA",cif:"—"},
  {id:"ARCADIA",n:"ARCADIA",dir:"C/ SERRANIA DEL TURIA, 12",pob:"PLAYA DE GANDIA",cif:"H96880705"},
  {id:"COSTABLANCA",n:"COSTA BLANCA",dir:"PASEO MARITIMO NEPTUNO",pob:"PLAYA DE GANDIA",cif:"—"},
  {id:"CANCUN8",n:"CAN CUN 8",dir:"Pº NEPTUNO",pob:"PLAYA DE GANDIA",cif:"—"},
  {id:"BARCOVI",n:"EL BARCO VI",dir:"AV. DE LA MEDITERRANEA, 18",pob:"PLAYA DAIMUZ",cif:"E46432522"},
  {id:"ATHENEA_A",n:"RESIDENCIAL ATHENEA BLOQUE A",dir:"PASEO UNIVERSIDAD, 10-12",pob:"GRAO DE GANDIA",cif:"H98279881"},
  {id:"BAHIABLANCA",n:"BAHIA BLANCA",dir:"FRANCISCO PONS, 184",pob:"PLAYA DE DAIMUZ",cif:"H99768874"},
  {id:"DUNASOL",n:"DUNASOL",dir:"BENIFLA, 1-3",pob:"PLAYA DE DAIMUZ",cif:"H98843305"},
];

// ══════════════════════════════════════════════════════════════
// BASE DE DATOS PROPIETARIOS (extraídos de actas reales)
// ══════════════════════════════════════════════════════════════
const PROPIETARIOS = [
  "D. Juan Alcaide Sánchez","Dª Piedad Almagro Valero","Dª Herminia Aguilar Desco",
  "D. Camilo Albero Climent","D. Juan Bautista Alvarez García","D. Pedro Juan Anero Fernández",
  "D. José Amorós García","Dª Teresa Amorós Sabater","Dª Concepción Arnauda Alborch",
  "D. Carlos José Arroyo de la Rosa","D. Jesús Artes Durá","D. Alberto Auban Nogues",
  "D. Rafael Auban Nogues","D. Mounir Baccar","D. Miguel Bañuls Jordá",
  "Dª Blanca Barjau Guarner","D. Jorge Bataller Bataller","D. Gabriel Barrios Vázquez",
  "D. Leopoldo Bayo Bonet","D. Luis Miguel Bernabeu Cortés","D. Ernesto Vicente Breso Ferris",
  "Dª Blanca Carús Málaga","D. Damián Cámara Beltrán","D. Santiago Caballero Aragonés",
  "D. Raul Camuñas Lora","D. Benjamín Cantó Mira","D. D. Francisco Benedicto Polo",
  "D. Alberto Carrascosa Peñuelas","D. Conrado Castaño Díaz","D. Joaquín Castelló Fornet",
  "D. David Caudeli García","D. Juan Manuel Chico Chico","D. Francisco Javier Candelas Mateu",
  "D. Antonio Cirvida Herrera","D. Ángel Codon Rueda","D. Juan Coll Vives",
  "Dª Dolores Colomar Berto","D. Arsenio Condes Moreira","D. Luís Cortecero Prieto",
  "D. Miguel Ángel Cubero Cubero","D. Jorge del Pozo Baltasar","D. Jesús del Barrio Díez",
  "D. Rafael Escolano Signes","D. Fernando Espilez Elipe","D. José Maria Ezquerra Martín",
  "D. Juan Faus Puig","Dª Rocio Fernández Font","D. Juan Manuel Fernández Pastor",
  "D. Enrique Fernández Rico","Dª Rosa Mª Fernández De La Red","Dª Mª Luisa Fernández Ibarra",
  "D. José Ramón Ferrer Asunción","Dª Francisca Ferrer Pérez","Dª Encarna Ferrandis Huedo",
  "D. Carlos Ferrero Bas","D. Diego Francés Gil","D. Francisco Javier Ganancias Alonso",
  "D. Pascual Gamón Alonso","D. Juan Manuel Gallego Colmenarejo","Dª Ana García Deusa",
  "Dª Mª Adela García Bernabeu","D. José García Signes","Dª Mª Lourdes García García",
  "Dª Ana Mª García Pecharromán","D. Tomás García Tendero","D. Juan Francisco García García",
  "D. Francisco García Tello","D. José Fernando Gisbert Beneito","D. Esteban Giménez Almansa",
  "D. José Giménez Pellicer","D. Antonio Gómez Martínez","Dª Carmen Garrigos Tobar",
  "Dª Mª Rosa González Sebastian","Dª Angeles Gregori Pellicer","D. Carlos Hernández Pérez",
  "D. Juan Manuel Herrera Alonso","D. Benito Jiménez González","D. Félix Juan Martin",
  "D. Benito Juárez Ares","D. Antonio Lancho Román","Dª Nicole Ibáñez Carreres",
  "D. Vladislav lonita Viorel","Dª Elena Korobeynikova","Dª Dª Amparo Lucio Villanueva",
  "Dª Ana María Lucio Villanueva","D. Casimiro Lucio Villanueva","Dª Mª Dolores Llacer Cots",
  "D. Jorge Mahiques Sempere","D. Manuel Maroto Gallurt","Dª Mª del Rosario Martin Porras",
  "D. Lucas Martin Sacristán","D. Fernando Martínez Martínez","Dª Julia Martínez Nogues",
  "D. José Manuel De La Fuente","D. José Antonio Masip Puig","D. José Marzal Candel",
  "D. Pedro Antonio Maestre Romero","D. Miguel Majuelos Moraleda","D. Simón Martí Lloret",
  "D. Antonio Merino Zamorano","D. Diego Miñana Gilabert","D. José María Molinero Acero",
  "D. Aurelio Molero Martin","D. Enrique Molla Ferrer","D. Javier Montero Hernández",
  "D. Antonio Morales Cas","D. Rafael Morales Ortuño","D. José Manuel Moreno Pérez",
  "Dª Leila Moreno García","D. Roberto Moragues Colomer","D. Jorge Terol Cervera",
  "D. José Diego Murillo Ortíz","Dª Laura Miret Moncho","Dª Elena Muñoz Fernández",
  "Dª Noelia Muñóz Miranda","D. Ángel Pablo Múñoz Algarra","D. Gerardo Murillo Aznar",
  "D. José Navarro Heredia","D. Juan Navarro López","D. Isidoro Navalón Fernández",
  "D. Manuel Nuñez Gisbert","D. Vicente Orengo Femenía","Dª Vanessa Ortolá Juan",
  "D. Gerardo Pacios Andrés","D. Juan José Palacios Muñóz","D. Jesús Palomares Sigre",
  "D. Julián Patón Serrano","D. Pedro Patón López","D. Enrique Pascual Gascó",
  "D. Pedro Juan Parra Verdu","D. Joaquín Peiró Todoli","Dª Josefa Penadés Girbes",
  "D. Carlos Penalva Ferrer","D. Leandro Plaza Plaza","D. Joseph Pouliquen",
  "D. Antonio Pérez Luceño","D. Ángel Pérez Varela","Dª Rafaela Prado Real",
  "D. Vicente Puig Serralta","D. Oscar Quintanilla Pérez","D. Ramiro Ramón Huguet",
  "D. Florián Rangel Lebrato","D. Ramón Ramos Villa","D. Ángel Ramos Llinas",
  "D. José Luís Romero Guerrero","D. Antonio Romero Martínez","D. Gregorio Rodríguez Cabrero",
  "Dª Amparo Rodriguez Santos","Dª Clara Rodríguez Sánchez-Leiva","Dª Mª Teresa Rodríguez Vázquez",
  "Dª Carmen Ruiz Guinaldo","Dª Isabel Sanchis Pajarón","D. Jesús Sabater Tomás",
  "D. Manuel Sanz Cambero","Dª Rebeca Sendra Velázquez","D. Juan Sánchez Olivares",
  "Dª Guadalupe Sánchez-Beato Párraga","D. Angel Sánchez-Redondo Hernández",
  "Dª Aurora Santana","Dª Paloma Mª Soria Galiano","Dª Inmaculada Soler Almansa",
  "D. Manuel Soler Almansa","D. Esteban Santos Nogales","Dª Teresa Saez Cantero",
  "Dª Rosa Victoria Faus","Dª Blanca Soto Fernández Giro","Dª Sofía Terol Calabuig",
  "Dª Ángeles Solano Balaguer","D. Mariano Taberner Carsi","D. Angel Tormo Cruañes",
  "Dª Rosario Torró Albert","D. Victoriano Bustamante Aldana","D. Richard Torres Velazquez",
  "D. Juan Vargas Terre","D. Vicente Pedros Andrés","D. Manuel Villodres López",
  "D. Victorio Francisco Tato","D. Armando Voces La Fuente","D. José Luís Valls García",
  "D. Fernando Del Campo-Mª A. Suárez","Dª Fina Soliva Malonda","Dª Lola Ferrer Sanleón",
  "Dª Rosa Sanchís Llópis","D. Justo Galeano Corchero","D. José Luis Fernández Sánchez",
  "D. Luís Daniel García Madrigal","D. Manuel García García","D. Fabián Gómez Girón",
  "Dª Isabel Moscardo Constant","Dª Laia Almiñana Villanueva","Dª Mª Jesús Castro Gómez",
  "D. Victor García Ordines","Dª Rosa Andrés Morant","Dª Gregoria Sánchez Sánchez",
  "Dª Isabel Ferrer Tomás","D. José María Castellanos Abarca","Dª Josefa Puchol Martín",
  "D. Jordi Raúl Verdú Pons","Sofimer & Casa SL","Tremont 2011 SL","Inversiones Levante SA",
  "Inmedia Out-Consulting S.L.","Port Safor Hosteleria SL","Comunidad de Bienes Hermanos García",
].sort();

// ══════════════════════════════════════════════════════════════
// UTILIDADES FECHA Y HORA
// ══════════════════════════════════════════════════════════════
const MESES_MAY = ["ENERO","FEBRERO","MARZO","ABRIL","MAYO","JUNIO","JULIO","AGOSTO","SEPTIEMBRE","OCTUBRE","NOVIEMBRE","DICIEMBRE"];
const MESES_MIN = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];

const fechaMayus = (iso) => {
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00");
  return `${d.getDate()} DE ${MESES_MAY[d.getMonth()]} DE ${d.getFullYear()}`;
};
const fechaMin = (iso) => {
  if (!iso) return "";
  const d = new Date(iso + "T12:00:00");
  return `${d.getDate()} de ${MESES_MIN[d.getMonth()]} de ${d.getFullYear()}`;
};
const sumarMin = (hora, mins) => {
  const [h, m] = hora.split(":").map(Number);
  const t = h * 60 + m + (mins || 0);
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
const uid = () => Math.random().toString(36).slice(2, 9);

// ══════════════════════════════════════════════════════════════
// GENERADOR DE HTML — FORMATO EXACTO DE LAS ACTAS REALES
// ══════════════════════════════════════════════════════════════
function generarActaHTML(acta, com, totalCuota, asistentes, representados) {
  // Párrafo normal con sangría de primera línea (igual que los originales)
  const P = (txt) => `<p style="font-family:'Times New Roman',Times,serif;font-size:11pt;line-height:1.5;text-align:justify;margin:0 0 8px 0;text-indent:35px;color:#000">${txt}</p>`;
  // Párrafo sin sangría
  const P0 = (txt) => `<p style="font-family:'Times New Roman',Times,serif;font-size:11pt;line-height:1.5;text-align:justify;margin:0 0 8px 0;color:#000">${txt}</p>`;
  // Párrafo con guión (ruegos, acuerdos varios)
  const PD = (txt) => `<p style="font-family:'Times New Roman',Times,serif;font-size:11pt;line-height:1.5;text-align:justify;margin:0 0 6px 0;padding-left:35px;text-indent:-15px;color:#000">&ndash; ${txt}</p>`;
  const B = (s) => `<b>${s}</b>`;
  const BU = (s) => `<b><u>${s}</u></b>`; // negrita+subrayado para títulos de puntos
  const BI = (s) => `<b><i>${s}</i></b>`; // negrita+cursiva para sub-apartados

  const horaFin = sumarMin(acta.hora, acta.duracion);
  const FNT = `font-family:'Times New Roman',Times,serif;font-size:11pt;`;

  // ── TÍTULO EN CAJA CON BORDE (como en todas las actas reales) ──────────
  const titulo = `<table style="width:100%;border-collapse:collapse;border:1px solid #000;margin-bottom:18px">
<tr><td style="${FNT}font-weight:bold;text-transform:uppercase;text-align:center;padding:8px 14px;line-height:1.5;color:#000">
ACTA DE LA JUNTA GENERAL ${acta.tipoJunta.toUpperCase()} DE LA COMUNIDAD DE PROPIETARIOS DEL EDIFICIO &ldquo;${com.n.toUpperCase()}&rdquo;, DE ${com.pob.toUpperCase()}, DE FECHA ${fechaMayus(acta.fecha)}.
</td></tr></table>`;

  // ── TABLA DE ASISTENTES ────────────────────────────────────────────────
  let tablaHTML = "";
  const tc = `style="${FNT}padding:1px 4px;color:#000"`;
  const tcR = `style="${FNT}padding:1px 6px;text-align:right;color:#000"`;
  const tcB = `style="${FNT}font-weight:bold;padding:2px 4px;color:#000"`;
  const tcBR = `style="${FNT}font-weight:bold;text-align:right;padding:2px 6px;color:#000"`;

  const cabCoef = acta.cabeceraCuota + (acta.coefBase ? ` s/${acta.coefBase}` : "");

  if (acta.tablaFormato === "texto") {
    // FORMENTERA style: dos columnas de nombres sin tabla de cuotas
    const asistL = asistentes.map(a => a.nombre).filter(Boolean);
    const reprL = representados.map(a => a.nombre).filter(Boolean);
    const mitad = Math.ceil(asistL.length / 2);
    const col1 = asistL.slice(0, mitad);
    const col2 = asistL.slice(mitad);
    let filas = "";
    const maxR = Math.max(col1.length, col2.length);
    for (let i = 0; i < maxR; i++) {
      filas += `<tr><td style="${FNT}padding:1px 12px 1px 0;color:#000;vertical-align:top">${col1[i] || ""}</td><td style="${FNT}padding:1px 0;color:#000;vertical-align:top">${col2[i] || ""}</td></tr>`;
    }
    tablaHTML = `<p style="${FNT}font-weight:bold;margin:0 0 4px;color:#000"><b><u>Asistentes:</u></b></p>
<table style="width:100%;border-collapse:collapse;margin-bottom:10px">${filas}</table>`;
    if (reprL.length > 0) {
      tablaHTML += `<p style="${FNT}font-weight:bold;margin:0 0 4px;color:#000"><b><u>Representados:</u></b></p>
<p style="${FNT}margin:0 0 12px;color:#000">${reprL.join(", ")}.</p>`;
    }

  } else if (acta.tablaFormato === "dos_columnas") {
    // COSTA BLANCA, BARCO VI, ATHENEA style
    const maxRow = Math.max(asistentes.length, representados.length);
    let filas = "";
    for (let i = 0; i < maxRow; i++) {
      const a = asistentes[i] || { nombre: "", cuota: "" };
      const r = representados[i] || { nombre: "", cuota: "" };
      filas += `<tr><td ${tc}>${a.nombre}</td><td ${tcR}>${a.cuota || ""}</td><td style="width:6px"></td><td ${tc}>${r.nombre}</td><td ${tcR}>${r.cuota || ""}</td></tr>`;
    }
    tablaHTML = `<table style="width:100%;border-collapse:collapse;margin-bottom:14px;border:1px solid #ccc">
<tr><th ${tcB} style="${FNT}font-weight:bold;padding:3px 4px;border-bottom:1px solid #000;color:#000"><i>Asistentes:</i></th><th ${tcBR} style="${FNT}font-weight:bold;padding:3px 6px;border-bottom:1px solid #000;color:#000">${cabCoef}</th><th style="width:6px;border-bottom:1px solid #000"></th><th ${tcB} style="${FNT}font-weight:bold;padding:3px 4px;border-bottom:1px solid #000;color:#000"><i>Representados:</i></th><th ${tcBR} style="${FNT}font-weight:bold;padding:3px 6px;border-bottom:1px solid #000;color:#000">${acta.cabeceraCuota}</th></tr>
${filas}
<tr><td colspan="2" style="${FNT}border-top:1px solid #000;padding-top:3px;font-weight:bold;color:#000"><b>Total</b></td><td></td><td colspan="2" style="${FNT}border-top:1px solid #000;text-align:right;padding-top:3px;font-weight:bold;color:#000"><b>${totalCuota}</b></td></tr>
</table>`;

  } else {
    // SIMPLE — ARCADIA, BAHIA BLANCA, CAN CUN 8, DUNASOL style
    // Tabla centrada con ancho fijo, como en los originales
    let filas = asistentes.map(a => `<tr><td style="${FNT}padding:1px 12px 1px 0;color:#000">${a.nombre}</td><td style="${FNT}text-align:right;padding:1px 0;color:#000">${a.cuota}</td></tr>`).join("");
    let sepRep = "";
    if (representados.length > 0) {
      sepRep = `<tr><td colspan="2" style="${FNT}padding:5px 0 2px;font-weight:bold;font-style:italic;color:#000"><b><i>Representados:</i></b></td></tr>` +
        representados.map(a => `<tr><td style="${FNT}padding:1px 12px 1px 0;color:#000">${a.nombre}</td><td style="${FNT}text-align:right;padding:1px 0;color:#000">${a.cuota}</td></tr>`).join("");
    }
    // Centrar la tabla como en los originales
    tablaHTML = `<div style="display:flex;justify-content:center;margin-bottom:16px">
<table style="border-collapse:collapse;border:1px solid #999">
<tr><td style="${FNT}font-weight:bold;font-style:italic;padding:3px 40px 3px 8px;border-bottom:1px solid #000;color:#000"><b><i>Asistentes:</i></b></td><td style="${FNT}font-weight:bold;font-style:italic;padding:3px 8px;border-bottom:1px solid #000;text-align:right;color:#000"><b><i>${cabCoef}</i></b></td></tr>
${filas}${sepRep}
<tr><td style="${FNT}border-top:1px solid #000;padding-top:3px;font-weight:bold;color:#000"><b>TOTAL</b></td><td style="${FNT}border-top:1px solid #000;text-align:right;padding-top:3px;font-weight:bold;color:#000"><b>${totalCuota}</b></td></tr>
</table></div>`;
  }

  // ── APERTURA DE SESIÓN ─────────────────────────────────────────────────
  const leyTexto = acta.leyRef === "Ley 49/1960"
    ? "la Ley 49/1960, de 21 de julio, sobre Propiedad Horizontal"
    : "la Ley 8/1999, de 18 de marzo, sobre Propiedad Horizontal";

  let txtApertura = `En ${com.pob}, en ${acta.lugar}, siendo las ${acta.hora} horas del día ${fechaMin(acta.fecha)}, previas las preceptivas citaciones y debidamente convocados a Junta, los Sres. Propietarios arriba relacionados`;
  if (acta.presidente && acta.presidente !== "el que lo viene siendo") {
    txtApertura += ` bajo la Presidencia de ${acta.presidente},`;
  }
  txtApertura += ` acuerdan por unanimidad constituirse en Junta General ${acta.tipoJunta}, que se celebra en ${acta.convocatoria} convocatoria de conformidad con lo previsto en el ${acta.artRef} de ${leyTexto}`;
  if (acta.convocatoria === "segunda") {
    txtApertura += `, por haber transcurrido media hora respecto de la primera convocatoria, que no se ha podido celebrar por falta de &ldquo;quórum&rdquo;`;
  }
  txtApertura += `.`;

  // ── ORDEN DEL DÍA ─────────────────────────────────────────────────────
  // Formato: cabecera bold/negrita+subrayada o centrada mayúsculas, lista numerada con sub-bullets
  const esOrdenCentrado = acta.cabecerOrden.startsWith("ORDEN");
  let ordenHdr;
  if (esOrdenCentrado) {
    ordenHdr = `<p style="${FNT}font-weight:bold;text-decoration:underline;text-align:center;margin:14px 0 8px;color:#000"><b><u>${acta.cabecerOrden}</u></b></p>`;
  } else {
    // "Conforma el Orden del día a tratar..." — "Orden del día" en negrita
    const partes = acta.cabecerOrden.split("Orden del día");
    if (partes.length === 2) {
      ordenHdr = P0(`${partes[0]}<b>Orden del día</b>${partes[1]}`);
    } else {
      ordenHdr = P0(`<b>${acta.cabecerOrden}</b>`);
    }
  }

  let ordenItems = acta.puntos.map((p, i) => {
    let li = `<li style="${FNT}margin-bottom:4px;color:#000">${p.titulo}`;
    if ((p.tipo === "obras" || p.tipo === "libre") && p.subs.filter(s => s.titulo).length > 0) {
      li += `<ul style="margin-top:3px;list-style-type:disc">` +
        p.subs.filter(s => s.titulo).map(s => `<li style="${FNT}margin-bottom:2px;color:#000">${s.titulo}</li>`).join("") +
        `</ul>`;
    }
    return li + `</li>`;
  }).join("\n");

  const ordenDia = `${ordenHdr}<ol style="margin:0 0 8px;padding-left:24px">${ordenItems}</ol>`;
  const aperturaSesion = P(`Abierta la sesión, se pasa a tratar el primer punto del orden del día.`);

  // ── DESARROLLO DE CADA PUNTO ───────────────────────────────────────────
  let desarrollo = "";

  acta.puntos.forEach((p, idx) => {
    const numPto = p.numero || String(idx + 1);
    const votFrase = (() => {
      if (p.votacion === "Unanimidad") return `por unanimidad de los propietarios asistentes y representados`;
      if (p.votacion === "Mayoría") return `por mayoría de los propietarios asistentes${p.votosContra ? `, con el voto en contra de ${p.votosContra}` : ""}`;
      if (p.votacion === "Mayoría 3/5") return `con el voto favorable de las tres quintas partes del total de los propietarios`;
      if (p.votacion === "Rechazado") return `siendo rechazado${p.votosContra ? ` por ${p.votosContra}` : ""}`;
      return "";
    })();

    // TÍTULO DEL PUNTO: bold + subrayado, igual que en todas las actas reales
    desarrollo += `<p style="${FNT}font-weight:bold;text-decoration:underline;text-align:justify;margin:14px 0 8px;color:#000"><b><u>${numPto}.- ${p.titulo}</u></b></p>`;

    // ── TIPO OBRAS ──
    if (p.tipo === "obras" || p.tipo === "libre") {
      if (p.subs.length > 0 && p.subs.some(s => s.titulo || s.notas)) {
        p.subs.forEach(s => {
          if (!s.titulo && !s.notas) return;
          if (s.titulo) {
            // Sub-apartado: guión + negrita para el título, luego el texto
            desarrollo += `<p style="${FNT}font-weight:bold;text-align:justify;margin:10px 0 6px 0;padding-left:20px;color:#000"><b>- ${s.titulo}</b></p>`;
            if (s.notas) desarrollo += P(s.notas);
          } else {
            desarrollo += PD(s.notas);
          }
        });
        if (votFrase) desarrollo += P(`Los acuerdos anteriores son adoptados ${votFrase}.`);
      } else {
        desarrollo += P(p.notas || `Tras las deliberaciones oportunas y después de varias intervenciones por parte de los propietarios asistentes, por la junta de condueños se adoptaron los acuerdos pertinentes, siendo aprobados ${votFrase}.`);
      }
    }

    // ── TIPO RUEGOS ──
    else if (p.tipo === "ruegos") {
      const acuerdos = p.subs.length > 0 ? p.subs.filter(s => s.notas) : (p.notas ? p.notas.split("\n").filter(l => l.trim()).map(n => ({notas: n})) : []);
      if (acuerdos.length > 0) {
        desarrollo += P(`Bajo este apartado del orden del día, por la junta de condueños se adoptaron los acuerdos que a continuación se transcriben:`);
        acuerdos.forEach(s => { desarrollo += PD(s.notas); });
      } else if (p.notas) {
        desarrollo += P(p.notas);
      }
    }

    // ── TIPO CUENTAS ──
    else if (p.tipo === "cuentas") {
      const desde = p.periodoDesde ? fechaMin(p.periodoDesde) : "";
      const hasta = p.periodoHasta ? fechaMin(p.periodoHasta) : "";
      const periodo = desde && hasta ? ` practicada y referida al periodo comprendido entre el ${desde} y el ${hasta}` : "";

      desarrollo += P(`Con lo que respecta a este punto del orden del día, por parte de la administración se ha remitido a todos los condueños la documentación relativa a las cuentas de la comunidad, incluyendo la liquidación general de gastos ordinarios${periodo}${p.importeLiquidacion ? `, que asciende a un importe total de ${p.importeLiquidacion}.- Euros` : ""}. Se aporta a la asamblea la carpeta con los justificantes de pago correspondientes.`);

      if (p.notas) {
        // Notas pueden contener ahorros, datos adicionales
        const lineas = p.notas.split("\n").filter(l => l.trim());
        lineas.forEach(l => { desarrollo += l.startsWith("-") ? PD(l.slice(1).trim()) : P(l); });
      }

      desarrollo += P(`Tras contestar a las preguntas que formulan los asistentes al particular de las cuentas generales de la Comunidad, se aprueban ${votFrase}.`);

      if (p.importeProvisiones) {
        desarrollo += P(`Con lo que respecta a las provisiones de fondos de carácter ordinario para el ejercicio siguiente, se significan en la asamblea que se mantienen por un importe total de ${p.importeProvisiones}.- Euros, siendo aceptadas ${votFrase}.`);
      }
    }

    // ── TIPO MOROSIDAD ──
    else if (p.tipo === "morosidad") {
      if (p.notas) {
        const lineas = p.notas.split("\n").filter(l => l.trim());
        lineas.forEach(l => { desarrollo += l.startsWith("-") ? PD(l.slice(1).trim()) : P(l); });
      } else {
        desarrollo += P(`A la fecha de la presente asamblea, por la junta de condueños, se consideran deudores morosos los siguientes propietarios, por los conceptos y cantidades que se indican a continuación:`);
      }

      if (p.deudores && p.deudores.length > 0) {
        const td = `style="border:1px solid #000;padding:3px 7px;${FNT}color:#000;vertical-align:top"`;
        const th = `style="border:1px solid #000;padding:3px 7px;${FNT}font-weight:bold;font-style:italic;color:#000;background:#f0f0f0"`;
        const tdR = `style="border:1px solid #000;padding:3px 7px;${FNT}text-align:right;color:#000"`;
        let filas = p.deudores.map(d =>
          `<tr><td ${td}>${d.finca}</td><td ${td}>${d.titular}</td><td ${tdR}>${d.gtosExtra}</td><td ${tdR}>${d.liquidacion}</td><td ${tdR}>${d.provFondos}</td><td ${tdR} style="border:1px solid #000;padding:3px 7px;${FNT}text-align:right;font-weight:bold;color:#000"><b>${d.total}</b></td></tr>`
        ).join("");
        desarrollo += `<table style="width:100%;border-collapse:collapse;margin:8px 0 12px;font-size:10pt">
<tr><th ${th}>Propiedad</th><th ${th}>Titular</th><th ${th}>Gtos.<br>Extraord.</th><th ${th}>Liq.Gtos.<br>Ordin.</th><th ${th}>Prov.<br>Fondos</th><th ${th}>Total</th></tr>
${filas}</table>`;
      }

      const plazo = p.plazoMorosos || "31 de enero próximo";
      desarrollo += P(`A los referidos propietarios se les concede un plazo límite hasta el ${plazo}, para que atiendan al pago de las cantidades adeudadas, y en caso de que no lo hicieran, la Comunidad acuerda facultar con los más amplios poderes a la Presidencia de la Comunidad de Propietarios, para que a su vez, se otorguen poderes a favor de Procuradores y Letrados para que realicen cuantas actuaciones extrajudiciales y judiciales sean necesarias a tal fin. Asimismo, se acuerda que los gastos que se ocasionen en las referidas actuaciones sean de cuenta y cargo de los propietarios deudores morosos que den lugar a ellos.`);
      desarrollo += P(`A tal efecto, se acuerda ${votFrase}, notificar a los propietarios deudores morosos el importe de sus deudas. Asimismo, en cumplimiento de la vigente Ley de Protección de Datos, se acuerda ${votFrase} que se puedan colocar las preceptivas diligencias y notificaciones con los deudores, sus propiedades e importes adeudados, en el tablón de anuncios de la Comunidad.`);
    }

    // ── TIPO RENOVACIÓN ──
    else if (p.tipo === "renovacion") {
      const c = p.cargos;
      // Formato tabla alineada (igual que actas reales: Presidente: ... / Vicepresidente: ...)
      const filasCargos = [];
      if (c.presidente) filasCargos.push([c.presidente.startsWith("Dª") ? "Presidenta:" : "Presidente:", c.presidente]);
      if (c.vicepresidente) filasCargos.push([c.vicepresidente.startsWith("Dª") ? "Vicepresidenta:" : "Vicepresidente:", c.vicepresidente]);
      if (c.vocales) {
        const vocs = c.vocales.split(/[\n]/).map(v => v.trim()).filter(Boolean);
        vocs.forEach((v, i) => filasCargos.push([i === 0 ? "Vocales:" : "", v]));
      }

      if (filasCargos.length > 0) {
        desarrollo += P(`Bajo este punto del orden del día, quedan nombrados los siguientes condueños para cubrir los cargos de la junta directiva de la comunidad:`);
        desarrollo += `<table style="border-collapse:collapse;margin:6px 0 10px 60px">` +
          filasCargos.map(([cargo, nombre]) =>
            `<tr><td style="${FNT}font-weight:bold;padding:1px 20px 1px 0;vertical-align:top;color:#000;white-space:nowrap"><b>${cargo}</b></td><td style="${FNT}padding:1px 0;color:#000">${nombre}</td></tr>`
          ).join("") + `</table>`;
      }

      if (c.secretario) {
        desarrollo += P(`El cargo de Secretario-Administrador queda cubierto con la reelección de la mercantil &ldquo;${c.secretario}&rdquo;.`);
      }
      if (p.notas) desarrollo += P(p.notas);
    }

    // ── TIPO INFORMACIÓN ──
    else if (p.tipo === "informacion") {
      if (p.notas) {
        const lineas = p.notas.split("\n").filter(l => l.trim());
        lineas.forEach(l => { desarrollo += l.startsWith("-") ? PD(l.slice(1).trim()) : P(l); });
      } else {
        desarrollo += P(`Bajo este punto del orden del día, por parte de la Presidencia, Miembros de la Junta Directiva y Secretaría-Administración, se informa de cuantas gestiones se han realizado desde la última junta general celebrada por la comunidad.`);
      }
    }

    // ── TIPO SORTEO ──
    else if (p.tipo === "sorteo") {
      desarrollo += P(`Tal como tiene por norma la Comunidad, según lo acordado en Junta, se realiza el sorteo correspondiente de las plazas de aparcamiento, con validez para los dos años siguientes, quedando establecida la siguiente designación de plazas de garaje:`);
      if (p.notas) {
        const lineas = p.notas.split("\n").filter(l => l.trim());
        if (lineas.length > 1) {
          const th = `style="${FNT}border:1px solid #000;padding:3px 10px;font-weight:bold;text-align:center;color:#000"`;
          const td = `style="${FNT}border:1px solid #000;padding:3px 10px;text-align:center;color:#000"`;
          const rows = lineas.map(l => {
            const parts = l.split("|").map(x => x.trim());
            return `<tr>${parts.map(pp => `<td ${td}>${pp}</td>`).join("")}</tr>`;
          }).join("");
          desarrollo += `<table style="border-collapse:collapse;margin:8px 0 12px 60px">${rows}</table>`;
        } else {
          desarrollo += P(p.notas);
        }
      }
    }

    desarrollo += "\n";
  });

  // ── CIERRE ─────────────────────────────────────────────────────────────
  const cierre = P(`Llegado a este punto, previa ratificación de los acuerdos adoptados, la Presidencia da por concluida la reunión. Y para que conste, se extiende la presente Acta, de todo lo cual se certifica en ${acta.lugarCert}, a ${fechaMin(acta.fechaCert)}.`);

  // ── FIRMAS — formato exacto como en las actas reales ──────────────────
  const firmas = `<br>
<table style="width:100%;border-collapse:collapse;margin-top:36px">
<tr>
<td style="width:46%;vertical-align:bottom;${FNT}color:#000">Vt&ordm; B&ordm; El Presidente</td>
<td style="width:8%"></td>
<td style="width:46%;vertical-align:bottom;${FNT}color:#000">El Secretario-Administrador</td>
</tr>
<tr>
<td style="height:52px;vertical-align:bottom;${FNT}color:#000"></td>
<td></td>
<td style="height:52px;vertical-align:bottom;${FNT}color:#000"></td>
</tr>
<tr>
<td style="${FNT}color:#000">Fdo.: ${acta.firmaPresidente}.</td>
<td></td>
<td style="${FNT}color:#000">Fdo.: ${acta.firmaSecretario}.</td>
</tr>
</table>`;

  return `<div style="${FNT}color:#000;line-height:1.5;text-align:justify">
${titulo}
${tablaHTML}
${P(txtApertura)}
${ordenDia}
${aperturaSesion}
${desarrollo}
${cierre}
${firmas}
</div>`;
}

// ══════════════════════════════════════════════════════════════
// TIPOS DE PUNTO
// ══════════════════════════════════════════════════════════════
const TIPOS_PUNTO = [
  {tipo:"obras",label:"Obras / Acuerdos",icon:"🔧",bg:"#ede8ff",tx:"#5a4ab0"},
  {tipo:"cuentas",label:"Liquidación Cuentas",icon:"📊",bg:"#e8f0ff",tx:"#2a4a90"},
  {tipo:"morosidad",label:"Propietarios Morosos",icon:"⚖️",bg:"#fff0e8",tx:"#9a4a10"},
  {tipo:"renovacion",label:"Renovación de Cargos",icon:"🏛️",bg:"#e8f5ed",tx:"#1a6a3a"},
  {tipo:"ruegos",label:"Ruegos y Preguntas",icon:"💬",bg:"#fff8e8",tx:"#8a6a10"},
  {tipo:"informacion",label:"Información Presidencia",icon:"ℹ️",bg:"#e8f4ff",tx:"#1a5a7a"},
  {tipo:"sorteo",label:"Sorteo de Plazas",icon:"🎲",bg:"#fce8ff",tx:"#7a2a8a"},
  {tipo:"libre",label:"Punto Libre",icon:"📝",bg:"#f0f0f0",tx:"#555"},
];

const puntoVacio = (tipo, num) => ({
  id: uid(), tipo, numero: String(num),
  titulo: TIPOS_PUNTO.find(t=>t.tipo===tipo)?.label || "Punto",
  notas: "", votacion: "Unanimidad", votosContra: "",
  subs: [],
  deudores: [],
  plazoMorosos: "31 de enero próximo",
  periodoDesde: "", periodoHasta: "",
  importeLiquidacion: "", importeProvisiones: "",
  cargos: { presidente: "", vicepresidente: "", vocales: "", secretario: "Administraciones Camilo Llorca, S.L." },
});

// ══════════════════════════════════════════════════════════════
// ESTADO INICIAL
// ══════════════════════════════════════════════════════════════
const HOY = new Date().toISOString().slice(0, 10);
const INICIAL = {
  comunidadId: "ARCADIA",
  tipoJunta: "Extraordinaria",
  fecha: HOY,
  hora: "11:00",
  duracion: 90,
  convocatoria: "segunda",
  leyRef: "Ley 49/1960",
  artRef: "art. 16.2ª.2º.",
  lugar: "la escalera del propio inmueble",
  tablaFormato: "simple",
  cabeceraCuota: "Cuota",
  coefBase: "",
  cabecerOrden: "ORDEN DEL DÍA:",
  presidente: "",
  secretario: "el Secretario-Administrador",
  asistentes: [
    {id:"a1",nombre:"Dª Amparo Lucio Villanueva",cuota:"4.97",tipo:"asistente"},
    {id:"a2",nombre:"Dª Ana María Lucio Villanueva",cuota:"5.18",tipo:"asistente"},
    {id:"a3",nombre:"Sr D. José Antonio Masip Puig",cuota:"4.97",tipo:"asistente"},
    {id:"a4",nombre:"D. Mariano Taberner Carsi",cuota:"4.97",tipo:"asistente"},
    {id:"a5",nombre:"D. Jesús Palomares Sigre",cuota:"4.97",tipo:"asistente"},
    {id:"a6",nombre:"Dª Aurora Santana",cuota:"4.97",tipo:"asistente"},
    {id:"a7",nombre:"D. Angel Tormo Cruañes",cuota:"4.97",tipo:"asistente"},
    {id:"a8",nombre:"Tremont 2011 SL",cuota:"5.18",tipo:"asistente"},
    {id:"a9",nombre:"D. José Manuel De La Fuente",cuota:"4.97",tipo:"asistente"},
    {id:"a10",nombre:"D. Javier Montero Hernández",cuota:"4.97",tipo:"asistente"},
    {id:"a11",nombre:"Dª Isabel Moscardo Constant",cuota:"4.97",tipo:"asistente"},
    {id:"a12",nombre:"D. Manuel Nuñez Gisbert",cuota:"4.97",tipo:"asistente"},
    {id:"a13",nombre:"D. Ramiro Ramón Huguet",cuota:"4.97",tipo:"asistente"},
    {id:"a14",nombre:"Sofimer & Casa SL",cuota:"5.18",tipo:"asistente"},
    {id:"a15",nombre:"D. José Luís Valls García",cuota:"4.97",tipo:"asistente"},
  ],
  puntos: [
    {...puntoVacio("obras","1"), titulo:"Adopción de acuerdos a tomar con relación a los siguientes asuntos:",
      subs:[
        {id:uid(),titulo:"Lamas de las fachadas del edificio.",notas:"Al tratar este apartado del punto primero del orden del día, por la junta de condueños se acuerda que se proceda a la reposición de las lamas desprendidas en los cerramientos de las galerías de las viviendas del edificio, garantizando que se empleen materiales y técnicas de igual calidad que las existentes. Para llevar a efecto la ejecución de los correspondientes trabajos, por la junta de condueños se acepta la oferta presentada por parte de la empresa \"Cerrajería José Ferrer\", por un importe total de 4.000.- Euros, más iva."},
        {id:uid(),titulo:"Filtraciones de agua garajes.",notas:"Con lo que respecta a las filtraciones de agua provenientes de la cancha de tenis y las techumbres de las plazas de garaje que están afectando a las zonas comunes del recinto del parking, así como, a los vehículos estacionados, se acuerda por los propietarios asistentes que se continúen realizando las correspondientes tareas de mantenimiento necesarias para erradicar definitivamente las filtraciones de agua aludidas."},
        {id:uid(),titulo:"Alquileres turísticos.",notas:"Tras varias intervenciones por parte de los propietarios asistentes, por la junta de condueños se acuerda por unanimidad responsabilizar en el orden y la convivencia a los propietarios que alquilan sus viviendas, y para el supuesto caso que no cumplan con sus obligaciones para con la comunidad, se requerirá de forma fehaciente."},
      ]},
    {...puntoVacio("cuentas","2"), titulo:"Dación de cuentas.",
      notas:"Se ha remitido estado de cuentas y relación de gastos. Los superávits o desfases de gastos ordinarios de cada ejercicio contable, pasarán a formar parte, bien sea cargo o abono, del fondo de reserva. Se mantienen las mismas provisiones de fondos para el presente ejercicio."},
    {...puntoVacio("ruegos","3"), titulo:"Asuntos varios relacionados con la comunidad, ruegos y preguntas.",
      subs:[
        {id:uid(),titulo:"",notas:"Se reparará el antepecho de la terraza o balcón de la vivienda del Sr. José Esteban Ramón."},
        {id:uid(),titulo:"",notas:"Se efectuará la reparación necesaria para subsanar las filtraciones de agua que afectan a la vivienda del Sr. José Luis Valls."},
        {id:uid(),titulo:"",notas:"Se tramitará el correspondiente parte de siniestro a la compañía de seguros de la comunidad, para que solucionen la fuga de agua de tubería que afecta al trastero del Sr. Ramiro Ramón."},
      ]},
    {...puntoVacio("renovacion","4"), titulo:"Renovación de cargos.",
      cargos:{
        presidente:"D. Casimiro Lucio Villanueva, propietario del piso 4º, puerta 9ª",
        vicepresidente:"D. Antonio José Masip Puig, propietario del piso 5º, puerta 11ª (Presidente saliente)",
        vocales:"",
        secretario:"Administraciones Camilo Llorca, S.L."
      }},
  ],
  lugarCert: "Gandía",
  fechaCert: HOY,
  firmaPresidente: "D. Antonio José Masip Puig",
  firmaSecretario: "Administraciones Camilo Llorca, S.L.",
};

// ══════════════════════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ══════════════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════════════
// PAGINADOR A4 — divide en folios reales midiendo el DOM
// A4 a 96dpi: 794×1123px | Márgenes: 25mm≈94px top/bot, 20mm≈76px lados
// Área de contenido: 642px ancho × 935px alto
// ══════════════════════════════════════════════════════════════
const FOLIO_CSS = `
.folio-page {
  width: 794px;
  min-height: 1123px;
  background: #fff;
  padding: 94px 76px;
  box-sizing: border-box;
  box-shadow: 0 2px 20px rgba(0,0,0,0.40), 0 0 0 1px rgba(0,0,0,0.12);
  outline: none;
  position: relative;
}
.folio-page p {
  font-family: 'Times New Roman', Times, serif !important;
  font-size: 11pt !important;
  line-height: 1.5 !important;
  text-align: justify !important;
  margin: 0 0 8px 0 !important;
  color: #000 !important;
}
.folio-page b, .folio-page strong { font-weight: bold !important; }
.folio-page u { text-decoration: underline !important; }
.folio-page i { font-style: italic !important; }
.folio-page table { border-collapse: collapse; }
.folio-page td, .folio-page th {
  font-family: 'Times New Roman', Times, serif !important;
  font-size: 11pt !important;
  vertical-align: top;
}
.folio-page ul, .folio-page ol { margin: 0 0 8px; padding-left: 22px; }
.folio-page li {
  font-family: 'Times New Roman', Times, serif !important;
  font-size: 11pt !important;
  line-height: 1.5 !important;
  margin-bottom: 3px;
  text-align: justify;
  color: #000;
}
.folio-page div { color: #000; }
`;

function PaginatedA4({ html, onPagesRef }) {
  const [pages, setPages] = useState([]);
  const measureRef = useRef(null);
  const PAGE_H = 935; // área de contenido por folio (px)

  useEffect(() => {
    if (!html) { setPages([]); return; }
    const t = setTimeout(() => {
      const container = measureRef.current;
      if (!container) { setPages([html]); return; }
      const children = Array.from(container.children);
      if (!children.length) { setPages([html]); return; }

      const pgs = [];
      let pageHTML = "";
      let usedH = 0;

      children.forEach(el => {
        const elH = el.offsetHeight + 8; // +8 approx margin
        if (pageHTML && usedH + elH > PAGE_H) {
          pgs.push(pageHTML);
          pageHTML = el.outerHTML;
          usedH = elH;
        } else {
          pageHTML += el.outerHTML;
          usedH += elH;
        }
      });
      if (pageHTML) pgs.push(pageHTML);
      setPages(pgs.length > 0 ? pgs : [html]);
    }, 80);
    return () => clearTimeout(t);
  }, [html]);

  const pageRefs = useRef([]);
  useEffect(() => { if (onPagesRef) onPagesRef(pageRefs.current); }, [pages, onPagesRef]);

  return (
    <>
      {/* DIV DE MEDICIÓN invisible */}
      <div ref={measureRef} style={{
        position: "fixed", top: 0, left: "-9999px",
        width: 642, fontFamily: "'Times New Roman',Times,serif",
        fontSize: "11pt", lineHeight: "1.5",
        visibility: "hidden", pointerEvents: "none", zIndex: -1,
      }} dangerouslySetInnerHTML={{ __html: html }} />

      <style>{FOLIO_CSS}</style>

      {pages.length === 0 ? (
        <div style={{ width: 794, minHeight: 1123, background: "#fff", padding: "94px 76px", boxShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>
          <div style={{ color: "#ccc", textAlign: "center", paddingTop: 300 }}>Generando…</div>
        </div>
      ) : pages.map((pageHTML, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            ref={el => pageRefs.current[i] = el}
            className="folio-page"
            contentEditable
            suppressContentEditableWarning
            spellCheck={false}
            dangerouslySetInnerHTML={{ __html: pageHTML }}
          />
          {i < pages.length - 1 && (
            <div style={{ height: 20, display: "flex", alignItems: "center", gap: 10, width: 794 }}>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.15)" }} />
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "monospace" }}>— {i + 1} —</span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.15)" }} />
            </div>
          )}
        </div>
      ))}
    </>
  );
}

export default function App() {
  const [step, setStep] = useState(0);
  const [acta, setActa] = useState(INICIAL);
  const [busq, setBusq] = useState("");
  const [openPunto, setOpenPunto] = useState("p1-like");
  const [docHTML, setDocHTML] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const editorRef = useRef(null);
  const pageRefsRef = useRef([]);

  const com = useMemo(() => COMUNIDADES.find(c => c.id === acta.comunidadId) || COMUNIDADES[0], [acta.comunidadId]);
  const asistentes = useMemo(() => acta.asistentes.filter(a => a.tipo === "asistente"), [acta.asistentes]);
  const representados = useMemo(() => acta.asistentes.filter(a => a.tipo === "representado"), [acta.asistentes]);
  const totalCuota = useMemo(() => {
    const sum = acta.asistentes.reduce((s, a) => s + (parseFloat(a.cuota) || 0), 0);
    return parseFloat(sum.toFixed(4)).toString().replace(".", ",").replace(/(\,\d{1,2})\d*$/, "$1");
  }, [acta.asistentes]);

  const filtComs = useMemo(() =>
    COMUNIDADES.filter(c => {
      const t = busq.toLowerCase();
      return !t || c.id.toLowerCase().includes(t) || c.n.toLowerCase().includes(t) || c.pob.toLowerCase().includes(t);
    }), [busq]);

  const upd = useCallback((f, v) => setActa(p => ({ ...p, [f]: v })), []);
  const updA = useCallback((id, f, v) => setActa(p => ({ ...p, asistentes: p.asistentes.map(a => a.id === id ? { ...a, [f]: v } : a) })), []);
  const addA = useCallback((tipo) => setActa(p => ({ ...p, asistentes: [...p.asistentes, { id: uid(), nombre: "", cuota: "0.00", tipo }] })), []);
  const delA = useCallback((id) => setActa(p => ({ ...p, asistentes: p.asistentes.filter(a => a.id !== id) })), []);
  const updP = useCallback((id, f, v) => setActa(p => ({ ...p, puntos: p.puntos.map(pt => pt.id === id ? { ...pt, [f]: v } : pt) })), []);
  const addP = useCallback((tipo) => {
    const np = puntoVacio(tipo, acta.puntos.length + 1);
    setActa(p => ({ ...p, puntos: [...p.puntos, np] }));
    setOpenPunto(np.id);
  }, [acta.puntos.length]);
  const delP = useCallback((id) => setActa(p => ({ ...p, puntos: p.puntos.filter(pt => pt.id !== id) })), []);
  const addSub = useCallback((pid) => setActa(p => ({ ...p, puntos: p.puntos.map(pt => pt.id === pid ? { ...pt, subs: [...pt.subs, { id: uid(), titulo: "", notas: "" }] } : pt) })), []);
  const updSub = useCallback((pid, sid, f, v) => setActa(p => ({ ...p, puntos: p.puntos.map(pt => pt.id === pid ? { ...pt, subs: pt.subs.map(s => s.id === sid ? { ...s, [f]: v } : s) } : pt) })), []);
  const delSub = useCallback((pid, sid) => setActa(p => ({ ...p, puntos: p.puntos.map(pt => pt.id === pid ? { ...pt, subs: pt.subs.filter(s => s.id !== sid) } : pt) })), []);
  const addDeud = useCallback((pid) => setActa(p => ({ ...p, puntos: p.puntos.map(pt => pt.id === pid ? { ...pt, deudores: [...pt.deudores, { id: uid(), finca: "", titular: "", gtosExtra: "0,00", liquidacion: "0,00", provFondos: "0,00", total: "0,00" }] } : pt) })), []);
  const updDeud = useCallback((pid, did, f, v) => setActa(p => ({ ...p, puntos: p.puntos.map(pt => pt.id === pid ? { ...pt, deudores: pt.deudores.map(d => d.id === did ? { ...d, [f]: v } : d) } : pt) })), []);
  const delDeud = useCallback((pid, did) => setActa(p => ({ ...p, puntos: p.puntos.map(pt => pt.id === pid ? { ...pt, deudores: pt.deudores.filter(d => d.id !== did) } : pt) })), []);

  // ── GENERACIÓN INSTANTÁNEA ────────────────────────────────
  const generar = useCallback(() => {
    const html = generarActaHTML(acta, com, totalCuota, asistentes, representados);
    setDocHTML(html);
    setStep(4);
  }, [acta, com, totalCuota, asistentes, representados]);

  const imprimir = () => {
    const pageEls = pageRefsRef.current.filter(Boolean);
    let allContent = "";
    if (pageEls.length > 0) {
      pageEls.forEach((el, i) => {
        const isLast = i === pageEls.length - 1;
        allContent += `<div style="page-break-after:${isLast ? "avoid" : "always"}">${el.innerHTML}</div>`;
      });
    } else {
      allContent = docHTML;
    }

    const printHtml = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<title>Acta \u2014 ${com.n}</title>
<style>
@page { size:A4 portrait; margin:25mm 20mm; }
* { box-sizing:border-box; }
body { font-family:'Times New Roman',Times,serif; font-size:11pt; line-height:1.5; color:#000; background:#fff; margin:0; padding:0; }
p { margin:0 0 8px; text-align:justify; }
b, strong { font-weight:bold; }
u { text-decoration:underline; }
i { font-style:italic; }
table { border-collapse:collapse; }
td, th { font-family:'Times New Roman',Times,serif; font-size:11pt; vertical-align:top; }
ul, ol { margin:0 0 8px; padding-left:22px; }
li { margin-bottom:3px; text-align:justify; }
div { text-align:justify; }
</style></head><body>${allContent}</body></html>`;

    // Método Blob URL — funciona siempre en cualquier navegador
    try {
      const blob = new Blob([printHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const newWin = window.open(url, "_blank");
      if (newWin) {
        newWin.onload = () => {
          setTimeout(() => {
            newWin.print();
            setTimeout(() => URL.revokeObjectURL(url), 10000);
          }, 400);
        };
        // Fallback si onload no se dispara
        setTimeout(() => {
          try { newWin.print(); } catch(e) {}
          setTimeout(() => URL.revokeObjectURL(url), 10000);
        }, 1200);
      } else {
        // Popup bloqueado — descargar como HTML
        const a = document.createElement("a");
        a.href = url;
        a.download = `Acta_${com.n.replace(/[^a-zA-Z0-9]/g, "_")}_${acta.fecha}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        alert("El navegador ha bloqueado la ventana emergente.\nSe ha descargado el acta como HTML.\nÁbrelo en el navegador → Ctrl+P → Guardar como PDF.");
      }
    } catch(e) {
      alert("Error al generar PDF: " + e.message);
    }
  };
  const exec = (cmd, val = null) => { document.execCommand(cmd, false, val); editorRef.current?.focus(); };

  // ── ESTILOS REUTILIZABLES ────────────────────────────────
  const S = {
    lbl: { display: "block", fontSize: 10, fontWeight: 700, color: "#999", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 4 },
    inp: { width: "100%", border: "1px solid #ddd", borderRadius: 6, padding: "6px 9px", fontSize: 13, outline: "none", background: "#fafaf8", boxSizing: "border-box" },
    sel: { width: "100%", border: "1px solid #ddd", borderRadius: 6, padding: "6px 9px", fontSize: 13, outline: "none", background: "#fafaf8", cursor: "pointer", boxSizing: "border-box" },
    ta: { width: "100%", border: "1px solid #ddd", borderRadius: 6, padding: "7px 9px", fontSize: 12, outline: "none", background: "#fafaf8", resize: "vertical", minHeight: 60, fontFamily: "inherit", boxSizing: "border-box", lineHeight: 1.5 },
    g2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 },
    sec: { marginBottom: 16 },
    h3: { fontSize: 13, fontWeight: 700, marginBottom: 12, marginTop: 0 },
    row: { display: "flex", alignItems: "center", gap: 5, background: "#fafaf8", border: "1px solid #eee", borderRadius: 5, padding: "4px 7px", marginBottom: 4 },
    btnLink: { background: "none", border: "none", color: "#c8a066", fontWeight: 700, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 3, padding: "2px 0" },
    btnIco: { padding: "3px 5px", borderRadius: 4, border: "none", background: "#f0ede8", cursor: "pointer", display: "flex", alignItems: "center", color: "#888" },
    btnSec: { padding: "5px 11px", borderRadius: 6, border: "1px solid #ddd", background: "#fafaf8", fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 },
    div: { height: 1, background: "#f0ede8", margin: "12px 0" },
    pill: { background: "#ecf7f1", border: "1px solid #b8dfc9", borderRadius: 6, padding: "5px 11px", textAlign: "center" },
  };

  const Ico = {
    trash: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>,
    plus: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    check: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
    arrow: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>,
    down: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>,
    srch: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    prt: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
    bold: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 12a4 4 0 0 0 0-8H6v8"/><path d="M15 20a4 4 0 0 0 0-8H6v8Z"/></svg>,
    ita: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>,
    und: () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3"/><line x1="4" y1="21" x2="20" y2="21"/></svg>,
  };

  // Tabs
  const TABS = [
    {id:0,label:"Convocatoria"},
    {id:1,label:"Asistentes"},
    {id:2,label:"Orden del Día"},
    {id:3,label:"Cierre"},
    {id:4,label:"📄 Documento"},
  ];

  const renderPunto = (p, idx) => {
    const tp = TIPOS_PUNTO.find(t => t.tipo === p.tipo) || TIPOS_PUNTO[7];
    const isOpen = openPunto === p.id;
    return (
      <div key={p.id} style={{ marginBottom: 6 }}>
        <div onClick={() => setOpenPunto(isOpen ? null : p.id)}
          style={{ display: "flex", alignItems: "center", gap: 7, padding: "7px 9px", background: "#fafaf8", border: "1px solid #e8e4de", borderRadius: isOpen ? "6px 6px 0 0" : 6, cursor: "pointer", userSelect: "none" }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#aaa", minWidth: 18 }}>#{p.numero}</span>
          <span style={{ padding: "1px 7px", borderRadius: 8, fontSize: 10, fontWeight: 700, background: tp.bg, color: tp.tx, whiteSpace: "nowrap" }}>{tp.icon} {tp.label}</span>
          <span style={{ flex: 1, fontSize: 12, color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.titulo}</span>
          <button style={{ ...S.btnIco, marginRight: 2 }} onClick={e => { e.stopPropagation(); delP(p.id); }}><Ico.trash /></button>
          <span style={{ color: "#bbb" }}>{isOpen ? <Ico.down /> : <Ico.arrow />}</span>
        </div>
        {isOpen && (
          <div style={{ border: "1px solid #e8e4de", borderTop: "none", borderRadius: "0 0 6px 6px", padding: "10px 10px 6px", background: "#fff" }}>
            <div style={S.g2}>
              <div>
                <label style={S.lbl}>Nº</label>
                <input style={{ ...S.inp, width: 60 }} value={p.numero} onChange={e => updP(p.id, "numero", e.target.value)} />
              </div>
              <div style={{ gridColumn: "span 1" }}>
                <label style={S.lbl}>Votación</label>
                <select style={S.sel} value={p.votacion} onChange={e => updP(p.id, "votacion", e.target.value)}>
                  <option value="Unanimidad">Unanimidad</option>
                  <option value="Mayoría">Mayoría</option>
                  <option value="Mayoría 3/5">Mayoría 3/5</option>
                  <option value="Rechazado">Rechazado</option>
                  <option value="Sin votación">Sin votación</option>
                </select>
              </div>
            </div>
            <div style={{ marginBottom: 8 }}>
              <label style={S.lbl}>Título</label>
              <input style={S.inp} value={p.titulo} onChange={e => updP(p.id, "titulo", e.target.value)} />
            </div>
            {p.votacion !== "Unanimidad" && p.votacion !== "Sin votación" && (
              <div style={{ marginBottom: 8 }}>
                <label style={{ ...S.lbl, color: "#c0392b" }}>Votos en contra</label>
                <input style={{ ...S.inp, borderColor: "#f5c6c6" }} value={p.votosContra} onChange={e => updP(p.id, "votosContra", e.target.value)} />
              </div>
            )}

            {/* OBRAS / LIBRE */}
            {(p.tipo === "obras" || p.tipo === "libre") && (
              <>
                {p.subs.map((s, si) => (
                  <div key={s.id} style={{ border: "1px solid #ede9e3", borderRadius: 5, padding: 8, marginBottom: 6, background: "#fafaf8" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "#bbb" }}>Sub {si + 1}</span>
                      <button style={{ ...S.btnIco, padding: 2 }} onClick={() => delSub(p.id, s.id)}><Ico.trash /></button>
                    </div>
                    <input style={{ ...S.inp, marginBottom: 5, fontSize: 12 }} placeholder="Título del subapartado (en negrita)..." value={s.titulo} onChange={e => updSub(p.id, s.id, "titulo", e.target.value)} />
                    <textarea style={{ ...S.ta, minHeight: 55, fontSize: 12 }} placeholder="Texto completo del acuerdo..." value={s.notas} onChange={e => updSub(p.id, s.id, "notas", e.target.value)} />
                  </div>
                ))}
                <button style={S.btnLink} onClick={() => addSub(p.id)}><Ico.plus /> Añadir subapartado</button>
                {p.subs.length === 0 && (
                  <div style={{ marginTop: 8 }}>
                    <label style={S.lbl}>Texto del punto</label>
                    <textarea style={S.ta} value={p.notas} onChange={e => updP(p.id, "notas", e.target.value)} />
                  </div>
                )}
              </>
            )}

            {/* RUEGOS */}
            {p.tipo === "ruegos" && (
              <>
                {p.subs.map((s, si) => (
                  <div key={s.id} style={S.row}>
                    <span style={{ fontSize: 10, color: "#bbb", fontWeight: 700 }}>–</span>
                    <textarea style={{ ...S.inp, flex: 1, minHeight: 36, resize: "vertical", fontSize: 12, lineHeight: 1.4, padding: "4px 6px" }} placeholder="Acuerdo adoptado..." value={s.notas} onChange={e => updSub(p.id, s.id, "notas", e.target.value)} />
                    <button style={{ ...S.btnIco, color: "#ddd", flexShrink: 0 }} onClick={() => delSub(p.id, s.id)}><Ico.trash /></button>
                  </div>
                ))}
                <button style={S.btnLink} onClick={() => addSub(p.id)}><Ico.plus /> Añadir acuerdo</button>
                {p.subs.length === 0 && (
                  <div style={{ marginTop: 8 }}>
                    <textarea style={S.ta} placeholder="Acuerdos adoptados (uno por línea)..." value={p.notas} onChange={e => updP(p.id, "notas", e.target.value)} />
                  </div>
                )}
              </>
            )}

            {/* CUENTAS */}
            {p.tipo === "cuentas" && (
              <>
                <div style={S.g2}>
                  <div>
                    <label style={S.lbl}>Período desde</label>
                    <input type="date" style={S.inp} value={p.periodoDesde} onChange={e => updP(p.id, "periodoDesde", e.target.value)} />
                  </div>
                  <div>
                    <label style={S.lbl}>Período hasta</label>
                    <input type="date" style={S.inp} value={p.periodoHasta} onChange={e => updP(p.id, "periodoHasta", e.target.value)} />
                  </div>
                </div>
                <div style={S.g2}>
                  <div>
                    <label style={S.lbl}>Importe liquidación (€)</label>
                    <input style={S.inp} placeholder="Ej: 68.739,03" value={p.importeLiquidacion} onChange={e => updP(p.id, "importeLiquidacion", e.target.value)} />
                  </div>
                  <div>
                    <label style={S.lbl}>Importe provisiones (€)</label>
                    <input style={S.inp} placeholder="Ej: 40.800,26" value={p.importeProvisiones} onChange={e => updP(p.id, "importeProvisiones", e.target.value)} />
                  </div>
                </div>
                <div>
                  <label style={S.lbl}>Notas / ahorros / observaciones</label>
                  <textarea style={S.ta} value={p.notas} onChange={e => updP(p.id, "notas", e.target.value)} />
                </div>
              </>
            )}

            {/* MOROSIDAD */}
            {p.tipo === "morosidad" && (
              <>
                <div style={{ marginBottom: 8 }}>
                  <label style={S.lbl}>Antecedentes / procedimientos en curso</label>
                  <textarea style={S.ta} value={p.notas} onChange={e => updP(p.id, "notas", e.target.value)} placeholder="Burofaxes enviados, procedimientos judiciales..."/>
                </div>
                <div style={{ marginBottom: 8 }}>
                  <label style={S.lbl}>Plazo para pago</label>
                  <input style={S.inp} value={p.plazoMorosos || ""} onChange={e => updP(p.id, "plazoMorosos", e.target.value)} placeholder="Ej: 31 de enero de 2025" />
                </div>
                <label style={S.lbl}>Tabla de deudores</label>
                <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.2fr 0.6fr 0.6fr 0.6fr 0.65fr 22px", gap: 3, marginBottom: 4 }}>
                  {["Finca", "Titular", "G.Extra", "Liq.Ord.", "P.Fondos", "Total", ""].map((h, i) => (
                    <span key={i} style={{ fontSize: 9, fontWeight: 700, color: "#aaa", textTransform: "uppercase" }}>{h}</span>
                  ))}
                </div>
                {p.deudores.map(d => (
                  <div key={d.id} style={{ display: "grid", gridTemplateColumns: "0.9fr 1.2fr 0.6fr 0.6fr 0.6fr 0.65fr 22px", gap: 3, marginBottom: 3 }}>
                    <input style={{ ...S.inp, fontSize: 11, padding: "4px 5px" }} value={d.finca} onChange={e => updDeud(p.id, d.id, "finca", e.target.value)} placeholder="Finca" />
                    <input list="prop-db" style={{ ...S.inp, fontSize: 11, padding: "4px 5px" }} value={d.titular} onChange={e => updDeud(p.id, d.id, "titular", e.target.value)} placeholder="Titular" />
                    <input style={{ ...S.inp, fontSize: 11, padding: "4px 5px", textAlign: "right" }} value={d.gtosExtra} onChange={e => updDeud(p.id, d.id, "gtosExtra", e.target.value)} />
                    <input style={{ ...S.inp, fontSize: 11, padding: "4px 5px", textAlign: "right" }} value={d.liquidacion} onChange={e => updDeud(p.id, d.id, "liquidacion", e.target.value)} />
                    <input style={{ ...S.inp, fontSize: 11, padding: "4px 5px", textAlign: "right" }} value={d.provFondos} onChange={e => updDeud(p.id, d.id, "provFondos", e.target.value)} />
                    <input style={{ ...S.inp, fontSize: 11, padding: "4px 5px", textAlign: "right", fontWeight: 700 }} value={d.total} onChange={e => updDeud(p.id, d.id, "total", e.target.value)} />
                    <button style={{ ...S.btnIco, padding: 2, color: "#ccc" }} onClick={() => delDeud(p.id, d.id)}><Ico.trash /></button>
                  </div>
                ))}
                <button style={S.btnLink} onClick={() => addDeud(p.id)}><Ico.plus /> Añadir deudor</button>
              </>
            )}

            {/* RENOVACIÓN */}
            {p.tipo === "renovacion" && (
              <>
                <div style={{ marginBottom: 8 }}>
                  <label style={S.lbl}>Presidente/a</label>
                  <input list="prop-db" style={S.inp} value={p.cargos.presidente} onChange={e => updP(p.id, "cargos", { ...p.cargos, presidente: e.target.value })} placeholder="Nombre + piso/puerta (opcional)" />
                </div>
                <div style={{ marginBottom: 8 }}>
                  <label style={S.lbl}>Vicepresidente/a</label>
                  <input list="prop-db" style={S.inp} value={p.cargos.vicepresidente} onChange={e => updP(p.id, "cargos", { ...p.cargos, vicepresidente: e.target.value })} />
                </div>
                <div style={{ marginBottom: 8 }}>
                  <label style={S.lbl}>Vocales (uno por línea o separados por coma)</label>
                  <textarea style={{ ...S.ta, minHeight: 44 }} value={p.cargos.vocales} onChange={e => updP(p.id, "cargos", { ...p.cargos, vocales: e.target.value })} />
                </div>
                <div style={{ marginBottom: 8 }}>
                  <label style={S.lbl}>Secretario-Administrador</label>
                  <input style={S.inp} value={p.cargos.secretario} onChange={e => updP(p.id, "cargos", { ...p.cargos, secretario: e.target.value })} />
                </div>
                <div>
                  <label style={S.lbl}>Notas adicionales</label>
                  <textarea style={{ ...S.ta, minHeight: 44 }} value={p.notas} onChange={e => updP(p.id, "notas", e.target.value)} />
                </div>
              </>
            )}

            {/* INFORMACIÓN / SORTEO */}
            {(p.tipo === "informacion" || p.tipo === "sorteo") && (
              <div>
                <label style={S.lbl}>{p.tipo === "sorteo" ? "Tabla de plazas (formato: Nº | Plaza | Propietario)" : "Texto"}</label>
                <textarea style={{ ...S.ta, minHeight: p.tipo === "sorteo" ? 100 : 80 }} value={p.notas} onChange={e => updP(p.id, "notas", e.target.value)}
                  placeholder={p.tipo === "sorteo" ? "1 | Esc.A-3 | D. Oscar Quintanilla\n2 | Esc.B-5 | D. Benjamín Cantó Mira" : "Texto informativo..."} />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // ── VISTAS ────────────────────────────────────────────────
  const VIEWS = [
    // 0 — CONVOCATORIA
    () => (
      <div>
        <p style={S.h3}>Datos de la Convocatoria</p>
        <div style={{ marginBottom: 12 }}>
          <label style={S.lbl}>Edificio / Comunidad</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", color: "#bbb" }}><Ico.srch /></span>
            <input style={{ ...S.inp, paddingLeft: 24 }} placeholder="Buscar por nombre, código o localidad..." value={busq} onChange={e => setBusq(e.target.value)} />
          </div>
          <div style={{ maxHeight: 180, overflowY: "auto", border: "1px solid #ddd", borderRadius: 6, marginTop: 4 }}>
            {filtComs.slice(0, 80).map(c => (
              <div key={c.id} onClick={() => { upd("comunidadId", c.id); setBusq(""); }}
                style={{ padding: "5px 10px", cursor: "pointer", fontSize: 12, background: acta.comunidadId === c.id ? "#fdf6e8" : "transparent", borderBottom: "1px solid #f5f2ee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  <span style={{ background: "#f0ede8", color: "#888", padding: "1px 5px", borderRadius: 6, fontSize: 10, fontWeight: 600, marginRight: 6 }}>{c.id}</span>
                  <b style={{ fontSize: 12 }}>{c.n}</b>
                  <span style={{ color: "#aaa", fontSize: 11, marginLeft: 5 }}>{c.pob}</span>
                </span>
                {acta.comunidadId === c.id && <span style={{ color: "#c8a066" }}><Ico.check /></span>}
              </div>
            ))}
          </div>
          {com && <div style={{ background: "#fdf6e8", border: "1px solid #e8d8b0", borderRadius: 6, padding: "7px 10px", marginTop: 6, fontSize: 12 }}>
            <b style={{ color: "#8a6820" }}>{com.n}</b> · {com.dir} · {com.pob} <span style={{ color: "#bbb" }}>CIF: {com.cif}</span>
          </div>}
        </div>
        <div style={S.g2}>
          <div><label style={S.lbl}>Fecha</label><input type="date" style={S.inp} value={acta.fecha} onChange={e => upd("fecha", e.target.value)} /></div>
          <div><label style={S.lbl}>Hora inicio</label><input type="time" style={S.inp} value={acta.hora} onChange={e => upd("hora", e.target.value)} /></div>
        </div>
        <div style={S.g2}>
          <div><label style={S.lbl}>Tipo de Junta</label>
            <select style={S.sel} value={acta.tipoJunta} onChange={e => upd("tipoJunta", e.target.value)}>
              <option>Ordinaria</option><option>Extraordinaria</option>
            </select>
          </div>
          <div><label style={S.lbl}>Convocatoria</label>
            <select style={S.sel} value={acta.convocatoria} onChange={e => upd("convocatoria", e.target.value)}>
              <option value="primera">1ª Convocatoria</option><option value="segunda">2ª Convocatoria</option>
            </select>
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={S.lbl}>Lugar</label>
          <input style={S.inp} value={acta.lugar} onChange={e => upd("lugar", e.target.value)} />
        </div>
        <div style={S.g2}>
          <div><label style={S.lbl}>Ley</label>
            <select style={S.sel} value={acta.leyRef} onChange={e => upd("leyRef", e.target.value)}>
              <option>Ley 49/1960</option><option>Ley 8/1999</option>
            </select>
          </div>
          <div><label style={S.lbl}>Artículo</label>
            <select style={S.sel} value={acta.artRef} onChange={e => upd("artRef", e.target.value)}>
              <option value="art. 16.2ª.2º.">art. 16.2ª.2º.</option>
              <option value="art. 16.2ª.2°.">art. 16.2ª.2°.</option>
              <option value="art. 16">art. 16</option>
            </select>
          </div>
        </div>
        <div style={S.g2}>
          <div><label style={S.lbl}>Cabecera Orden del Día</label>
            <select style={S.sel} value={acta.cabecerOrden} onChange={e => upd("cabecerOrden", e.target.value)}>
              <option value="ORDEN DEL DÍA:">ORDEN DEL DÍA:</option>
              <option value="Conforma el Orden del día a tratar los siguientes puntos:">Conforma el Orden del día a tratar los siguientes puntos:</option>
              <option value="ORDEN DEL DIA:">ORDEN DEL DIA:</option>
            </select>
          </div>
          <div><label style={S.lbl}>Duración (min.)</label>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="number" style={{ ...S.inp, width: 70 }} min={30} max={360} step={15} value={acta.duracion} onChange={e => upd("duracion", parseInt(e.target.value) || 90)} />
              <span style={{ fontSize: 11, color: "#aaa" }}>≈ {sumarMin(acta.hora, acta.duracion)} h.</span>
            </div>
          </div>
        </div>
        <div style={S.g2}>
          <div><label style={S.lbl}>Presidente/a</label>
            <input list="prop-db" style={S.inp} value={acta.presidente} onChange={e => upd("presidente", e.target.value)} placeholder="Nombre (dejar vacío si es 'el que lo viene siendo')" />
          </div>
          <div><label style={S.lbl}>Secretario-Administrador</label>
            <input style={S.inp} value={acta.secretario} onChange={e => upd("secretario", e.target.value)} />
          </div>
        </div>
      </div>
    ),

    // 1 — ASISTENTES
    () => (
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <p style={S.h3}>Asistentes y Representados</p>
          <div style={S.pill}>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#2a7a4f", textTransform: "uppercase", letterSpacing: "0.5px" }}>Cuota Total</div>
            <div style={{ fontSize: 19, fontWeight: 800, color: "#2a7a4f" }}>{totalCuota}</div>
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={S.lbl}>Formato de tabla</label>
          <select style={S.sel} value={acta.tablaFormato} onChange={e => upd("tablaFormato", e.target.value)}>
            <option value="simple">Lista simple (asistentes + sección "Representados")</option>
            <option value="dos_columnas">Dos columnas asistentes | representados</option>
            <option value="texto">Solo texto (sin tabla, sin cuotas)</option>
          </select>
        </div>
        {acta.tablaFormato !== "texto" && (
          <div style={S.g2}>
            <div><label style={S.lbl}>Cabecera cuota</label>
              <select style={S.sel} value={acta.cabeceraCuota} onChange={e => upd("cabeceraCuota", e.target.value)}>
                <option value="Cuota">Cuota</option>
                <option value="Cuota %">Cuota %</option>
                <option value="Coef.">Coef.</option>
              </select>
            </div>
            <div><label style={S.lbl}>Base s/total (opcional)</label>
              <input style={S.inp} placeholder="ej: 47.174%" value={acta.coefBase} onChange={e => upd("coefBase", e.target.value)} />
            </div>
          </div>
        )}
        <div style={S.div} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
          <span style={{ fontWeight: 600, fontSize: 12 }}>Asistentes ({asistentes.length})</span>
          <button style={S.btnLink} onClick={() => addA("asistente")}><Ico.plus /> Añadir</button>
        </div>
        {asistentes.map((a, i) => (
          <div key={a.id} style={S.row}>
            <span style={{ fontSize: 10, color: "#ccc", fontWeight: 700, minWidth: 15, textAlign: "right" }}>{i + 1}.</span>
            <input list="prop-db" value={a.nombre} onChange={e => updA(a.id, "nombre", e.target.value)}
              style={{ ...S.inp, flex: 1, border: "none", background: "transparent", padding: "3px 5px", fontSize: 12 }} placeholder="Nombre del propietario..." />
            {acta.tablaFormato !== "texto" && (
              <input type="number" step="0.001" value={a.cuota} onChange={e => updA(a.id, "cuota", e.target.value)}
                style={{ ...S.inp, width: 65, border: "none", background: "transparent", padding: "3px 5px", textAlign: "right", fontFamily: "monospace", fontSize: 12 }} />
            )}
            <button style={{ ...S.btnIco, color: "#ddd" }} onClick={() => delA(a.id)}><Ico.trash /></button>
          </div>
        ))}
        {acta.tablaFormato !== "texto" && (
          <>
            <div style={{ ...S.div, marginTop: 10 }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
              <span style={{ fontWeight: 600, fontSize: 12 }}>Representados ({representados.length})</span>
              <button style={S.btnLink} onClick={() => addA("representado")}><Ico.plus /> Añadir</button>
            </div>
            {representados.length === 0 && <div style={{ fontSize: 11, color: "#ccc", textAlign: "center", padding: "6px 0" }}>Sin representados (opcional)</div>}
            {representados.map((a, i) => (
              <div key={a.id} style={{ ...S.row, background: "#f9f5ef" }}>
                <span style={{ fontSize: 10, color: "#ccc", fontWeight: 700, minWidth: 15, textAlign: "right" }}>{i + 1}.</span>
                <input list="prop-db" value={a.nombre} onChange={e => updA(a.id, "nombre", e.target.value)}
                  style={{ ...S.inp, flex: 1, border: "none", background: "transparent", padding: "3px 5px", fontSize: 12 }} placeholder="Nombre del propietario..." />
                <input type="number" step="0.001" value={a.cuota} onChange={e => updA(a.id, "cuota", e.target.value)}
                  style={{ ...S.inp, width: 65, border: "none", background: "transparent", padding: "3px 5px", textAlign: "right", fontFamily: "monospace", fontSize: 12 }} />
                <button style={{ ...S.btnIco, color: "#ddd" }} onClick={() => delA(a.id)}><Ico.trash /></button>
              </div>
            ))}
          </>
        )}
      </div>
    ),

    // 2 — ORDEN DEL DÍA
    () => (
      <div>
        <p style={S.h3}>Orden del Día y Acuerdos</p>
        {acta.puntos.map((p, i) => renderPunto(p, i))}
        <div style={{ ...S.div, margin: "14px 0" }} />
        <label style={S.lbl}>Añadir punto</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 6 }}>
          {TIPOS_PUNTO.map(t => (
            <button key={t.tipo} onClick={() => addP(t.tipo)}
              style={{ padding: "4px 9px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 700, background: t.bg, color: t.tx }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>
    ),

    // 3 — CIERRE
    () => (
      <div>
        <p style={S.h3}>Cierre y Firmas</p>
        <div style={S.g2}>
          <div><label style={S.lbl}>Lugar de certificación</label>
            <input style={S.inp} value={acta.lugarCert} onChange={e => upd("lugarCert", e.target.value)} />
          </div>
          <div><label style={S.lbl}>Fecha de certificación</label>
            <input type="date" style={S.inp} value={acta.fechaCert} onChange={e => upd("fechaCert", e.target.value)} />
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={S.lbl}>Firmante Presidente/a</label>
          <input list="prop-db" style={S.inp} value={acta.firmaPresidente} onChange={e => upd("firmaPresidente", e.target.value)} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={S.lbl}>Firmante Secretario-Administrador</label>
          <input style={S.inp} value={acta.firmaSecretario} onChange={e => upd("firmaSecretario", e.target.value)} />
        </div>
        <div style={{ ...S.div, margin: "16px 0" }} />
        <div style={{ background: "#fdf8f0", border: "1px solid #e8d8b0", borderRadius: 8, padding: 14, fontSize: 12, lineHeight: 2, color: "#555" }}>
          <div>📋 <b>{com.n}</b> · {com.pob}</div>
          <div>📅 Junta {acta.tipoJunta} · {fechaMin(acta.fecha)} · {acta.hora} h.</div>
          <div>👥 {acta.asistentes.length} asistentes/representados · Total cuota: <b>{totalCuota}</b></div>
          <div>📌 {acta.puntos.length} puntos del orden del día</div>
        </div>
        <div style={{ marginTop: 14 }}>
          <button onClick={generar}
            style={{ width: "100%", padding: 12, borderRadius: 8, border: "none", background: "#1c1c1c", color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            ⚡ Generar Acta al Instante
          </button>
          <div style={{ textAlign: "center", fontSize: 11, color: "#aaa", marginTop: 6 }}>Sin IA externa · Generación instantánea</div>
        </div>
      </div>
    ),
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#f5f3ef", fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif", fontSize: 13, color: "#1c1c1c" }}>
      <datalist id="prop-db">
        {PROPIETARIOS.map((n, i) => <option key={i} value={n} />)}
      </datalist>

      {/* HEADER */}
      <header style={{ height: 50, background: "#1c1c1c", color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 28, height: 28, background: "#c8a066", borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14 }}>A</div>
          <span style={{ fontSize: 14, fontWeight: 700 }}>FincasCore</span>
          <span style={{ fontSize: 11, color: "#777" }}>Generador de Actas LPH · Administraciones Camilo Llorca</span>
        </div>
        <nav style={{ display: "flex", gap: 3, background: "rgba(255,255,255,0.07)", borderRadius: 7, padding: 3 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setStep(t.id)}
              style={{ padding: "4px 10px", borderRadius: 5, fontSize: 12, fontWeight: 500, cursor: "pointer", border: "none", background: step === t.id ? "#fff" : "transparent", color: step === t.id ? "#1c1c1c" : "#bbb", display: "flex", alignItems: "center", gap: 4 }}>
              {t.id < step && t.id < 4 && <span style={{ color: "#c8a066", fontSize: 10 }}>✓</span>}
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* PANEL */}
        {step < 4 && (
          <aside style={{ width: 440, display: "flex", flexDirection: "column", background: "#fff", borderRight: "1px solid #e5e2dc", overflow: "hidden" }}>
            <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>{VIEWS[step]?.()}</div>
            <div style={{ padding: "10px 16px 14px", borderTop: "1px solid #e5e2dc", background: "#fafaf8" }}>
              <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
                {[0, 1, 2, 3].map(i => (
                  <div key={i} onClick={() => setStep(i)} title={TABS[i].label}
                    style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, cursor: "pointer", border: `1.5px solid ${i < step ? "#c8a066" : i === step ? "#1c1c1c" : "#d5d0ca"}`, background: i < step ? "#c8a066" : i === step ? "#1c1c1c" : "#fff", color: i <= step ? "#fff" : "#bbb" }}>
                    {i < step ? "✓" : i + 1}
                  </div>
                ))}
                <div style={{ marginLeft: "auto", display: "flex", gap: 7 }}>
                  {step > 0 && <button style={S.btnSec} onClick={() => setStep(s => s - 1)}>← Atrás</button>}
                  {step < 3 && <button style={{ ...S.btnSec, background: "#1c1c1c", color: "#fff", border: "none" }} onClick={() => setStep(s => s + 1)}>Siguiente →</button>}
                  {step === 3 && <button onClick={generar} style={{ ...S.btnSec, background: "#c8a066", color: "#fff", border: "none", fontWeight: 700 }}>⚡ Generar</button>}
                </div>
              </div>
            </div>
          </aside>
        )}

        {/* DOCUMENTO — folios A4 reales con paginación JS */}
        {step === 4 ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* TOOLBAR */}
            <div style={{ background: "#fff", borderBottom: "1px solid #e0dbd4", padding: "6px 14px", display: "flex", alignItems: "center", gap: 7, flexShrink: 0, flexWrap: "wrap" }}>
              {[[() => <Ico.bold />, "bold"], [() => <Ico.ita />, "italic"], [() => <Ico.und />, "underline"]].map(([Ic, cmd]) => (
                <button key={cmd} style={{ padding: "4px 6px", borderRadius: 4, border: "none", background: "#f0ede8", cursor: "pointer", display: "flex", alignItems: "center" }} onClick={() => exec(cmd)}><Ic /></button>
              ))}
              <div style={{ width: 1, height: 18, background: "#ddd" }} />
              <select style={{ ...S.sel, width: 130 }} onChange={e => exec("fontName", e.target.value)}>
                <option value="Times New Roman">Times New Roman</option>
                <option value="Arial">Arial</option>
                <option value="Garamond">Garamond</option>
                <option value="Calibri">Calibri</option>
              </select>
              <select style={{ ...S.sel, width: 68 }} defaultValue="3" onChange={e => exec("fontSize", e.target.value)}>
                <option value="2">Peq.</option><option value="3">Normal</option><option value="4">Grande</option>
              </select>
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <button style={S.btnSec} onClick={() => setStep(0)}>← Editar</button>
                <button onClick={generar} style={{ ...S.btnSec, background: "#555", color: "#fff", border: "none" }}>⚡ Regenerar</button>
                <button onClick={imprimir} style={{ padding: "5px 14px", borderRadius: 6, background: "#c8a066", color: "#fff", border: "none", fontWeight: 700, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }}>
                  <Ico.prt /> Imprimir / PDF
                </button>
              </div>
            </div>
            {/* BANDEJA — folios A4 paginados reales */}
            <div style={{ flex: 1, background: "#6e6b67", overflowY: "auto", padding: "36px 0 100px", display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
              <PaginatedA4 html={docHTML} onPagesRef={refs => { pageRefsRef.current = refs; }} />
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, background: "#dedad5", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center", color: "#bbb" }}>
              <div style={{ fontSize: 52 }}>📄</div>
              <div style={{ fontSize: 14, fontWeight: 500, marginTop: 8 }}>El documento aparecerá aquí</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>Completa los pasos y pulsa "Generar"</div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        input:focus,select:focus,textarea:focus{border-color:#c8a066!important;outline:none;box-shadow:0 0 0 2px rgba(200,160,102,0.15)!important}
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#d0cdc8;border-radius:3px}
      `}</style>
    </div>
  );
}