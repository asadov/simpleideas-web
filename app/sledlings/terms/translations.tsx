import type { LegalCopy } from "../LegalDoc";
import { CONTACT_EMAIL } from "@/lib/site";
import { SIGN_IN } from "@/lib/sledlings-signin";
import { LINKS, TERMS_EFFECTIVE } from "./references";

const mail = <a href={"mailto:" + CONTACT_EMAIL + "?subject=Sledlings%20terms"}>{CONTACT_EMAIL}</a>;

export const translations: Record<"de" | "es" | "pt", LegalCopy> = {
  de: {
    metaTitle: "Nutzungsbedingungen · Sledlings: Kart Rush",
    metaDescription: "Die Regeln für Sledlings auf iOS und Android zu Lizenz, Onlinespiel, Namen, fairem Spielen, virtuellen Gegenständen, Käufen, Werbung und deinen Rechten.",
    title: "Nutzungsbedingungen",
    meta: <>Sledlings: Kart Rush · <time dateTime={TERMS_EFFECTIVE}>Gültig ab dem 20. Dezember 2026</time></>,
    intro: <>Diese Regeln gelten für Sledlings: Kart Rush auf iOS und Android. Wie das Spiel Daten verarbeitet, erfährst du in der <a href="/sledlings/privacy?lang=de">Datenschutzerklärung</a>.</>,
    summaryLabel: "Das Wichtigste in Kürze",
    summary: [
      <span key="0">Das Spiel richtet sich an die Allgemeinheit. Im App Store ist es ab 9 Jahren eingestuft. Wer unter 13 ist, braucht die Erlaubnis der Eltern oder Erziehungsberechtigten. Die Nutzung ist privat und nicht gewerblich. Auch die Regeln des App Store oder von Google Play gelten.</span>,
      <span key="1">Du spielst kostenlos und verdienst Münzen in Rennen, mit Aufgaben oder freiwilligen Videos. Münzen und Edelsteine haben außerhalb des Spiels keinen Wert.</span>,
      <span key="2">Online zu spielen ist freiwillig. In Online-Rennen triffst du auch Unbekannte. Du kannst sie blockieren, stummschalten oder melden. Spiele fair, ohne Cheats, automatische Spielprogramme oder veränderte Spielversionen.</span>,
      <span key="3">Im Shop gibt es Edelsteinpakete und den Münzverdoppler. Apple oder Google wickelt Zahlungen und Erstattungen ab.</span>,
      <span key="4">Deine gesetzlichen Verbraucherrechte bleiben bestehen.</span>,
      <span key="5">Bei Fragen schreibe an {mail}.</span>,
    ],
    contentsLabel: "Auf dieser Seite",
    sections: [
      {
        id: "who",
        title: "Wer wir sind",
        body: (
          <>
            <p>Simple Ideas („wir“) ist der Name, unter dem der unabhängige Entwickler Salih Salihoğlu in der Türkei Sledlings: Kart Rush veröffentlicht. Du erreichst uns unter {mail}.</p>
            <p>Diese Bedingungen gelten ab dem 20. Dezember 2026, wenn du das Spiel herunterlädst, installierst oder spielst. Nutze es bitte nur, wenn du ihnen zustimmst.</p>
          </>
        ),
      },
      {
        id: "licence",
        title: "Deine Spiellizenz",
        body: (
          <>
            <p>Das Spiel richtet sich an die Allgemeinheit und ist im App Store ab 9 Jahren eingestuft. Wer unter 13 ist, braucht die Erlaubnis der Eltern oder Erziehungsberechtigten. In Brasilien findest du die Altersfreigabe im örtlichen Store. Du erhältst eine persönliche, nicht gewerbliche und nicht übertragbare Lizenz zur Installation und zum Spielen auf Geräten, die dir gehören oder die du kontrollierst. Das Spiel samt Code, Figuren, Grafiken, Musik und Texten gehört Simple Ideas oder seinen Lizenzgebern. Die Lizenz erlaubt dir das Spielen und überträgt kein Eigentum.</p>
            <p>Zusätzlich gelten die Regeln deines Stores. Bei Google Play gelten die <a href={LINKS.playTerms}>Nutzungsbedingungen von Google Play</a>. Im App Store gelten die <a href={LINKS.appleEula}>Standardlizenz von Apple für Endnutzer</a> und der folgende Abschnitt. Den Support übernehmen wir. Apple und Google leisten keinen Spielsupport.</p>
          </>
        ),
      },
      {
        id: "app-store",
        title: "Wenn du das Spiel aus dem App Store hast",
        body: (
          <>
            <p>Auf iOS gelten zusätzlich folgende Punkte.</p>
            <ul>
              <li>Die Vereinbarung besteht zwischen dir und uns. Wir allein tragen die Verantwortung für Spiel und Inhalte. Apple ist keine Vertragspartei.</li>
              <li>Die Lizenz gilt für Apple-Geräte, die dir gehören oder die du kontrollierst, im Rahmen der Nutzungsregeln der <a href={LINKS.appleMediaTerms}>Bedingungen der Apple-Mediendienste</a>.</li>
              <li>Apple ist weder zur Wartung noch zum Support für das Spiel verpflichtet.</li>
              <li>Erfüllt das Spiel eine geltende Gewährleistung nicht, kannst du Apple informieren. Apple erstattet dann einen etwaigen Kaufpreis des Spiels. Soweit gesetzlich zulässig, hat Apple keine weiteren Gewährleistungspflichten für das Spiel.</li>
              <li>Wir bearbeiten alle Ansprüche zum Spiel, darunter Produkthaftung, Verstöße gegen Gesetze oder Vorschriften, Verbraucherschutz und die Verletzung geistiger Eigentumsrechte Dritter. Dafür ist Apple nicht verantwortlich.</li>
              <li>Du bestätigst, dass du dich in keinem Land befindest, das einem Embargo der US-Regierung unterliegt oder von ihr als Unterstützer des Terrorismus eingestuft wird. Du stehst auf keiner US-Regierungsliste verbotener oder eingeschränkter Parteien.</li>
              <li>Halte dich auch an die Bedingungen anderer Dienste, die du beim Spielen nutzt, etwa Game Center oder deinen Mobilfunktarif.</li>
              <li>Apple und seine Tochtergesellschaften sind begünstigte Dritte. Mit deiner Zustimmung darf Apple diese Bedingungen dir gegenüber durchsetzen.</li>
            </ul>
          </>
        ),
      },
      {
        id: "online",
        title: "Onlinespiel, Online-Rennen und Räume für Freunde",
        body: (
          <>
            <p>Das Onlinespiel ist freiwillig. Es beginnt mit deiner Zustimmung beim ersten Tippen auf <strong>Online-Rennen</strong> oder <strong>Freunde</strong>. Du erhältst ein anonymes Spielerkonto, einen Namen aus zwei vorgegebenen Wörtern oder einen selbst eingegebenen Namen, einen Freundescode und eine Freundesliste.</p>
            <p><strong>Online-Rennen</strong> bringt dich mit Spielern zusammen, die gleichzeitig suchen und die du möglicherweise nicht kennst. Sie sehen deinen Namen, deine Figur, dein Fahrzeug und dein Kostüm und können dir Freundschaftsanfragen schicken.</p>
            <p>Unter <strong>Freunde</strong> kannst du Räume öffnen oder per Code oder Einladung beitreten. Jeder mit dem Code kann mitfahren. Teile ihn nur mit den gewünschten Mitspielern. Bei <strong>Privater Raum</strong> entfällt der Beitritt über die Freundesliste, Codes und Einladungen gelten weiter. <strong>Für alle offen</strong> lässt auch Spieler aus Online-Rennen zu. Der Gastgeber kann Teilnehmer entfernen, die per Code oder Einladung kamen.</p>
            <p>Du kannst jeden Spieler blockieren, stummschalten oder melden. Eine Meldung öffnet eine E-Mail an uns in deiner Mail-App. Wir prüfen eingegangene Meldungen und können gemäß den <a href="#fair-play">Fairplay-Regeln</a> handeln.</p>
            <p><strong>Namen.</strong> Ein selbst gewählter Name besteht aus einem Wort mit 3 bis 12 Buchstaben. Er darf weder beleidigend, hasserfüllt noch sexuell sein, andere angreifen oder nachahmen oder dich als Mitarbeiter des Spiels oder Studios ausgeben. Wir prüfen Namen vor dem Speichern. Jeder kann einen Namen auf der Spielerkarte melden. Wir können Namen ablehnen oder bei Verstößen durch Zufallsnamen ersetzen. Dafür ausgegebene Edelsteine erstatten wir nicht. Dein erster Name ist kostenlos. Jede spätere Änderung kostet 50 Edelsteine. Nach einer kostenpflichtigen Änderung musst du sieben Tage warten.</p>
            <p>Du kannst vorgegebene Nachrichten und Reaktionen senden. Freitextchat gibt es nicht. Von deinen Eingaben sehen andere nur deinen Namen. Das Onlinespiel braucht Internet und die Onlinedienste von Unity und ist daher möglicherweise nicht immer verfügbar.</p>
          </>
        ),
      },
      {
        id: "fair-play",
        title: "Fairplay",
        body: (
          <>
            <p>Beim Spielen, besonders gegen andere, gelten folgende Regeln.</p>
            <ul>
              <li>Verwende keine Cheats, Programme, die für dich spielen, oder Werkzeuge, die das Spiel, seinen Speicher, seine Spielstände oder seinen Netzwerkverkehr verändern.</li>
              <li>Nutze oder verbreite keine veränderten Spielversionen.</li>
              <li>Nutze keine Fehler aus, um Rennen, Medaillen oder Gegenstände zu gewinnen. Manipuliere weder Renndaten noch Ergebnisse.</li>
              <li>Nutze kein fremdes Konto und verkaufe, teile oder verschenke dein eigenes nicht.</li>
              <li>Störe weder Räume noch den Onlinedienst. Belästige niemanden und versuche nicht, auf fremde Daten zuzugreifen.</li>
              <li>Melde andere nicht wahrheitswidrig.</li>
              <li>Verzichte auf Rückentwicklung, Dekompilierung und Disassemblierung, außer soweit gesetzlich erlaubt.</li>
              <li>Beschaffe dir keine Käufe ohne Bezahlung und umgehe das Kaufsystem nicht.</li>
              <li>Kopiere, verkaufe, vermiete oder verbreite weder das Spiel noch seine Inhalte weiter.</li>
            </ul>
            <p>Bei Verstößen endet deine Lizenz. Wir können dich vom Onlinespiel ausschließen, dein Konto sperren oder löschen, Ligapunkte korrigieren oder regelwidrige Einträge entfernen.</p>
          </>
        ),
      },
      {
        id: "items",
        title: "Virtuelle Gegenstände und Käufe",
        body: (
          <>
            <p>Das Spiel ist kostenlos. Du verdienst Münzen in Rennen. Nach einem Rennen mit Münzgewinn kannst du ihn mit einem kurzen Werbevideo verdoppeln. Werbung startet nie automatisch. Der Shop verkauft Edelsteinpakete und den Münzverdoppler für doppelte Münzen in jedem Rennen. Mit Edelsteinen kaufst du Kostümteile und Münzpakete, ab Version 1.0.4 auch bestimmte Fahrzeuge. Ab dieser Version erhältst du Edelsteine, wenn du alle drei Tagesbelohnungen abholst. Fehlen dir in Garage oder Garderobe Münzen, kannst du bis zu zweimal täglich je 80 Münzen mit einem freiwilligen Video verdienen. Nach Rennen gibt es bis zu 20 Videoangebote pro Tag. Münzen schalten Fahrer, Fahrzeuge und bestimmte Kostümteile frei. Münzen werden nie direkt für Geld verkauft. Käufe haben keine Zufallsinhalte.</p>
            <p>Münzen, Edelsteine und damit gekaufte Dinge geben dir ein Nutzungsrecht im Spiel. Sie haben keinen Geldwert, können nicht ausgezahlt und nicht an andere Spieler übertragen oder verkauft werden. Apple oder Google übernimmt als zuständiger Store Zahlung, Erstattung und Abrechnung nach eigenen Bedingungen. Beantrage Erstattungen bei <a href={LINKS.appleRefund}>Apple</a> oder <a href={LINKS.playRefund}>Google Play</a>. Das Spiel sieht keine Zahlungsdaten. Gekaufte Edelsteine liegen im lokalen Spielstand und bei Kontosicherung auch im Backup.</p>
            <p>Bei Updates können wir Strecken, Gegenstände, Spielbalance und andere Inhalte ändern, etwa zur Fehlerbehebung oder für faire Rennen.</p>
          </>
        ),
      },
      {
        id: "progress",
        title: "Dein Fortschritt",
        body: (
          <>
            <p>Dein Einzelspielerfortschritt liegt auf dem Gerät. Über <strong>Einstellungen › Dienste › Konto sichern</strong> kannst du ihn sichern. Sonst bleiben Fortschritt, Edelsteine und damit gekaufte Dinge nur auf dem Gerät. Den Münzverdoppler kannst du im Store wiederherstellen. Löschst du das Spiel oder seine Daten oder verlierst du das Gerät, können rein lokale Spielstände unwiederbringlich verloren gehen. {SIGN_IN.username && "Bewahre bei der Anmeldung mit Benutzername und Passwort dein Passwort sicher auf und gib es niemandem. Ein vergessenes Passwort lässt sich nicht zurücksetzen. War es der einzige Zugang, können wir das Konto nicht wiederherstellen. "}Dein Onlineprofil, deine Freundesliste und deine Rennergebnisse in Räumen bleiben bis zur Löschung im Onlinekonto.</p>
          </>
        ),
      },
      {
        id: "service",
        title: "Änderungen am Spiel und am Onlinedienst",
        body: (
          <>
            <p>Wir können das Spiel aktualisieren und Onlinefunktionen ändern, aussetzen oder beenden, etwa wenn ein genutzter Dienst sich ändert. Wenn wir das Onlinespiel dauerhaft einstellen wollen, kündigen wir das im Rahmen des Zumutbaren vorab im Spiel oder hier an. Allein kannst du unabhängig vom Onlinedienst spielen.</p>
          </>
        ),
      },
      {
        id: "ending",
        title: "Kontolöschung und Vertragsende",
        body: (
          <>
            <p>Du kannst jederzeit aufhören. Lösche dein Onlinekonto unter <strong>Einstellungen › Dienste › Konto löschen</strong> oder per E-Mail gemäß der <a href="/sledlings/delete-account?lang=de">Anleitung zur Kontolöschung</a>. Dabei wird auch die Cloud-Sicherung deines Spielstands gelöscht. Käufe werden nicht erstattet. Bei einem Verstoß gegen diese Bedingungen endet deine Lizenz und wir können dein Onlinekonto sperren oder löschen.</p>
          </>
        ),
      },
      {
        id: "liability",
        title: "Haftungsausschluss und Haftungsgrenzen",
        body: (
          <>
            <p>Wir arbeiten daran, dass das Spiel Spaß macht und stabil läuft. Wir stellen es im vorhandenen Zustand und nach Verfügbarkeit bereit. Wir garantieren weder einen fehlerfreien, ununterbrochenen Betrieb auf jedem Gerät noch die ständige Verfügbarkeit von Funktionen, die andere Dienste benötigen, etwa Onlinespiel, Cloud-Speicherung und Käufe.</p>
            <p>Soweit gesetzlich zulässig, haften wir nicht für indirekte Schäden, Folgeschäden oder verlorene Fortschritte und Spielgegenstände. Wo ein Ausschluss oder eine Beschränkung gesetzlich unzulässig ist, etwa bei Vorsatz oder grober Fahrlässigkeit, bleibt die Haftung unberührt.</p>
          </>
        ),
      },
      {
        id: "consumer",
        title: "Deine Verbraucherrechte",
        body: (
          <>
            <p>Dir bleiben alle zwingenden Verbraucherrechte an deinem Wohnort, etwa in der EU, im Vereinigten Königreich oder in der Türkei. Widerspricht eine Klausel diesen Vorschriften, gelten die Vorschriften. Die übrigen Bedingungen bleiben wirksam.</p>
          </>
        ),
      },
      {
        id: "law",
        title: "Anwendbares Recht",
        body: (
          <>
            <p>Es gilt das Recht der Republik Türkei. Wohnst du als Verbraucher in einem anderen Land, gelten weiterhin dessen zwingende Verbraucherschutzregeln. Möglicherweise kannst du an deinem Wohnort klagen.</p>
            <p>Schreib uns bei Problemen bitte zuerst. Meist finden wir schnell eine Lösung.</p>
          </>
        ),
      },
      {
        id: "changes",
        title: "Änderungen dieser Bedingungen",
        body: (
          <>
            <p>Wir können diese Bedingungen etwa bei Änderungen am Spiel, an Store-Regeln oder Gesetzen aktualisieren. Das Datum oben bezeichnet die aktuelle Fassung und ihren Geltungsbeginn. Bist du mit einer Änderung nicht einverstanden, kannst du aufhören zu spielen. Deine Verbraucherrechte bleiben bestehen.</p>
            <ul>
              <li><time dateTime="2026-12-20">20. Dezember 2026</time> — Das Spiel richtet sich an die Allgemeinheit. Im App Store gilt 9+. Unter 13 Jahren ist die Erlaubnis der Eltern oder Erziehungsberechtigten erforderlich.</li>
              <li><time dateTime="2026-12-17">17. Dezember 2026</time> — In Version 1.0.4 können wir bei Regelverstößen Ligapunkte korrigieren und Einträge entfernen.</li>
              <li><time dateTime="2026-12-15">15. Dezember 2026</time> — Erläuterungen zu freiwilligen Videos, Tagesaufgaben und Fahrzeugkäufen in Version 1.0.4.</li>
              <li><time dateTime="2026-12-03">3. Dezember 2026</time> — Version 1.0.2 ergänzt Shopkäufe, Kontosicherung, eigene Namen, Münzpakete für Edelsteine und den Umfang der Kontolöschung.</li>
            </ul>
          </>
        ),
      },
      {
        id: "contact",
        title: "Kontakt",
        body: (
          <>
            <p>Bei Fragen zu diesen Bedingungen schreibe an {mail}. Informationen zum Datenschutz findest du in der <a href="/sledlings/privacy?lang=de">Datenschutzerklärung</a>.</p>
          </>
        ),
      },
    ],
  },
  es: {
    metaTitle: "Términos de uso · Sledlings: Kart Rush",
    metaDescription: "Reglas de Sledlings para iOS y Android sobre licencia, partidas en línea, nombres, juego limpio, monedas, gemas, compras, anuncios y tus derechos.",
    title: "Términos de uso",
    meta: <>Sledlings: Kart Rush · <time dateTime={TERMS_EFFECTIVE}>Vigentes desde el 20 de diciembre de 2026</time></>,
    intro: <>Estas reglas se aplican al jugar Sledlings: Kart Rush en iOS y Android. Consulta cómo tratamos tus datos en la <a href="/sledlings/privacy?lang=es">política de privacidad</a>.</>,
    summaryLabel: "En resumen",
    summary: [
      <span key="0">El juego es para el público general y tiene clasificación 9+ en App Store. Los menores de 13 años necesitan permiso de sus padres o tutores. El uso es personal y sin fines comerciales. También aplican las condiciones de App Store o Google Play.</span>,
      <span key="1">Jugar es gratis. Gana monedas en carreras, con misiones o viendo videos opcionales. Las monedas y gemas no tienen valor fuera del juego.</span>,
      <span key="2">Jugar en línea es opcional. En Carrera en línea puedes encontrar a desconocidos. Puedes bloquearlos, silenciarlos o reportarlos. Juega limpio, sin trampas, programas que jueguen por ti ni versiones modificadas.</span>,
      <span key="3">La tienda vende paquetes de gemas y Monedas dobles. Apple o Google procesa los pagos y reembolsos.</span>,
      <span key="4">Conservas todos tus derechos legales como consumidor.</span>,
      <span key="5">Si tienes dudas, escribe a {mail}.</span>,
    ],
    contentsLabel: "En esta página",
    sections: [
      {
        id: "who",
        title: "Quiénes somos",
        body: (
          <>
            <p>Salih Salihoğlu, desarrollador independiente de Turquía, publica Sledlings: Kart Rush bajo el nombre Simple Ideas («nosotros»). Puedes escribirnos a {mail}.</p>
            <p>Estos términos se aplican al descargar, instalar o jugar el juego y entran en vigor el 20 de diciembre de 2026. Si no estás de acuerdo, no uses el juego.</p>
          </>
        ),
      },
      {
        id: "licence",
        title: "Tu licencia para jugar",
        body: (
          <>
            <p>El juego se dirige al público general y tiene clasificación 9+ en App Store. Los menores de 13 años necesitan permiso de sus padres o tutores. En Brasil, consulta la clasificación en la tienda local. Te damos una licencia personal, intransferible y sin fines comerciales para instalar y jugar en dispositivos que te pertenezcan o controles. Simple Ideas o sus licenciantes son dueños del juego, incluidos el código, los personajes, el arte, la música y los textos. La licencia te permite jugar sin transferirte la propiedad.</p>
            <p>También aplican las reglas de la tienda donde lo obtuviste. En Google Play rigen los <a href={LINKS.playTerms}>Términos del Servicio de Google Play</a>. En App Store rigen el <a href={LINKS.appleEula}>contrato estándar de licencia de Apple para el usuario final</a> y el apartado siguiente. Nosotros brindamos asistencia para el juego. Apple y Google no se encargan de ella.</p>
          </>
        ),
      },
      {
        id: "app-store",
        title: "Si descargaste el juego de App Store",
        body: (
          <>
            <p>En iOS también se aplican estas condiciones.</p>
            <ul>
              <li>Estos términos son un acuerdo entre tú y nosotros. Apple no es parte del acuerdo. Somos los únicos responsables del juego y su contenido.</li>
              <li>La licencia cubre dispositivos de marca Apple que te pertenezcan o controles, según las reglas de uso de los <a href={LINKS.appleMediaTerms}>Términos y condiciones de los Servicios de Contenido Multimedia de Apple</a>.</li>
              <li>Apple no está obligada a brindar mantenimiento ni asistencia para el juego.</li>
              <li>Si el juego incumple una garantía aplicable, puedes avisar a Apple y te reembolsará el precio que hayas pagado por el juego, si corresponde. En la medida permitida por la ley, Apple no tiene otras obligaciones de garantía.</li>
              <li>Nosotros nos encargamos de cualquier reclamación relacionada con el juego, incluidas las de responsabilidad por el producto, incumplimiento legal o reglamentario, protección al consumidor e infracción de derechos de propiedad intelectual de terceros. Apple no asume esa responsabilidad.</li>
              <li>Confirmas que no estás en un país sujeto a embargo del gobierno de Estados Unidos o designado por ese gobierno como patrocinador del terrorismo y que no figuras en ninguna de sus listas de personas o entidades prohibidas o restringidas.</li>
              <li>Cumple también las condiciones de los otros servicios que uses al jugar, como Game Center o tu plan de datos móviles.</li>
              <li>Apple y sus subsidiarias son terceros beneficiarios de estos términos. Al aceptarlos, otorgas a Apple el derecho de exigirte su cumplimiento.</li>
            </ul>
          </>
        ),
      },
      {
        id: "online",
        title: "Juego en línea, carreras y salas de amigos",
        body: (
          <>
            <p>Jugar en línea es opcional. Comienza cuando aceptas al tocar por primera vez <strong>Carrera en línea</strong> o <strong>Amigos</strong>. Recibes una cuenta anónima, un nombre de dos palabras de una lista o uno que escribas, un código de amistad y una lista de amigos.</p>
            <p><strong>Carrera en línea</strong> te permite competir rápidamente con otras personas que buscan partida al mismo tiempo. Quizás no las conozcas. Ven tu nombre, piloto, vehículo y atuendo y pueden enviarte solicitudes de amistad.</p>
            <p>En <strong>Amigos</strong> puedes crear una sala o unirte con un código o invitación. Cualquiera con el código puede entrar. Compártelo solo con quienes quieras jugar. Al activar <strong>Sala privada</strong>, tus amigos ya no pueden entrar desde su lista, pero el código y las invitaciones siguen funcionando. <strong>Abierta a todos</strong> permite entrar a participantes de Carrera en línea. El anfitrión puede expulsar a quienes entraron con código o invitación.</p>
            <p>Puedes bloquear, silenciar o reportar a cualquier jugador. Un reporte abre un correo dirigido a nosotros en tu aplicación de correo. Revisamos los reportes recibidos y podemos tomar las medidas indicadas en <a href="#fair-play">juego limpio</a>.</p>
            <p><strong>Nombres.</strong> Elige una sola palabra de 3 a 12 letras. No se permiten nombres ofensivos, de odio o sexuales, ataques, suplantaciones de identidad ni hacerse pasar por personal del juego o del estudio. Revisamos los nombres antes de guardarlos. Cualquiera puede reportarlos desde la ficha del jugador. Podemos rechazarlos o sustituir los que incumplan las reglas por uno aleatorio. No reembolsamos las gemas gastadas en un nombre que tuvimos que sustituir. Tu primer nombre es gratis. Cada cambio posterior cuesta 50 gemas. Después de un cambio pagado, debes esperar siete días.</p>
            <p>Puedes enviar mensajes predefinidos y reacciones. No hay chat libre. Lo único que los demás ven de lo que escribes es tu nombre. El juego en línea necesita internet y los servicios en línea de Unity, por lo que podría no estar siempre disponible.</p>
          </>
        ),
      },
      {
        id: "fair-play",
        title: "Juego limpio",
        body: (
          <>
            <p>Al jugar, en especial al competir con otras personas, respeta estas reglas.</p>
            <ul>
              <li>No uses trampas, programas que jueguen por ti ni herramientas que alteren el juego, su memoria, partidas guardadas o tráfico de red.</li>
              <li>No uses ni compartas versiones modificadas.</li>
              <li>No aproveches errores para ganar carreras, medallas u objetos ni alteres datos o resultados de carreras.</li>
              <li>No uses cuentas ajenas ni vendas, compartas o regales la tuya.</li>
              <li>No interfieras con las salas o el servicio en línea, acoses a otros jugadores ni intentes acceder a datos ajenos.</li>
              <li>No envíes reportes falsos sobre otros jugadores.</li>
              <li>No realices ingeniería inversa, descompiles ni desensambles el juego, salvo cuando la ley lo permita.</li>
              <li>No obtengas compras sin pagar ni eludas el sistema de compras.</li>
              <li>No copies, vendas, rentes ni redistribuyas el juego o su contenido.</li>
            </ul>
            <p>Si incumples estas reglas, tu licencia termina. Podemos excluirte del juego en línea, suspender o eliminar tu cuenta, corregir puntos de la Liga o quitar registros que infrinjan las reglas.</p>
          </>
        ),
      },
      {
        id: "items",
        title: "Objetos virtuales y compras",
        body: (
          <>
            <p>Jugar es gratis. Ganas monedas en las carreras. Si obtuviste monedas, puedes ver un anuncio breve para duplicarlas. El juego nunca inicia anuncios por sí solo. La tienda vende paquetes de gemas y Monedas dobles, que duplica las monedas de cada carrera. Con gemas compras prendas y paquetes de monedas. Desde la versión 1.0.4 también puedes comprar ciertos vehículos con gemas y ganar gemas al cobrar las tres recompensas de misiones diarias. Si te faltan monedas en el Garaje o el Vestidor, puedes ganar 80 por video opcional hasta dos veces al día. Puedes recibir hasta 20 ofertas de video tras las carreras por día. Las monedas sirven para comprar pilotos, vehículos y algunas prendas. Nunca se venden directamente por dinero. Ninguna compra tiene contenido al azar.</p>
            <p>Las monedas, las gemas y lo que compras con ellas son licencias de uso dentro del juego. No tienen valor monetario ni se pueden canjear por dinero, transferir o vender a otro jugador. La tienda que recibió el pago, Apple o Google, gestiona pagos, facturación y reembolsos según sus condiciones. Solicita reembolsos a <a href={LINKS.appleRefund}>Apple</a> o <a href={LINKS.playRefund}>Google Play</a>. El juego nunca ve tus datos de pago. Las gemas compradas se guardan en tu dispositivo y, si vinculas tu progreso a una cuenta, también en su respaldo.</p>
            <p>Podemos cambiar pistas, objetos, equilibrio y otros contenidos en las actualizaciones para corregir problemas o mantener las competencias justas.</p>
          </>
        ),
      },
      {
        id: "progress",
        title: "Tu progreso",
        body: (
          <>
            <p>Tu progreso individual se guarda en el dispositivo. Puedes respaldarlo en una cuenta desde <strong>Ajustes › Servicios › Conserva tu cuenta</strong>. De lo contrario, el progreso, las gemas y lo comprado con ellas solo estarán en tu dispositivo. Puedes restaurar Monedas dobles desde la tienda. Si borras el juego o sus datos o pierdes el dispositivo, puedes perder el progreso local y no podremos recuperarlo. {SIGN_IN.username && "Si usas nombre de usuario y contraseña, protege tu contraseña y no la compartas. Si la olvidas, no hay forma de restablecerla. No podemos recuperar una cuenta si esa era la única manera de acceder. "}Tu perfil en línea, lista de amigos y resultados de carreras en salas permanecen en la cuenta hasta que la elimines.</p>
          </>
        ),
      },
      {
        id: "service",
        title: "Cambios al juego y al servicio en línea",
        body: (
          <>
            <p>Podemos actualizar el juego y cambiar, suspender o terminar funciones en línea, por ejemplo, si cambia un servicio del que dependemos. Si planeamos cerrar el juego en línea de forma definitiva, te avisaremos con anticipación en el juego o en este sitio siempre que sea razonablemente posible. El modo individual no depende del servicio en línea.</p>
          </>
        ),
      },
      {
        id: "ending",
        title: "Eliminación de tu cuenta y fin de estos términos",
        body: (
          <>
            <p>Puedes dejar de jugar cuando quieras. Elimina tu cuenta en línea en <strong>Ajustes › Servicios › Eliminar cuenta</strong> o por correo siguiendo las <a href="/sledlings/delete-account?lang=es">instrucciones para eliminar la cuenta</a>. Se borrará también el respaldo del progreso en la nube. No se reembolsarán las compras. Si incumples estos términos, tu licencia termina y podemos suspender o eliminar tu cuenta en línea.</p>
          </>
        ),
      },
      {
        id: "liability",
        title: "Exclusión de garantías y límites de responsabilidad",
        body: (
          <>
            <p>Trabajamos para que el juego sea divertido y estable. Lo ofrecemos tal como está y según su disponibilidad. No prometemos que funcione sin interrupciones o errores en todos los dispositivos ni que las funciones que dependen de otros servicios, como partidas en línea, respaldos en la nube y compras, estén siempre disponibles.</p>
            <p>Cuando la ley lo permita, no responderemos por pérdidas indirectas o derivadas, ni por pérdida de progreso u objetos del juego. Estos términos no limitan ni excluyen la responsabilidad donde la ley lo prohíbe, por ejemplo, por daños intencionales o negligencia grave.</p>
          </>
        ),
      },
      {
        id: "consumer",
        title: "Tus derechos como consumidor",
        body: (
          <>
            <p>Conservas todos los derechos que te otorgan las leyes obligatorias de protección al consumidor donde vives, por ejemplo, en la Unión Europea, el Reino Unido o Turquía. Si alguna disposición contradice esas leyes, prevalece la ley y el resto sigue vigente.</p>
          </>
        ),
      },
      {
        id: "law",
        title: "Ley aplicable",
        body: (
          <>
            <p>Rigen las leyes de la República de Turquía. Si eres consumidor y vives en otro país, siguen aplicando las normas obligatorias de protección al consumidor de ese país y es posible que puedas presentar una demanda ante los tribunales de tu lugar de residencia.</p>
            <p>Si algo sale mal, escríbenos primero. La mayoría de los problemas se resuelve pronto.</p>
          </>
        ),
      },
      {
        id: "changes",
        title: "Cambios a estos términos",
        body: (
          <>
            <p>Podemos actualizarlos cuando cambien el juego, las reglas de las tiendas o las leyes. La fecha de arriba identifica la versión actual y desde cuándo aplica. Si no estás de acuerdo con un cambio, puedes dejar de jugar. Tus derechos como consumidor permanecen intactos.</p>
            <ul>
              <li><time dateTime="2026-12-20">20 de diciembre de 2026</time> — El juego es para el público general y tiene clasificación 9+ en App Store. Los menores de 13 años necesitan permiso de sus padres o tutores.</li>
              <li><time dateTime="2026-12-17">17 de diciembre de 2026</time> — En la versión 1.0.4 podemos corregir puntos de Liga y retirar registros por infracciones al juego limpio.</li>
              <li><time dateTime="2026-12-15">15 de diciembre de 2026</time> — Aclaramos los videos opcionales, las misiones diarias y las compras de vehículos en la versión 1.0.4.</li>
              <li><time dateTime="2026-12-03">3 de diciembre de 2026</time> — La versión 1.0.2 incluye compras, respaldo de progreso en una cuenta, nombres personalizados, paquetes de monedas por gemas y qué se borra al eliminar una cuenta.</li>
            </ul>
          </>
        ),
      },
      {
        id: "contact",
        title: "Contacto",
        body: (
          <>
            <p>Para dudas sobre estos términos, escribe a {mail}. Sobre tus datos, consulta la <a href="/sledlings/privacy?lang=es">política de privacidad</a>.</p>
          </>
        ),
      },
    ],
  },
  pt: {
    metaTitle: "Termos de uso · Sledlings: Kart Rush",
    metaDescription: "Regras do Sledlings para iOS e Android sobre licença, partidas online, nomes, jogo justo, moedas, gemas, compras, anúncios e seus direitos.",
    title: "Termos de uso",
    meta: <>Sledlings: Kart Rush · <time dateTime={TERMS_EFFECTIVE}>Em vigor desde 20 de dezembro de 2026</time></>,
    intro: <>Estas regras valem para Sledlings: Kart Rush no iOS e no Android. A <a href="/sledlings/privacy?lang=pt">política de privacidade</a> explica como o jogo trata seus dados.</>,
    summaryLabel: "Em resumo",
    summary: [
      <span key="0">O jogo é destinado ao público em geral e tem classificação 9+ na App Store. Menores de 13 anos precisam da permissão dos pais ou responsáveis. O uso é pessoal e sem fins comerciais. Também valem as regras da App Store ou do Google Play.</span>,
      <span key="1">Jogar é grátis. Ganhe moedas em corridas, missões ou vídeos opcionais. Moedas e gemas não têm valor fora do jogo.</span>,
      <span key="2">Jogar online é opcional. Nas corridas online, você pode correr com pessoas que ainda não conhece. É possível bloquear, silenciar ou denunciar qualquer uma delas. Jogue de forma justa, sem trapaças, programas que joguem por você ou versões modificadas.</span>,
      <span key="3">A loja vende pacotes de gemas e Moedas em dobro. A Apple ou o Google processa pagamentos e reembolsos.</span>,
      <span key="4">Seus direitos legais como consumidor continuam garantidos.</span>,
      <span key="5">Em caso de dúvidas, escreva para {mail}.</span>,
    ],
    contentsLabel: "Nesta página",
    sections: [
      {
        id: "who",
        title: "Quem somos",
        body: (
          <>
            <p>Salih Salihoğlu, desenvolvedor independente na Turquia, publica Sledlings: Kart Rush sob o nome Simple Ideas (“nós”). Fale conosco pelo e-mail {mail}.</p>
            <p>Estes termos se aplicam ao baixar, instalar ou jogar o jogo e entram em vigor em 20 de dezembro de 2026. Se não concordar, não use o jogo.</p>
          </>
        ),
      },
      {
        id: "licence",
        title: "Sua licença para jogar",
        body: (
          <>
            <p>Consulte a classificação indicativa na loja brasileira. O jogo é destinado ao público em geral e tem classificação 9+ na App Store. Menores de 13 anos precisam da permissão dos pais ou responsáveis para jogar. Você recebe uma licença pessoal, intransferível e sem fins comerciais para instalar e jogar em aparelhos que sejam seus ou que você controle. O jogo, incluindo código, personagens, arte, músicas e textos, pertence à Simple Ideas ou a seus licenciadores. A licença permite jogar sem transferir a propriedade.</p>
            <p>Também valem as regras da loja onde você obteve o jogo. No Google Play, são os <a href={LINKS.playTerms}>Termos de Serviço do Google Play</a>. Na App Store, valem o <a href={LINKS.appleEula}>contrato padrão de licença de usuário final da Apple</a> e a seção seguinte. Nós prestamos suporte ao jogo. A Apple e o Google não são responsáveis por ele.</p>
          </>
        ),
      },
      {
        id: "app-store",
        title: "Se você baixou o jogo na App Store",
        body: (
          <>
            <p>No iOS, também se aplicam estas condições.</p>
            <ul>
              <li>Estes termos são um acordo entre você e nós. A Apple não faz parte dele. Somos os únicos responsáveis pelo jogo e por seu conteúdo.</li>
              <li>A licença cobre aparelhos da marca Apple que sejam seus ou que você controle, conforme as regras de uso dos <a href={LINKS.appleMediaTerms}>Termos e Condições dos Serviços de Mídia da Apple</a>.</li>
              <li>A Apple não tem obrigação de oferecer manutenção ou suporte ao jogo.</li>
              <li>Se o jogo descumprir alguma garantia aplicável, avise a Apple. Ela reembolsará o preço pago pelo jogo, se houver. Na medida permitida por lei, a Apple não tem outras obrigações de garantia relativas ao jogo.</li>
              <li>Cabe a nós lidar com reclamações relativas ao jogo, incluindo responsabilidade pelo produto, descumprimento de requisitos legais ou regulatórios, proteção do consumidor e violação de direitos de propriedade intelectual de terceiros. A Apple não assume essa responsabilidade.</li>
              <li>Você confirma que não está em um país sujeito a embargo do governo dos EUA ou classificado por esse governo como apoiador do terrorismo e que não consta de nenhuma lista de partes proibidas ou restritas desse governo.</li>
              <li>Cumpra também os termos dos outros serviços usados com o jogo, como Game Center ou seu plano de dados móveis.</li>
              <li>A Apple e suas subsidiárias são terceiras beneficiárias destes termos. Ao aceitá-los, você concede à Apple o direito de exigir seu cumprimento.</li>
            </ul>
          </>
        ),
      },
      {
        id: "online",
        title: "Jogo online, corridas e salas de amigos",
        body: (
          <>
            <p>Jogar online é opcional. Tudo começa quando você concorda ao tocar pela primeira vez em <strong>Corrida online</strong> ou <strong>Amigos</strong>. Você recebe uma conta anônima, um nome com duas palavras de uma lista ou um nome que você digita, um código de amizade e uma lista de amigos.</p>
            <p>Em <strong>Corrida online</strong>, você disputa uma partida rápida com pessoas que estão procurando uma corrida ao mesmo tempo. Podem ser desconhecidos. Eles veem seu nome, piloto, veículo e roupa e podem enviar solicitações de amizade.</p>
            <p>Em <strong>Amigos</strong>, você pode criar uma sala ou entrar com um código ou convite. Qualquer pessoa com o código pode entrar. Compartilhe apenas com quem você quer jogar. Com <strong>Sala privada</strong> ativada, seus amigos não entram pela lista de amigos, mas códigos e convites continuam funcionando. <strong>Aberta a todos</strong> permite a entrada de jogadores de Corrida online. Quem criou a sala pode remover quem entrou por código ou convite.</p>
            <p>Você pode bloquear, silenciar ou denunciar qualquer jogador. Uma denúncia abre uma mensagem para nós no seu aplicativo de e-mail. Analisamos as denúncias recebidas e podemos agir conforme as <a href="#fair-play">regras de jogo justo</a>.</p>
            <p><strong>Nomes.</strong> Escolha uma palavra de 3 a 12 letras. São proibidos nomes ofensivos, de ódio ou sexuais, ataques, tentativas de se passar por outra pessoa ou por alguém da equipe do jogo ou do estúdio. Os nomes são verificados antes de serem salvos. Qualquer jogador pode denunciá-los no cartão do jogador. Podemos recusar um nome ou trocar por um nome aleatório se houver infração. Não reembolsamos gemas gastas em nomes que tivemos de trocar. A primeira escolha é grátis. Cada alteração seguinte custa 50 gemas. Após uma alteração paga, aguarde sete dias.</p>
            <p>Você pode enviar mensagens prontas e reações. Não há bate-papo livre. Só o nome fica visível para os outros entre os dados que você digita. O jogo online exige internet e usa os serviços online da Unity, por isso pode ficar indisponível.</p>
          </>
        ),
      },
      {
        id: "fair-play",
        title: "Jogo justo",
        body: (
          <>
            <p>Ao jogar, principalmente contra outras pessoas, respeite estas regras.</p>
            <ul>
              <li>Não use trapaças, programas que joguem por você nem ferramentas que alterem o jogo, sua memória, dados salvos ou tráfego de rede.</li>
              <li>Não use nem distribua versões modificadas do jogo.</li>
              <li>Não explore falhas para ganhar corridas, medalhas ou itens nem altere dados ou resultados das corridas.</li>
              <li>Não use contas de terceiros nem venda, compartilhe ou doe a sua.</li>
              <li>Não atrapalhe as salas ou o serviço online, não assedie outros jogadores nem tente acessar dados alheios.</li>
              <li>Não faça denúncias falsas sobre outros jogadores.</li>
              <li>Não faça engenharia reversa, descompile ou desmonte o jogo, salvo quando a lei permitir.</li>
              <li>Não obtenha compras sem pagar nem burle o sistema de compras.</li>
              <li>Não copie, venda, alugue ou redistribua o jogo ou seu conteúdo.</li>
            </ul>
            <p>Se violar essas regras, sua licença termina. Podemos retirar você do jogo online, suspender ou excluir sua conta, corrigir pontos da Liga ou remover registros que violem as regras.</p>
          </>
        ),
      },
      {
        id: "items",
        title: "Itens virtuais e compras",
        body: (
          <>
            <p>Jogar é grátis. Você ganha moedas nas corridas. Quando ganhar moedas, pode assistir a um anúncio curto para dobrar o prêmio daquela corrida. Anúncios nunca começam sozinhos. A loja vende pacotes de gemas e Moedas em dobro, que dobra as moedas de cada corrida. Com gemas, você compra peças de roupa e pacotes de moedas. A partir da versão 1.0.4, também pode comprar alguns veículos com gemas e ganhar gemas ao resgatar as três recompensas das missões diárias. Se faltarem moedas na Garagem ou no Guarda-roupa, você pode ganhar 80 por vídeo opcional até duas vezes ao dia. São até 20 ofertas de vídeo após corridas por dia. Moedas compram pilotos, veículos e algumas roupas. Não vendemos moedas diretamente por dinheiro. Nenhuma compra tem conteúdo aleatório.</p>
            <p>Moedas, gemas e o que você compra com elas são licenças de uso no jogo. Não têm valor monetário, não podem ser trocadas por dinheiro nem transferidas ou vendidas a outros jogadores. A loja que recebeu o pagamento, Apple ou Google, cuida da cobrança, do pagamento e do reembolso conforme seus termos. Peça reembolsos à <a href={LINKS.appleRefund}>Apple</a> ou ao <a href={LINKS.playRefund}>Google Play</a>. O jogo nunca vê seus dados de pagamento. As gemas compradas ficam salvas no aparelho e, se você salvar o progresso em uma conta, também no backup.</p>
            <p>Podemos mudar pistas, itens, equilíbrio e outros conteúdos nas atualizações para corrigir problemas ou manter as corridas justas.</p>
          </>
        ),
      },
      {
        id: "progress",
        title: "Seu progresso",
        body: (
          <>
            <p>O progresso individual fica no aparelho. Para salvá-lo em uma conta, use <strong>Ajustes › Serviços › Proteja sua conta</strong>. Sem isso, o progresso, as gemas e as compras feitas com elas ficam apenas no aparelho. É possível restaurar Moedas em dobro pela loja. Se você apagar o jogo ou seus dados ou perder o aparelho, o progresso local pode ser perdido sem possibilidade de recuperação. {SIGN_IN.username && "Se usar nome de usuário e senha, proteja sua senha e não a compartilhe. Não é possível redefinir uma senha esquecida. Se ela era a única forma de acesso, não podemos recuperar a conta. "}Seu perfil online, a lista de amigos e os resultados de corridas em salas ficam na conta até a exclusão.</p>
          </>
        ),
      },
      {
        id: "service",
        title: "Mudanças no jogo e no serviço online",
        body: (
          <>
            <p>Podemos atualizar o jogo e alterar, suspender ou encerrar funções online, por exemplo, se mudar um serviço do qual dependemos. Se decidirmos encerrar o jogo online definitivamente, avisaremos com antecedência no jogo ou neste site sempre que for razoavelmente possível. Jogar sozinho independe do serviço online.</p>
          </>
        ),
      },
      {
        id: "ending",
        title: "Exclusão da conta e fim destes termos",
        body: (
          <>
            <p>Você pode parar de jogar quando quiser. Para excluir a conta online, use <strong>Ajustes › Serviços › Excluir conta</strong> ou siga as <a href="/sledlings/delete-account?lang=pt">instruções de exclusão por e-mail</a>. Isso apaga também o backup do progresso na nuvem. As compras não são reembolsadas. Se você violar estes termos, sua licença termina e podemos suspender ou excluir sua conta online.</p>
          </>
        ),
      },
      {
        id: "liability",
        title: "Isenção de garantias e limites de responsabilidade",
        body: (
          <>
            <p>Trabalhamos para manter o jogo divertido e estável. Ele é fornecido no estado em que se encontra e conforme a disponibilidade. Não garantimos funcionamento sem interrupções ou erros em todos os aparelhos nem disponibilidade permanente de recursos que dependem de outros serviços, como partidas online, backup na nuvem e compras.</p>
            <p>Na medida permitida pela lei, não respondemos por prejuízos indiretos ou consequentes nem por progresso ou itens perdidos. Estes termos não limitam nem excluem a responsabilidade quando a lei proíbe isso, como em casos de dano intencional ou negligência grave.</p>
          </>
        ),
      },
      {
        id: "consumer",
        title: "Seus direitos como consumidor",
        body: (
          <>
            <p>Você mantém todos os direitos garantidos pelas leis obrigatórias de defesa do consumidor onde mora, por exemplo, na União Europeia, no Reino Unido ou na Turquia. Em caso de conflito, prevalece a lei e o restante dos termos continua em vigor.</p>
          </>
        ),
      },
      {
        id: "law",
        title: "Lei aplicável",
        body: (
          <>
            <p>Aplicam-se as leis da República da Turquia. Se você mora em outro país e é consumidor, as regras obrigatórias de defesa do consumidor desse país continuam valendo e talvez você possa recorrer aos tribunais de onde mora.</p>
            <p>Se houver algum problema, fale primeiro conosco. A maioria dos problemas pode ser resolvida rapidamente.</p>
          </>
        ),
      },
      {
        id: "changes",
        title: "Mudanças nestes termos",
        body: (
          <>
            <p>Podemos atualizar estes termos quando o jogo, as regras das lojas ou as leis mudarem. A data no topo da página identifica a versão atual e o início de sua vigência. Se discordar de uma mudança, você pode parar de jogar. Seus direitos como consumidor continuam garantidos.</p>
            <ul>
              <li><time dateTime="2026-12-20">20 de dezembro de 2026</time> — O jogo é para o público em geral e tem classificação 9+ na App Store. Menores de 13 anos precisam da permissão dos pais ou responsáveis.</li>
              <li><time dateTime="2026-12-17">17 de dezembro de 2026</time> — Na versão 1.0.4, podemos corrigir pontos da Liga e remover registros que violem as regras de jogo justo.</li>
              <li><time dateTime="2026-12-15">15 de dezembro de 2026</time> — Esclarecemos os vídeos opcionais, as missões diárias e as compras de veículos na versão 1.0.4.</li>
              <li><time dateTime="2026-12-03">3 de dezembro de 2026</time> — A versão 1.0.2 inclui compras, backup do progresso em conta, nomes personalizados, pacotes de moedas por gemas e o que a exclusão da conta remove.</li>
            </ul>
          </>
        ),
      },
      {
        id: "contact",
        title: "Contato",
        body: (
          <>
            <p>Para falar sobre estes termos, escreva para {mail}. Para informações sobre dados, consulte a <a href="/sledlings/privacy?lang=pt">política de privacidade</a>.</p>
          </>
        ),
      },
    ],
  },
};
