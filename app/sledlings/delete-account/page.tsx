import { translations, UPDATED } from "./translations";
import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import type { LegalLang } from "@/lib/legal";
import { USERNAME_YOURS, savingWays } from "@/lib/sledlings-signin";
import { LegalDoc, legalDocMetadata, readPolicyLang, type PolicyLang, type LegalCopy, type SearchParams } from "../LegalDoc";
import styles from "../sledlings.module.css";

/*
 * Sledlings: Kart Rush account deletion page. Google Play asks for this address ("Delete account URL" in Data
 * safety), and the game's delete dialog links here ("Account deletion help"): never move it without a 301. It names
 * the game and the developer as on the store listing, gives the steps in the game (Settings › Services › Delete
 * account) and by email, how to have play data that Google Analytics already received deleted (Ask to delete my play
 * data), and what is deleted and what is not. English is the default; `?lang=tr` serves Turkish.
 * Keep it in line with the privacy policy (../privacy/page.tsx), sections "analytics", "choices" and "deleting".
 *
 * Matched to store version 1.0.2 (submitted to Apple as build 65 on 3 December 2026; facts: Race
 * docs/site/site-update-1.0.2.md sections 1 to 7, 2 December 2026, checked in UgsOnline.DeleteAccount on online/rooms
 * 026514f98 and 5a44a55c1). The ways an account was saved come from lib/sledlings-signin.ts (section 7.5). The Services page has no "Privacy & data" group any more.
 * Order: the confirmation, then the name service's record is removed (two tries; if both fail nothing is deleted and
 * the game says "Your online account is still here. Try again."), then, for an account linked with Sign in with
 * Apple, Apple's sheet and the revocation request, then the cloud backup, profile, room results, friends and the
 * Unity account with its sign-in links. If the revocation fails the account is still deleted and the game says how to
 * remove it in iOS Settings. Not seen yet on a phone in a store build (the advisor's note): the Apple sheet and
 * deletion itself; correct this page before it goes live if the owner's phone test of build 60 differs.
 *
 * Matched to the store version 1.0.0 (game code at 10de45bb and online/rooms 2a0158b1, labels from SettingsPanel.cs
 * and UgsOnline.cs): the dialog "Delete online account?" with Cancel / Delete account / Account deletion help; the
 * result "Online account deleted. Your progress on this device is still here." (the row reads "Delete account" from
 * online/rooms 005fee30 on). Deletion removes the Unity account, Cloud Save (profile and room results), friends,
 * requests and blocks, and withdraws play data (resetAnalyticsData). From 1.0.1 (game commit 226a9d81, report
 * docs/store/report-1.0.1.md) a successful deletion keeps play data off on that device in every region until an
 * explicit opt-in in Manage privacy choices or a no-to-yes change in Google's form; ad and Meta choices are not changed. "Ask to delete my play
 * data" emails the app-instance ID(s) (subject "Sledlings play data deletion"); IDs captured at withdrawal or
 * deletion are kept on the device for 90 days, so the request also works afterwards. "Within 30 days" is our
 * commitment, as for account deletion by email.
 */

const PAGE_PATH = "/sledlings/delete-account";

