"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  COOKIE_NOTICE_STORAGE_KEY,
  createCookieNoticeRecord,
  parseCookieNoticeRecord,
  type CookieLanguage,
} from "@/lib/cookie-preferences";
import { language, studioLanguage } from "@/lib/sledlings-languages";
import { usePathname } from "next/navigation";
import styles from "./CookieNotice.module.css";

const OPEN_SETTINGS_EVENT = "simpleideas:open-cookie-settings";

const COPY = {
  en: {
    title: "Privacy & cookies",
    notice: "This website does not use advertising or analytics cookies.",
    noticeDetail: "If you dismiss this notice, we remember that choice only in this browser for up to 180 days.",
    acknowledge: "Got it",
    settings: "Cookie settings",
    policy: "Cookie notice",
    kvkk: "KVKK information notice",
    settingsTitle: "Your browser storage",
    intro: "There are no optional cookies to accept or reject on this website. This notice does not give permission for data processing in our apps.",
    requiredTitle: "Notice preference",
    requiredStatus: "Stored only after your choice",
    requiredBody: "Selecting “Got it” stores the notice version, acknowledgment time and expiry time in your browser’s local storage. It does not contain an identifier and is not sent to our server.",
    analyticsTitle: "Analytics & advertising",
    analyticsBody: "The Sledlings game and invite pages count visits and button taps without analytics cookies. The event records exclude names and friend codes. Pages do not load external analytics scripts or advertising pixels.",
    duration: "Retention: up to 180 days. Expired records are removed when you next visit.",
    saved: "This browser has a saved acknowledgment.",
    unsaved: "No acknowledgment is saved in this browser.",
    unavailable: "Your browser blocked local storage. You can still use the website; this notice may appear again on your next visit.",
    clear: "Delete saved choice",
    cleared: "Your saved choice has been deleted. The notice will appear again.",
    clearFailed: "Your browser did not allow us to delete the record. You can remove this site’s data in your browser settings.",
    close: "Close",
    dismissForNow: "Close for this visit",
  },
  tr: {
    title: "Gizlilik ve çerezler",
    notice: "Bu web sitesi reklam veya analiz çerezi kullanmaz.",
    noticeDetail: "Bu bildirimi kapatmayı seçerseniz tercihinizi yalnızca bu tarayıcıda en fazla 180 gün hatırlarız.",
    acknowledge: "Anladım",
    settings: "Çerez ayarları",
    policy: "Çerez aydınlatması",
    kvkk: "KVKK aydınlatma metni",
    settingsTitle: "Tarayıcınızdaki kayıtlar",
    intro: "Bu web sitesinde kabul veya reddetmeniz gereken isteğe bağlı çerez bulunmaz. Bu bildirim, uygulamalarımızdaki veri işlemleri için izin vermez.",
    requiredTitle: "Bildirim tercihi",
    requiredStatus: "Yalnızca seçiminizden sonra kaydedilir",
    requiredBody: "“Anladım” seçeneği; bildirim sürümünü, kapatılma zamanını ve geçerlilik bitişini tarayıcınızın yerel depolamasına kaydeder. Bu kayıt bir kimlik bilgisi içermez ve sunucumuza gönderilmez.",
    analyticsTitle: "Analiz ve reklam",
    analyticsBody: "Sledlings oyun ve davet sayfaları ziyaretleri ve düğme tıklamalarını analitik çerezi olmadan sayar. Olay kayıtlarında ad veya arkadaş kodu yer almaz. Sayfalar harici analiz betiği veya reklam pikseli yüklemez.",
    duration: "Saklama: en fazla 180 gün. Süresi dolan kayıt, sonraki ziyaretinizde silinir.",
    saved: "Bu tarayıcıda bildirimi kapatma tercihiniz kayıtlı.",
    unsaved: "Bu tarayıcıda kaydedilmiş bir bildirim tercihi yok.",
    unavailable: "Tarayıcınız yerel depolamayı engelledi. Siteyi kullanabilirsiniz; bu bildirim sonraki ziyaretinizde yeniden görünebilir.",
    clear: "Kayıtlı tercihimi sil",
    cleared: "Kayıtlı tercihiniz silindi. Bildirim yeniden gösterilecek.",
    clearFailed: "Tarayıcınız kaydı silmemize izin vermedi. Tarayıcı ayarlarından bu sitenin verilerini silebilirsiniz.",
    close: "Kapat",
    dismissForNow: "Bu ziyaret için kapat",
  },
  de: {
    title: "Datenschutz und Cookies",
    notice: "Diese Website verwendet keine Werbe- oder Analyse-Cookies.",
    noticeDetail: "Wenn du den Hinweis bestätigst, speichern wir deine Auswahl nur in diesem Browser für bis zu 180 Tage.",
    acknowledge: "Verstanden",
    settings: "Cookie-Einstellungen",
    policy: "Cookie-Hinweis",
    kvkk: "Datenschutzhinweis (KVKK)",
    settingsTitle: "Daten in deinem Browser",
    intro: "Es gibt keine optionalen Cookies, die du annehmen oder ablehnen musst. Dieser Hinweis erteilt keine Einwilligung zur Datenverarbeitung in unseren Apps.",
    requiredTitle: "Bestätigung des Hinweises",
    requiredStatus: "Erst nach deiner Auswahl gespeichert",
    requiredBody: "Mit „Verstanden“ speichert der Browser die Version des Hinweises, den Zeitpunkt der Bestätigung und das Ablaufdatum lokal. Der Eintrag enthält keine Kennung und wird nicht an unseren Server gesendet.",
    analyticsTitle: "Analyse und Werbung",
    analyticsBody: "Die Spiel- und Einladungsseiten von Sledlings zählen Besuche und Klicks ohne Analyse-Cookies. Namen und Freundescodes werden dabei nicht erfasst. Es werden keine externen Analyseskripte oder Werbepixel geladen.",
    duration: "Der Eintrag bleibt bis zu 180 Tage gespeichert. Nach Ablauf wird er beim nächsten Besuch gelöscht.",
    saved: "Deine Bestätigung ist in diesem Browser gespeichert.",
    unsaved: "In diesem Browser ist keine Bestätigung gespeichert.",
    unavailable: "Dein Browser blockiert die lokale Speicherung. Du kannst die Website weiter nutzen. Der Hinweis erscheint eventuell beim nächsten Besuch erneut.",
    clear: "Auswahl löschen",
    cleared: "Die Auswahl wurde gelöscht. Der Hinweis wird erneut angezeigt.",
    clearFailed: "Der Browser hat das Löschen verhindert. Du kannst die Websitedaten in den Browsereinstellungen entfernen.",
    close: "Schließen",
    dismissForNow: "Für diesen Besuch schließen",
  },
  es: {
    title: "Privacidad y cookies",
    notice: "Este sitio no usa cookies de publicidad ni de análisis.",
    noticeDetail: "Si confirmas que leíste el aviso, guardamos tu elección solo en este navegador hasta por 180 días.",
    acknowledge: "Entendido",
    settings: "Configuración de cookies",
    policy: "Aviso de cookies",
    kvkk: "Aviso de privacidad (KVKK)",
    settingsTitle: "Datos guardados en tu navegador",
    intro: "Este sitio no tiene cookies opcionales que debas aceptar o rechazar. Este aviso no autoriza el tratamiento de datos en nuestras aplicaciones.",
    requiredTitle: "Preferencia del aviso",
    requiredStatus: "Solo se guarda después de que elijas",
    requiredBody: "Al seleccionar «Entendido», se guardan en el navegador la versión del aviso, la hora de confirmación y la fecha de vencimiento. El registro no incluye identificadores ni se envía a nuestro servidor.",
    analyticsTitle: "Análisis y publicidad",
    analyticsBody: "Las páginas del juego y de invitaciones de Sledlings cuentan las visitas y los toques en botones sin cookies de análisis. Los registros no incluyen nombres ni códigos de amistad. No se cargan programas externos de análisis ni píxeles publicitarios.",
    duration: "El registro se conserva hasta 180 días. Al vencer, se elimina en tu siguiente visita.",
    saved: "Se guardó tu confirmación en este navegador.",
    unsaved: "No hay una confirmación guardada en este navegador.",
    unavailable: "Tu navegador bloqueó el almacenamiento local. Puedes usar el sitio, aunque es posible que el aviso vuelva a aparecer en tu siguiente visita.",
    clear: "Borrar mi elección",
    cleared: "Se borró tu elección. Volverás a ver el aviso.",
    clearFailed: "Tu navegador impidió borrar el registro. Puedes eliminar los datos del sitio desde la configuración del navegador.",
    close: "Cerrar",
    dismissForNow: "Cerrar durante esta visita",
  },
  pt: {
    title: "Privacidade e cookies",
    notice: "Este site não usa cookies de publicidade ou análise.",
    noticeDetail: "Se você confirmar a leitura do aviso, guardaremos sua escolha somente neste navegador por até 180 dias.",
    acknowledge: "Entendi",
    settings: "Configurações de cookies",
    policy: "Aviso de cookies",
    kvkk: "Aviso de privacidade (KVKK)",
    settingsTitle: "Dados armazenados no navegador",
    intro: "Não há cookies opcionais para aceitar ou recusar neste site. Este aviso não autoriza o tratamento de dados em nossos aplicativos.",
    requiredTitle: "Preferência do aviso",
    requiredStatus: "Só é salva após sua escolha",
    requiredBody: "Ao selecionar “Entendi”, você salva a versão do aviso, o horário da confirmação e a data de validade no armazenamento local do navegador. O registro não contém identificadores nem é enviado ao nosso servidor.",
    analyticsTitle: "Análise e publicidade",
    analyticsBody: "As páginas do jogo e de convites do Sledlings contam visitas e toques nos botões sem cookies de análise. Os registros não incluem nomes nem códigos de amizade. As páginas não carregam scripts externos de análise nem pixels de publicidade.",
    duration: "O registro é mantido por até 180 dias. Após o vencimento, ele é apagado na próxima visita.",
    saved: "Há uma confirmação salva neste navegador.",
    unsaved: "Não há confirmação salva neste navegador.",
    unavailable: "O navegador bloqueou o armazenamento local. Você ainda pode usar o site, mas o aviso pode aparecer de novo na próxima visita.",
    clear: "Apagar escolha",
    cleared: "Sua escolha foi apagada. O aviso aparecerá de novo.",
    clearFailed: "O navegador não permitiu apagar o registro. Você pode remover os dados deste site nas configurações do navegador.",
    close: "Fechar",
    dismissForNow: "Fechar nesta visita",
  },
} as const;

