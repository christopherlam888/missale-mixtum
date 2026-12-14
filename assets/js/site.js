/* Mozarabic Missal — shared behaviour: theme, language pair, nav rendering,
   UI strings in English + Spanish, ordinary text rendering (marker-based). */
(function () {
  "use strict";

  var LS_THEME = "mm-theme";
  var LS_LANG = "mm-lang";

  /* ---------- UI strings (English / Spanish) ---------- */

  var UI = {
    en: {
      brandSub: "the Mozarabic rite",
      nav: { ordinary: "Ordinary", calendar: "Calendar", chant: "Chant", about: "About" },
      titles: {
        theme: "Cycle light / dark / auto theme",
        themeMode: "Theme: ",
        lang: "Side-by-side: Latin + "
      },
      ordinary: {
        footnote: "Right-hand column:",
        hint: "Latin stays on the left · {side} on the right",
        navLabel: "Parts of the Mass"
      },
      page: {
        title: "The Ordinary of the Mass",
        docTitle: "The Ordinary of the Mass — Missale Mixtum",
        lede: "Ordo Missae of the Hispano-Mozarabic rite, 1991 typical text: forty-seven numbered items in eight parts, Latin always on the left, a translation always on the right."
      },
      notes: {
        title: "Notes on the text",
        p1: "Rubrics describe what the priest, deacon, choir and people do; they are printed in the smaller indented type. Lines in small capitals are sung titles of variable pieces: the Prælegendum, Illatio, Sacrificium and the rest, whose proper texts for each day stand in the missal's Proper, not here. Where the Proper supplies an alternative (for instance the nine alternate Completuriæ prayers at the end), the Ordinary prints them all, and the choice belongs to the celebrant.",
        p2: "A few habits of the rite stand out against its Roman counterpart. The fraction follows the creed, not the Our Father; the sign of peace comes before the Eucharistic prayer; the priest's private prayers are few; and each great prayer ends with one of the rite's short doxologies, of which Per misericordiam ipsius Dei nostri, qui est benedictus et vivit et omnia regit in sæcula sæculorum is the one you will meet most often."
      },
      footnote: {
        ordinary: "Text: <em>Misal Hispano-Mozárabe</em> (1991) via <a href=\"https://www.mercaba.org/LITURGIA/Mozarabe/ordinario_latin.htm\">mercaba.org</a>. English translation prepared for this site and offered for reference."
      },
      home: {
        docTitle: "Missale Mixtum — the Mozarabic rite",
        kicker: "Ritus Hispano-Mozarabicus",
        title: "The Mozarabic Mass, in Latin with a translation beside it",
        lede: "The Hispano-Mozarabic rite is the old liturgy of Spain: prayed in Toledo since the Visigothic councils, carried through the centuries under Arab rule, restored by Cardinal Cisneros in 1500, and revised on Vatican II's authority in 1991. This site gives you its Ordinary of the Mass and general calendar, set for side-by-side reading.",
        btnOrdinary: "Read the Ordinary",
        btnCalendar: "Browse the calendar",
        whatTitle: "What is here",
        whatP: "The site holds two books of the rite, both taken from the texts published at mercaba.org. The <a href=\"./ordinary.html\">Ordinary</a> runs from the entrance chant to the dismissal, all forty-seven numbered items of the 1991 <em>Ordo Missae</em>, with the variable prayers marked where the Proper of the day supplies its own text. The <a href=\"./calendar.html\">calendar</a> is the general calendar of the rite, 365 days with ranks. Latin sits on the left of every spread; the right column is English or Spanish, your choice, remembered between visits.",
        cardOrdinaryH: "Ordinary of the Mass",
        cardOrdinaryP: "All eight parts: initial rites through the conclusion, with rubrics and the people's responses.",
        cardCalendarH: "General calendar",
        cardCalendarP: "Each month, each day: solemnities, feasts and memorials of the saints of Spain.",
        cardChantH: "The chant",
        cardChantP: "What is known of the rite's neumed chant, its manuscripts and its standing puzzle.",
        cardAboutH: "About the rite",
        cardAboutP: "Its history in brief: from the fourth century to the Capilla Mozárabe today.",
        howTitle: "How to read the spread",
        howP1: "Two controls sit at the top right of every page. The sun-moon button cycles the theme: auto, dark, then light, and auto follows your system's setting. The second button flips the right-hand column between English and Spanish; the Latin never moves. Both preferences persist in your browser's local storage.",
        howP2: "The typography follows the books themselves. Rubrics (the stage directions of the liturgy) sit in a smaller type with a rule at the left; sung titles like <span class=\"ordtitle\" style=\"display:inline\">Illatio</span> appear in small capitals with letterspacing; responses of the people (<span class=\"resp\" style=\"display:inline\">R/. Amen</span>) and verses (<span class=\"versic\" style=\"display:inline\">V/.</span>) carry their own marks. What you see is the 1991 typical text as published, lightly re-set for the screen.",
        srcTitle: "Sources",
        srcP: "Latin and Spanish texts: <em>Misal Hispano-Mozárabe</em> (Hispaniae Diocesium / Conferencia Episcopal Española, 1991), as digitised at <a href=\"https://www.mercaba.org/LITURGIA/Mozarabe/cartel_rito_hispanomozarabe.htm\">mercaba.org</a>. English translation prepared for this site.",
        notaTitle: "Nota bene",
        notaP: "This is a reading edition, not a liturgical book. For celebration, use the printed missal of the rite. English is a work of reference, not an official translation.",
        coloTitle: "Colophon",
        coloP: "Static site, no tracking, no cookies sent to any server. Set in Cormorant Garamond and EB Garamond. Works offline once loaded.",
        footerNote: "Missale Mixtum · a companion to the Mozarabic rite · Advent 2026"
      },
      calendar: {
        docTitle: "General Calendar — Missale Mixtum",
        title: "General Calendar",
        lede: "Calendarium generale of the rite: the fixed feasts of the sanctorale, kept on their calendar days, with each entry given in Latin and in the translation of your choice. 138 of the year's 365 days carry a saint or a mystery.",
        langLabel: "Language:",
        hint: "Days with no entry are blank in the missal's calendar.",
        btnEn: "English",
        btnEs: "Español",
        btnLat: "Latin only",
        thDay: "Day",
        thRank: "Rank",
        ranksTitle: "Ranks and the Mozarabic year",
        ranksP1: "The calendar knows three ranks: sollemnitas for the greatest days, festivitas for feasts, and memoria for memorials. Entries in capitals in the Latin are the rite's own capitals: saints of Spain above all, from the Holy Innocents of 8 January (kept twice a year, at Bethlehem's date in December and again with the Spanish martyrs' calendar in January) to St Leocadia of Toledo on 9 December, whose basilica Cisneros rebuilt for the Mozarabic congregation.",
        ranksP2: "The movable cycle, Advent through Pentecost and the Sundays after, is not on this page. Its propers fill the missal's Proprium de Tempore, and the Proper's calendar references point into that book. What stands here are the fixed commemorations, which the rite keeps distinct from the temporal cycle so that no saint displaces a Sunday of Lent or Eastertide.",
        footer: "Calendar text: <em>Calendarium Hispano-Mozarabicum Generale</em> via <a href=\"https://www.mercaba.org/LITURGIA/Mozarabe/calendarium_latin1.htm\">mercaba.org</a>. English renderings of the Latin entries prepared for this site."
      },
      chant: {
        docTitle: "The Chant — Missale Mixtum",
        title: "The Chant of the Rite",
        lede: "Neumes without staff lines: the one part of the Mozarabic inheritance that still withholds itself.",
        s1Title: "A notation that keeps its own counsel",
        s1P1: "The chant of the Hispanic rite is its most singular part and the least known. The manuscripts survive in number: the <em>Liber Mozarabicus Sacramentorum</em> of Dom Marius Férotin (1912) catalogued twenty chant books, of which five sit in Toledo's cathedral library alone and the Antiphonary of León is the most admired for the elegance and clarity of its figures. The difficulty is that the notation is neumatic, written in signs above the syllables with no staff. The notes float in open field. Pitch, in any recoverable sense, is not marked, and no treatise from the rite's own centuries explains the system. After a century of attempts by Rojo and del Prado of Silos, by Fernández de la Cuesta and others, the melodies remain undeciphered; the melody a listener hears in the Capilla Mozárabe today is a reconstruction from the surviving cantorales of Cisneros' edition, which set the chant in the notation of its own time, 1500, not the rite's.",
        s1P2: "What can be read is the repertory's shape. The signs are built from points and virgae, acute and grave strokes combined, read horizontally in the Toledo books and vertically in the León tradition. The rite's chant has its own named forms, with the <em>psallendum</em>, <em>laudes</em>, <em>sacrificium</em> and the <em>cantus ad confractionem</em> standing where the Roman Mass gives the gradual, the offertory and communion. The <em>Alia</em> at the intercessions, the <em>Threni</em> of Lent's Wednesdays and Fridays, the Greek <em>Hagios</em> in the intercessions' litany: these mark the rite as its own family of chant, related to the Gallican books rather than to the Roman.",
        s1P3: "Four cantorales survive in the Capilla Mozárabe. Two hold the Masses of the whole year; a third, the <em>Libro de Laudas</em>, the office of the dead and vespers of the titular saints; the fourth, the <em>Offerentium</em> of the eighteenth century, an extract of the Ordinary's chants. Between them they preserve the rite's own melodies as received by the Toledo congregation through Cisneros' edition, which, for the <em>ad pacem</em>, <em>ad confractionem</em>, <em>ad accedentes</em> and the Lenten and funeral antiphons, gives the received Mozarabic tunes.",
        s1Quote: "Since there are no staff lines, the notes are written in open field, without a rule; the key to the melodies has not been found.",
        s1P4: "The chant is therefore both the rite's glory and its open question. A singer can learn the cantorales' melodies; a scholar can transcribe the neumes' shapes; but the distance between the two, the pitch the sign once meant, stays closed. In this the Mozarabic books differ from every other Latin rite's: the words survive complete, the music survives as writing, and the two have not yet been reconciled.",
        footer: "Drawn from the essay \"El canto mozárabe\" (Crónica mozárabe nº 43, Toledo 1997) and the chant scholarship it reports, as carried at mercaba.org."
      },
      about: {
        docTitle: "About the Rite — Missale Mixtum",
        title: "About the Rite",
        lede: "Hispanic, Visigothic, Mozarabic — three names for one liturgy, each naming a period of its survival.",
        s1Title: "From the Visigoths to the Capilla",
        s1P1: "The rite took shape in Spain across the sixth century, elaborated under the Visigothic kingdom and given its frame by the third and fourth Councils of Toledo. St Isidore of Seville, in the first book of his <em>De Ecclesiasticis Officiis</em>, already comments on the series of variable prayers that is its mark. Each of its names belongs to a period of its history. It was called <em>hispanica</em> in the Roman centuries, <em>visigothica</em> under the Gothic kings, and <em>mozarabica</em> once the Christians living under Arab rule kept it in the parishes of Toledo. Gregory VII suppressed it in 1080 at the bidding of Alfonso VI and the Roman rite replaced it in the kingdom's new parishes; but the six Mozarabic parishes of the city kept their ancestral books, being their bond of identity, and the compromise of 1085 let them keep them.",
        s1P2: "Cisneros came next. In 1500 he printed the <em>Missale Mixtum</em>, a plenary missal drawn from the Toledan codices, and endowed the Capilla del Corpus Christi in the cathedral, where the old liturgy is sung to this day, so that it should not die with the parishes' families. His edition, made with the learning of its own day and necessarily mixed with Roman and medieval use, was reprinted by Lorenzana in 1804 and stood until the twentieth century.",
        s1P3: "The present books descend from Vatican II's decree <em>Sacrosanctum Concilium</em>, which ordered the particular rites restored to their fathers' norms. The Archbishop of Toledo, named the rite's responsible superior by the Holy See, proposed its revision; a commission of experts began work on 12 July 1982; and on 17 July 1988, the feast of Sts Justa and Rufina, the Congregation for Divine Worship approved <em>ad interim</em> the first fruits of that labour, namely the <em>Ordo Missae</em>, the <em>Proprium de Tempore</em> and the <em>Prenotandos</em>. The Spanish episcopal conference's missal of 1991 is the typical edition, whose text this site carries. The revision's own decree was signed on the Mozarabic feast of Sts Justa and Rufina, the two pottery-sellers of Seville under whose invocation Toledo's Mozarabic parish stands.",
        s2Title: "What \"Mixtum\" names",
        s2P1: "Cisneros' title, <em>Missale Mixtum</em>, names his own editorial act. The Toledan books he edited had themselves absorbed Roman and medieval material across four centuries, and his edition accepted that inheritance rather than dig below it. The 1991 revision did dig, restoring where the oldest codices (above all the great Toledo manuscripts of the eleventh century, and Férotin's printed <em>Liber Mozarabicus</em>) preserved the older state. This site's texts are that revision's, and so the cleaner line.",
        s2P2: "The site takes its name from Cisneros' title as a keepsake and a caution. The Ordinary here is the rite's own Ordinary, not a mixture; but every student of this liturgy works at one remove from the chantless page, and the title says so.",
        s3Title: "About this site",
        s3P1: "Missale Mixtum is a reading edition of two parts of the rite, the <em>Ordo Missae</em> and the general calendar. The Latin and Spanish texts are those published at mercaba.org from the 1991 typical edition, which this site presents with light re-spacing for the screen. The English translation of the Ordinary and the English renderings of the calendar's Latin entries are original to this site. They aim to serve readers of the Latin, not to replace the liturgical books; for celebration the printed missal governs. Nothing is sent from your browser; preferences (theme and language) live in local storage only.",
        footer: "Historical account follows the <em>Prenotandos</em> and the presentation to the 1991 missal as carried at mercaba.org. English text of this site is its own."
      }
    },
    es: {
      brandSub: "el rito mozárabe",
      nav: { ordinary: "Ordinario", calendar: "Calendario", chant: "Canto", about: "Acerca de" },
      titles: {
        theme: "Alternar tema claro / oscuro / automático",
        themeMode: "Tema: ",
        lang: "Bilingüe: latín + "
      },
      ordinary: {
        footnote: "Columna derecha:",
        hint: "El latín queda a la izquierda · {side} a la derecha",
        navLabel: "Partes de la Misa"
      },
      page: {
        title: "El Ordinario de la Misa",
        docTitle: "El Ordinario de la Misa — Missale Mixtum",
        lede: "Ordo Missae del rito hispano-mozárabe, texto típico de 1991: cuarenta y siete números en ocho partes, el latín siempre a la izquierda y la traducción siempre a la derecha."
      },
      notes: {
        title: "Notas al texto",
        p1: "Las rúbricas describen lo que hacen el sacerdote, el diácono, el coro y el pueblo; van en el tipo menor y sangrado. Las líneas en versalitas son los títulos cantados de las piezas variables: el Prælegendum, la Illatio, el Sacrificium y las demás, cuyos textos propios de cada día están en el Propio del misal, no aquí. Donde el Propio da una alternativa (por ejemplo las nueve Completuriæ alternativas del final), el Ordinario las imprime todas, y la elección pertenece al celebrante.",
        p2: "Algunos hábitos del rito destacan frente a su homólogo romano. La fracción sigue al credo, no al Padrenuestro; el signo de la paz precede a la plegaria eucarística; las oraciones privadas del sacerdote son pocas; y cada gran oración termina con una de las doxologías breves del rito, de las cuales Per misericordiam ipsius Dei nostri, qui est benedictus et vivit et omnia regit in sæcula sæculorum es la que más encontrará."
      },
      footnote: {
        ordinary: "Texto: <em>Misal Hispano-Mozárabe</em> (1991) vía <a href=\"https://www.mercaba.org/LITURGIA/Mozarabe/ordinario_latin.htm\">mercaba.org</a>. La traducción inglesa fue preparada para este sitio y se ofrece como referencia."
      },
      home: {
        docTitle: "Missale Mixtum — el rito mozárabe",
        kicker: "Ritus Hispano-Mozarabicus",
        title: "La Misa mozárabe, en latín con la traducción al lado",
        lede: "El rito hispano-mozárabe es la antigua liturgia de España: orada en Toledo desde los concilios visigodos, llevada a través de los siglos bajo el dominio árabe, restaurada por el cardenal Cisneros en 1500 y revisada por autoridad del Vaticano II en 1991. Este sitio ofrece su Ordinario de la Misa y su calendario general, dispuestos para lectura bilingüe.",
        btnOrdinary: "Leer el Ordinario",
        btnCalendar: "Ver el calendario",
        whatTitle: "Qué hay aquí",
        whatP: "El sitio contiene dos libros del rito, ambos tomados de los textos publicados en mercaba.org. El <a href=\"./ordinary.html\">Ordinario</a> va del canto de entrada a la despedida, los cuarenta y siete números del <em>Ordo Missae</em> de 1991, con las oraciones variables señaladas donde el Propio del día da su propio texto. El <a href=\"./calendar.html\">calendario</a> es el calendario general del rito, 365 días con sus grados. El latín queda a la izquierda en cada doble página; la columna derecha es inglés o español, a su elección, recordada entre visitas.",
        cardOrdinaryH: "Ordinario de la Misa",
        cardOrdinaryP: "Las ocho partes: de los ritos iniciales a la conclusión, con las rúbricas y las respuestas del pueblo.",
        cardCalendarH: "Calendario general",
        cardCalendarP: "Cada mes, cada día: solemnidades, fiestas y memorias de los santos de España.",
        cardChantH: "El canto",
        cardChantP: "Lo que se sabe del canto neumado del rito, sus manuscritos y su enigma abierto.",
        cardAboutH: "Acerca del rito",
        cardAboutP: "Su historia en breve: del siglo IV a la Capilla Mozárabe de hoy.",
        howTitle: "Cómo leer la doble página",
        howP1: "Dos controles están arriba a la derecha en cada página. El botón sol-luna alterna el tema: automático, oscuro y claro, y el automático sigue el ajuste de su sistema. El segundo botón cambia la columna derecha entre inglés y español; el latín nunca se mueve. Ambas preferencias se guardan en el almacenamiento local de su navegador.",
        howP2: "La tipografía sigue a los libros mismos. Las rúbricas (las acotaciones de la liturgia) van en tipo menor con una raya a la izquierda; los títulos cantados como <span class=\"ordtitle\" style=\"display:inline\">Illatio</span> aparecen en versalitas espaciadas; las respuestas del pueblo (<span class=\"resp\" style=\"display:inline\">R/. Amen</span>) y los versos (<span class=\"versic\" style=\"display:inline\">V/.</span>) llevan sus propias marcas. Lo que ve es el texto típico de 1991 tal como se publicó, ligeramente recompuesto para la pantalla.",
        srcTitle: "Fuentes",
        srcP: "Textos latín y español: <em>Misal Hispano-Mozárabe</em> (Hispaniae Diocesium / Conferencia Episcopal Española, 1991), digitalizado en <a href=\"https://www.mercaba.org/LITURGIA/Mozarabe/cartel_rito_hispanomozarabe.htm\">mercaba.org</a>. Traducción inglesa preparada para este sitio.",
        notaTitle: "Nótese",
        notaP: "Esta es una edición de lectura, no un libro litúrgico. Para la celebración, use el misal impreso del rito. El inglés es una obra de referencia, no una traducción oficial.",
        coloTitle: "Colofón",
        coloP: "Sitio estático, sin rastreo, sin cookies enviadas a ningún servidor. Compuesto en Cormorant Garamond y EB Garamond. Funciona sin conexión una vez cargado.",
        footerNote: "Missale Mixtum · un acompañante del rito mozárabe · Adviento 2026"
      },
      calendar: {
        docTitle: "Calendario general — Missale Mixtum",
        title: "Calendario general",
        lede: "Calendarium generale del rito: las fiestas fijas del santoral, celebradas en su día de calendario, con cada entrada en latín y en la traducción de su elección. 138 de los 365 días del año llevan un santo o un misterio.",
        langLabel: "Idioma:",
        hint: "Los días sin entrada están en blanco en el calendario del misal.",
        btnEn: "English",
        btnEs: "Español",
        btnLat: "Sólo latín",
        thDay: "Día",
        thRank: "Grado",
        ranksTitle: "Los grados y el año mozárabe",
        ranksP1: "El calendario conoce tres grados: sollemnitas para los días mayores, festivitas para las fiestas y memoria para las memorias. Las entradas en mayúsculas del latín son las mayúsculas propias del rito: santos de España sobre todo, desde los Santos Inocentes del 8 de enero (celebrados dos veces al año, en la fecha de Belén en diciembre y de nuevo con el calendario de los mártires españoles en enero) hasta santa Leocadia de Toledo el 9 de diciembre, cuya basílica reconstruyó Cisneros para la congregación mozárabe.",
        ranksP2: "El ciclo móvil, de Adviento a Pentecostés y los domingos posteriores, no está en esta página. Sus propios llenan el Proprium de Tempore del misal, y las referencias del Propio apuntan a ese libro. Lo que aquí está son las conmemoraciones fijas, que el rito mantiene distintas del ciclo temporal para que ningún santo desplace a un domingo de Cuaresma o de Pascua.",
        footer: "Texto del calendario: <em>Calendarium Hispano-Mozarabicum Generale</em> vía <a href=\"https://www.mercaba.org/LITURGIA/Mozarabe/calendarium_latin1.htm\">mercaba.org</a>. Versiones castellanas de las entradas latinas preparadas para este sitio."
      },
      chant: {
        docTitle: "El Canto — Missale Mixtum",
        title: "El canto del rito",
        lede: "Neumas sin pentagrama: la única parte de la herencia mozárabe que todavía se guarda para sí.",
        s1Title: "Una notación que no se explica",
        s1P1: "El canto del rito hispánico es su parte más singular y la menos conocida. Los manuscritos sobreviven en número: el <em>Liber Mozarabicus Sacramentorum</em> de dom Marius Férotin (1912) catalogó veinte libros de canto, de los cuales cinco están sólo en la biblioteca de la catedral de Toledo, y el Antifonario de León es el más admirado por la elegancia y claridad de sus figuras. La dificultad está en que la notación es neumática, escrita en signos sobre las sílabas y sin pentagrama. Las notas flotan en campo abierto. La altura, en ningún sentido recuperable, no está marcada, y ningún tratado de los siglos propios del rito explica el sistema. Tras un siglo de intentos de Rojo y del Prado de Silos, de Fernández de la Cuesta y otros, las melodías siguen indecifradas; la melodía que hoy se oye en la Capilla Mozárabe es una reconstrucción de los cantorales supervivientes de la edición de Cisneros, que pusieron el canto en la notación de su propio tiempo, 1500, no la del rito.",
        s1P2: "Lo que sí se puede leer es la forma del repertorio. Los signos se construyen con puntos y virgas, trazos agudos y graves combinados, leídos horizontalmente en los libros toledanos y verticalmente en la tradición leonesa. El canto del rito tiene sus propias formas con nombre: el <em>psallendum</em>, las <em>laudes</em>, el <em>sacrificium</em> y el <em>cantus ad confractionem</em> están donde la Misa romana pone el gradual, el ofertorio y la comunión. El <em>Alia</em> de las intercesiones, los <em>Threni</em> de los miércoles y viernes de Cuaresma, el <em>Hagios</em> griego de la letanía de las intercesiones: todo ello señala al rito como una familia propia de canto, emparentada con los libros galicanos más que con los romanos.",
        s1P3: "En la Capilla Mozárabe sobreviven cuatro cantorales. Dos contienen las Misas de todo el año; el tercero, el <em>Libro de Laudas</em>, el oficio de difuntos y las vísperas de los santos titulares; el cuarto, el <em>Offerentium</em> del siglo XVIII, una antología de los cantos del Ordinario. Entre ellos preservan las melodías propias del rito tal como las recibió la congregación toledana a través de la edición de Cisneros, que para el <em>ad pacem</em>, el <em>ad confractionem</em>, el <em>ad accedentes</em> y las antífonas cuaresmales y de difuntos da las melodías mozárabes recibidas.",
        s1Quote: "Al no haber pentagrama, las notas están escritas en campo abierto, sin línea; no se ha hallado la clave de las melodías.",
        s1P4: "El canto es, pues, la gloria del rito y su pregunta abierta. Un cantor puede aprender las melodías de los cantorales; un estudioso puede transcribir las formas de los neumas; pero la distancia entre ambas, la altura que el signo significó, permanece cerrada. En esto los libros mozárabes se distinguen de los de cualquier otro rito latino: las palabras sobreviven completas, la música sobrevive como escritura, y ambas aún no se han reconciliado.",
        footer: "Tomado del ensayo «El canto mozárabe» (Crónica mozárabe nº 43, Toledo 1997) y de los estudios que allí se recogen, tal como se ofrecen en mercaba.org."
      },
      about: {
        docTitle: "Acerca del rito — Missale Mixtum",
        title: "Acerca del rito",
        lede: "Hispánico, visigótico, mozárabe: tres nombres para una misma liturgia, cada uno nombrando una época de su supervivencia.",
        s1Title: "De los visigodos a la Capilla",
        s1P1: "El rito tomó su forma en España a lo largo del siglo VI, elaborado bajo el reino visigodo y enmarcado por el tercer y cuarto concilios de Toledo. San Isidoro de Sevilla, en el primer libro de su <em>De Ecclesiasticis Officiis</em>, comenta ya la serie de oraciones variables que es su sello. Cada uno de sus nombres pertenece a una época de su historia. Se llamó <em>hispanica</em> en los siglos romanos, <em>visigothica</em> bajo los reyes godos, y <em>mozarabica</em> cuando los cristianos que vivían bajo dominio árabe la guardaron en las parroquias de Toledo. Gregorio VII la suprimió en 1080 a petición de Alfonso VI y el rito romano la sustituyó en las nuevas parroquias del reino; pero las seis parroquias mozárabes de la ciudad conservaron sus libros ancestrales, que eran su vínculo de identidad, y el compromiso de 1085 se los permitió conservar.",
        s1P2: "Después vino Cisneros. En 1500 imprimió el <em>Missale Mixtum</em>, un misal plenario sacado de los códices toledanos, y dotó la Capilla del Corpus Christi en la catedral, donde la antigua liturgia se canta hasta hoy, para que no muriera con las familias de las parroquias. Su edición, hecha con la ciencia de su tiempo y necesariamente mezclada con el uso romano y medieval, fue reimpresa por Lorenzana en 1804 y rigió hasta el siglo XX.",
        s1P3: "Los libros actuales descienden del decreto <em>Sacrosanctum Concilium</em> del Vaticano II, que ordenó restituir los ritos propios a las normas de sus padres. El arzobispo de Toledo, nombrado superior responsable del rito por la Santa Sede, propuso su revisión; una comisión de expertos comenzó el trabajo el 12 de julio de 1982; y el 17 de julio de 1988, fiesta de las santas Justa y Rufina, la Congregación para el Culto Divino aprobó <em>ad interim</em> las primicias de aquella labor: el <em>Ordo Missae</em>, el <em>Proprium de Tempore</em> y los <em>Prenotandos</em>. El misal de la conferencia episcopal española de 1991 es la edición típica, cuyo texto lleva este sitio. El decreto de la revisión se firmó en la fiesta mozárabe de las santas Justa y Rufina, las dos alfareras de Sevilla bajo cuya advocación está la parroquia mozárabe de Toledo.",
        s2Title: "Lo que nombra «Mixtum»",
        s2P1: "El título de Cisneros, <em>Missale Mixtum</em>, nombra su propio acto editorial. Los códices toledanos que editó habían absorbido ya material romano y medieval a lo largo de cuatro siglos, y su edición aceptó esa herencia en lugar de excavar por debajo. La revisión de 1991 sí excavó, restituyendo donde los códices más antiguos (sobre todo los grandes manuscritos toledanos del siglo XI y el <em>Liber Mozarabicus</em> impreso de Férotin) guardaban el estado más antiguo. Los textos de este sitio son los de esa revisión, y por tanto la línea más limpia.",
        s2P2: "El sitio toma su nombre del título de Cisneros como recuerdo y advertencia. El Ordinario de aquí es el Ordinario propio del rito, no una mezcla; pero todo estudioso de esta liturgia trabaja a un remove de la página sin canto, y el título lo dice.",
        s3Title: "Acerca de este sitio",
        s3P1: "Missale Mixtum es una edición de lectura de dos partes del rito, el <em>Ordo Missae</em> y el calendario general. Los textos latín y español son los publicados en mercaba.org desde la edición típica de 1991, que este sitio presenta con una leve re composición tipográfica para la pantalla. La traducción inglesa del Ordinario y las versiones castellanas de las entradas latinas del calendario son originales de este sitio. Aspiran a servir a los lectores del latín, no a sustituir a los libros litúrgicos; para la celebración rige el misal impreso. Nada se envía desde su navegador; las preferencias (tema e idioma) viven sólo en el almacenamiento local.",
        footer: "La exposición histórica sigue los <em>Prenotandos</em> y la presentación del misal de 1991 tal como se ofrecen en mercaba.org. El texto castellano de este sitio es propio."
      }
    }
  };

  function uiLang() {
    return window.mm.getPair() === "es" ? UI.es : UI.en;
  }

  /* ---------- theme ---------- */

  function applyTheme(mode) {
    var dark = mode === "dark" ||
      (mode === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }

  var storedTheme;
  try { storedTheme = localStorage.getItem(LS_THEME) || "auto"; }
  catch (e) { storedTheme = "auto"; }

  applyTheme(storedTheme);

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
    if (getTheme() === "auto") applyTheme("auto");
  });

  function getTheme() {
    try { return localStorage.getItem(LS_THEME) || "auto"; }
    catch (e) { return "auto"; }
  }

  window.mm = {
    cycleTheme: function () {
      var order = ["auto", "dark", "light"];
      var cur = getTheme();
      var next = order[(order.indexOf(cur) + 1) % 3];
      try { localStorage.setItem(LS_THEME, next); } catch (e) {}
      applyTheme(next);
      return next;
    },
    theme: getTheme,
    applyTheme: applyTheme
  };

  /* ---------- language pair ---------- */

  function getPair() {
    try { return localStorage.getItem(LS_LANG) || "en"; }
    catch (e) { return "en"; }
  }

  window.mm.getPair = getPair;
  window.mm.setPair = function (p) {
    try { localStorage.setItem(LS_LANG, p); } catch (e) {}
    window.location.reload();
  };

  /* ---------- nav ---------- */

  window.mm.renderChrome = function () {
    var T = uiLang();
    var topbar = document.createElement("header");
    topbar.className = "topbar";
    topbar.innerHTML =
      '<div class="topbar-inner">' +
      '<a class="brand" href="./index.html">' +
      '<span class="brand-mark">Missale Mixtum</span>' +
      '<span class="brand-sub">' + T.brandSub + '</span>' +
      '</a>' +
      '<nav class="nav-links" aria-label="Site">' +
      '<a href="./ordinary.html" data-page="ordinary">' + T.nav.ordinary + '</a>' +
      '<a href="./calendar.html" data-page="calendar">' + T.nav.calendar + '</a>' +
      '<a href="./chant.html">' + T.nav.chant + '</a>' +
      '<a href="./about.html">' + T.nav.about + '</a>' +
      '</nav>' +
      '<div class="topbar-actions">' +
      '<button class="icon-btn" id="langToggle" type="button" title="' + T.titles.lang + 'English/Español"></button>' +
      '<button class="icon-btn" id="themeToggle" type="button" title="' + T.titles.theme + '"></button>' +
      '</div>' +
      '</div>';

    document.body.insertBefore(topbar, document.body.firstChild);

    var themeBtn = topbar.querySelector("#themeToggle");
    themeBtn.innerHTML = themeIcon();
    themeBtn.addEventListener("click", function () {
      var mode = window.mm.cycleTheme();
      themeBtn.innerHTML = themeIcon();
      themeBtn.title = T.titles.themeMode + mode;
    });

    var langBtn = topbar.querySelector("#langToggle");
    function paintLang() {
      var p = window.mm.getPair();
      langBtn.innerHTML = langIcon();
      langBtn.title = T.titles.lang + (p === "en" ? "English" : "Español");
    }
    paintLang();
    langBtn.addEventListener("click", function () {
      window.mm.setPair(getPair() === "en" ? "es" : "en");
    });

    var cur = topbar.querySelector('a[data-page="' + document.body.getAttribute("data-page") + '"]');
    if (cur) cur.setAttribute("aria-current", "page");
  };

  function themeIcon() {
    var t = window.mm.theme();
    if (t === "dark") return moonSvg();
    if (t === "light") return sunSvg();
    return autoSvg();
  }

  function langIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h9M8.5 5c0 5-2 8-5.5 10M6 9.5c1 3 3.5 5.5 6.5 7M13.5 20l3.5-9 3.5 9M15.3 16.6h4.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function sunSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" stroke-linecap="round"/></svg>';
  }

  function moonSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 13.6A8.4 8.4 0 1 1 10.4 3.8a6.9 6.9 0 0 0 9.8 9.8z" stroke-linejoin="round"/></svg>';
  }

  function autoSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M12 3.4v17.2" stroke-linecap="round"/><path d="M12 3.4a8.6 8.6 0 0 1 0 17.2" fill="currentColor" fill-opacity="0.5" stroke="none"/></svg>';
  }

  /* ---------- ordinary text rendering (paragraph-based, [R] markers) ---------- */

  /* Rubric paragraphs carry a leading "[R] " prefix in the data, placed by the
     hand classification (scripts/mark_rubrics.py). No keyword guessing: the
     renderer only strips the marker and styles the paragraph. */

  window.mm.renderOrdinaryBlock = function (text, lang) {
    var paras = splitParagraphs(text);
    var out = [];
    /* a response (R/.) or verse (V/.) whose sentence is not finished at the
       paragraph's end continues on the next paragraph, which inherits the
       same colouring until the sentence ends */
    var chain = null;
    for (var i = 0; i < paras.length; i++) {
      var para = paras[i];
      var rubric = para.indexOf("[R] ") === 0;
      if (rubric) para = para.slice(4);

      /* single-line prayer-verses keep their line breaks; a paragraph that was
         several wrapped lines in the source stays one flowing line */
      if (/^\d\.\s+\S/.test(para) && para.split(/\s+/).length <= 4) {
        out.push('<p class="mystery">' + esc(para.replace(/\s+/g, " ")) + "</p>");
        chain = null;
        continue;
      }
      var isTitle = para.length > 2 && para === para.toUpperCase() &&
        /[A-ZÀ-ÝÆŒ]/.test(para) && !/\.$|\.\.\./.test(para) && !rubric;
      if (isTitle) {
        out.push('<p class="ordtitle">' + esc(para) + "</p>");
        chain = null;
        continue;
      }
      var cls = null;
      if (/^R\/?\.\s*./.test(para) || /^R\//.test(para)) cls = "resp";
      else if (/^V\/?\.\s/.test(para)) cls = "versic";
      else if (chain && !rubric) cls = chain;

      if (cls === "resp" || cls === "versic") {
        out.push('<p class="' + cls + '">' + esc(para) + "</p>");
        chain = /[.!?…]$/.test(para) ? null : cls;
        continue;
      }
      if (rubric) {
        /* an instruction interrupts any open response chain */
        out.push('<p class="rubric">' + esc(para) + "</p>");
        chain = null;
        continue;
      }
      out.push("<p>" + esc(para) + "</p>");
    }
    return out.join("\n");
  };

  function splitParagraphs(text) {
    /* paragraphs: blank-line separated blocks; wrapped lines joined */
    var raws = text.split(/\n\s*\n/);
    var paras = [];
    raws.forEach(function (raw) {
      var joined = raw.split("\n").map(function (s) { return s.trim(); })
        .filter(Boolean).join(" ");
      if (joined) paras.push(joined);
    });
    return paras;
  }

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  window.mm.esc = esc;
  window.mm.ui = UI;
  window.mm.uiLang = uiLang;
})();