const SUBJECT = { en: "Delete my Sledlings account", tr: "Sledlings hesabımı silin" };
const mailFor = (lang: LegalLang) => (
  <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(SUBJECT[lang])}`}>{CONTACT_EMAIL}</a>
);

/* The ways an account can be saved and is removed with it, as the submitted build has them on. */
const WAYS: Record<LegalLang, string> = {
  en: savingWays("all", "en", USERNAME_YOURS).join(", "),
  tr: savingWays("all", "tr", USERNAME_YOURS).join(", "),
};

/* In-game labels, as the game shows them. */
const en = (text: string) => <strong lang="en">{text}</strong>;
const ASK_PATH = "Settings › Services › Ask to delete my play data";
const CHOICES_PATH = "Settings › Services › Manage privacy choices";
const DELETE_PATH = "Settings › Services › Delete account";

const COPY: Record<PolicyLang, LegalCopy> = {
  ...translations,
  en: {
    metaTitle: "Delete your account · Sledlings: Kart Rush",
    metaDescription:
      "How to delete your Sledlings: Kart Rush player account and its data, in the game (Settings › Services › Delete account) or by email, how to have your play data deleted, and what is deleted.",
    title: "Delete your account",
    meta: (
      <>
        Sledlings: Kart Rush · Simple Ideas · Last updated: <time dateTime={UPDATED}>17 December 2026</time>
      </>
    ),
    intro: (
      <>
        This page explains how to delete your player account in Sledlings: Kart Rush, a game published by Simple Ideas,
        and the data that goes with it. You can do it in the game or by email.
      </>
    ),
    summaryLabel: "In short",
    summary: [
      <>In the game: {en(DELETE_PATH)}.</>,
      <>By email: write to {mailFor("en")} with your name and friend code from the game.</>,
      `Deleting removes your player account, your public profile with your name and the results of your races in rooms, your League entry, the record our name service keeps for your name, your friends list with its requests and blocks, the cloud backup of your progress, and the ways you saved your account (${WAYS.en}). It also turns play data off on your device until you turn it on again. Your single-player progress on the device stays.`,
      <>
        Play data that Google Analytics has already received is deleted when you ask: use{" "}
        {en("Ask to delete my play data")}, also after you have deleted your account.
      </>,
    ],
    contentsLabel: "On this page",
    sections: [
      {
        id: "in-game",
        title: "Delete your account in the game",
        body: (
          <>
            <ol className={styles.steps}>
              <li>Open Sledlings: Kart Rush, go to {en("Settings")} and open the {en("Services")} tab.</li>
              <li>Under {en("Services")}, tap {en("Delete account")}.</li>
              <li>
                The game asks {en("Delete online account?")} Tap {en("Delete account")} to confirm.
              </li>
              <li>
                If your account is saved with Sign in with Apple, Apple asks you to confirm with your Apple account.
                The game uses this to ask Apple to revoke its access. If that cannot be completed, the account is still
                deleted and the game tells you how to remove the game under Sign in with Apple in iOS Settings.
              </li>
              <li>When it is done, the game shows {en("Online account deleted. Your progress on this device is still here.")}</li>
            </ol>
            <p>
              If the game cannot reach its name service, it deletes nothing and asks you to try again. A second try
              usually works.
            </p>
            <p>
              The same window offers {en("Ask to delete my play data")}, if you also want the play data that Google
              Analytics already has deleted; see <a href="#play-data">the steps for your play data</a>.
            </p>
            <p>
              If you have never gone online (with {en("Online Race")} or {en("Friends")}, by opening the{" "}
              {en("League")} or by turning on {en("Show me in rankings")}), you have no player account to delete.
            </p>
          </>
        ),
      },
      {
        id: "email",
        title: "Delete your account by email",
        body: (
          <>
            <p>
              Write to {mailFor("en")} with the subject “{SUBJECT.en}”. Include your name and friend code from the game,
              so we can find your account. Your player account is anonymous: without them, we may not be able to tell
              which account is yours.
            </p>
            <p>
              We delete the account within 30 days of your email and reply to confirm when it is done. We do not need
              any other personal details from you.
            </p>
          </>
        ),
      },
      {
        id: "play-data",
        title: "Have your play data deleted",
        body: (
          <>
            <p>
              Play data is the gameplay analytics the game sends to Google Analytics for Firebase (see the{" "}
              <Link href="/sledlings/privacy#analytics">privacy policy</Link>). It is not linked to your name or your
              player account, so we need the game’s app-instance ID from your device to find it.
            </p>
            <ol className={styles.steps}>
              <li>Open {en(ASK_PATH)}.</li>
              <li>
                The game opens an email to us with the subject {en("Sledlings play data deletion")}, containing the
                app-instance ID and nothing else about you. Send it.
              </li>
              <li>Within 30 days of your email, we ask Google to delete the play data for that ID and reply to you. Google completes removal in about two months.</li>
            </ol>
            <p>
              This works while play data is on, and for up to 90 days after you turn it off or delete your account: the
              game keeps the ID on your device, and only there, for that long. After you have sent the email, tap{" "}
              {en("Sent")} beside the button to remove the kept ID. Play data that is not deleted on request is kept by
              Google for 14 months.
            </p>
          </>
        ),
      },
      {
        id: "what",
        title: "What is deleted, and what is not",
        body: (
          <>
            <h3>Deleted with your account</h3>
            <ul>
              <li>Your Unity player account, with your name and friend code</li>
              <li>The record our name service keeps for your name</li>
              <li>Your public profile (name, rider, vehicle and costume) and the results of your races in rooms</li>
              <li>Your League entry (name, rider, points and country)</li>
              <li>Your friends list, with its friend requests and the players you blocked</li>
              <li>The cloud backup of your progress, if you saved your progress to an account</li>
              <li>
                The ways you saved your account ({WAYS.en}). With Sign in with Apple, the game also asks Apple to
                revoke its access to your Apple account.
              </li>
              <li>
                Play data on your device: the game turns play data off and resets its ID. Play data then stays off on
                that device, wherever you are, until you turn it on again: at {en(CHOICES_PATH)}, or, where Google’s
                consent form is used, by changing your answer for play data there from no to yes. Opening the form and
                leaving your earlier answer as it was keeps it off.
              </li>
            </ul>
            <h3>Not deleted with your account</h3>
            <ul>
              <li>
                Play data Google Analytics has already received. It is deleted when you ask (see{" "}
                <a href="#play-data">above</a>); otherwise Google keeps it for 14 months.
              </li>
              <li>
                Your choices for ads and for measuring our ads, which stay on your device. Change them at{" "}
                {en(CHOICES_PATH)}. What Google AdMob and Meta received for ads and their measurement is not linked to
                your player account; they keep it under their own policies.
              </li>
              <li>
                Your single-player progress on the device. It stays on your device; deleting the game removes it from
                the device.
              </li>
              <li>
                Your purchases. Deleting your account does not refund them, and the Coin Doubler stays with your Apple
                or Google account at the store.
              </li>
              <li>
                The records of our gift service, kept under a scrambled form of your player ID: when your game last
                checked for gifts, the gifts you received and a random ID for the game on your device.
              </li>
              <li>Unity keeps crash reports for 90 days. For iOS reports from version 1.0.4, Google starts removing Crashlytics data after 90 days.</li>
              <li>
                Emails you exchange with us, including reports about other players, which are handled as described in
                the <a href="/kvkk?lang=en#processing">personal data notice (KVKK)</a>.
              </li>
            </ul>
            <p>A deleted account cannot be restored.</p>
          </>
        ),
      },
      {
        id: "more",
        title: "More about your data",
        body: (
          <p>
            The <Link href="/sledlings/privacy">privacy policy</Link> explains what the game does with data and your
            rights. Questions: {mailFor("en")}.
          </p>
        ),
      },
    ],
  },
  tr: {
    metaTitle: "Hesabınızı silin · Sledlings: Kart Rush",
    metaDescription:
      "Sledlings: Kart Rush oyuncu hesabınızı ve verilerini oyunda (Ayarlar › Hizmetler › Hesabı sil) veya e-postayla nasıl silersiniz, oyun verilerinizi nasıl sildirirsiniz ve neler silinir.",
    title: "Hesabınızı silin",
    meta: (
      <>
        <span lang="en">Sledlings: Kart Rush</span> · Simple Ideas · Son güncelleme:{" "}
        <time dateTime={UPDATED}>17 Aralık 2026</time>
      </>
    ),
    intro: (
      <>
        Bu sayfa, Simple Ideas’ın yayımladığı <span lang="en">Sledlings: Kart Rush</span> oyunundaki oyuncu hesabınızı
        ve ona bağlı verileri nasıl sileceğinizi anlatır. Bunu oyunda veya e-postayla yapabilirsiniz. Menü adları oyunun Türkçe sürümündeki gibidir.
      </>
    ),
    summaryLabel: "Kısaca",
    summary: [
      <>Oyunda: <strong>Ayarlar › Hizmetler › Hesabı sil</strong>.</>,
      <>E-postayla: oyundaki adınız ve arkadaş kodunuzla birlikte {mailFor("tr")} adresine yazın.</>,
      `Silme işlemi oyuncu hesabınızı, adınız ve odalardaki yarışlarınızın sonuçlarıyla birlikte herkese açık profilinizi, Lig bölümündeki kaydınızı, ad hizmetimizin adınız için tuttuğu kaydı, istekleri ve engellemeleriyle birlikte arkadaş listenizi, ilerlemenizin bulut yedeğini ve hesabınızı kaydettiğiniz yolları (${WAYS.tr}) kaldırır. Ayrıca cihazınızda oyun verilerini siz yeniden açana kadar kapatır. Cihazdaki tek oyunculu ilerlemeniz kalır.`,
      <>
        Google Analytics’in daha önce aldığı oyun verileri siz istediğinizde silinir: hesabınızı sildikten sonra da{" "}
        <strong>Oyun verilerimin silinmesini iste</strong> seçeneğini kullanabilirsiniz.
      </>,
    ],
    contentsLabel: "Bu sayfada",
    sections: [
      {
        id: "in-game",
        title: "Hesabınızı oyunda silin",
        body: (
          <>
            <ol className={styles.steps}>
              <li>
                <span lang="en">Sledlings: Kart Rush</span>’ı açın, <strong>Ayarlar</strong> bölümüne gidin ve{" "}
                <strong>Hizmetler</strong> sekmesini açın.
              </li>
              <li>
                <strong>Hizmetler</strong> altında <strong>Hesabı sil</strong> seçeneğine dokunun.
              </li>
              <li>
                Oyun <strong>Çevrimiçi hesap silinsin mi?</strong> diye sorar. Onaylamak için <strong>Hesabı sil</strong> düğmesine
                dokunun.
              </li>
              <li>
                Hesabınız Apple ile Giriş Yap’a bağlıysa Apple sizden Apple
                hesabınızla onay ister. Oyun bunu, Apple’dan erişimini iptal etmesini istemek için kullanır. Bu
                tamamlanamazsa hesap yine de silinir ve oyun, oyunu iOS Ayarlar’ında Apple ile Giriş Yap altından nasıl
                kaldıracağınızı söyler.
              </li>
              <li>İşlem bitince oyun <strong>“Çevrimiçi hesap silindi. Bu cihazdaki ilerlemen duruyor.”</strong> mesajını gösterir.</li>
            </ol>
            <p>
              Oyun ad hizmetine ulaşamazsa hiçbir şeyi silmez ve yeniden denemenizi ister. İkinci deneme genellikle
              başarılı olur.
            </p>
            <p>
              Google Analytics’in daha önce aldığı oyun verilerinin de silinmesini istiyorsanız aynı pencere{" "}
              <strong>Oyun verilerimin silinmesini iste</strong> seçeneğini sunar; bkz.{" "}
              <a href="#play-data">oyun verileriniz için adımlar</a>.
            </p>
            <p>
              Hiç çevrim içi olmadıysanız (<strong>Çevrimiçi yarış</strong> veya <strong>Arkadaşlar</strong> ile, <strong>Lig</strong> bölümünü açarak ya da{" "}
              <strong>Sıralamalarda beni göster</strong> seçeneğini açarak) silinecek bir oyuncu hesabınız yoktur.
            </p>
          </>
        ),
      },
      {
        id: "email",
        title: "Hesabınızı e-postayla silin",
        body: (
          <>
            <p>
              {mailFor("tr")} adresine “{SUBJECT.tr}” konusuyla yazın. Hesabınızı bulabilmemiz için oyundaki adınızı ve
              arkadaş kodunuzu ekleyin. Oyuncu hesabınız anonimdir: bunlar olmadan hangi hesabın size ait olduğunu
              anlayamayabiliriz.
            </p>
            <p>
              Hesabı e-postanızdan itibaren 30 gün içinde siler ve tamamlandığında size yanıt veririz. Sizden başka bir
              kişisel bilgi istemeyiz.
            </p>
          </>
        ),
      },
      {
        id: "play-data",
        title: "Oyun verilerinizi sildirin",
        body: (
          <>
            <p>
              Oyun verileri, oyunun Google Analytics for Firebase’e gönderdiği oyun analitiğidir (bkz.{" "}
              <Link href="/sledlings/privacy?lang=tr#analytics">gizlilik politikası</Link>). Bu veriler adınıza veya
              oyuncu hesabınıza bağlı değildir; bu yüzden onları bulmak için cihazınızdaki oyunun uygulama örneği
              kimliğine ihtiyacımız var.
            </p>
            <ol className={styles.steps}>
              <li><strong>Ayarlar › Hizmetler › Oyun verilerimin silinmesini iste</strong> yolunu açın.</li>
              <li>
                Oyun, <strong>Sledlings oyun verilerini silme</strong> konulu ve uygulama örneği kimliğini içeren, sizinle ilgili
                başka hiçbir bilgi taşımayan bir e-posta açar. Bu e-postayı gönderin.
              </li>
              <li>E-postanızdan itibaren 30 gün içinde o kimliğe ait oyun verilerinin silinmesini Google’dan ister ve size yanıt veririz. Google silme işlemini yaklaşık iki ay içinde tamamlar.</li>
            </ol>
            <p>
              Bu, oyun verileri açıkken ve onları kapattıktan veya hesabınızı sildikten sonra 90 güne kadar çalışır:
              oyun kimliği bu süre boyunca yalnızca cihazınızda tutar. E-postayı gönderdikten sonra, tutulan kimliği
              kaldırmak için düğmenin yanındaki <strong>Gönderildi</strong> seçeneğine dokunun. İstek üzerine silinmeyen oyun verileri
              Google tarafından 14 ay saklanır.
            </p>
          </>
        ),
      },
      {
        id: "what",
        title: "Neler silinir, neler silinmez",
        body: (
          <>
            <h3>Hesabınızla birlikte silinenler</h3>
            <ul>
              <li>Adınız ve arkadaş kodunuzla birlikte Unity oyuncu hesabınız</li>
              <li>Ad hizmetimizin adınız için tuttuğu kayıt</li>
              <li>Herkese açık profiliniz (ad, karakter, araç ve kostüm) ve odalardaki yarışlarınızın sonuçları</li>
              <li>
                <span>Lig</span> bölümündeki kaydınız (ad, karakter, puan ve ülke)
              </li>
              <li>Arkadaşlık istekleri ve engellediğiniz oyuncularla birlikte arkadaş listeniz</li>
              <li>İlerlemenizi bir hesaba kaydettiyseniz ilerlemenizin bulut yedeği</li>
              <li>
                Hesabınızı kaydettiğiniz yollar ({WAYS.tr}). Apple ile Giriş Yap’ta oyun ayrıca Apple’dan, Apple
                hesabınıza erişimini iptal etmesini ister.
              </li>
              <li>
                Cihazınızdaki oyun verileri: oyun, oyun verilerini kapatır ve kimliğini sıfırlar. Oyun verileri bundan
                sonra, nerede olursanız olun, siz yeniden açana kadar o cihazda kapalı kalır: <strong>Ayarlar › Hizmetler › Gizlilik tercihleri</strong> yolundan
                ya da Google’ın izin formunun kullanıldığı yerlerde oradaki oyun verileri cevabınızı hayırdan evete
                çevirerek. Formu açıp önceki cevabınızı olduğu gibi bırakmak oyun verilerini kapalı tutar.
              </li>
            </ul>
            <h3>Hesabınızla birlikte silinmeyenler</h3>
            <ul>
              <li>
                Google Analytics’in daha önce aldığı oyun verileri. Siz istediğinizde silinir (bkz.{" "}
                <a href="#play-data">yukarısı</a>); aksi hâlde Google bunları 14 ay saklar.
              </li>
              <li>
                Cihazınızda kalan reklam ve reklamlarımızın ölçülmesiyle ilgili seçimleriniz. Bunları{" "}
                <strong>Ayarlar › Hizmetler › Gizlilik tercihleri</strong> yolundan değiştirebilirsiniz. Google AdMob’un ve Meta’nın reklamlar ve ölçümleri için
                aldıkları oyuncu hesabınıza bağlı değildir; onları kendi politikalarına göre saklarlar.
              </li>
              <li>Cihazdaki tek oyunculu ilerlemeniz. Cihazınızda kalır; oyunu sildiğinizde cihazdan da silinir.</li>
              <li>
                Satın almalarınız. Hesabınızı silmek bunları iade etmez; <span>İki Kat Altın</span> mağazada
                Apple veya Google hesabınızla birlikte kalır.
              </li>
              <li>
                Hediye hizmetimizin oyuncu kimliğinizin karıştırılmış (özetlenmiş) bir biçimiyle tuttuğu kayıtlar:
                oyununuzun hediyeleri en son ne zaman kontrol ettiği, aldığınız hediyeler ve cihazınızdaki oyuna ait
                rastgele bir kimlik.
              </li>
              <li>Unity çökme raporlarını 90 gün saklar. Google, iOS 1.0.4 ve sonrasında Crashlytics verilerini 90 gün sonra silmeye başlar.</li>
              <li>
                Diğer oyuncularla ilgili bildirimler dahil bizimle yaptığınız e-posta yazışmaları;{" "}
                <a href="/kvkk?lang=tr#processing">KVKK aydınlatma metninde</a> açıklandığı şekilde işlenir.
              </li>
            </ul>
            <p>Silinen bir hesap geri getirilemez.</p>
          </>
        ),
      },
      {
        id: "more",
        title: "Verileriniz hakkında daha fazlası",
        body: (
          <p>
            Oyunun verilerle ne yaptığı ve haklarınız{" "}
            <Link href="/sledlings/privacy?lang=tr">gizlilik politikasında</Link> açıklanır. Sorularınız için:{" "}
            {mailFor("tr")}.
          </p>
        ),
      },
    ],
  },
};

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const lang = await readPolicyLang(searchParams);
  return legalDocMetadata(PAGE_PATH, COPY[lang], lang);
}

export default async function SledlingsDeleteAccountPage({ searchParams }: { searchParams: SearchParams }) {
  const lang = await readPolicyLang(searchParams);
  return <LegalDoc path={PAGE_PATH} copy={COPY[lang]} lang={lang} />;
}