function browserLanguage(): CookieLanguage {
  const explicit = new URLSearchParams(window.location.search).get("lang");
  if (/^\/sledlings(?:\/|$)/.test(window.location.pathname)) {
    return language(explicit ?? undefined, window.location.pathname.startsWith("/sledlings/friend") ? "tr" : "en");
  }
  if (explicit === "en" || explicit === "tr") return explicit;
  return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
}

interface OpenSettingsDetail {
  lang?: CookieLanguage;
  trigger?: HTMLElement;
}

/** Safe to render inside a Server Component footer. The notice owns the dialog. */
export function CookieSettingsButton({ className, lang }: { className?: string; lang?: CookieLanguage }) {
  const labelLanguage = lang ?? "en";
  return (
    <button
      type="button"
      className={[styles.settingsLink, className].filter(Boolean).join(" ")}
      aria-haspopup="dialog"
      lang={labelLanguage}
      onClick={(event) => {
        window.dispatchEvent(
          new CustomEvent<OpenSettingsDetail>(OPEN_SETTINGS_EVENT, {
            detail: { lang: lang ?? browserLanguage(), trigger: event.currentTarget },
          }),
        );
      }}
    >
      {COPY[labelLanguage].settings}
    </button>
  );
}

/** What this browser has stored for the notice. A string so useSyncExternalStore can compare snapshots. */
type StoredStatus = "saved" | "none" | "invalid" | "unavailable";
const STORE_CHANGED_EVENT = "simpleideas:cookie-notice-store";

