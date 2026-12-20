import type { ReactNode } from "react";
import { DATA_CONTROLLER } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";
import type { LegalCopy } from "../LegalDoc";

const mail = <a href={"mailto:" + CONTACT_EMAIL + "?subject=Sledlings%20privacy"}>{CONTACT_EMAIL}</a>;

export function germanPolicy(brazilNotice: ReactNode, effectiveDate: string): LegalCopy {
  return {
    metaTitle: "Datenschutzerklärung · Sledlings: Kart Rush",
    metaDescription: "Wie Sledlings: Kart Rush Spieldaten, Onlineprofile, Werbung, Käufe und Absturzberichte verarbeitet und wie du deine Einstellungen änderst.",
    title: "Datenschutzerklärung",
    meta: <>Sledlings: Kart Rush · <time dateTime={effectiveDate}>Gültig ab dem 20. Dezember 2026</time></>,
    intro: (
      <>
        Simple Ideas („wir“) veröffentlicht Sledlings: Kart Rush, ein Kart- und Schlittenrennspiel für iOS und
        Android. Hinter Simple Ideas steht Salih Salihoğlu, ein unabhängiger Entwickler in der Türkei. Hier erfährst
        du, wie das Spiel mit Daten umgeht.
      </>
    ),
    summaryLabel: "Das Wichtigste in Kürze",
    summary: [
      (
        <span key="transfers">
          <a href="#transfers">Wie Google Spieldaten verarbeitet. Hinweis für Brasilien</a>
        </span>
      ),
      "Du kannst ohne Konto allein spielen. Fortschritt, Einstellungen und Entscheidungen bleiben auf deinem Gerät.",
      "Zum Onlinespielen brauchst du keine Registrierung. Nach einer einmaligen Abfrage erstellt Unity ein anonymes Konto. Andere sehen deinen Namen, deine Figur, dein Fahrzeug und dein Kostüm. Du kannst den vorgeschlagenen Namen aus zwei Wörtern behalten oder selbst einen eingeben. Wir prüfen ihn vor dem Speichern. Mit einem eigenen Namen erscheinst du mit Punkten und Länderflagge in der Liga. Du kannst den Eintrag in den Einstellungen ausblenden. Bei Online-Rennen triffst du auch Fremde. Du kannst sie blockieren, stummschalten oder melden. Freitextnachrichten gibt es nicht.",
      "Du kannst deinen Fortschritt für einen Gerätewechsel freiwillig sichern. Auf iPhone und iPad geht das mit Apple, Google, Game Center oder einem eigenen Benutzernamen und Passwort, auf Android ab Version 1.0.2 mit Google Play Spiele, Google oder Benutzername und Passwort.",
      "Google Analytics for Firebase erhält Daten zum Spielverlauf. Wo gesetzlich vorgeschrieben, fragen wir zuerst. Andernorts ist die Übermittlung aktiv, bis du sie ausschaltest. Spieldaten dienen nie zur Auslieferung oder gezielten Auswahl von Werbung.",
      "Freiwillige Videos von Google AdMob können Rennmünzen verdoppeln oder ab Version 1.0.4 bei fehlenden Münzen helfen. Bevor Werbung auf iPhone oder iPad deine Werbe-ID nutzen kann, fragt Apple nach deiner Zustimmung zum Tracking.",
      "Nur soweit zulässig erhält Meta zur Messung unserer Facebook- und Instagram-Werbung Angaben zur Installation und auf iPhone und iPad auch zu Spielsitzungen.",
      "Unity erhält Absturzberichte. Ab iOS-Spielversion 1.0.4 erhält sie bei aktivierter Spieldatenfreigabe auch Google Firebase Crashlytics. Der Shop verkauft Edelsteinpakete und einen Münzverdoppler. Apple oder Google wickelt Zahlungen ab. Wir sehen keine Kartendaten.",
      (
        <span key="deletion">
          Unter <strong>Einstellungen › Dienste › Datenschutz verwalten</strong> kannst du deine Auswahl ändern. Unter
          <strong>Einstellungen › Dienste › Konto löschen</strong> oder per E-Mail kannst du <a
          href="/sledlings/delete-account?lang=de">dein Konto löschen</a>.
        </span>
      ),
    ],
    contentsLabel: "Auf dieser Seite",
    sections: [
      {
        id: "players",
        title: "Für wen das Spiel gedacht ist",
        body: (
          <>
            <p>
              Sledlings richtet sich an ein allgemeines Publikum. Im App Store ist es ab 9 Jahren eingestuft. Unter 13
              Jahren brauchst du zum Spielen die Erlaubnis eines Elternteils oder Erziehungsberechtigten. Wir lassen nur
              Werbung für ein allgemeines Publikum zu.
            </p>
            <p>
              Wo rechtlich vorgeschrieben, kann Apple dem Spiel über die erklärte Altersgruppe ab iOS 26.4 mitteilen, dass
              du unter 18 bist. Dann bleibt Tracking aus. Werbung ist unpersonalisiert, die Werbe-ID bleibt auch nach
              Zustimmung in Apples Dialog ungenutzt und Meta misst keine Kampagnen. Glaubst du als erziehungsberechtigte
              Person, dein Kind unter 13 habe uns personenbezogene Daten gegeben, schreibe an {mail}. Wir löschen sie.
            </p>
          </>
        ),
      },
      {
        id: "alone",
        title: "Allein spielen",
        body: (
          <>
            <p>
              Du kannst ohne Konto spielen. Fortschritt, Einstellungen und Datenschutzentscheidungen bleiben auf dem Gerät.
              Nach der ersten Onlinenutzung meldet dich das Spiel beim Start im Hintergrund an, damit Freunde deinen Status
              sehen, Geschenke ankommen und die Liga aktuell bleibt. Nur wenn du <a href="#account">deinen Fortschritt mit
              einem Konto sicherst</a>, wird dein Einzelspielerfortschritt online gesichert. Auch beim Alleinspielen gelten
              die unten beschriebenen jeweiligen Einstellungen für Spieldaten, freiwillige Werbevideos und Absturzberichte.
            </p>
          </>
        ),
      },
      {
        id: "online",
        title: "Online spielen",
        body: (
          <>
            <p>
              Beim ersten Aufruf von Online-Rennen, Freunde, einer Einladung oder der Liga sowie beim Einschalten von „In
              Ranglisten anzeigen“ erklärt das Spiel, dass es ein anonymes Konto anlegt und andere Namen, Figur und Fahrzeug
              sehen. Wenn du fortfährst, erstellt Unity Authentication dein Konto mit einer Spieler-ID, ohne E-Mail-Adresse
              oder Passwort. Bis zur Löschung meldet dich das Spiel automatisch im Hintergrund an. Unity speichert zum Konto
              die folgenden Daten.
            </p>
            <ul>
              <li>
                Deinen Namen bildet das Spiel aus zwei Wörtern einer festen Liste, etwa „Swift Otter“. Du kannst ihn behalten
                oder ein Wort aus 3 bis 12 Buchstaben von A bis Z eingeben. Vor dem Speichern lehnt der Namensdienst
                beleidigende Namen und solche ab, die eine Mitarbeit vortäuschen. Unity ergänzt Ziffern. Name und Ziffern
                bilden den Freundescode. Die Ziffern wechseln mit dem Namen. Die erste eigene Wahl ist kostenlos. Jede weitere
                kostet 50 Edelsteine. Nach einer bezahlten Änderung musst du sieben Tage warten.
              </li>
              <li>
                Der Namensdienst speichert den zuletzt genehmigten Namen, ob du schon selbst einen gewählt hast, wann du ihn
                wieder ändern darfst, den Beleg der letzten Änderung und ob wir den Namen zurückgesetzt haben. Nur du kannst
                diesen Eintrag über dein Konto lesen.
              </li>
              <li>
                In Unity Cloud Save können andere dein öffentliches Profil mit Spieler-ID, Namen, Figur, Fahrzeug und Kostüm
                lesen.
              </li>
              <li>
                Im selben öffentlichen Speicher liegen beim Profil die Ergebnisse deiner Raumrennen mit Reihenfolge, Zeiten
                und gehashten Spieler-IDs.
              </li>
              <li>
                Die Freundesliste enthält Anfragen und blockierte Spieler. Freunde sehen, ob du online, in einem Raum, im
                Rennen oder offline bist, deine gewählte Figur und bei für sie offenen Räumen den Code.
              </li>
              <li>
                Räume speichern die für das Rennen nötigen Angaben. Währenddessen tauschen die Teilnehmer über Unity-Server
                Renndaten wie ihre Positionen aus.
              </li>
              <li>
                Sobald du einen eigenen Namen gewählt hast, erscheinst du in der Liga. Alle sehen die besten 100 weltweit mit
                Namen, Figur, Ligapunkten, Welt- und Landesplatz sowie Flagge. Beim Eintritt lesen wir das Land einmal aus der
                Geräteeinstellung für die Region. Standort, SIM und IP-Adresse verwenden wir dafür nicht. Zur Punkteprüfung
                speichern wir die Anzahl deiner Rennen, die andere nicht sehen. Deaktiviere <strong>Einstellungen › Dienste ›
                In Ranglisten anzeigen</strong>, um deinen Eintrag zu entfernen. Das Konto speichert diese Wahl. Auch eine
                Kontolöschung entfernt den Eintrag.
              </li>
              <li>
                Das geöffnete Spiel prüft etwa einmal pro Minute, ob wir dir ein Geschenk geschickt haben. Damit es nur einmal
                ankommt, speichert der Geschenkdienst unter deiner unkenntlich gemachten Spieler-ID die letzte Abfrage,
                erhaltene Geschenke und eine zufällige ID des Spiels auf deinem Gerät. Diese Einträge bleiben nach der
                Kontolöschung bestehen.
              </li>
            </ul>
            <p>
              Unity sieht wie andere Onlinedienste die IP-Adresse deines Geräts und kann daraus den ungefähren Standort
              ableiten. Dein Einzelspielerfortschritt bleibt auf dem Gerät, sofern du ihn nicht <a href="#account">mit einem
              Konto sicherst</a>.
            </p>
            <p>
              Vor dem Onlinespielen fragt das Spiel eine kleine Datei dieser Website ab, um die Versionsfreigabe zu prüfen.
              Es sendet dabei keine Angaben zu dir oder deinem Konto. Die Website erhält wie üblich die IP-Adresse der
              Anfrage. Siehe <a href="/kvkk?lang=en">Datenschutzhinweis</a>.
            </p>
          </>
        ),
      },
      {
        id: "other-players",
        title: "Online-Rennen und andere Spieler",
        body: (
          <>
            <p>
              Online-Rennen verbindet dich mit gleichzeitig suchenden, möglicherweise unbekannten Personen. Sie sehen Namen,
              Figur, Fahrzeug und Kostüm und können dir Freundschaftsanfragen senden. In Freundesräumen fährst du mit
              Personen, die den Code oder eine Einladung haben. Der Gastgeber kann auch Teilnehmer aus Online-Rennen
              zulassen.
            </p>
            <p>
              Tippe im Rennen, im Raum, in der Freundesliste oder der Liste früherer Gegner auf jemanden, um ihn zu
              blockieren, stummzuschalten oder zu melden. Gastgeber können Teilnehmer entfernen. Eine Meldung fragt nach dem
              Grund, blockiert die Person sofort, schaltet sie stumm und öffnet in deiner Mail-App einen Entwurf mit ihrem
              Namen und Freundescode, beiden Spieler-IDs, Grund und App-Version. Gründe sind beleidigender Name,
              Belästigung, Betrug oder sonstiges Verhalten. Erst beim Absenden erhalten wir die Meldung und deine
              E-Mail-Adresse, die wir nur zur Bearbeitung nutzen.
            </p>
            <p>
              Verstößt der Name gegen die <a href="/sledlings/terms?lang=de#online">Namensregeln</a>, ersetzen wir ihn durch einen
              zufälligen Listennamen. Der Spieler erfährt es beim nächsten Start. Wir bemühen uns, innerhalb eines Tages zu
              reagieren.
            </p>
            <p>
              Es gibt nur vorgegebene Sätze und Emotes. Spieler können keinen freien Text austauschen. Nur der vor dem
              Speichern geprüfte Name ist selbst eingegeben und für andere sichtbar.
            </p>
          </>
        ),
      },
      {
        id: "account",
        title: "Fortschritt freiwillig mit einem Konto sichern",
        body: (
          <>
            <p>
              Unter <strong>Einstellungen › Dienste › Konto sichern</strong> kannst du mehrere Anmeldewege verbinden. Auf
              iPhone und iPad stehen Apple, Google, Game Center und Benutzername mit Passwort zur Verfügung, auf Android ab
              1.0.2 Google Play Spiele, Google und Benutzername mit Passwort. Alle Funktionen gehen auch ohne Verknüpfung.
              Bei Apple, Game Center und Google Play Spiele speichern wir die Anbieterkennung, damit du auf einem neuen
              Gerät wieder Zugang erhältst. Wir fragen Apple weder nach Namen noch E-Mail-Adresse und lesen keine
              Spieleprofile von Apple oder Google. Eine Anmeldung per E-Mail gibt es nicht.
            </p>
            <p>
              Du wählst einen Benutzernamen mit 3 bis 20 Zeichen und ein Passwort. Unity speichert den Benutzernamen beim
              Konto und prüft beim Anmelden das Passwort. Das Spiel speichert dein Passwort weder auf dem Gerät noch in
              eigenen Daten, Protokollen oder Analyseereignissen. Der Benutzername ist privat und vom Spielernamen getrennt.
              Vergessene Passwörter lassen sich nicht zurücksetzen. Deshalb empfiehlt das Spiel einen zweiten Zugang. Der
              Benutzername lässt sich nur zusammen mit dem Konto löschen.
            </p>
            <p>
              Bei Google fragen wir über OpenID nur die Identität ab. Name, E-Mail-Adresse, Bild und Kontakte werden weder
              angefordert noch übertragen. Google sendet ein signiertes Token mit deiner Kontokennung. Das Spiel leitet es
              an Unity weiter und speichert es nirgends. Unity hinterlegt die Kennung beim Konto für den Gerätewechsel.
            </p>
            <p>
              Unity Cloud Save sichert dann Medaillen, Zeiten, Münzen, Edelsteine, Besitz, Outfit, Aufgaben und
              Münzverdoppler. Es gibt pro Konto eine nur für dieses Konto lesbare Sicherung. Weichen Gerät und Sicherung
              voneinander ab, wählst du den Spielstand.
            </p>
          </>
        ),
      },
      {
        id: "analytics",
        title: "Spieldaten",
        body: (
          <>
            <p>
              Das Spiel übermittelt Spielereignisse an Googles Dienst Google Analytics for Firebase, damit wir das Spiel
              verstehen und verbessern. Sie dienen nie der Anzeige oder gezielten Auswahl von Werbung. Wir untersagen Google
              stets die Anzeigenpersonalisierung. Google-Signale und Remarketing sind in Analytics deaktiviert. Wenn du
              Werbung und Messung erlaubst, können wir damit auch eigene Kampagnen messen, etwa wie viele Spieler eine
              Anzeige erreicht hat. Siehe <a href="#choices">deine Auswahl</a>. Die Ereignisse enthalten weder Namen noch
              Freundes- oder Raumcodes, Spielerkonto-IDs oder eingegebenen Text. Wir erfassen Folgendes.
            </p>
            <ul>
              <li>Start, Ladezeit, Leistung und Warnungen vor knappem Arbeitsspeicher</li>
              <li>Tutorial und erste Schritte</li>
              <li>
                Begonnene und beendete Rennen mit Strecke, Rennart, Platz, Zeit, Figur, Fahrzeug, Überschlägen, Stürzen,
                Gegenständen und Spielfluss
              </li>
              <li>Fortschritt auf der Strecke und Meilensteine</li>
              <li>
                Eingelöste Tagesaufgaben, Münzen, Erlaubnis für die Erinnerung und ob du das Spiel darüber geöffnet hast
              </li>
              <li>Geänderte Einstellungen und geöffnete Seiten einschließlich Shop-Reiter</li>
              <li>
                Verdiente und ausgegebene Münzen und Edelsteine, fehlendes Guthaben und Kaufschritte wie Öffnen, Abschluss,
                Abbruch oder Fehler, ohne Zahlungsdaten
              </li>
              <li>Anprobierte, gekaufte und getragene Kostümteile</li>
              <li>
                Videoangebote, Wiedergabe und gemeldete Werbeeinnahmen mit Platzierung, Netzwerk, Betrag und Währung sowie
                Aktionen zum Onlinespielen, Sofortstart und Verlassen, Suchergebnisse und Gruppengröße
              </li>
              <li>
                Suchdauer, eröffnete und betretene Räume, Beitritt per Code, Einladung oder Freundesliste und
                Verbindungsstabilität
              </li>
              <li>
                Freundschaftsanfragen, neue Freunde, Einladungen, Blockierungen und Meldegrund, ohne betroffene Personen zu
                nennen
              </li>
              <li>Annahme eines eingegebenen Namens, ohne den Namen selbst</li>
              <li>Gewählter Sicherungsweg und Erfolg, ohne Kontodaten</li>
            </ul>
            <p>
              Ab Version 1.0.4 kann iOS nach dem zweiten abgeschlossenen Rennen oder in den Einstellungen um Erlaubnis für
              Mitteilungen bitten. Die Erinnerungsfunktion plant eine einzelne lokale Erinnerung. Für die Zustellung werden
              keine Daten übertragen.
            </p>
            <p>
              Google Analytics speichert dazu unter anderem deinen Fortschritt, ob du etwas gekauft oder dein Konto
              gesichert hast und wie du dein Telefon hältst.
            </p>
            <p>
              Analytics verwendet eine zufällige ID der App-Installation, auf iPhone und iPad zusätzlich die Anbieterkennung
              IDFV und auf Android bei erlaubter Kampagnenmessung auch die Werbe-ID. Google erfasst automatisch etwa erstes
              Öffnen, Sitzungen, Bildschirme, gesehene Werbung und Updates sowie App-Version, Gerätemodell, Betriebssystem,
              Sprache und ungefähren Standort mit Land, Region und Stadt. Google ermittelt ihn aus der IP-Adresse und
              speichert diese laut eigenen Angaben nicht. Wir haben die Speicherdauer für Spieldaten auf 14 Monate
              eingestellt.
            </p>
          </>
        ),
      },
      {
        id: "transfers",
        title: "Wo wir Daten verarbeiten",
        body: (
          <>
            <p>
              Unser Support sitzt in der Türkei. Unity betreibt Mehrspielerfunktionen, Kontosicherung und Diagnose. Google
              betreibt Analytics, iOS-Absturzberichte und Werbung. Apple und Google betreiben die Stores. Meta misst
              Kampagnen, wo aktiviert. Vercel hostet diese Website. Daten können in den USA und anderen Ländern verarbeitet
              werden. Informationen zu Zielländern und Übermittlungsregelungen sowie Kopien der geltenden Garantien erhältst
              du unter {mail}.
            </p>
            {brazilNotice}
          </>
        ),
      },
      {
        id: "ads",
        title: "Werbung",
        body: (
          <>
            <p>
              Google AdMob zeigt ausschließlich freiwillige Videos. Es gibt keine Banner oder automatisch startende Werbung.
              Nach Rennen mit Münzgewinn, auch online und in Räumen, kannst du auf dem Ergebnisbildschirm ein kurzes Video
              ansehen. Schaust du es zu Ende, verdoppeln sich die Münzen dieses Rennens. Bei Abbruch bleibt der Gewinn
              gleich.
            </p>
            <p>
              Ab 1.0.4 kannst du bei fehlenden Münzen für einen Kauf in Garage oder Garderobe bis zu zweimal täglich 80
              Münzen pro Video erhalten. Das Rennangebot ist auf 20 Videos täglich begrenzt. Du kannst auch einfach
              weiterfahren.
            </p>
            <p>
              Für Anzeige und Messung erhält AdMob IP-Adresse und daraus den ungefähren Standort, technische Geräte- und
              App-Daten, deine Interaktionen mit der Anzeige und bei Erlaubnis die Werbe-ID. Nur wenn du zustimmst, wird
              Werbung personalisiert. Siehe <a href="#choices">deine Auswahl</a>. Auch sonst nutzt Google Daten für
              Auslieferung, Zählung und Betrugsschutz. Wir erlauben nur Werbung für ein allgemeines Publikum. Für Google
              gelten eigene Bedingungen. Lies, <a href="https://policies.google.com/technologies/ads">wie Google Daten für
              Werbung nutzt</a>.
            </p>
            <p>
              Auf iPhone und iPad wird die Werbe-ID (IDFA) nur verwendet, wenn du in Apples Tracking-Abfrage zustimmst. Sie
              erscheint beim ersten Öffnen ohne eigenen Vorschaltdialog des Spiels. Ist Googles Formular erforderlich, folgt
              Apples Abfrage nur nach Zustimmung zur personalisierten Werbung. In Brasilien entfällt sie, da das Spiel dort
              nicht trackt. Video und Belohnung sind von der Antwort unabhängig.
            </p>
          </>
        ),
      },
      {
        id: "meta",
        title: "Messung unserer Werbung auf Facebook und Instagram",
        body: (
          <>
            <p>
              Wir bewerben das Spiel auf Facebook und Instagram. Metas Software meldet dafür die Installation auf Android
              und iOS. Auf iPhone und iPad kann Meta auch Start, Dauer und Unterbrechungen der Nutzung erhalten. Meta misst
              damit unsere Werbung und kann bei Erlaubnis die Werbe-ID erhalten, auf iPhone und iPad nur bei Zustimmung in
              Apples Tracking-Abfrage. Apple kann Installationen zusammengefasst ohne diese Kennung zählen.
            </p>
            <p>
              Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz läuft Meta nur, wenn deine
              Antwort im Google-Formular dies erlaubt. Fragt das Spiel selbst, musst du Werbung und Messung erlauben. In
              Brasilien bleibt die Meta-Messung ab Version 1.0.4 aus. In anderen Regionen mit standardmäßig aktiver Messung
              fordern wir „Limited Data Use“ an. Meta wendet diese Einschränkung an, wo unterstützt. Lehnst du auf iPhone
              oder iPad Apples Tracking-Anfrage ab oder deaktivierst Tracking später, erhält Meta zur zusammengefassten
              Kampagnenmessung weiterhin Installations- und Sitzungsdaten mit „Limited Data Use“ und ohne Werbe-ID.
            </p>
            <p>
              Widerrufst du die Erlaubnis zur Messung, stoppt das Spiel neue Meta-Aufzeichnungen und fordert keine
              Übertragungen mehr an. Bereits geplante oder begonnene Sendungen können noch während der Erlaubnis erfasste
              Daten übertragen. Übrige Daten bleiben solange auf dem Telefon. Beim nächsten Öffnen startet die Meta-Software
              ohne Erlaubnis nicht. Für Meta gelten eigene Bedingungen. Siehe <a
              href="https://www.facebook.com/privacy/policy/">Metas Datenschutzrichtlinie</a>.
            </p>
          </>
        ),
      },
      {
        id: "choices",
        title: "Deine Auswahl",
        body: (
          <>
            <ul>
              <li>
                Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz erscheint beim Öffnen das
                erforderliche Google-Einwilligungsformular. Deine Antworten bestimmen die Freigabe von Spieldaten,
                personalisierter Werbung, Werbemessung und Meta. Vor der Antwort startet davon nichts.
              </li>
              <li>
                Auf Android fragt das Spiel in der Türkei und China sowie in den oben genannten Regionen ohne Google-Formular
                selbst. Ab 1.0.2 prüft es die Geräteregion und statt des Google-Play-Lands das Land der SIM-Karte, ohne SIM
                das des Mobilfunknetzes. Das Land bleibt für diese Prüfung auf dem Gerät. Ist eine Angabe unbekannt, etwa auf
                einem WLAN-Tablet, fragt das Spiel ebenfalls. Beide Kästchen sind anfangs leer. Die jeweiligen Funktionen
                starten erst nach Zustimmung. Deine Auswahl bleibt gespeichert.
              </li>
              <li>
                Auf iPhone und iPad entfallen ab 1.0.4 die zwei separaten Abfragen des Spiels beim Start. Wo kein
                Google-Formular erforderlich ist, ist die Spieldatenfreigabe vorbehaltlich regionaler Einschränkungen und
                früherer Entscheidungen standardmäßig aktiv. Du kannst sie in den Einstellungen ändern. Apples
                Tracking-Abfrage ist davon unabhängig.
              </li>
              <li>
                Erkennt Version 1.0.4 Brasilien an der Geräteregion oder dem Apple Store, fordert sie unpersonalisierte
                Werbung an und deaktiviert Meta-Messung und Apples Tracking-Abfrage. Auf Android zählt auch das Telefonland.
                Spieldaten sind standardmäßig aktiv, sofern keine strengere Auswahl gilt. Du kannst sie abschalten.
              </li>
              <li>
                Sonst ist die Spieldatenfreigabe standardmäßig aktiv. Soweit zulässig gilt das auch für
                Anzeigenpersonalisierung und Kampagnenmessung. Auf iPhone und iPad braucht personalisierte Werbung Apples
                Tracking-Freigabe. Die eingeschränkte Messung ohne Werbe-ID ist oben beschrieben. Altersbeschränkungen haben
                Vorrang. Bei einer Meldung unter 18 oder einer fehlgeschlagenen Pflichtprüfung deaktiviert das Spiel
                Personalisierung und Meta-Messung.
              </li>
            </ul>
            <p>
              Jederzeit öffnet <strong>Einstellungen › Dienste › Datenschutz verwalten</strong> das Google-Formular oder die
              Spieleinstellungen. Auf iPhone und iPad führt <strong>Einstellungen › Dienste ›
              Tracking-Einstellungen</strong> zum Tracking-Schalter in iOS. Beim Abschalten der Spieldaten endet die
              Erfassung sofort. Die lokalen Analysedaten werden mit einer neuen App-Instanz-ID zurückgesetzt.
            </p>
          </>
        ),
      },
      {
        id: "crashes",
        title: "Absturzberichte und technische Daten",
        body: (
          <>
            <p>
              Zur Fehlerbehebung erhält Unity Diagnostics für 90 Tage Absturz- und Fehlerberichte mit Installations-ID ohne
              Kontoverknüpfung. Beim Start der Onlinedienste kann Unity auch technische Betriebsdaten erhalten. Dafür gibt
              es keinen Schalter im Spiel. Deine Datenschutzauswahl erfasst sie nicht. Unitys Kaufdienst kann auch
              technische Angaben zu Kauffehlern zur Diagnose senden.
            </p>
            <p>
              Ab Spielversion 1.0.4 auf iOS kann bei aktiver Spieldatenfreigabe auch Google Firebase Crashlytics
              Absturzdaten erhalten, gegebenenfalls beim nächsten Start. Google verarbeitet für uns Stacktraces, Geräte- und
              App-Details sowie Installationskennungen zur Fehlersuche. Bei aktivem Analytics können Aktionen kurz vor dem
              Absturz enthalten sein. Wir ergänzen keine Spielerkonto-ID. Google beginnt nach 90 Tagen mit dem Löschen.
              Deaktivierst du die Freigabe, endet die automatische Crashlytics-Erfassung beim nächsten Start. Die
              Unity-Berichte bleiben davon unabhängig.
            </p>
          </>
        ),
      },
      {
        id: "purchases",
        title: "Käufe",
        body: (
          <>
            <p>
              Im Shop gibt es drei Edelsteinpakete und einen Münzverdoppler. Für Edelsteine erhältst du Kostümteile,
              Münzpakete und ab 1.0.4 bestimmte Fahrzeuge. Kein Kauf hat zufälligen Inhalt. Apple oder Google wickelt
              Zahlung, Kartendaten und Beleg ab. Wir erhalten keine Kartendaten. Das Spiel erhält das Kaufergebnis und
              speichert je Lieferung eine nicht umkehrbare Kennung gegen doppelte Gutschriften. Guthaben und Käufe bleiben
              zur Wiederherstellung im lokalen Spielstand und bei Kontosicherung auch in der Cloud. Bei Zustimmung zu
              Spieldaten erfasst Google Analytics for Firebase Produkt, Preis und Währung. Dieselben Regeln erlauben
              gegebenenfalls die Messung eigener Kampagnen. Käufe lassen sich unter <strong>Einstellungen › Dienste</strong>
              und im Shop wiederherstellen.
            </p>
          </>
        ),
      },
      {
        id: "others",
        title: "Wer noch Daten verarbeitet",
        body: (
          <>
            <ul>
              <li>
                Unity Technologies betreibt als unser Auftragsverarbeiter Unity Diagnostics und die Onlinefunktionen mit
                Spielerkonto, Freunden, Räumen, Cloud Save, Namensprüfung, Liga, Geschenkdienst, Benutzernamen- und
                Passwortprüfung und Fortschrittssicherung verknüpfter Konten. Siehe <a
                href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unitys Datenschutzhinweise für
                Spieler</a>.
              </li>
              <li>
                Google verarbeitet in unserem Auftrag Daten für Google Analytics for Firebase und Crashlytics auf iOS. Für
                AdMob zur Werbeauslieferung, das Einwilligungsformular und Google Ads zur Kampagnenmessung gelten Googles
                eigene Bedingungen. Google betreibt auch die Anmeldung mit Google, Google Play und ab 1.0.2 auf Android die
                Anmeldung mit Google Play Spiele und Zahlungen über Google Play. Siehe <a
                href="https://policies.google.com/privacy">Googles Datenschutzerklärung</a> und <a
                href="https://policies.google.com/technologies/partner-sites">Googles Umgang mit Informationen aus Apps, die
                Google-Dienste nutzen</a>.
              </li>
              <li>
                Meta Platforms misst unsere Werbung auf Facebook und Instagram nach eigenen Bedingungen. Siehe <a
                href="https://www.facebook.com/privacy/policy/">Metas Datenschutzrichtlinie</a>.
              </li>
              <li>
                Apple betreibt den App Store samt Zahlungen, die Anmeldung mit Apple, Game Center, die Tracking-Abfrage und
                die eigene Installationsmessung. Siehe <a href="https://www.apple.com/legal/privacy/">Apples
                Datenschutzrichtlinie</a>.
              </li>
            </ul>
            <p>Für jeden Anbieter gilt seine eigene Datenschutzerklärung.</p>
            <h3>Eigene Datennutzung durch Unity</h3>
            <p>
              Die Diensteinstellungen erlauben Unity erforderliche und empfohlene technische Daten wie Sitzungsdetails und
              Engine-Leistung. Unity kann zusammengefasste Daten gemäß eigener Richtlinie zur Verbesserung seiner Dienste
              nutzen.
            </p>
            <p>
              Das Spiel verweigert die Einwilligung für Unity Analytics und Unity Ads. Unity-Onlinedienste und Unity
              Diagnostics arbeiten unabhängig davon.
            </p>
          </>
        ),
      },
      {
        id: "deleting",
        title: "Speicherung und Löschung",
        body: (
          <>
            <ul>
              <li>
                Online-Daten wie öffentliches Profil, Raumrennergebnisse, Eintrag beim Namensdienst und Cloud-Sicherung
                bleiben für die Dauer deines Spielerkontos erhalten.
              </li>
              <li>
                Dein Liga-Eintrag bleibt, bis du <strong>Einstellungen › Dienste › In Ranglisten anzeigen</strong>
                deaktivierst oder dein Konto löschst.
              </li>
              <li>
                Die Einträge des Geschenkdienstes unter deiner unkenntlich gemachten Spieler-ID bleiben nach Kontolöschung
                erhalten.
              </li>
              <li>Die Aufbewahrungszeit in Analytics beträgt 14 Monate.</li>
              <li>
                Unity speichert Absturzberichte 90 Tage. Ab Spielversion 1.0.4 auf iOS beginnt Google nach 90 Tagen mit dem
                Löschen der Crashlytics-Daten.
              </li>
              <li>
                Nach Abschalten der Spieldaten oder Kontolöschung bewahrt das Spiel die App-Instanz-ID bis zu 90 Tage
                ausschließlich auf deinem Gerät auf, damit du noch eine Löschung beantragen kannst.
              </li>
              <li>Lokal gespeicherter Fortschritt bleibt auf dem Gerät.</li>
            </ul>
            <p>
              Wähle <strong>Einstellungen › Dienste › Konto löschen</strong> oder schreibe uns eine E-Mail. Damit werden
              Spielerkonto, öffentliches Profil samt Namen, Namensdiensteintrag, beim Profil gespeicherte Rennergebnisse,
              Liga-Eintrag, Freundesliste samt Anfragen und Blockierungen, Cloud-Sicherung und verknüpfte Zugänge über
              Apple, Google, Game Center, Google Play Spiele oder Benutzername und Passwort gelöscht. Bei Anmeldung mit
              Apple bittet das Spiel Apple auch um Widerruf des Kontozugriffs. Gelingt das nicht, zeigt es dir den Weg über
              die iOS-Einstellungen. Lokaler Fortschritt bleibt bis zur Deinstallation erhalten. Käufe werden durch die
              Kontolöschung nicht erstattet. Siehe <a href="/sledlings/delete-account?lang=de">Anleitung zur Kontolöschung</a>.
            </p>
            <p>
              Die Kontolöschung deaktiviert auch die Spieldaten auf diesem Gerät und setzt ihre Kennung zurück. Unabhängig
              vom Aufenthaltsort bleiben sie aus, bis du sie unter <strong>Einstellungen › Dienste › Datenschutz
              verwalten</strong> wieder aktivierst oder im Google-Formular deine Antwort von Nein auf Ja änderst. Bloßes
              Öffnen ohne Änderung aktiviert nichts. Deine Auswahl für Werbung und Meta bleibt erhalten.
            </p>
            <p>
              Bereits an Google übermittelte Spieldaten sind weder mit Namen noch Konto verknüpft. Nur über die
              App-Instanz-ID können wir sie finden. <strong>Einstellungen › Dienste › Löschung meiner Spieldaten
              anfordern</strong> öffnet eine E-Mail mit den benötigten Kennungen. Sende sie ab. Wir beantragen bei Google
              die Löschung und bestätigen den Antrag. Google schließt die Löschung in etwa zwei Monaten ab. Das funktioniert
              auch bis zu 90 Tage nach Abschalten der Spieldaten oder Kontolöschung.
            </p>
          </>
        ),
      },
      {
        id: "purposes",
        title: "Warum wir Daten nutzen",
        body: (
          <>
            <p>
              Konto-, Raum- und Kaufdaten dienen der vertraglich vereinbarten Bereitstellung gewünschter Leistungen. Online
              ist eine Spielerkennung erforderlich. Allein kannst du ohne Konto spielen. Spielerschutz, Support und
              Fehlerbehebung einschließlich Unity-Diagnose beruhen auf berechtigten Interessen. Wir bearbeiten Anfragen und
              führen Aufzeichnungen, soweit gesetzlich vorgeschrieben.
            </p>
            <p>
              Wenn wir für Spieldaten, iOS-Crashlytics, personalisierte Werbung oder Kampagnenmessung um Erlaubnis bitten,
              ist deine Einwilligung die Grundlage. Soweit zulässig stützen wir uns auf berechtigte Interessen, die
              Spielleistung zu verstehen und das Spiel durch freiwillige Werbung zu finanzieren. Du kannst jederzeit
              Änderungen vornehmen. Ein Widerruf berührt die Rechtmäßigkeit der vorherigen Verarbeitung nicht.
            </p>
            <p>
              Ab iOS 26.4 fragt das Spiel nur auf Anforderung von Apple eine Altersgruppe ab. Auf Android kann Google Play
              einen Altershinweis liefern. Das Spiel nutzt ihn lokal zur Einschränkung von Werbung für unter 18-Jährige. Es
              speichert die Altersgruppe nicht und nimmt sie nicht in Spielanalysen auf. Wir treffen keine ausschließlich
              automatisierten Entscheidungen mit rechtlichen oder ähnlich erheblichen Folgen.
            </p>
          </>
        ),
      },
      {
        id: "rights",
        title: "Deine Rechte",
        body: (
          <>
            <p>
              Je nach Wohnort, etwa in der EU, im Vereinigten Königreich oder in der Türkei (KVKK), kannst du Rechte auf
              Auskunft, Berichtigung, Löschung, Datenübertragbarkeit, Einschränkung und Widerspruch haben. Schreibe dafür an
              {mail}. Du kannst dich auch bei deiner Datenschutzbehörde beschweren. Verantwortlicher ist {DATA_CONTROLLER}.
            </p>
          </>
        ),
      },
      {
        id: "contact",
        title: "Kontakt",
        body: (
          <>
            <p>
              Fragen zur Datenschutzerklärung kannst du an {mail} schicken. Wir nutzen Nachricht und Adresse nur zur
              Beantwortung. Der <a href="/kvkk?lang=en#processing">Datenschutzhinweis (KVKK)</a> erläutert den Umgang mit
              Support-E-Mails.
            </p>
          </>
        ),
      },
      {
        id: "changes",
        title: "Änderungen",
        body: (
          <>
            <p>
              Bevor sich die Datennutzung des Spiels ändert, aktualisieren wir diese Seite und ihr Gültigkeitsdatum.
            </p>
            <ul>
              <li>
                <time dateTime="2026-12-20">20. Dezember 2026</time> — Sledlings richtet sich an ein allgemeines Publikum und
                ist im App Store ab 9 Jahren eingestuft. Wir erläuterten Apples Altershinweis unter 18, den Zeitpunkt der
                Tracking-Abfrage in 1.0.4 und die Übermittlung an Meta bei Ablehnung des Trackings.
              </li>
              <li>
                <time dateTime="2026-12-17">17. Dezember 2026</time> — Ergänzungen zu Liga, Geschenken, für Freunde sichtbaren
                Daten, Tagesaufgaben und Erinnerung in 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-15">15. Dezember 2026</time> — Erläuterungen zu Googles Verarbeitung von Spieldaten,
                freiwilligen Videos und iOS-Absturzberichten in 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-03">3. Dezember 2026</time> — Version 1.0.2 brachte Shop-Käufe, Kontosicherung und
                eigene Namen. Wir erläuterten Spieldaten, die Folgen der Kontolöschung und die Entscheidung über Spieldaten-
                und Werbeabfragen auf Android.
              </li>
            </ul>
          </>
        ),
      },
    ],
  };
}
