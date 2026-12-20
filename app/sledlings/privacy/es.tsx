import type { ReactNode } from "react";
import { DATA_CONTROLLER } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";
import type { LegalCopy } from "../LegalDoc";

const mail = <a href={"mailto:" + CONTACT_EMAIL + "?subject=Sledlings%20privacy"}>{CONTACT_EMAIL}</a>;

export function spanishPolicy(brazilNotice: ReactNode, effectiveDate: string): LegalCopy {
  return {
    metaTitle: "Política de privacidad · Sledlings: Kart Rush",
    metaDescription: "Cómo Sledlings: Kart Rush usa los datos de juego, el perfil en línea, los anuncios, las compras y los informes de fallas, y cómo cambiar tus preferencias.",
    title: "Política de privacidad",
    meta: <>Sledlings: Kart Rush · <time dateTime={effectiveDate}>Vigente desde el 20 de diciembre de 2026</time></>,
    intro: (
      <>
        Sledlings: Kart Rush es un juego de carreras de karts y trineos para iOS y Android publicado por Simple Ideas
        (“nosotros”). Simple Ideas es Salih Salihoğlu, desarrollador independiente en Turquía. Aquí explicamos de
        forma sencilla cómo usa tus datos el juego.
      </>
    ),
    summaryLabel: "En pocas palabras",
    summary: [
      (
        <span key="transfers">
          <a href="#transfers">Cómo procesa Google los datos de juego. Aviso para Brasil</a>
        </span>
      ),
      "Puedes jugar a solas sin cuenta. Tu progreso, ajustes y preferencias se guardan en tu dispositivo.",
      "Para jugar en línea no necesitas registrarte. El juego te pregunta una vez y Unity crea una cuenta anónima. Los demás ven tu nombre, piloto, vehículo y atuendo. Puedes conservar el nombre de dos palabras de la lista o escribir uno que se revisa antes de guardarse. Si eliges uno propio, apareces en la clasificación de la Liga con tus puntos y la bandera de tu país. Puedes ocultarte en Ajustes. En Carrera en línea puedes conocer a personas desconocidas, bloquearlas, silenciarlas o reportarlas. No hay chat de texto libre.",
      "Si quieres conservar tu progreso al cambiar de teléfono, puedes vincularlo con Apple, Google, Game Center o un nombre de usuario y contraseña. En Android, desde la versión 1.0.2, puedes usar Google Play Juegos, Google o un nombre de usuario y contraseña. Es opcional.",
      "Google Analytics para Firebase recibe datos sobre cómo se juega. Donde lo exige la ley, primero pedimos permiso. En otros lugares se envían hasta que desactives la opción. Nunca se usan para mostrarte anuncios ni dirigirlos a ti.",
      "Los videos opcionales de Google AdMob pueden duplicar tus monedas de carrera o, desde la versión 1.0.4, ayudarte cuando te falten monedas. En iPhone y iPad, Apple solicita permiso de rastreo antes de que un anuncio pueda usar tu identificador de publicidad.",
      "Solo donde se permite, Meta recibe información de la instalación y, en iPhone y iPad, de las sesiones para medir nuestros anuncios en Facebook e Instagram.",
      "Unity recibe informes de fallas. Desde la versión 1.0.4 para iOS también los recibe Google Firebase Crashlytics si compartes datos de juego. La tienda vende paquetes de gemas y Monedas dobles. Apple o Google procesa el pago. Nunca vemos datos de tu tarjeta.",
      (
        <span key="deletion">
          Cambia tus preferencias en <strong>Ajustes › Servicios › Opciones de privacidad</strong>. Usa <strong>Ajustes
          › Servicios › Eliminar cuenta</strong> o escribe por correo para <a href="/sledlings/delete-account?lang=es">eliminar
          tu cuenta</a>.
        </span>
      ),
    ],
    contentsLabel: "En esta página",
    sections: [
      {
        id: "players",
        title: "A quién se dirige el juego",
        body: (
          <>
            <p>
              Sledlings es para el público general y tiene clasificación 9+ en el App Store. Los menores de 13 años
              necesitan permiso de su madre, padre o tutor para jugar. Solo admitimos anuncios aptos para todo público.
            </p>
            <p>
              Cuando la ley lo exige, Apple puede indicar que tienes menos de 18 años mediante el rango de edad declarado en
              iOS 26.4 o posterior. En ese caso el juego desactiva el rastreo, la personalización de anuncios y la medición
              de Meta. No usa el identificador de publicidad aunque aceptes la solicitud de Apple. Si eres madre, padre o
              tutor y crees que un menor de 13 años a tu cargo nos proporcionó datos personales, escribe a {mail} y los
              eliminaremos.
            </p>
          </>
        ),
      },
      {
        id: "alone",
        title: "Jugar a solas",
        body: (
          <>
            <p>
              Puedes jugar sin cuenta. El dispositivo conserva tu progreso, ajustes y preferencias de privacidad. Después de
              tu primera conexión, el juego inicia sesión en segundo plano cada vez que lo abres para que tus amigos vean tu
              estado, recibas regalos y tu lugar en la Liga esté actualizado. Tu progreso individual solo se respalda en
              línea si decides <a href="#account">guardarlo en una cuenta</a>. Los datos de juego, los videos opcionales y
              los informes de fallas también funcionan al jugar a solas, con las opciones que se explican más adelante.
            </p>
          </>
        ),
      },
      {
        id: "online",
        title: "Juego en línea",
        body: (
          <>
            <p>
              Al entrar por primera vez en Carrera en línea, Amigos, una invitación o la Liga, o activar “Mostrarme en la
              clasificación”, el juego te pregunta si quieres jugar en línea. Te informa que creará una cuenta anónima y que
              los demás verán tu nombre, piloto y vehículo. Si continúas, Unity Authentication crea una cuenta con un
              identificador de jugador sin pedir correo ni contraseña. Hasta que la elimines, el juego inicia sesión en
              segundo plano. Unity guarda con tu cuenta los siguientes datos.
            </p>
            <ul>
              <li>
                El juego propone un nombre de dos palabras de una lista fija, como “Swift Otter”. Puedes conservarlo o
                escribir una sola palabra de 3 a 12 letras de la A a la Z. Nuestro servicio revisa el nombre antes de
                guardarlo y rechaza los ofensivos y los que aparenten pertenecer al personal. Unity agrega dígitos al nombre
                para formar tu código de amigo. Los dígitos cambian al cambiar el nombre. Elegir el primero es gratis. Los
                cambios siguientes cuestan 50 gemas. Después de pagar un cambio debes esperar siete días para el próximo.
              </li>
              <li>
                El servicio guarda el último nombre aprobado, si ya elegiste uno, cuándo podrás cambiarlo, el comprobante del
                último cambio y si lo restablecimos. Solo tú puedes consultar este registro desde tu cuenta.
              </li>
              <li>
                Tu perfil público de Unity Cloud Save incluye tu identificador de jugador, nombre, piloto, vehículo y atuendo.
                Los demás jugadores pueden consultarlo.
              </li>
              <li>
                Los resultados de carreras en salas incluyen orden de llegada, tiempos e identificadores de los participantes
                transformados mediante una función hash. Se guardan en el mismo espacio público que el perfil.
              </li>
              <li>
                Tu lista de amigos incluye solicitudes y bloqueos. Tus amigos ven si estás en línea, en una sala, en una
                carrera o sin conexión, el piloto elegido y el código de la sala si está abierta para ellos.
              </li>
              <li>
                Las salas usan la información necesaria para correr. Durante la carrera se intercambian datos, como las
                posiciones, entre participantes a través de los servidores de Unity.
              </li>
              <li>
                Al elegir tu propio nombre entras en la Liga. Todos pueden ver los primeros 100 del mundo con nombre, piloto,
                puntos, posición mundial y nacional y bandera. Al entrar leemos una sola vez el país de la configuración
                regional del dispositivo. No usamos tu ubicación, tarjeta SIM ni dirección IP para eso. Para validar los
                puntos guardamos el número de carreras, oculto para los demás. Desactiva <strong>Ajustes › Servicios ›
                Mostrarme en la clasificación</strong> para quitar tu entrada. Tu cuenta guarda la decisión. Eliminar la
                cuenta también quita la entrada.
              </li>
              <li>
                Mientras está abierto, el juego consulta aproximadamente cada minuto si hay regalos nuestros. Para entregar
                cada regalo una sola vez, el servicio registra bajo una versión ofuscada de tu identificador la última
                consulta, los regalos recibidos y un identificador aleatorio del juego en tu dispositivo. Estos registros
                permanecen si eliminas tu cuenta.
              </li>
            </ul>
            <p>
              Como otros servicios en línea, Unity ve la dirección IP del dispositivo y puede estimar tu ubicación. Tu
              progreso individual permanece en el dispositivo salvo que lo <a href="#account">guardes en una cuenta</a>.
            </p>
            <p>
              Al conectarse, el juego consulta un archivo pequeño de este sitio para verificar si la versión todavía permite
              competir en línea. No incluye datos sobre ti o tu cuenta en la solicitud. El sitio recibe la dirección IP como
              cualquier sitio web. Consulta el <a href="/kvkk?lang=en">aviso de datos personales</a>.
            </p>
          </>
        ),
      },
      {
        id: "other-players",
        title: "Carrera en línea y otros jugadores",
        body: (
          <>
            <p>
              Carrera en línea te empareja con personas que buscan al mismo tiempo y que quizá no conozcas. Ven tu nombre,
              piloto, vehículo y atuendo y pueden enviarte solicitudes de amistad. En salas de amigos participan quienes
              tienen el código o una invitación. El anfitrión también puede admitir a jugadores de Carrera en línea.
            </p>
            <p>
              Toca a un jugador en carrera, en sala, en Amigos o en la lista de rivales anteriores para bloquearlo,
              silenciarlo o reportarlo. El anfitrión puede expulsarlo de la sala. Al reportar, eliges entre nombre ofensivo,
              acoso, trampas u otra conducta. El juego bloquea y silencia de inmediato al jugador y abre en tu aplicación de
              correo un borrador con su nombre y código de amigo, los identificadores de ambos, el motivo y la versión. No
              recibimos nada hasta que lo envías. Entonces recibimos también tu dirección, que usamos solo para atender el
              reporte.
            </p>
            <p>
              Si el nombre infringe las <a href="/sledlings/terms?lang=es#online">reglas de nombres</a>, lo cambiamos por uno
              aleatorio de la lista y avisamos al jugador al abrir el juego de nuevo. Procuramos atender los reportes en un
              día.
            </p>
            <p>
              Los mensajes se limitan a frases y gestos predeterminados. No se pueden intercambiar textos libres. Lo único
              que escribes y ven los demás es el nombre, revisado antes de guardarse.
            </p>
          </>
        ),
      },
      {
        id: "account",
        title: "Guardar el progreso en una cuenta es opcional",
        body: (
          <>
            <p>
              En <strong>Ajustes › Servicios › Conserva tu cuenta</strong> puedes vincular uno o más métodos. En iPhone y
              iPad puedes usar Iniciar sesión con Apple, Google, Game Center o un nombre de usuario con contraseña. En
              Android, desde 1.0.2, Google Play Juegos, Google o un nombre de usuario con contraseña. Ninguna función lo
              exige. Con Apple, Game Center y Google Play Juegos guardamos el identificador del proveedor para recuperar el
              acceso en otro dispositivo. No solicitamos nombre ni correo a Apple ni leemos perfiles de Game Center o Google
              Play Juegos. No hay inicio de sesión por correo.
            </p>
            <p>
              Elige un nombre de usuario de 3 a 20 caracteres y una contraseña. Unity conserva ese nombre con la cuenta y
              verifica la contraseña al iniciar sesión. El juego no guarda la contraseña en tu dispositivo, sus registros ni
              los eventos de análisis. El nombre de usuario es privado, distinto del nombre visible en el juego. Una
              contraseña olvidada no se puede restablecer. Por eso te pedimos agregar otro método. El nombre de usuario solo
              se borra al eliminar la cuenta.
            </p>
            <p>
              Google solo confirma tu identidad mediante OpenID. No pedimos ni recibimos tu nombre, correo, foto o
              contactos. Google entrega al juego un token firmado con el identificador de tu cuenta de Google. El juego lo
              pasa a Unity sin conservarlo. Unity guarda el identificador con la cuenta para darte acceso desde otro
              dispositivo.
            </p>
            <p>
              Unity Cloud Save respalda medallas, tiempos, monedas, gemas, artículos, atuendo, misiones y Monedas dobles.
              Solo tu cuenta puede leer su único respaldo. Si difiere del progreso local, eliges cuál conservar.
            </p>
          </>
        ),
      },
      {
        id: "analytics",
        title: "Datos de juego",
        body: (
          <>
            <p>
              Son eventos que el juego envía a Google Analytics para Firebase, un servicio de Google, para entender y
              mejorar la experiencia. Nunca los usamos para mostrarte ni dirigirte anuncios. Siempre indicamos a Google que
              no permita la personalización publicitaria. Google signals y el remarketing están desactivados en Analytics.
              Si autorizas anuncios y medición, estos datos también pueden medir nuestras campañas, por ejemplo cuántos
              jugadores llegaron por un anuncio. Consulta <a href="#choices">tus opciones</a>. Los eventos no incluyen
              nombres, códigos de amigo o sala, identificadores de cuentas de jugador ni texto ingresado. Registramos lo
              siguiente.
            </p>
            <ul>
              <li>Inicio, tiempo de arranque, fluidez y avisos de poca memoria</li>
              <li>Tutorial y primeros pasos</li>
              <li>
                Carreras iniciadas y terminadas con pista, tipo, lugar, tiempo, piloto, vehículo, acrobacias, caídas, objetos
                y fluidez
              </li>
              <li>Avance en la ruta y logros</li>
              <li>
                Misiones diarias reclamadas y monedas recibidas, permiso para el recordatorio y si abriste el juego desde él
              </li>
              <li>Ajustes modificados y páginas abiertas, incluida la pestaña de la tienda</li>
              <li>
                Monedas y gemas ganadas y gastadas, compras para las que te faltó saldo y pasos de compra, como inicio,
                finalización, cancelación o falla, sin datos de pago
              </li>
              <li>Partes de atuendos que pruebas, compras y usas</li>
              <li>
                Videos ofrecidos, reproducciones e ingresos publicitarios informados con ubicación del anuncio, red, valor y
                moneda, además de acciones para jugar en línea, correr ahora y salir, resultados de búsqueda y tamaño del
                grupo
              </li>
              <li>
                Tiempo de búsqueda, salas creadas o a las que entraste, acceso por código, invitación o lista de amigos y
                estabilidad de la conexión
              </li>
              <li>
                Solicitudes de amistad, amigos agregados, invitaciones, bloqueos y motivo del reporte, sin identificar a las
                personas
              </li>
              <li>Si se aceptó el nombre que escribiste, sin incluir el nombre</li>
              <li>Método de respaldo y resultado, sin identificar la cuenta</li>
            </ul>
            <p>
              Desde 1.0.4, iOS puede pedir permiso para notificaciones después de la segunda carrera completada o en
              Ajustes. El recordatorio programa un único aviso local. No se envían datos para entregarlo.
            </p>
            <p>
              Google Analytics también conserva datos como tu avance, si compraste algo, si guardaste la cuenta y en qué
              orientación usas el teléfono.
            </p>
            <p>
              Analytics usa un identificador aleatorio de la instancia de la aplicación en tu dispositivo. En iPhone y iPad
              también usa el identificador del proveedor (IDFV) y en Android el de publicidad cuando se permite medir
              nuestras campañas. Registra automáticamente eventos como primera apertura, sesiones, pantallas, anuncios
              vistos y actualizaciones. Recoge versión, modelo, sistema operativo, idioma y ubicación aproximada (país,
              región y ciudad). Google calcula la ubicación mediante tu dirección IP y afirma que no guarda esa dirección.
              Configuramos una retención de 14 meses para los datos de juego.
            </p>
          </>
        ),
      },
      {
        id: "transfers",
        title: "Dónde tratamos los datos",
        body: (
          <>
            <p>
              Atendemos las consultas desde Turquía. Unity gestiona multijugador, respaldos y diagnósticos. Google gestiona
              Analytics, informes de fallas de iOS y anuncios. Apple y Google operan las tiendas. Meta mide campañas donde
              está habilitada y Vercel aloja este sitio. Los datos pueden tratarse en Estados Unidos y otros países. Para
              conocer destinos y mecanismos de transferencia u obtener copia de las garantías aplicables escribe a {mail}.
            </p>
            {brazilNotice}
          </>
        ),
      },
      {
        id: "ads",
        title: "Anuncios",
        body: (
          <>
            <p>
              Google AdMob solo muestra videos que eliges ver. No hay banners ni anuncios automáticos. Tras una carrera con
              premio de monedas, incluso en línea y en salas, puedes duplicar las monedas de esa carrera viendo un video
              corto completo desde los resultados. Si lo cierras antes, la recompensa original no cambia.
            </p>
            <p>
              Desde la versión 1.0.4, si te faltan monedas para comprar en el Garaje o el Vestuario, también puedes recibir
              una oferta de 80 monedas por video hasta dos veces al día. La oferta de carrera se limita a 20 al día. También
              puedes seguir corriendo.
            </p>
            <p>
              Para mostrar y medir anuncios, AdMob recibe tu dirección IP y ubicación aproximada derivada de ella, datos
              técnicos del dispositivo y la aplicación, interacción con el anuncio y, si lo permites, el identificador de
              publicidad. Solo con tu permiso se personalizan los anuncios. Consulta <a href="#choices">tus opciones</a>.
              Sin personalización, Google sigue usando algunos datos para mostrarlos, contarlos y prevenir fraudes. Todos
              son aptos para el público general. Google aplica sus propias condiciones. Consulta <a
              href="https://policies.google.com/technologies/ads">cómo utiliza Google los datos en publicidad</a>.
            </p>
            <p>
              En iPhone y iPad solo se usa el identificador de publicidad (IDFA) si aceptas la solicitud de rastreo de
              Apple. Aparece al abrir el juego por primera vez sin pantalla previa propia del juego. Donde se requiere el
              formulario de Google, aparece después y solo si permitiste anuncios personalizados. En Brasil no hay rastreo
              ni solicitud. Tu respuesta no cambia el video ni la recompensa.
            </p>
          </>
        ),
      },
      {
        id: "meta",
        title: "Medición de nuestros anuncios en Facebook e Instagram",
        body: (
          <>
            <p>
              Usamos software de Meta para medir los anuncios del juego en Facebook e Instagram. Meta recibe un registro de
              instalación en Android y iOS. En iPhone y iPad también puede recibir la hora de apertura, duración e
              interrupciones. Puede recibir el identificador de publicidad cuando lo permites, en iPhone y iPad solo si
              autorizas el rastreo de Apple. Apple cuenta instalaciones de manera agregada sin ese identificador.
            </p>
            <p>
              En el Espacio Económico Europeo, Reino Unido y Suiza, Meta solo funciona si tu respuesta en el formulario de
              Google lo permite. Cuando pregunta el juego, debes autorizar anuncios y medición. En Brasil, la versión 1.0.4
              desactiva la medición de Meta. En otras regiones donde está activa de forma predeterminada solicitamos uso
              limitado de datos (Limited Data Use). Meta lo aplica donde está disponible. Si en iPhone o iPad pides a la app
              que no te rastree o desactivas el rastreo después, Meta sigue recibiendo registros de instalación y sesiones
              con uso limitado de datos y sin identificador de publicidad para medir campañas de forma agregada.
            </p>
            <p>
              Si retiras tu autorización de medición, el juego deja de generar registros para Meta y de solicitar envíos. Un
              envío ya programado o iniciado por Meta puede incluir registros creados cuando estaba permitida. Los demás
              permanecen en el teléfono mientras la opción esté desactivada. Durante ese tiempo el software de Meta tampoco
              se inicia al volver a abrir el juego. Meta trata los datos según sus propias condiciones. Consulta la <a
              href="https://www.facebook.com/privacy/policy/">política de privacidad de Meta</a>.
            </p>
          </>
        ),
      },
      {
        id: "choices",
        title: "Tus opciones",
        body: (
          <>
            <ul>
              <li>
                En el Espacio Económico Europeo, Reino Unido y Suiza aparece al iniciar el juego el formulario de Google
                cuando se requiere. Tus respuestas determinan los datos de juego, los anuncios personalizados, la medición
                publicitaria y Meta. Nada de eso comienza antes de que respondas.
              </li>
              <li>
                En Android el juego solicita permiso en Turquía y China, y en las regiones anteriores si no aparece el
                formulario de Google. Desde 1.0.2 comprueba la región del dispositivo y, en vez del país de Google Play, el
                país de la SIM o de la red móvil si no hay SIM. El dato solo se usa en el dispositivo para esta decisión. Si
                falta algún dato, por ejemplo en una tableta con solo wifi, también pregunta. Las dos casillas de privacidad
                están desmarcadas al inicio. Cada función requiere tu autorización. El juego conserva tu elección.
              </li>
              <li>
                En iPhone y iPad, la versión 1.0.4 ya no muestra dos solicitudes propias al iniciar. Donde no se requiere el
                formulario de Google, los datos de juego se comparten de forma predeterminada, según las restricciones
                regionales y tus elecciones previas. Puedes cambiarlo en Ajustes. Apple solicita el rastreo por separado.
              </li>
              <li>
                En la versión 1.0.4, si la región del dispositivo o la tienda de Apple indica Brasil, pedimos anuncios sin
                personalización, desactivamos la medición de Meta y omitimos la solicitud de rastreo de Apple. En Android
                también usamos el país del teléfono. Los datos de juego están activados salvo que se aplique una opción más
                restrictiva. Puedes desactivarlos.
              </li>
              <li>
                En los demás lugares, los datos de juego están activados de forma predeterminada, al igual que la
                personalización y medición de campañas donde se permite. En iPhone y iPad la personalización requiere permiso
                de rastreo de Apple. La medición limitada sin identificador se explica arriba. La edad tiene prioridad. Si se
                indica que eres menor de 18 años o falla una verificación obligatoria, se desactivan personalización y
                medición de Meta.
              </li>
            </ul>
            <p>
              Puedes abrir el formulario de Google o las opciones del juego en <strong>Ajustes › Servicios › Opciones de
              privacidad</strong> en cualquier momento. En iPhone y iPad, <strong>Ajustes › Servicios › Ajustes de
              rastreo</strong> abre el control de rastreo en Ajustes de iOS. Al desactivar los datos de juego se detiene su
              recopilación inmediatamente y se restablecen los datos locales de análisis con un nuevo identificador de
              instancia.
            </p>
          </>
        ),
      },
      {
        id: "crashes",
        title: "Informes de fallas y datos técnicos",
        body: (
          <>
            <p>
              El juego envía a Unity Diagnostics informes de cierres inesperados y errores para resolver problemas.
              Contienen un identificador de instalación sin vinculación a tu cuenta y se conservan 90 días. Al iniciar los
              servicios en línea de Unity, su software también puede enviar datos técnicos de funcionamiento. No hay
              interruptor en el juego para estos informes y las opciones de privacidad no los controlan. El servicio de
              compras de Unity puede enviar información técnica sobre errores de compra para diagnosticarlos.
            </p>
            <p>
              Desde 1.0.4 para iOS, si compartes datos de juego, también se puede enviar información de fallas a Google
              Firebase Crashlytics, incluso al volver a abrir el juego. Google procesa por nuestra cuenta trazas de
              ejecución, datos del dispositivo y la aplicación e identificadores de instalación para diagnosticar errores.
              Si Analytics está activo, los informes pueden incluir acciones previas a la falla. No agregamos el
              identificador de jugador. Google comienza a borrar estos informes después de 90 días. Dejar de compartir
              desactiva la recopilación automática de Crashlytics en el próximo inicio. Los informes de Unity se gestionan
              aparte.
            </p>
          </>
        ),
      },
      {
        id: "purchases",
        title: "Compras",
        body: (
          <>
            <p>
              La tienda vende tres paquetes de gemas y Monedas dobles. Las gemas sirven para comprar piezas de atuendos,
              paquetes de monedas y, desde 1.0.4, algunos vehículos. El contenido es fijo. Apple o Google recibe el pago y
              gestiona la tarjeta y el recibo. No recibimos datos de la tarjeta. El juego recibe el resultado de la tienda y
              guarda un identificador irreversible por compra entregada para evitar duplicados. Saldos y compras se guardan
              en el dispositivo y, si vinculaste tu progreso, en el respaldo en la nube para recuperarlos. Si aceptaste
              compartir datos de juego, Google Analytics para Firebase registra producto, precio y moneda. Podemos usarlos
              para medir nuestras campañas bajo las mismas reglas. Puedes restaurar compras en <strong>Ajustes ›
              Servicios</strong> y en la tienda.
            </p>
          </>
        ),
      },
      {
        id: "others",
        title: "Quién más trata los datos",
        body: (
          <>
            <ul>
              <li>
                Unity Technologies opera Unity Diagnostics y las funciones en línea, como cuenta, amigos, salas, Cloud Save,
                revisión de nombres, clasificación de la Liga, regalos, validación de usuario y contraseña y respaldo de
                progreso de cuentas vinculadas. Actúa por nuestra cuenta como encargado del tratamiento. Consulta la <a
                href="https://unity.com/legal/game-player-and-app-user-privacy-policy">política de privacidad de Unity para
                jugadores</a>.
              </li>
              <li>
                Google actúa como encargado para Google Analytics para Firebase y Crashlytics en iOS. Opera según sus propias
                condiciones AdMob, que muestra los anuncios, su formulario de consentimiento y Google Ads, que mide nuestras
                campañas. También ofrece Iniciar sesión con Google, Google Play y, en Android desde 1.0.2, el acceso con
                Google Play Juegos y los pagos en Google Play. Consulta la <a
                href="https://policies.google.com/privacy">política de privacidad de Google</a> y <a
                href="https://policies.google.com/technologies/partner-sites">cómo utiliza información de aplicaciones que
                usan sus servicios</a>.
              </li>
              <li>
                Meta Platforms mide nuestros anuncios en Facebook e Instagram según sus propias condiciones. Consulta la <a
                href="https://www.facebook.com/privacy/policy/">política de privacidad de Meta</a>.
              </li>
              <li>
                Apple opera el App Store, sus pagos, Iniciar sesión con Apple, Game Center, la solicitud de rastreo y su
                propia medición de instalaciones. Consulta la <a href="https://www.apple.com/legal/privacy/">política de
                privacidad de Apple</a>.
              </li>
            </ul>
            <p>Cada proveedor trata los datos según su propia política de privacidad.</p>
            <h3>Uso de datos por parte de Unity</h3>
            <p>
              La configuración de Unity admite datos esenciales y datos técnicos recomendados, como información de sesión y
              rendimiento del motor. Unity puede usar datos agregados para mejorar sus servicios conforme a su política.
            </p>
            <p>
              El juego establece como denegado el consentimiento para Unity Analytics y Unity Ads. Los servicios en línea de
              Unity y Unity Diagnostics funcionan por separado.
            </p>
          </>
        ),
      },
      {
        id: "deleting",
        title: "Conservación y eliminación de datos",
        body: (
          <>
            <ul>
              <li>
                Los datos en línea, incluidos el perfil público, resultados de salas, registro del servicio de nombres y
                respaldo en la nube, se conservan mientras exista tu cuenta de jugador.
              </li>
              <li>
                Tu entrada de la Liga se conserva hasta que desactives <strong>Ajustes › Servicios › Mostrarme en la
                clasificación</strong> o elimines tu cuenta.
              </li>
              <li>
                Los registros de regalos bajo una versión ofuscada de tu identificador permanecen tras eliminar la cuenta.
              </li>
              <li>La retención en Analytics es de 14 meses.</li>
              <li>
                Unity guarda informes de fallas 90 días. Para iOS desde la versión 1.0.4, Google comienza a borrar datos de
                Crashlytics después de 90 días.
              </li>
              <li>
                Tras desactivar los datos de juego o eliminar la cuenta, el juego conserva el identificador de instancia solo
                en tu dispositivo hasta 90 días para que aún puedas solicitar la eliminación de esos datos.
              </li>
              <li>El progreso guardado en tu dispositivo permanece ahí.</li>
            </ul>
            <p>
              Usa <strong>Ajustes › Servicios › Eliminar cuenta</strong> o escríbenos por correo. Se eliminan la cuenta de
              jugador, el perfil público con nombre, el registro de nombres, resultados guardados con el perfil, entrada de
              la Liga, lista de amigos con solicitudes y bloqueos, respaldo en la nube y métodos de acceso (Apple, Google,
              Game Center, Google Play Juegos, usuario y contraseña). Si usaste Apple, el juego le pide revocar el acceso a
              tu cuenta de Apple. Si falla, te indica cómo quitarlo en Ajustes de iOS. El progreso local permanece hasta
              desinstalar el juego. Eliminar la cuenta no reembolsa compras. Consulta los pasos en la <a
              href="/sledlings/delete-account?lang=es">página de eliminación de cuenta</a>.
            </p>
            <p>
              Al eliminar la cuenta también se desactivan los datos de juego en el dispositivo y se restablece su
              identificador. Siguen desactivados donde estés hasta que los actives en <strong>Ajustes › Servicios › Opciones
              de privacidad</strong> o cambies de no a sí la opción de datos de juego en el formulario de Google donde se
              usa. Abrir el formulario sin cambiar la respuesta no los activa. Tus opciones de anuncios y Meta se conservan.
            </p>
            <p>
              Los datos ya enviados a Google no se vinculan a tu nombre ni a tu cuenta. Solo podemos encontrarlos por el
              identificador de instancia. En <strong>Ajustes › Servicios › Solicitar que borren mis datos de juego</strong>
              se abre un correo con los identificadores correspondientes. Envíalo y solicitaremos a Google la eliminación y
              te confirmaremos la solicitud. Google completa el proceso en unos dos meses. También puedes hacerlo hasta 90
              días después de desactivar los datos de juego o borrar la cuenta.
            </p>
          </>
        ),
      },
      {
        id: "purposes",
        title: "Por qué usamos los datos",
        body: (
          <>
            <p>
              Usamos datos de cuenta, sala y compra para prestar los servicios solicitados conforme a nuestro acuerdo. Jugar
              en línea requiere un identificador de jugador. Puedes jugar a solas sin crear cuenta. Nos basamos en intereses
              legítimos para proteger a los jugadores, atender consultas y corregir fallas, incluidos los diagnósticos de
              Unity. Atendemos solicitudes y conservamos registros cuando lo exige la ley.
            </p>
            <p>
              Cuando pedimos permiso para datos de juego, Crashlytics en iOS, anuncios personalizados o medición de
              campañas, la base es tu consentimiento. Donde la ley lo permite nos basamos en intereses legítimos para
              entender el rendimiento y financiar el juego con anuncios opcionales. Puedes cambiar de opinión en cualquier
              momento. Retirar el consentimiento no afecta la licitud del tratamiento previo.
            </p>
            <p>
              Desde iOS 26.4 el juego solo solicita un rango de edad si Apple indica que es obligatorio. En Android, Google
              Play puede proporcionar una señal de edad. Solo se usa en el dispositivo para limitar anuncios a menores de 18
              años. No guardamos el rango ni lo incluimos en análisis de juego. No tomamos decisiones exclusivamente
              automatizadas con efectos jurídicos o de importancia similar.
            </p>
          </>
        ),
      },
      {
        id: "rights",
        title: "Tus derechos",
        body: (
          <>
            <p>
              Según dónde vivas, por ejemplo en la Unión Europea, Reino Unido o Turquía (KVKK), puedes tener derechos de
              acceso, rectificación, eliminación, portabilidad, limitación y oposición. Escríbenos a {mail} para ejercerlos.
              También puedes presentar una queja ante tu autoridad de protección de datos. El responsable es
              {DATA_CONTROLLER}.
            </p>
          </>
        ),
      },
      {
        id: "contact",
        title: "Contacto",
        body: (
          <>
            <p>
              Si tienes preguntas sobre esta política, escribe a {mail}. Solo usamos tu mensaje y dirección para responder.
              El <a href="/kvkk?lang=en#processing">aviso de datos personales (KVKK)</a> explica cómo tratamos los correos
              de soporte.
            </p>
          </>
        ),
      },
      {
        id: "changes",
        title: "Cambios",
        body: (
          <>
            <p>
              Si cambia el uso de datos en el juego, primero actualizaremos esta página y la fecha de vigencia.
            </p>
            <ul>
              <li>
                <time dateTime="2026-12-20">20 de diciembre de 2026</time> — Sledlings es para todo público y tiene
                clasificación 9+ en el App Store. Explicamos qué ocurre si Apple indica que un jugador es menor de 18 años,
                cuándo aparece la solicitud de rastreo en 1.0.4 y qué recibe Meta si rechazas el rastreo.
              </li>
              <li>
                <time dateTime="2026-12-17">17 de diciembre de 2026</time> — Explicamos la Liga, regalos, información visible
                para amigos, misiones diarias y recordatorio en 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-15">15 de diciembre de 2026</time> — Aclaramos el tratamiento de datos de juego por
                Google, los videos opcionales y los informes de fallas de iOS en 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-03">3 de diciembre de 2026</time> — En 1.0.2 explicamos las compras, el respaldo de
                progreso, los nombres propios, los datos de juego, los efectos de eliminar la cuenta y cómo Android decide
                cuándo preguntar por los datos y anuncios.
              </li>
            </ul>
          </>
        ),
      },
    ],
  };
}
