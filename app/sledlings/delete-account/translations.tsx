import type { LegalCopy } from "../LegalDoc";
import { CONTACT_EMAIL } from "@/lib/site";
import { SIGN_IN } from "@/lib/sledlings-signin";
import styles from "../sledlings.module.css";

export const UPDATED = "2026-12-17";
const subject = { de: "Mein Sledlings-Konto löschen", es: "Eliminar mi cuenta de Sledlings", pt: "Excluir minha conta do Sledlings" };
const mail = (lang: keyof typeof subject) => (
  <a href={"mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject[lang])}>{CONTACT_EMAIL}</a>
);

function ways(apple: string, play: string, password: string) {
  return [apple, SIGN_IN.google && "Google", SIGN_IN.gameCenter && "Game Center", play, SIGN_IN.username && password]
    .filter(Boolean).join(", ");
}
const methods = {
  de: ways("Mit Apple anmelden", "Google Play Spiele", "Benutzername und Passwort"),
  es: ways("Iniciar sesión con Apple", "Google Play Juegos", "nombre de usuario y contraseña"),
  pt: ways("Iniciar sessão com a Apple", "Google Play Games", "nome de usuário e senha"),
};

export const translations: Record<"de" | "es" | "pt", LegalCopy> = {
  de: {
    metaTitle: "Konto löschen · Sledlings: Kart Rush",
    metaDescription: "So löschst du dein Sledlings-Konto und die zugehörigen Daten im Spiel oder per E-Mail und beantragst die Löschung deiner Spieldaten.",
    title: "Konto löschen",
    meta: <>Sledlings: Kart Rush · Simple Ideas · <time dateTime={UPDATED}>Zuletzt aktualisiert am 17. Dezember 2026</time></>,
    intro: <>Hier erfährst du, wie du dein Spielerkonto für Sledlings: Kart Rush von Simple Ideas und die zugehörigen Daten im Spiel oder per E-Mail löschst.</>,
    summaryLabel: "Das Wichtigste in Kürze",
    summary: [
      <span key="0">Im Spiel wählst du <strong>Einstellungen › Dienste › Konto löschen</strong>.</span>,
      <span key="1">Schreibe alternativ an {mail("de")} und nenne deinen Spielernamen und Freundescode.</span>,
      <span key="2">Gelöscht werden Konto, öffentliches Profil mit Name und Rennergebnissen in Räumen, Ligaeintrag, Eintrag im Namensdienst, Freundesliste samt Anfragen und Sperren, Cloud-Sicherung und verknüpfte Anmeldemethoden ({methods.de}). Die Übermittlung von Spieldaten wird auf dem Gerät deaktiviert, bis du sie wieder einschaltest. Der lokale Einzelspielerfortschritt bleibt.</span>,
      <span key="3">Für bereits an Google Analytics gesendete Daten wählst du <strong>Löschung meiner Spieldaten anfordern</strong>. Das geht auch nach der Kontolöschung.</span>,
    ],
    contentsLabel: "Auf dieser Seite",
    sections: [
      {
        id: "in-game",
        title: "Konto im Spiel löschen",
        body: (
          <>
            <ol className={styles.steps}>
              <li>Öffne Sledlings: Kart Rush und gehe zu <strong>Einstellungen › Dienste</strong>.</li>
              <li>Tippe auf <strong>Konto löschen</strong>.</li>
              <li>Bestätige die Frage „Online-Konto löschen?“ mit <strong>Konto löschen</strong>.</li>
              <li>Nutzt du „Mit Apple anmelden“, bittet Apple dich um Bestätigung mit deinem Apple Account. Damit beantragt das Spiel bei Apple den Widerruf des Zugriffs. Schlägt das fehl, wird das Konto trotzdem gelöscht. Das Spiel erklärt, wie du es in den iOS-Einstellungen unter „Mit Apple anmelden“ entfernst.</li>
              <li>Zum Abschluss erscheint „Online-Konto gelöscht. Dein lokaler Spielstand bleibt erhalten.“.</li>
            </ol>
            <p>Ist der Namensdienst nicht erreichbar, wird nichts gelöscht. Das Spiel bittet dich um einen neuen Versuch, der meist funktioniert.</p>
            <p>Im selben Fenster kannst du über <strong>Löschung meiner Spieldaten anfordern</strong> bereits übermittelte Daten löschen lassen. Siehe <a href="#play-data">Löschung von Spieldaten</a>.</p>
            <p>Warst du noch nie online, etwa über <strong>Online-Rennen</strong>, <strong>Freunde</strong>, die <strong>Liga</strong> oder <strong>In Ranglisten anzeigen</strong>, gibt es kein Spielerkonto zum Löschen.</p>
          </>
        ),
      },
      {
        id: "email",
        title: "Konto per E-Mail löschen",
        body: (
          <>
            <p>Schreibe an {mail("de")} mit dem Betreff „{subject.de}“. Nenne deinen Namen und Freundescode aus dem Spiel. Ohne diese Angaben können wir dein anonymes Konto möglicherweise nicht zuordnen.</p>
            <p>Wir löschen das Konto innerhalb von 30 Tagen nach deiner E-Mail und bestätigen die Löschung per Antwort. Weitere personenbezogene Angaben brauchen wir nicht.</p>
          </>
        ),
      },
      {
        id: "play-data",
        title: "Spieldaten löschen lassen",
        body: (
          <>
            <p>Spieldaten sind Analysedaten, die das Spiel an Google Analytics for Firebase sendet. Siehe <a href="/sledlings/privacy?lang=de#analytics">Datenschutzerklärung</a>. Sie sind weder mit deinem Namen noch mit deinem Spielerkonto verknüpft. Wir brauchen die App-Instanz-ID auf deinem Gerät, um sie zu finden.</p>
            <ol className={styles.steps}>
              <li>Öffne <strong>Einstellungen › Dienste › Löschung meiner Spieldaten anfordern</strong>.</li>
              <li>Das Spiel öffnet eine E-Mail an uns mit dem Betreff „Sledlings-Spieldaten löschen“. Sie enthält die App-Instanz-ID und keine weiteren Angaben zu dir. Sende sie ab.</li>
              <li>Innerhalb von 30 Tagen nach deiner Nachricht beantragen wir bei Google die Löschung der Daten zu dieser ID und antworten dir. Google schließt die Löschung in etwa zwei Monaten ab.</li>
            </ol>
            <p>Das geht bei aktiver Datenübermittlung und noch bis zu 90 Tage nach dem Ausschalten oder der Kontolöschung. So lange bleibt die ID ausschließlich auf deinem Gerät gespeichert. Tippe nach dem Versand daneben auf <strong>Gesendet</strong>, um sie zu entfernen. Ohne Löschantrag speichert Google die Daten 14 Monate.</p>
          </>
        ),
      },
      {
        id: "what",
        title: "Was gelöscht wird und was bleibt",
        body: (
          <>
            <h3>Mit dem Konto gelöscht</h3>
            <ul>
              <li>Dein Unity-Spielerkonto mit Namen und Freundescode</li>
              <li>Der Eintrag im Namensdienst</li>
              <li>Dein öffentliches Profil mit Namen, Figur, Fahrzeug und Kostüm sowie Rennergebnisse in Räumen</li>
              <li>Dein Ligaeintrag mit Namen, Figur, Punkten und Land</li>
              <li>Deine Freundesliste einschließlich Anfragen und blockierter Spieler</li>
              <li>Die Cloud-Sicherung, falls du deinen Fortschritt mit einem Konto gesichert hast</li>
              <li>Verknüpfte Anmeldemethoden ({methods.de}). Bei „Mit Apple anmelden“ beantragt das Spiel auch den Widerruf des Zugriffs auf deinen Apple Account.</li>
              <li>Die Spieldaten auf dem Gerät. Das Spiel deaktiviert die Übermittlung und setzt die ID zurück. Die Übermittlung bleibt überall auf diesem Gerät aus, bis du sie über <strong>Einstellungen › Dienste › Datenschutz verwalten</strong> einschaltest oder im Google-Einwilligungsformular, wo es verwendet wird, die Antwort für Spieldaten von Nein auf Ja änderst. Öffnen ohne Änderung reicht nicht.</li>
            </ul>
            <h3>Bleibt nach der Kontolöschung erhalten</h3>
            <ul>
              <li>Bereits bei Google Analytics eingegangene Spieldaten. Google speichert sie 14 Monate, sofern du nicht <a href="#play-data">die Löschung beantragst</a>.</li>
              <li>Deine Einstellungen für Werbung und Werbemessung auf dem Gerät. Ändere sie unter <strong>Einstellungen › Dienste › Datenschutz verwalten</strong>. Die dafür von Google AdMob und Meta empfangenen Daten sind nicht mit deinem Konto verknüpft. Für die Speicherung gelten deren Richtlinien.</li>
              <li>Dein Einzelspielerfortschritt auf dem Gerät. Er verschwindet, wenn du das Spiel löschst.</li>
              <li>Deine Käufe. Es gibt keine Erstattung. Der Münzverdoppler bleibt mit deinem Apple- oder Google-Konto im Store verbunden.</li>
              <li>Die Einträge des Geschenkediensts unter einer unkenntlich gemachten Spieler-ID mit letzter Geschenkabfrage, erhaltenen Geschenken und einer zufälligen ID für das Spiel auf diesem Gerät.</li>
              <li>Unity speichert Absturzberichte 90 Tage. Bei iOS-Berichten ab Version 1.0.4 beginnt Google nach 90 Tagen mit der Löschung der Crashlytics-Daten.</li>
              <li>E-Mails, die du mit uns austauschst, einschließlich Meldungen über andere Spieler. Siehe <a href="/kvkk?lang=en#processing">Datenschutzhinweis (KVKK)</a>.</li>
            </ul>
            <p>Ein gelöschtes Konto kann nicht wiederhergestellt werden.</p>
          </>
        ),
      },
      {
        id: "more",
        title: "Mehr zu deinen Daten",
        body: (
          <>
            <p>Unsere <a href="/sledlings/privacy?lang=de">Datenschutzerklärung</a> beschreibt die Datenverarbeitung und deine Rechte. Fragen beantwortet {mail("de")}.</p>
          </>
        ),
      },
    ],
  },
  es: {
    metaTitle: "Eliminar tu cuenta · Sledlings: Kart Rush",
    metaDescription: "Cómo eliminar tu cuenta de Sledlings y sus datos en el juego o por correo, solicitar que se borren tus datos de juego y saber qué se conserva.",
    title: "Eliminar tu cuenta",
    meta: <>Sledlings: Kart Rush · Simple Ideas · <time dateTime={UPDATED}>Última actualización el 17 de diciembre de 2026</time></>,
    intro: <>Aquí te explicamos cómo eliminar tu cuenta de jugador y los datos asociados en Sledlings: Kart Rush, publicado por Simple Ideas. Puedes hacerlo en el juego o por correo electrónico.</>,
    summaryLabel: "En resumen",
    summary: [
      <span key="0">En el juego, ve a <strong>Ajustes › Servicios › Eliminar cuenta</strong>.</span>,
      <span key="1">Por correo, escribe a {mail("es")} con tu nombre y código de amistad del juego.</span>,
      <span key="2">Se eliminan tu cuenta, perfil público con nombre y resultados en salas, registro de la Liga, registro del servicio de nombres, lista de amigos con solicitudes y bloqueos, respaldo en la nube y métodos de acceso vinculados ({methods.es}). Se desactiva el envío de datos de juego en el dispositivo hasta que lo vuelvas a activar. Conservas tu progreso individual local.</span>,
      <span key="3">Para borrar los datos que ya recibió Google Analytics, usa <strong>Solicitar que borren mis datos de juego</strong>. Puedes hacerlo incluso después de eliminar la cuenta.</span>,
    ],
    contentsLabel: "En esta página",
    sections: [
      {
        id: "in-game",
        title: "Eliminar tu cuenta en el juego",
        body: (
          <>
            <ol className={styles.steps}>
              <li>Abre Sledlings: Kart Rush y ve a <strong>Ajustes › Servicios</strong>.</li>
              <li>Toca <strong>Eliminar cuenta</strong>.</li>
              <li>Cuando veas «¿Eliminar cuenta en línea?», toca <strong>Eliminar cuenta</strong> para confirmar.</li>
              <li>Si usas Iniciar sesión con Apple, Apple te pide confirmar con tu cuenta de Apple. El juego usa esa confirmación para pedirle a Apple que revoque el acceso. Si falla, se elimina la cuenta de todos modos y el juego te explica cómo quitarlo de Iniciar sesión con Apple en la configuración de iOS.</li>
              <li>Al terminar verás «Cuenta en línea eliminada. Tu progreso sigue en este dispositivo.».</li>
            </ol>
            <p>Si el juego no puede comunicarse con el servicio de nombres, no elimina nada y te pide que vuelvas a intentarlo. El segundo intento suele funcionar.</p>
            <p>La misma ventana ofrece <strong>Solicitar que borren mis datos de juego</strong> para borrar lo que Google Analytics ya recibió. Consulta los <a href="#play-data">pasos para borrar datos de juego</a>.</p>
            <p>Si nunca te conectaste mediante <strong>Carrera en línea</strong>, <strong>Amigos</strong>, la <strong>Liga</strong> o <strong>Mostrarme en la clasificación</strong>, no tienes una cuenta de jugador que eliminar.</p>
          </>
        ),
      },
      {
        id: "email",
        title: "Eliminar tu cuenta por correo",
        body: (
          <>
            <p>Escribe a {mail("es")} con el asunto «{subject.es}». Incluye tu nombre y código de amistad del juego. Tu cuenta es anónima y sin esos datos quizá no podamos identificarla.</p>
            <p>Eliminaremos la cuenta en los 30 días siguientes a tu correo y responderemos para confirmarlo. No necesitamos otros datos personales.</p>
          </>
        ),
      },
      {
        id: "play-data",
        title: "Solicitar la eliminación de tus datos de juego",
        body: (
          <>
            <p>Son los datos de análisis que el juego envía a Google Analytics for Firebase. Consulta la <a href="/sledlings/privacy?lang=es#analytics">política de privacidad</a>. No están vinculados a tu nombre ni a tu cuenta de jugador. Para encontrarlos necesitamos el ID de instancia de la app de tu dispositivo.</p>
            <ol className={styles.steps}>
              <li>Abre <strong>Ajustes › Servicios › Solicitar que borren mis datos de juego</strong>.</li>
              <li>El juego abre un correo dirigido a nosotros con el asunto «Eliminación de datos de juego de Sledlings». Solo incluye el ID de instancia de la app, sin más datos sobre ti. Envíalo.</li>
              <li>En los 30 días siguientes a tu correo, pediremos a Google que borre los datos de ese ID y te responderemos. Google completa la eliminación en unos dos meses.</li>
            </ol>
            <p>Puedes solicitarlo mientras compartes datos y hasta 90 días después de desactivar el envío o eliminar tu cuenta. El juego conserva el ID solo en tu dispositivo durante ese plazo. Tras enviar el correo, toca <strong>Enviado</strong> junto al botón para borrar el ID guardado. Si no solicitas la eliminación, Google conserva los datos 14 meses.</p>
          </>
        ),
      },
      {
        id: "what",
        title: "Qué se elimina y qué se conserva",
        body: (
          <>
            <h3>Se elimina con tu cuenta</h3>
            <ul>
              <li>Tu cuenta de jugador de Unity con nombre y código de amistad</li>
              <li>El registro del servicio de nombres</li>
              <li>Tu perfil público con nombre, piloto, vehículo y atuendo, y los resultados de tus carreras en salas</li>
              <li>Tu registro de la Liga con nombre, piloto, puntos y país</li>
              <li>Tu lista de amigos con solicitudes y jugadores bloqueados</li>
              <li>El respaldo en la nube si guardaste tu progreso en una cuenta</li>
              <li>Los métodos de acceso vinculados ({methods.es}). Si usas Iniciar sesión con Apple, el juego también pide a Apple que revoque el acceso a tu cuenta de Apple.</li>
              <li>Los datos de juego en el dispositivo. El juego desactiva el envío y restablece el ID. El envío permanece desactivado en ese dispositivo estés donde estés hasta que lo actives en <strong>Ajustes › Servicios › Opciones de privacidad</strong> o, donde se use el formulario de consentimiento de Google, cambies tu respuesta sobre datos de juego de no a sí. Abrir el formulario sin cambiar la respuesta no lo activa.</li>
            </ul>
            <h3>Se conserva después de eliminar tu cuenta</h3>
            <ul>
              <li>Los datos de juego que ya recibió Google Analytics. Puedes <a href="#play-data">pedir que se borren</a>. De lo contrario, Google los conserva 14 meses.</li>
              <li>Tus decisiones sobre anuncios y su medición en el dispositivo. Cámbialas en <strong>Ajustes › Servicios › Opciones de privacidad</strong>. Los datos que Google AdMob y Meta recibieron para anuncios y medición no se vinculan a tu cuenta. Se conservan según sus propias políticas.</li>
              <li>Tu progreso individual en el dispositivo. Se borra al eliminar el juego.</li>
              <li>Tus compras. Eliminar tu cuenta no genera reembolsos. Monedas dobles sigue ligado a tu cuenta de Apple o Google en la tienda.</li>
              <li>Los registros del servicio de regalos, bajo una versión ofuscada de tu ID de jugador. Incluyen la última consulta de regalos, los regalos recibidos y un ID aleatorio del juego en tu dispositivo.</li>
              <li>Unity conserva los informes de fallas 90 días. En iOS, desde la versión 1.0.4, Google comienza a eliminar los datos de Crashlytics después de 90 días.</li>
              <li>Los correos que intercambias con nosotros, incluidos los reportes sobre otros jugadores, según el <a href="/kvkk?lang=en#processing">aviso de privacidad (KVKK)</a>.</li>
            </ul>
            <p>No se puede recuperar una cuenta eliminada.</p>
          </>
        ),
      },
      {
        id: "more",
        title: "Más sobre tus datos",
        body: (
          <>
            <p>La <a href="/sledlings/privacy?lang=es">política de privacidad</a> explica cómo se usan tus datos y cuáles son tus derechos. Si tienes dudas, escribe a {mail("es")}.</p>
          </>
        ),
      },
    ],
  },
  pt: {
    metaTitle: "Excluir sua conta · Sledlings: Kart Rush",
    metaDescription: "Como excluir sua conta do Sledlings e os dados associados pelo jogo ou por e-mail, pedir a exclusão dos dados de jogo e saber o que permanece.",
    title: "Excluir sua conta",
    meta: <>Sledlings: Kart Rush · Simple Ideas · <time dateTime={UPDATED}>Última atualização em 17 de dezembro de 2026</time></>,
    intro: <>Veja como excluir sua conta de jogador e os dados associados no Sledlings: Kart Rush, publicado pela Simple Ideas. Você pode fazer isso no jogo ou por e-mail.</>,
    summaryLabel: "Em resumo",
    summary: [
      <span key="0">No jogo, acesse <strong>Ajustes › Serviços › Excluir conta</strong>.</span>,
      <span key="1">Por e-mail, escreva para {mail("pt")} e informe seu nome e código de amizade do jogo.</span>,
      <span key="2">São excluídos sua conta, perfil público com nome e resultados em salas, registro na Liga, registro no serviço de nomes, lista de amigos com solicitações e bloqueios, backup na nuvem e métodos de acesso vinculados ({methods.pt}). O envio de dados de jogo fica desativado no aparelho até você reativá-lo. Seu progresso individual local permanece.</span>,
      <span key="3">Para apagar dados já recebidos pelo Google Analytics, use <strong>Pedir exclusão dos dados de jogo</strong>. Você pode fazer isso mesmo depois de excluir a conta.</span>,
    ],
    contentsLabel: "Nesta página",
    sections: [
      {
        id: "in-game",
        title: "Excluir sua conta no jogo",
        body: (
          <>
            <ol className={styles.steps}>
              <li>Abra Sledlings: Kart Rush e acesse <strong>Ajustes › Serviços</strong>.</li>
              <li>Toque em <strong>Excluir conta</strong>.</li>
              <li>Quando aparecer “Excluir conta online?”, toque em <strong>Excluir conta</strong> para confirmar.</li>
              <li>Se você usa Iniciar sessão com a Apple, a Apple pede confirmação com sua Conta Apple. Com ela, o jogo solicita à Apple a revogação do acesso. Se isso falhar, a conta é excluída mesmo assim e o jogo explica como removê-lo de Iniciar sessão com a Apple nos Ajustes do iOS.</li>
              <li>Ao concluir, o jogo mostra “Conta online excluída. Seu progresso neste aparelho foi mantido.”.</li>
            </ol>
            <p>Se o jogo não conseguir acessar o serviço de nomes, nada será apagado. Tente novamente quando solicitado. A segunda tentativa costuma funcionar.</p>
            <p>Na mesma janela, use <strong>Pedir exclusão dos dados de jogo</strong> para apagar o que o Google Analytics já recebeu. Veja <a href="#play-data">como excluir os dados de jogo</a>.</p>
            <p>Se você nunca entrou online por <strong>Corrida online</strong>, <strong>Amigos</strong>, pela <strong>Liga</strong> ou por <strong>Mostrar meu nome no ranking</strong>, não há conta de jogador a excluir.</p>
          </>
        ),
      },
      {
        id: "email",
        title: "Excluir sua conta por e-mail",
        body: (
          <>
            <p>Escreva para {mail("pt")} com o assunto “{subject.pt}”. Inclua o nome e o código de amizade do jogo. Sua conta é anônima e talvez não possamos identificá-la sem esses dados.</p>
            <p>Excluiremos a conta em até 30 dias após seu e-mail e responderemos confirmando a exclusão. Não precisamos de outros dados pessoais.</p>
          </>
        ),
      },
      {
        id: "play-data",
        title: "Pedir a exclusão dos dados de jogo",
        body: (
          <>
            <p>São dados de análise enviados pelo jogo ao Google Analytics para Firebase. Consulte a <a href="/sledlings/privacy?lang=pt#analytics">política de privacidade</a>. Os dados não estão vinculados ao seu nome nem à conta de jogador. Precisamos do ID da instância do aplicativo no aparelho para localizá-los.</p>
            <ol className={styles.steps}>
              <li>Abra <strong>Ajustes › Serviços › Pedir exclusão dos dados de jogo</strong>.</li>
              <li>O jogo abre um e-mail para nós com o assunto “Exclusão de dados de jogo do Sledlings”. A mensagem inclui o ID da instância do aplicativo e nada mais sobre você. Envie o e-mail.</li>
              <li>Em até 30 dias após seu e-mail, pediremos ao Google que exclua os dados desse ID e responderemos a você. O Google conclui a remoção em cerca de dois meses.</li>
            </ol>
            <p>Isso funciona enquanto o envio estiver ativo e por até 90 dias após a desativação ou a exclusão da conta. Nesse período, o jogo mantém o ID apenas no aparelho. Depois de enviar o e-mail, toque em <strong>Enviado</strong> ao lado do botão para apagar o ID salvo. Se não pedir a exclusão, o Google mantém os dados por 14 meses.</p>
          </>
        ),
      },
      {
        id: "what",
        title: "O que é excluído e o que permanece",
        body: (
          <>
            <h3>Excluído com a conta</h3>
            <ul>
              <li>Sua conta de jogador da Unity, com nome e código de amizade</li>
              <li>O registro do serviço de nomes</li>
              <li>Seu perfil público com nome, piloto, veículo e roupa e os resultados das corridas em salas</li>
              <li>Seu registro na Liga com nome, piloto, pontos e país</li>
              <li>Sua lista de amigos com solicitações e jogadores bloqueados</li>
              <li>O backup na nuvem, se você salvou o progresso em uma conta</li>
              <li>Os métodos de acesso vinculados ({methods.pt}). Com Iniciar sessão com a Apple, o jogo também pede à Apple que revogue o acesso à sua Conta Apple.</li>
              <li>Os dados de jogo no aparelho. O jogo desativa o envio e redefine o ID. O envio fica desativado nesse aparelho em qualquer lugar até você ativá-lo em <strong>Ajustes › Serviços › Gerenciar opções de privacidade</strong> ou, onde o formulário de consentimento do Google for usado, mudar a resposta sobre dados de jogo de não para sim. Só abrir o formulário sem mudar a resposta não reativa o envio.</li>
            </ul>
            <h3>Mantido após a exclusão da conta</h3>
            <ul>
              <li>Os dados já recebidos pelo Google Analytics. Você pode <a href="#play-data">pedir a exclusão</a>. Caso contrário, o Google os mantém por 14 meses.</li>
              <li>Suas escolhas de anúncios e medição no aparelho. Altere em <strong>Ajustes › Serviços › Gerenciar opções de privacidade</strong>. O que o Google AdMob e a Meta receberam para anúncios e medição não está vinculado à conta e segue as políticas de retenção deles.</li>
              <li>Seu progresso individual no aparelho. Ele é apagado quando você exclui o jogo.</li>
              <li>Suas compras. A exclusão não gera reembolso. Moedas em dobro continua vinculado à conta da Apple ou do Google na loja.</li>
              <li>Os registros do serviço de presentes, sob uma forma ofuscada do ID de jogador. Incluem a última consulta de presentes, os presentes recebidos e um ID aleatório do jogo no aparelho.</li>
              <li>A Unity mantém relatórios de falhas por 90 dias. Para relatórios do iOS desde a versão 1.0.4, o Google começa a remover os dados do Crashlytics após 90 dias.</li>
              <li>Os e-mails trocados conosco, incluindo denúncias de outros jogadores, conforme o <a href="/kvkk?lang=en#processing">aviso de privacidade (KVKK)</a>.</li>
            </ul>
            <p>Não é possível recuperar uma conta excluída.</p>
          </>
        ),
      },
      {
        id: "more",
        title: "Mais sobre seus dados",
        body: (
          <>
            <p>A <a href="/sledlings/privacy?lang=pt">política de privacidade</a> explica o uso dos dados e seus direitos. Em caso de dúvidas, escreva para {mail("pt")}.</p>
          </>
        ),
      },
    ],
  },
};
