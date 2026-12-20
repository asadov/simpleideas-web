import { DATA_CONTROLLER } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";
import type { ReactNode } from "react";
import type { PolicyLang } from "../LegalDoc";

const mail = <a href={"mailto:" + CONTACT_EMAIL + "?subject=Sledlings%20privacy"}>{CONTACT_EMAIL}</a>;
const anpd = <a href="https://www.gov.br/anpd/pt-br">ANPD</a>;

export const brazilNotice: Record<PolicyLang, ReactNode> = {
  en: (
    <div id="brazil">
      <p><strong>Privacy summary for Brazil</strong></p>
      <p>Sledlings is a racing game for a general audience. Players under 13 need permission from a parent or guardian. Playing alone needs no account. Progress and preferences stay on your device.</p>
      <ul>
        <li>Unity creates an anonymous account for online play. Others see your name, rider, vehicle and outfit. With a name you choose, you also appear in the League with your points and the flag for your device region. You can hide your entry in Settings. Messages are preset phrases and emotes. You can mute, block or report players.</li>
        <li>You can link an account to recover progress on another device through Unity Cloud Save. To delete it, use <strong>Settings › Services › Delete account</strong> or write to {mail}.</li>
        <li>Apple or Google processes gem pack and Coin Doubler purchases. We receive the result to deliver items. We never receive card details.</li>
        <li>AdMob videos are optional. In 1.0.4 you can double race coins with up to 20 daily offers or earn 80 coins when short in the Garage or Wardrobe up to twice a day. You can keep playing without watching.</li>
        <li>In 1.0.4, when your device or Apple storefront indicates Brazil, we request non-personalised ads. On Android we also check the country reported by the phone. In those cases, we disable Meta measurement and skip Apple’s tracking prompt.</li>
        <li>Unity Diagnostics receives technical reports regardless of play data sharing. From iOS version 1.0.4 Firebase Crashlytics may also receive crash reports while sharing is on. If Analytics is on, reports can include actions just before a crash. Google starts removing reports after 90 days.</li>
      </ul>
      <p>We use data needed to run the game, deliver purchases, protect the service, fix crashes and meet legal obligations. On iOS 26.4 or later the game asks for an age range only when Apple indicates it is required. On Android, Google Play may supply an age range. We use it only on the device to limit ads for those under 18. You can withdraw consent where we ask for it. If you are a parent or guardian and believe your child under 13 gave us personal data, email {mail} and we will delete it.</p>
      <p><strong>International transfers</strong></p>
      <p>Unity processes online and diagnostic data. Google processes play data, ads and iOS crash reports. Apple and Google operate the stores. These services may process data in the United States and other countries. Support is based in Türkiye.</p>
      <p>The controller is {DATA_CONTROLLER} in Türkiye. Google Analytics for Firebase processes gameplay events for us to understand races, the shop and optional videos. This data may be processed outside Brazil and includes an installation identifier, device details and approximate location. We do not use these events to target ads.</p>
      <p>Analytics retention is set to 14 months. In Brazil, play data collection starts by default. Stop new submissions under <strong>Settings › Services › Manage privacy choices</strong>.</p>
      <p>To request access, correction, deletion, information on sharing or a copy of the applicable safeguards, or to object to processing, write to {mail}. To locate Analytics events use <strong>Settings › Services › Ask to delete my play data</strong> and send the generated email. You may also petition the {anpd}.</p>
    </div>
  ),
  tr: (
    <div id="brazil">
      <p><strong>Brezilya için gizlilik özeti</strong></p>
      <p>Sledlings genel kitleye yönelik bir yarış oyunudur. 13 yaşından küçükler oynamak için anne baba veya veli izni almalıdır. Tek başınıza oynamak için hesap gerekmez. İlerleme ve tercihler cihazınızda kalır.</p>
      <ul>
        <li>Unity çevrimiçi oyun için anonim bir hesap açar. Diğer oyuncular adınızı, pilotunuzu, aracınızı ve kıyafetinizi görür. Kendi adınızı seçerseniz Lig sıralamalarında puanınız ve cihaz bölgenize ait ülkenin bayrağıyla yer alırsınız. Kaydınızı Ayarlar’dan gizleyebilirsiniz. Mesajlar hazır ifadeler ve tepkilerden oluşur. Oyuncuları sessize alabilir, engelleyebilir veya bildirebilirsiniz.</li>
        <li>İlerlemenizi Unity Cloud Save üzerinden başka bir cihazda geri almak için hesap bağlayabilirsiniz. Hesabı silmek için <strong>Ayarlar › Hizmetler › Hesabı sil</strong> yolunu kullanın veya {mail} adresine yazın.</li>
        <li>Elmas paketi ve İki Kat Altın satın alımlarını Apple veya Google işler. Ürünleri teslim etmek için satın alma sonucunu alırız. Kart bilgilerinizi almayız.</li>
        <li>AdMob videoları isteğe bağlıdır. 1.0.4 sürümünde günde en fazla 20 yarış sonu teklifiyle yarış altınınızı ikiye katlayabilir veya Garaj ya da Gardırop’ta altınınız eksikse günde iki kez 80 altın kazanabilirsiniz. İzlemeden de devam edebilirsiniz.</li>
        <li>1.0.4 sürümünde cihaz veya Apple mağazası Brezilya’yı gösteriyorsa kişiselleştirilmemiş reklam isteriz. Android’de telefonun bildirdiği ülkeyi de kontrol ederiz. Bu durumlarda Meta ölçümünü kapatırız ve Apple’ın takip iznini istemeyiz.</li>
        <li>Unity Diagnostics, oyun verilerinin paylaşımından bağımsız olarak teknik raporlar alır. iOS 1.0.4 sürümünden itibaren paylaşım açıkken Firebase Crashlytics de çökme raporları alabilir. Analytics açıksa çökmeden hemen önceki işlemler rapora girebilir. Google 90 gün sonra raporları silmeye başlar.</li>
      </ul>
      <p>Oyunu çalıştırmak, satın alınanları teslim etmek, hizmeti korumak, çökmeleri gidermek ve yasal yükümlülüklerimizi yerine getirmek için gerekli verileri kullanırız. iOS 26.4 ve sonrasında oyun yalnızca Apple zorunlu olduğunu bildirirse yaş aralığını sorar. Android’de Google Play yaş aralığını bildirebilir. Bu bilgiyi sadece cihazda, 18 yaşından küçükler için reklamları sınırlamak amacıyla kullanırız. İzin istediğimizde verdiğiniz izni geri alabilirsiniz. Anne baba veya veliyseniz ve 13 yaşından küçük çocuğunuzun bize kişisel veri verdiğini düşünüyorsanız {mail} adresine yazın, bu verileri silelim.</p>
      <p><strong>Uluslararası veri aktarımı</strong></p>
      <p>Unity çevrimiçi oyun ve tanılama verilerini işler. Google oyun, reklam ve iOS çökme verilerini işler. Mağazaları Apple ve Google işletir. Bu hizmetler verileri ABD ve diğer ülkelerde işleyebilir. Destek ekibimiz Türkiye’dedir.</p>
      <p>Veri sorumlusu Türkiye’deki {DATA_CONTROLLER}’dır. Google Analytics for Firebase yarışları, mağazayı ve isteğe bağlı videoları anlamamız için oyun olaylarını bizim adımıza işler. Yükleme tanımlayıcısı, cihaz bilgileri ve yaklaşık konum içeren bu veriler Brezilya dışında işlenebilir. Bu olayları reklam hedeflemek için kullanmayız.</p>
      <p>Analytics’te saklama süresi 14 aydır. Brezilya’da oyun verilerinin toplanması varsayılan olarak başlar. Yeni gönderimleri <strong>Ayarlar › Hizmetler › Gizlilik tercihleri</strong> yolundan durdurabilirsiniz.</p>
      <p>Erişim, düzeltme, silme, paylaşıma ilişkin bilgi veya geçerli güvencelerin bir kopyasını istemek ya da veri işlemeye itiraz etmek için {mail} adresine yazın. Analytics olaylarını bulabilmemiz için <strong>Ayarlar › Hizmetler › Oyun verilerimin silinmesini iste</strong> yolunu kullanarak hazırlanan e-postayı gönderin. Ayrıca {anpd} kurumuna başvurabilirsiniz.</p>
    </div>
  ),
  de: (
    <div id="brazil">
      <p><strong>Datenschutzübersicht für Brasilien</strong></p>
      <p>Sledlings ist ein Rennspiel für die Allgemeinheit. Wer unter 13 ist, braucht die Erlaubnis der Eltern oder Erziehungsberechtigten. Für Einzelspieler ist kein Konto erforderlich. Fortschritt und Einstellungen bleiben auf dem Gerät.</p>
      <ul>
        <li>Unity erstellt ein anonymes Onlinekonto. Andere sehen deinen Namen, deine Figur, dein Fahrzeug und dein Kostüm. Mit selbst gewähltem Namen erscheinst du mit Punkten und der Flagge deiner Geräteregion in der Liga. Du kannst den Eintrag in den Einstellungen ausblenden. Es gibt vorgegebene Nachrichten und Reaktionen. Du kannst Spieler stummschalten, blockieren oder melden.</li>
        <li>Verknüpfe ein Konto, um deinen Fortschritt mit Unity Cloud Save auf einem anderen Gerät wiederherzustellen. Zum Löschen wähle <strong>Einstellungen › Dienste › Konto löschen</strong> oder schreibe an {mail}.</li>
        <li>Apple oder Google wickelt Käufe von Edelsteinpaketen und Münzverdoppler ab. Wir erhalten das Ergebnis zur Auslieferung der Artikel. Kartendaten erhalten wir nicht.</li>
        <li>AdMob-Videos sind freiwillig. In Version 1.0.4 kannst du mit bis zu 20 Angeboten pro Tag deine Rennmünzen verdoppeln oder bei Münzmangel in Garage oder Garderobe bis zu zweimal täglich 80 Münzen verdienen. Du kannst auch ohne Video weiterspielen.</li>
        <li>Zeigt das Gerät oder der Apple Store Brasilien an, fordern wir ab 1.0.4 nicht personalisierte Werbung an. Auf Android prüfen wir auch die Länderangabe des Telefons. Dann deaktivieren wir die Messung durch Meta und stellen keine Trackinganfrage über Apple.</li>
        <li>Unity Diagnostics erhält technische Berichte unabhängig von der Freigabe der Spieldaten. Ab iOS-Spielversion 1.0.4 kann auch Firebase Crashlytics bei aktivierter Freigabe Absturzberichte erhalten. Ist Analytics aktiv, können kurz vor dem Absturz ausgeführte Aktionen enthalten sein. Google beginnt nach 90 Tagen mit der Löschung.</li>
      </ul>
      <p>Wir nutzen die erforderlichen Daten für Betrieb, Auslieferung von Käufen, Schutz des Dienstes, Fehlerbehebung und gesetzliche Pflichten. Ab iOS 26.4 wird die Altersgruppe nur abgefragt, wenn Apple dies verlangt. Auf Android kann Google Play sie mitteilen. Die Angabe dient nur auf dem Gerät zur Einschränkung von Werbung für unter 18-Jährige. Erteilte Einwilligungen kannst du widerrufen. Vermutest du als Elternteil oder erziehungsberechtigte Person, dass dein Kind unter 13 uns personenbezogene Daten gegeben hat, schreibe an {mail}. Wir löschen sie.</p>
      <p><strong>Internationale Datenübermittlung</strong></p>
      <p>Unity verarbeitet Online- und Diagnosedaten. Google verarbeitet Spieldaten, Werbung und iOS-Abstürze. Apple und Google betreiben die Stores. Diese Dienste können Daten in den USA und anderen Ländern verarbeiten. Unser Support sitzt in der Türkei.</p>
      <p>Verantwortlich ist {DATA_CONTROLLER} in der Türkei. Google Analytics for Firebase verarbeitet in unserem Auftrag Spielereignisse, damit wir Rennen, Shop und freiwillige Videos verstehen. Diese Daten umfassen Installationskennung, Gerätedetails und ungefähren Standort und können außerhalb Brasiliens verarbeitet werden. Wir nutzen die Ereignisse nicht für gezielte Werbung.</p>
      <p>Die Speicherdauer in Analytics beträgt 14 Monate. In Brasilien beginnt die Erfassung standardmäßig. Unter <strong>Einstellungen › Dienste › Datenschutz verwalten</strong> kannst du neue Übermittlungen stoppen.</p>
      <p>Für Auskunft, Berichtigung, Löschung, Informationen zur Weitergabe, eine Kopie der geltenden Garantien oder Widerspruch gegen die Verarbeitung schreibe an {mail}. Damit wir Analytics-Ereignisse finden, öffne <strong>Einstellungen › Dienste › Löschung meiner Spieldaten anfordern</strong> und sende die erstellte E-Mail. Du kannst dich auch an die {anpd} wenden.</p>
    </div>
  ),
  es: (
    <div id="brazil">
      <p><strong>Resumen de privacidad para Brasil</strong></p>
      <p>Sledlings es un juego de carreras para el público general. Los menores de 13 años necesitan permiso de sus padres o tutores. Para jugar a solas no necesitas una cuenta. Tu progreso y tus preferencias quedan en el dispositivo.</p>
      <ul>
        <li>Unity crea una cuenta anónima para jugar en línea. Los demás ven tu nombre, piloto, vehículo y atuendo. Si eliges un nombre, apareces en la clasificación de la Liga con tus puntos y la bandera del país definido por la región del dispositivo. Puedes ocultarte en Ajustes. Hay mensajes predefinidos y reacciones. Puedes silenciar, bloquear o reportar jugadores.</li>
        <li>Puedes vincular una cuenta para recuperar tu progreso en otro dispositivo con Unity Cloud Save. Para eliminarla, usa <strong>Ajustes › Servicios › Eliminar cuenta</strong> o escribe a {mail}.</li>
        <li>Apple o Google procesa las compras de paquetes de gemas y Monedas dobles. Recibimos el resultado para entregar los artículos. No recibimos datos de tu tarjeta.</li>
        <li>Los videos de AdMob son opcionales. En la versión 1.0.4 puedes duplicar las monedas de una carrera con hasta 20 ofertas al día o ganar 80 monedas hasta dos veces al día si te faltan en el Garaje o el Vestidor. Puedes seguir jugando sin verlos.</li>
        <li>En la versión 1.0.4 pedimos anuncios sin personalizar si el dispositivo o la tienda de Apple indica Brasil. En Android también revisamos el país que informa el teléfono. En esos casos desactivamos la medición de Meta y no solicitamos rastreo mediante Apple.</li>
        <li>Unity Diagnostics recibe informes técnicos aunque no compartas datos de juego. En iOS, desde la versión 1.0.4, Firebase Crashlytics también puede recibir informes de fallas si los compartes. Con Analytics activo pueden incluir acciones previas a la falla. Google comienza a eliminarlos después de 90 días.</li>
      </ul>
      <p>Usamos los datos necesarios para operar el juego, entregar compras, proteger el servicio, resolver fallas y cumplir obligaciones legales. En iOS 26.4 o posterior, el juego solo pide el rango de edad si Apple lo exige. En Android, Google Play puede comunicarlo. Se usa solo en el dispositivo para limitar anuncios a menores de 18 años. Puedes retirar el consentimiento que nos des. Si eres madre, padre o tutor y crees que tu hijo menor de 13 años nos dio datos personales, escribe a {mail} y los borraremos.</p>
      <p><strong>Transferencias internacionales</strong></p>
      <p>Unity procesa datos de juego en línea y diagnóstico. Google procesa datos de juego, anuncios y fallas de iOS. Apple y Google operan las tiendas. Estos servicios pueden procesar datos en Estados Unidos y otros países. Nuestro equipo de soporte está en Turquía.</p>
      <p>El responsable es {DATA_CONTROLLER}, en Turquía. Google Analytics para Firebase procesa eventos de juego por nuestra cuenta para entender las carreras, la tienda y los videos opcionales. Los datos pueden procesarse fuera de Brasil e incluyen un identificador de instalación, detalles del dispositivo y ubicación aproximada. No usamos esos eventos para dirigir anuncios.</p>
      <p>La retención en Analytics está configurada en 14 meses. En Brasil, la recopilación empieza de forma predeterminada. Detén los nuevos envíos en <strong>Ajustes › Servicios › Opciones de privacidad</strong>.</p>
      <p>Para solicitar acceso, corrección, eliminación, información sobre transferencias o una copia de las garantías aplicables, o para oponerte al tratamiento, escribe a {mail}. Para localizar eventos en Analytics, usa <strong>Ajustes › Servicios › Solicitar que borren mis datos de juego</strong> y envía el correo generado. También puedes presentar una petición ante la {anpd}.</p>
    </div>
  ),
  pt: (
    <div id="brazil" lang="pt-BR">
      <p>
        <strong>Resumo de privacidade para o Brasil</strong>
      </p>
      <p>
        Sledlings é um jogo de corrida para o público em geral. Menores de 13 anos precisam da permissão dos pais
        ou responsáveis para jogar. Para jogar sozinho, você não precisa
        criar uma conta. O progresso e as preferências ficam no aparelho.
      </p>
      <ul>
        <li>A Unity cria uma conta anônima para jogar online. Outros jogadores veem seu nome, piloto,
          veículo e visual. Se você escolher um nome próprio, também aparece nos rankings da{" "}
          Liga com seus pontos e a bandeira do país definido na região do aparelho. Você pode
          se ocultar em Ajustes. As mensagens são frases prontas e reações. Você pode silenciar,
          bloquear ou denunciar.</li>
        <li>Você pode vincular a conta para recuperar o progresso em outro aparelho pelo Unity Cloud Save.
          Para excluir a conta, use <strong>Ajustes › Serviços › Excluir conta</strong> ou escreva para {mail}.</li>
        <li>A Apple ou o Google processa compras de pacotes de gemas e de Moedas em dobro. Recebemos o resultado
          da compra para entregar os itens. Não recebemos os dados do cartão.</li>
        <li>Os vídeos do AdMob são opcionais. Na versão 1.0.4, você pode dobrar as moedas de uma corrida
          em até 20 ofertas por dia ou ganhar 80 moedas quando faltarem moedas na Garagem ou no Guarda-roupa,
          até duas vezes por dia. Você pode continuar jogando sem assistir.</li>
        <li>Na versão 1.0.4, quando o aparelho ou a loja da Apple indica Brasil, pedimos anúncios sem
          personalização. No Android também verificamos o país informado pelo telefone. Nessas condições,
          desativamos a medição da Meta e não solicitamos rastreamento pela Apple.</li>
        <li>O Unity Diagnostics recebe relatórios técnicos independentemente do compartilhamento de dados de jogo.
          A partir da versão 1.0.4 no iOS, o Firebase Crashlytics também pode receber relatórios de falhas
          enquanto esse compartilhamento estiver ativo. Com o Analytics ativo, os relatórios podem incluir ações
          realizadas logo antes da falha. O Google começa a remover os relatórios após 90 dias.</li>
      </ul>
      <p>
        Usamos os dados necessários para executar o jogo e entregar compras, para proteger o serviço,
        resolver falhas e cumprir obrigações legais. No iOS 26.4 ou posterior, o jogo só solicita a faixa
        etária quando a Apple indica que isso é obrigatório. No Android, o Google Play pode informar a faixa etária. Usamos a informação
        apenas no aparelho para limitar anúncios para menores de 18 anos. Quando pedimos consentimento, você pode retirá-lo.
        Se você é pai, mãe ou responsável e acredita que seu filho ou sua filha menor de 13 anos nos forneceu
        dados pessoais, escreva para {mail} e nós os excluiremos.
      </p>
      <p>
        <strong>Transferência internacional</strong>
      </p>
      <p>
        Para fornecer o jogo, a Unity trata dados online e de diagnóstico. O Google trata dados de jogo,
        anúncios e, no iOS, falhas. A Apple e o Google operam as lojas. Esses serviços podem processar
        dados nos Estados Unidos e em outros países. Nosso atendimento fica na Turquia.
      </p>
      <p>
        O controlador é {DATA_CONTROLLER}, na Turquia. O Google Analytics para Firebase processa eventos de jogo
        em nosso nome para entendermos as corridas, a loja e os vídeos opcionais. Esses dados podem ser processados
        fora do Brasil. Incluem um identificador da instalação, detalhes do dispositivo e localização aproximada.
        Não usamos esses eventos para direcionar anúncios.
      </p>
      <p>
        A retenção no Analytics está configurada para 14 meses. No Brasil, a coleta de dados de jogo começa por
        padrão. Para interromper novos envios, use <strong>Ajustes › Serviços › Gerenciar opções de privacidade</strong>.
      </p>
      <p>
        Para solicitar acesso, correção, exclusão, informações sobre o compartilhamento ou uma cópia das garantias
        aplicáveis, ou para se opor ao tratamento, escreva para {mail}. Para localizar eventos no Analytics,
        use <strong>Ajustes › Serviços › Pedir exclusão dos dados de jogo</strong> e envie o e-mail gerado. Você também pode apresentar
        uma petição à <a href="https://www.gov.br/anpd/pt-br">ANPD</a>.
      </p>
    </div>
  ),
};