function readStoredStatus(): StoredStatus {
  try {
    const raw = window.localStorage.getItem(COOKIE_NOTICE_STORAGE_KEY);
    if (raw === null) return "none";
    // Expiry is checked here too, so a record that runs out while the tab is open counts as gone.
    return parseCookieNoticeRecord(raw) ? "saved" : "invalid";
  } catch {
    return "unavailable";
  }
}

function subscribeToStore(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === COOKIE_NOTICE_STORAGE_KEY || event.key === null) onChange();
  };
  const onVisibility = () => {
    if (document.visibilityState === "visible") onChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORE_CHANGED_EVENT, onChange);
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORE_CHANGED_EVENT, onChange);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("languagechange", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("languagechange", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

const serverStatus = (): StoredStatus | null => null;
const serverLanguage = (): CookieLanguage => "en";

export function CookieNotice() {
  // null on the server and during hydration: the notice only appears once the browser has been read.
  const pathname = usePathname();
  const inlineNotice = pathname === "/sledlings" || /^\/sledlings\/friend(?:\/|$)/.test(pathname);
  const status = useSyncExternalStore<StoredStatus | null>(subscribeToStore, readStoredStatus, serverStatus);
  const pageLang = useSyncExternalStore(subscribeToLanguage, browserLanguage, serverLanguage);
  const [dialogLang, setDialogLang] = useState<CookieLanguage | null>(null);
  const [dismissedForVisit, setDismissedForVisit] = useState(false);
  const [writeFailed, setWriteFailed] = useState(false);
  const [feedback, setFeedback] = useState<"cleared" | "clearFailed" | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const bodyOverflowRef = useRef<string | null>(null);
  const lang = dialogLang ?? pageLang;
  const copy = COPY[lang];
  const saved = status === "saved";
  const storageUnavailable = status === "unavailable" || writeFailed;
  const showNotice = status !== null && !saved && !dismissedForVisit;

  const openSettings = useCallback((nextLang: CookieLanguage, trigger?: HTMLElement) => {
    setDialogLang(nextLang);
    setFeedback(null);
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    returnFocusRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    bodyOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
  }, []);

  function restoreAfterDialog() {
    setDialogLang(null);
    if (bodyOverflowRef.current !== null) {
      document.body.style.overflow = bodyOverflowRef.current;
      bodyOverflowRef.current = null;
    }
    if (returnFocusRef.current?.isConnected) returnFocusRef.current.focus();
    returnFocusRef.current = null;
  }

  // Delete only our own obsolete record. A first visit creates no browser storage.
  useEffect(() => {
    if (status !== "invalid") return;
    try {
      window.localStorage.removeItem(COOKIE_NOTICE_STORAGE_KEY);
      window.dispatchEvent(new Event(STORE_CHANGED_EVENT));
    } catch {
      // Storage became unavailable; the next read reports it.
    }
  }, [status]);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<OpenSettingsDetail>).detail;
      openSettings(detail?.lang ?? browserLanguage(), detail?.trigger);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, onOpen);
  }, [openSettings]);

  useEffect(
    () => () => {
      if (bodyOverflowRef.current !== null) document.body.style.overflow = bodyOverflowRef.current;
    },
    [],
  );

  function acknowledge() {
    try {
      window.localStorage.setItem(COOKIE_NOTICE_STORAGE_KEY, JSON.stringify(createCookieNoticeRecord()));
      setWriteFailed(false);
      window.dispatchEvent(new Event(STORE_CHANGED_EVENT));
      dialogRef.current?.close();
    } catch {
      setWriteFailed(true);
    }
  }

  function clearRecord() {
    try {
      window.localStorage.removeItem(COOKIE_NOTICE_STORAGE_KEY);
      setWriteFailed(false);
      setDismissedForVisit(false);
      setFeedback("cleared");
      window.dispatchEvent(new Event(STORE_CHANGED_EVENT));
    } catch {
      setFeedback("clearFailed");
    }
  }

  return (
    <>
      {showNotice ? (
        <section className={inlineNotice ? `${styles.notice} ${styles.inlineNotice}` : styles.notice} lang={lang} aria-labelledby="cookie-notice-title">
          <div className={styles.noticeText}>
            <h2 id="cookie-notice-title">{copy.title}</h2>
            {/* The retention sentence is hidden on phones to keep the card small; the settings dialog repeats it. */}
            <p>
              {copy.notice} <span className={styles.noticeDetail}>{copy.noticeDetail}</span>
            </p>
            <a href={`/cookies?lang=${studioLanguage(lang)}`}>{copy.policy}</a>
            <span aria-hidden="true"> · </span>
            <a href={`/kvkk?lang=${studioLanguage(lang)}`}>{copy.kvkk}</a>
            {storageUnavailable ? <p className={styles.status} role="status">{copy.unavailable}</p> : null}
          </div>
          <div className={styles.actions}>
            <button type="button" className={styles.button} onClick={(event) => openSettings(browserLanguage(), event.currentTarget)}>
              {copy.settings}
            </button>
            <button type="button" className={`${styles.button} ${styles.primary}`} onClick={acknowledge}>
              {copy.acknowledge}
            </button>
            {storageUnavailable ? (
              <button type="button" className={styles.textButton} onClick={() => setDismissedForVisit(true)}>{copy.dismissForNow}</button>
            ) : null}
          </div>
        </section>
      ) : null}

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        lang={lang}
        aria-labelledby="cookie-settings-title"
        aria-describedby="cookie-settings-intro"
        onClose={restoreAfterDialog}
      >
        <div className={styles.dialogBody}>
          <div className={styles.dialogHeading}>
            <h2 id="cookie-settings-title">{copy.settingsTitle}</h2>
            <button type="button" className={styles.close} aria-label={copy.close} onClick={() => dialogRef.current?.close()} autoFocus>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
          <p id="cookie-settings-intro">{copy.intro}</p>

          <section className={styles.category}>
            <h3>{copy.requiredTitle}</h3>
            <span className={styles.badge}>{copy.requiredStatus}</span>
            <p>{copy.requiredBody}</p>
            <p className={styles.detail}>{copy.duration}</p>
          </section>
          <section className={styles.category}>
            <h3>{copy.analyticsTitle}</h3>
            <p>{copy.analyticsBody}</p>
          </section>

          <p className={styles.detail}>{saved ? copy.saved : copy.unsaved}</p>
          {storageUnavailable ? <p className={styles.status} role="status">{copy.unavailable}</p> : null}
          {feedback ? <p className={styles.status} role="status">{copy[feedback]}</p> : null}
          <div className={styles.policyLinks}>
            <a href={`/cookies?lang=${studioLanguage(lang)}`}>{copy.policy}</a>
            <a href={`/kvkk?lang=${studioLanguage(lang)}`}>{copy.kvkk}</a>
          </div>
          <div className={styles.dialogActions}>
            <button type="button" className={styles.button} onClick={clearRecord}>{copy.clear}</button>
            <button type="button" className={`${styles.button} ${styles.primary}`} onClick={() => dialogRef.current?.close()}>{copy.close}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
