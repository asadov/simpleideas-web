import { germanPolicy } from "./de";
import { spanishPolicy } from "./es";
import { portuguesePolicy } from "./pt";
import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";
import { DATA_CONTROLLER } from "@/lib/legal";
import {
  SIGN_IN,
  USERNAME_ANY,
  USERNAME_OWN,
  USERNAME_WITH,
  USERNAME_YOURS,
  joinList,
  profileWays,
  providerWays,
  savingWays,
} from "@/lib/sledlings-signin";
import { LegalDoc, legalDocMetadata, readPolicyLang, type PolicyLang, type LegalCopy, type SearchParams } from "../LegalDoc";

/*
 * Sledlings: Kart Rush privacy policy. This address is the game's Privacy Policy URL in App Store Connect and
 * Google Play, and the game itself links here: never move it without a 301. English is the default; `?lang=tr`
 * serves Turkish. The game also links here with lang=de, es and pt.
 *
 * Matched to store version 1.0.2 (iOS build 60, submitted to Apple; Google Play gets it after the App Store, so
 * every "on Android" sentence keeps "from version 1.0.2"). Facts: Race docs/site/store-build-pages.md brought to 1.0.2
 * and docs/site/site-update-1.0.2.md (the advisor, 2 December 2026, online/rooms 026514f98), on top of the 1.0.0 facts
 * (game commit 10de45bb, 27 November 2026, checked at 10de45bb and online/rooms 2a0158b1). Checked in the game's code
 * on online/rooms 026514f98: the Services page has no "Privacy & data" group any more (SettingsPanel.Spec.cs: Help &
 * legal, Account), the name rule (NameWords.MaxChosenLength 12, at least 3; name service tools/cloud/PlayerNames:
 * Fee 50, Week 7 days, staff words refused, NameState = name, chosen, next change, reset, receipt), the Report reasons
 * (OnlinePanel.ReportReasons). Where the code says more than the doc, the page follows the code:
 * - Consent: Google's consent form (UMP) where Google's SDK requires it (EEA, UK, Switzerland). The game's own question
 *   where Google's form is not needed and the device region or store country is in TR/CN (or the EEA/UK/CH), or
 *   neither is known: on iOS two system alerts, "Share play data?" and "Allow ads and measurement?"; on Android one
 *   "Privacy choices" dialog with two unticked boxes. Everywhere else play data, personalised ads and measurement of
 *   our campaigns start on (Android always; on iOS campaign measurement and the ad ID need Allow in Apple's prompt),
 *   and Meta runs under Limited Data Use. "Manage privacy choices" changes all of it (Google's form or the game's own).
 *   Android from 1.0.2 (bundle 65, game commit 5dd133f79, PlayDataConsent.LookupRegion / RequiresAndroidOptIn /
 *   SelectAndroidPhoneRegion): the SIM country (getSimCountryIso), else the mobile network's (getNetworkCountryIso),
 *   replaces the Google Play country that 1.0.1 read (SledStoreRegion at 8a4cf819); the game asks if the region setting
 *   or that country is unknown, or either is in the lists. The country stays in a local variable and only yes/no
 *   results leave it (the opt-in and Google-region flags); nothing logs or sends it; no READ_PHONE_STATE. An earlier
 *   choice is kept (LocalChoiceEnabled). Facts from the advisor, 3 December, checked in the code.
 * - Firebase: analytics_storage with play data; ad_storage + ad_user_data only when our campaigns may be measured;
 *   ad_personalization always denied; no user ID. Identifiers: app-instance ID; IDFV on iOS (not switched off);
 *   on Android the AD_ID permission is present and Firebase's ad ID collection is on, gated by ad_storage.
 *   Retention 14 months, Google signals and remarketing off (the owner's property settings, reported 26 Nov).
 * - AdMob: optional results and coin-shortage videos, rated G, npa=1 unless personalisation allowed.
 *   ATT prompt with no screen of ours; from 1.0.4 (103) at first launch, after Google's form where it is required
 *   and only on a grant there, never in Brazil (RewardedAds.IosPrivacy).
 * - Meta (store builds): install on both platforms, iOS also activate/deactivate (sessions); ad ID only where
 *   allowed (iOS: ATT authorised); LDU where nobody is asked; from 1.0.4 (103) on iOS "Ask App Not to Track" keeps
 *   install and sessions under LDU without the ad ID (SledMetaAttribution.mm).
 * - Delete account (from 1.0.1, game commit 226a9d81 on online/rooms, report docs/store/report-1.0.1.md): a successful
 *   deletion stores a device-local stop for play data, in every region, until an explicit local opt-in or a no-to-yes
 *   change of the play-data answer in Google's form (PlayDataConsent.StopAfterAccountDeletion,
 *   ApplyManagedPrivacyChoice). 1.0.0 resumed play data at the next launch in Google-managed regions; it never shipped.
 * - 1.0.1 also logs "rewarded_result" (the coin-doubling offer: eligible, unavailable, shown, tapped, reward_granted).
 * - Room race results: Cloud Save public class (hashed seat IDs, finish order, times), so the page says "public".
 * - From 1.0.2: a typed name (one word, A to Z, 3 to 12 letters) checked by our name service (Unity Cloud Code)
 *   before it is saved; first choice free, a change 50 gems, then 7 days; a reported name can be reset to a random one.
 *   Report mail: both player IDs, the reported name and friend code, the reason, the app version.
 * - From 1.0.2 (submitted as build 65; the notes' sections 7 to 9 were added for builds 61 and later): Keep your
 *   account saves the account with Sign in with Apple, Google, Game Center or a username and password on iPhone and
 *   iPad, and with Google Play Games, Google or a username and password on Android (from 1.0.2 there). Which ways are
 *   named comes from lib/sledlings-signin.ts. No name or email asked from Apple, no Game Center or Play Games profile
 *   read; Google is asked for `openid` alone (spec 7.3), and its token is passed to Unity, not kept; the username
 *   (3 to 20 characters) is private and kept by Unity, which checks the password; the game stores and logs no
 *   password. The save is backed up to a private Cloud Save entry. Google left the "Planned" box on 3 December, on
 *   the owner's yes; with nothing else planned, the box is gone.
 * - Gems also buy packs of coins (section 8); coins are never sold for money. The play-data list is section 9's.
 * - From 1.0.2: the shop sells three gem packs and the Coin Doubler (App Store / Google Play); the purchase (product,
 *   price, currency) is a play-data event after consent. Deleting the account also removes the name service's record,
 *   the cloud backup and the sign-in links, and asks Apple to revoke the game's access.
 * - 1.0.4 (17 December 2026, the advisor's text): the League rankings (Race tools/cloud/RaceLeague), gifts (Race
 *   tools/cloud/RaceGifts, records kept after account deletion), friends' status with rider and open room code, and
 *   the daily quest events and reminder. Labels "Show me in rankings" and "Remind me" as in the game's code.
 * - 20 December 2026 (1.0.4 build 103, rated 9+ on the App Store): a general audience, under 13 with a parent's or
 *   guardian's permission. An under-18 answer or a failed required age check (PlayDataConsent.RestrictAds) gives
 *   non-personalised ads, no ad ID and no Meta; Apple's prompt can still appear, its answer is not used.
 * Unity's role, from the owner's Unity Developer Data settings (25 November 2026): see "Unity's own use of the data".
 * If the game changes what it sends, update all five languages, the account deletion page, the KVKK entry and
 * POLICY_EFFECTIVE.
 */

const PAGE_PATH = "/sledlings/privacy";
/* Check the effective date against publication. Keep earlier revisions dated separately. */
const POLICY_EFFECTIVE = "2026-12-20";

const LINKS = {
  unity: "https://unity.com/legal/game-player-and-app-user-privacy-policy",
  apple: "https://www.apple.com/legal/privacy/",
  google: "https://policies.google.com/privacy",
  googlePartners: "https://policies.google.com/technologies/partner-sites",
  googleAds: "https://policies.google.com/technologies/ads",
  meta: "https://www.facebook.com/privacy/policy/",
};

const mail = <a href={`mailto:${CONTACT_EMAIL}?subject=Sledlings%20privacy`}>{CONTACT_EMAIL}</a>;

/* English in-game paths. */
const CHOICES_PATH = "Settings › Services › Manage privacy choices";
const TRACKING_PATH = "Settings › Services › Tracking settings";
const ASK_PATH = "Settings › Services › Ask to delete my play data";
const DELETE_PATH = "Settings › Services › Delete account";
const KEEP_PATH = "Settings › Services › Keep your account";
const RANKINGS_PATH = "Settings › Services › Show me in rankings";
const RESTORE_PATH = "Settings › Services";

const brazilNotice = (
  <div lang="pt-BR">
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
        <span lang="en">League</span> com seus pontos e a bandeira do país definido na região do aparelho. Você pode
        se ocultar em <span lang="en">Settings</span>. As mensagens são frases prontas e emotes. Você pode silenciar,
        bloquear ou denunciar.</li>
      <li>Você pode vincular a conta para recuperar o progresso em outro aparelho pelo Unity Cloud Save.
        Para excluir a conta, use <strong>Ajustes › Serviços › Excluir conta</strong> ou escreva para {mail}.</li>
      <li>A Apple ou o Google processa compras de pacotes de gemas e do Coin Doubler. Recebemos o resultado
        da compra para entregar os itens. Não recebemos os dados do cartão.</li>
      <li>Os vídeos do AdMob são opcionais. Na versão 1.0.4, você pode dobrar as moedas de uma corrida
        em até 20 ofertas por dia ou ganhar 80 moedas quando faltarem moedas na Garage ou no Wardrobe,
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
);

const COPY: Record<PolicyLang, LegalCopy> = {
  de: germanPolicy(brazilNotice, POLICY_EFFECTIVE),
  es: spanishPolicy(brazilNotice, POLICY_EFFECTIVE),
  pt: portuguesePolicy(brazilNotice, POLICY_EFFECTIVE),
  en: {
    metaTitle: "Privacy Policy · Sledlings: Kart Rush",
    metaDescription:
      "What Sledlings: Kart Rush does with data: an anonymous account for online play, names, the League rankings, an optional backup of your progress, purchases, play data in Google Analytics for Firebase, optional rewarded video ads from Google AdMob, measurement of our ads by Meta, crash reports, and your choices.",
    title: "Privacy Policy",
    meta: (
      <>
        Sledlings: Kart Rush · Effective date: <time dateTime={POLICY_EFFECTIVE}>20 December 2026</time>
      </>
    ),
    intro: (
      <>
        Sledlings: Kart Rush is a kart and sled racing game for iOS and Android, published by Simple Ideas (“we”).
        Simple Ideas is Salih Salihoğlu, an independent developer in Türkiye. This policy explains, in plain words,
        what the game does with data.
      </>
    ),
    summaryLabel: "In short",
    summary: [
      <a key="transfers" href="#transfers">How Google processes play data. <span lang="pt-BR">Aviso para o Brasil</span></a>,
      "You can play alone without an account. Your progress, settings and choices stay on your device.",
      "Online play needs no sign-up: the game asks once, then Unity creates an anonymous account for you. Other players see your name and your rider, vehicle and costume. The game gives you a name of two words from a list; you can keep it or type one of your own, which is checked before it is saved. If you choose a name of your own, you also appear in the League rankings with your points and your country’s flag; you can hide your entry in Settings. In Online Race you meet players you do not know, and you can block, mute or report any of them. There is no free-text chat.",
      `If you want to keep your progress on a new phone, you can save it to an account: ${joinList(savingWays("ios", "en", USERNAME_OWN), "en")} (on Android, from version 1.0.2: ${joinList(savingWays("android", "en", USERNAME_ANY), "en")}). This is optional.`,
      "Play data about how the game is played goes to Google Analytics for Firebase. Where the law asks for it, the game asks you first; elsewhere it is on until you turn it off. It is never used to show or target ads.",
      "Google AdMob videos are optional. They can double race coins or, from version 1.0.4, help when you are short of coins. On iPhone and iPad, Apple’s tracking prompt asks you before an ad can use your advertising identifier.",
      "Meta receives the game’s install, and on iPhone and iPad its sessions, to measure our own ads on Facebook and Instagram, only where allowed.",
      "Unity receives crash reports. From iOS version 1.0.4, Google Firebase Crashlytics also receives reports when play data sharing is on. The shop sells gem packs and a Coin Doubler. Apple or Google takes the payment; we never see your card details.",
      <>
        Change your choices at <strong>{CHOICES_PATH}</strong>. Delete your account at <strong>{DELETE_PATH}</strong>{" "}
        or by email: see <Link href="/sledlings/delete-account">how to delete your account</Link>.
      </>,
    ],
    contentsLabel: "On this page",
    sections: [
      {
        id: "players",
        title: "Who the game is for",
        body: (
          <>
            <p>
              Sledlings is made for a general audience and is rated 9+ on the App Store. Players under 13 need the
              permission of a parent or guardian to play. The ads in the game are limited to those suitable for general
              audiences.
            </p>
            <p>
              Where the law requires it, Apple can tell the game that a player is under 18 (Declared Age Range, on
              iOS 26.4 or later). The game then does not track: ads are not personalised, the advertising identifier is
              not used even if you tap Allow in Apple’s tracking prompt, and Meta measurement stays off. If you are a
              parent or guardian and believe your child under 13 has given us personal data, write to {mail} and we
              will delete it.
            </p>
          </>
        ),
      },
      {
        id: "alone",
        title: "Playing alone",
        body: (
          <p>
            You can play without an account. Your progress, your settings and your privacy choices are kept on your
            device. Once you have gone online, the game signs in to your player account in the background each time it
            starts, so friends can see your status, gifts can reach you and your League entry stays up to date. Your
            single-player progress itself is only backed up online if you saved it to an account (see{" "}
            <a href="#account">saving your progress to an account</a>). Play data, the optional ad video and crash
            reports work in single-player races too, each under its own choice, as described in the sections that
            follow.
          </p>
        ),
      },
      {
        id: "online",
        title: "Online play",
        body: (
          <>
            <p>
              Online play starts the first time you press <strong>Online Race</strong> or <strong>Friends</strong>, open
              an invite, open the <strong>League</strong> or turn on <strong>Show me in rankings</strong>. The game
              first asks <strong>Play online</strong>: going online creates an anonymous
              account, and other players can see your name, rider and vehicle. When you continue, Unity Authentication
              creates an anonymous player account for you, identified by a player ID. You do not give an email address
              or a password. After that, the game signs in to this account in the background, until you delete it.
              With the account, these are kept with Unity:
            </p>
            <ul>
              <li>
                <p>
                  <strong>Your name.</strong> The game gives you a name of two words from a fixed list, such as
                  “Swift Otter”. You can keep it, or type a name of your own: one word, the letters A to Z, 3 to 12
                  letters. Before a typed name is saved, our name service checks it and refuses names that are
                  offensive or that pretend to be staff. Unity adds a few digits to your name, and the name with its
                  digits is your <strong>friend code</strong>; the digits change when you change your name. The first
                  name you choose is free. Changing it again costs 50 gems, and after a paid change you wait seven days
                  before the next one.
                </p>
                <p>
                  With your account, the name service keeps the name it last approved, whether you have chosen a name
                  yet, when you may change it next, the receipt of your last change, and whether we reset your name.
                  You can read this record from your own account; other players cannot.
                </p>
              </li>
              <li>
                <strong>A public profile</strong> in Unity Cloud Save: your player ID, your name, and the rider,
                vehicle and costume you race with. Other players of the game can read it.
              </li>
              <li>
                <strong>The results of your races in rooms</strong>: the finishing order and times, with the racers’
                player IDs in scrambled (hashed) form. They are kept with your profile, in the same public storage.
              </li>
              <li>
                <strong>Your friends list</strong>, with friend requests and the players you block. Your friends see
                whether you are online, in a room, racing or offline, the rider you have selected and, when your room is
                open to them, its code.
              </li>
              <li>
                <strong>Rooms</strong>: what a room needs to run a race. While you race, race data, such as each
                racer’s position, passes between the room’s players through Unity’s servers.
              </li>
              <li>
                <strong>The League.</strong> Once you have chosen a name of your own, you are entered in the League
                rankings. Every player can see the world’s top 100: each entry’s name, rider, league points, world and
                country places and the flag of its country. The country is read once, when you enter, from your
                device’s region setting, not from your location, SIM card or IP address. We also keep how many races
                you have played, to check that points are genuine; other players do not see it. To leave the rankings,
                turn off <strong>{RANKINGS_PATH}</strong>: your entry is removed, and the choice is saved with your
                account. Deleting your account also removes it.
              </li>
              <li>
                <strong>Gifts.</strong> While the game is open it checks about once a minute whether we sent you a
                gift. Our gift service keeps, under a scrambled form of your player ID, when your game last checked,
                the gifts you received and a random ID for the game on your device, so a gift is delivered once. These
                records are not removed when you delete your account.
              </li>
            </ul>
            <p>
              As with any online service, Unity’s services see your device’s IP address and may work out an
              approximate location from it. Your single-player progress is not saved online unless you save it to an
              account (see <a href="#account">below</a>); otherwise it stays on your device.
            </p>
            <p>
              <strong>Version check.</strong> When you go online, the game first reads a small file from this website
              to check that its version can still race online. The game sends nothing about you or your account with
              that request; like any website, ours receives the request’s IP address (see the{" "}
              <a href="/kvkk?lang=en">personal data notice</a>).
            </p>
          </>
        ),
      },
      {
        id: "other-players",
        title: "Online Race and other players",
        body: (
          <>
            <p>
              <strong>Online Race</strong> puts you in a race with other players who are searching at the same time,
              people you may not know. They see your name, rider, vehicle and costume, and they can send you a friend
              request. In friends’ rooms you race people who have the room’s code or an invite, and the host can also
              let Online Race players in.
            </p>
            <p>
              Tap a player in a race or a room, in your friends list or in the list of players you raced with to{" "}
              <strong>Block</strong>, <strong>Mute</strong> or <strong>Report</strong> them. A room’s host can also
              remove a player from that room. <strong>Report</strong> asks you for a reason, blocks and mutes the
              player at once, and opens an email to us in your own mail app, with the reported player’s name and friend
              code, both players’ IDs, the reason and the app version. The reasons are <strong>Offensive name</strong>,{" "}
              <strong>Harassment</strong>, <strong>Cheating</strong> and <strong>Other conduct</strong>. Nothing is
              sent until you send that email; we then also receive your email address, and use it only to handle the
              report.
            </p>
            <p>
              If a reported name breaks the <Link href="/sledlings/terms#online">rules for names</Link>, we replace it
              with a random name from the list, and that player is told the next time they open the game. We aim to
              act on a report within one day.
            </p>
            <p>
              There is no free-text chat. Players cannot send typed text to each other. The only thing a player types that others
              see is their name, which is checked before it is saved. Messages are fixed phrases and emotes.
            </p>
          </>
        ),
      },
      {
        id: "account",
        title: "Saving your progress to an account (optional)",
        body: (
          <>
            <p>
              In <strong>{KEEP_PATH}</strong> you can save your online account in one or more ways: on iPhone and iPad{" "}
              {joinList(savingWays("ios", "en", USERNAME_WITH), "en")}; on Android, from version 1.0.2,{" "}
              {joinList(savingWays("android", "en", USERNAME_WITH), "en")}. Nothing in the game needs it. For{" "}
              {joinList(providerWays("en"), "en", "and")} we keep the provider’s identifier for your account, so that
              you can get back to it on a new device. The game asks Apple for no name and no email address, and it reads
              no {joinList(profileWays("en"), "en")} profile. There is no sign-in with an email address.
            </p>
            {SIGN_IN.username && (
              <p>
                <strong>A username and password.</strong> You choose a username (3 to 20 characters) and a password.
                Unity keeps the username with your account and checks your password when you sign in. The game does not
                store your password on your device or in its own records, and it is not written to any log or analytics
                event. Your username is private: other players never see it, and it is not your name in the game. A
                forgotten password cannot be reset, so the game asks you to add another way as well. A username cannot
                be removed from an account; deleting the account deletes it.
              </p>
            )}
            {SIGN_IN.google && (
              <p>
                <strong>Google.</strong> The game asks Google only to confirm who you are (an OpenID sign-in). It does
                not ask for your name, your email address, your picture or your contacts, and Google does not send them.
                Google gives the game a signed token with your Google account’s identifier; the game passes it to Unity,
                which keeps that identifier with your account so that you can get back to it on a new device. The game
                keeps the token nowhere.
              </p>
            )}
            <p>
              Your progress is then backed up to Unity Cloud Save: medals, times, coins and gems, owned items, your
              outfit, quests and the Coin Doubler. There is one backup per account, and only your own account can read
              it. If the progress on your device and the backup differ, the game asks you which to keep.
            </p>
          </>
        ),
      },
      {
        id: "analytics",
        title: "Play data",
        body: (
          <>
            <p>
              “Play data” is the gameplay events the game sends to Google Analytics for Firebase, a Google service,
              so we can understand how the game is played and improve it. Play data is never used to show you ads or
              to target ads at you: the game always tells Google that ad personalisation is not allowed, and Google
              signals and remarketing are off in our Google Analytics. Where you allow ads and measurement (see{" "}
              <a href="#choices">your choices</a>), play data may also be used to measure our own advertising
              campaigns, for example how many players an ad brought to the game. The events contain no names, friend
              codes, room codes, player account IDs or typed text. They are:
            </p>
            <ul>
              <li>
                the game starting, how long that took and how smoothly it ran, including a warning that the phone ran
                low on memory;
              </li>
              <li>the tutorial and your first steps;</li>
              <li>
                races started and finished: the course, the kind of race, your place and time, rider and vehicle, flips,
                falls and items, and how smoothly the game ran;
              </li>
              <li>progress on the road and milestones;</li>
              <li>
                daily quests: which quest you claimed and its coins, whether you allowed the quest reminder and whether
                you opened the game from it;
              </li>
              <li>settings you change and pages you open, including which tab of the shop;</li>
              <li>
                coins and gems you earn and spend, what you could not afford, and the steps of a purchase (opened,
                completed, cancelled or failed), never your payment details;
              </li>
              <li>costume pieces you try, buy and wear;</li>
              <li>video offers, playback and reported ad revenue including placement, network, value and currency,
                plus Online, Race now and Leave actions, search outcomes and party size;</li>
              <li>
                online steps: how long finding a race took, rooms opened and joined and by which way (a code, an
                invite, your friends list), and whether the connection held;
              </li>
              <li>
                friends: a request sent, a friend added, an invite, a block, and the reason chosen for a report (never
                who);
              </li>
              <li>your name: whether a name you typed was accepted (never the name itself);</li>
              <li>saving your account: which way you chose and whether it worked (never the account).</li>
            </ul>
            <p>
              From version 1.0.4, iOS may ask for notification permission after the second completed race or in Settings.
              <strong> Remind me</strong> schedules one reminder on your device. No data is sent to deliver it.
            </p>
            <p>
              Google Analytics also keeps a few facts about your game with these events, such as how far you have got
              on the road, whether you have bought something, whether your account is saved and which way you hold your
              phone.
            </p>
            <p>
              With these events, Google Analytics uses an app-instance ID, a random ID created for the game on your
              device; on iPhone and iPad also the identifier for vendor (IDFV); and on Android, while our campaigns may
              be measured, also the device’s advertising ID. It also logs some events by itself, such as the first
              opening, sessions, screens, ads viewed and app updates, and records details such as the app version, the device
              model, its operating system and language, and your approximate location (country, region, city). Google
              uses your IP address to work out that location and, according to Google, does not store it. We have set
              Google Analytics to keep play data for 14 months.
            </p>
          </>
        ),
      },
      {
        id: "transfers",
        title: "Where we process data",
        body: (
          <>
            <p>
              Our support is based in Türkiye. Unity handles multiplayer, account backups and diagnostics.
              Google handles Analytics, iOS crash reports and ads. Apple and Google operate the stores.
              Meta measures campaigns where enabled. Vercel hosts this website. Data may be processed
              in the United States and other countries. Contact {mail} for details of the destinations,
              transfer arrangements and copies of applicable safeguards.
            </p>
            {brazilNotice}
          </>
        ),
      },
      {
        id: "ads",
        title: "Ads",
        body: (
          <>
            <p>
              The game has one kind of ad: a video you choose to watch. After a race that paid coins, including online
              and room races, the results offer to double that race’s coins if you watch a short video. Watching to the
              end doubles the coins; closing it early changes nothing. There are no banners, and no ad starts by
              itself. The ads come from <strong>Google AdMob</strong>.
            </p>
            <p>
              From version 1.0.4, when a coin purchase in the Garage or Wardrobe exceeds your balance, you may
              also be offered 80 coins per video up to twice daily. The race offer is limited to 20 per day. You can keep racing instead.
            </p>
            <p>
              To show and measure an ad, AdMob receives your IP address (and an approximate location from it),
              technical details of the device and the app, how you interact with the ad, and, where you allow it, the
              device’s advertising identifier. Ads are personalised only where you allow it (see{" "}
              <a href="#choices">your choices</a>); otherwise they are not personalised, though Google still uses some
              data to deliver, count and protect them against fraud. All ads are limited to those suitable for general
              audiences. Google uses this data under its own terms; see{" "}
              <a href={LINKS.googleAds}>how Google uses data in advertising</a>.
            </p>
            <p>
              <strong>Apple’s tracking prompt.</strong> On iPhone and iPad, the advertising identifier (IDFA) is used
              only if you tap Allow in Apple’s own prompt. The game shows no screen of its own before it. The prompt
              appears when you first open the game. Where Google’s consent form is required, it comes after that form,
              and only if you allow personalised ads there. It does not appear in Brazil, where the game does not
              track. The video and its reward are the same whatever you answer.
            </p>
          </>
        ),
      },
      {
        id: "meta",
        title: "Measuring our ads on Facebook and Instagram",
        body: (
          <>
            <p>
              We advertise the game on Facebook and Instagram. To measure those ads, the game uses Meta’s software:
              Meta receives a record that the game was installed, on Android and on iOS. On iPhone and iPad it can
              also receive when the game was opened, how long it stayed open and its interruptions. Meta uses this to
              measure our ads. It can receive the advertising identifier where you allow it, and on iPhone and iPad
              only if you allow tracking in Apple’s prompt. Apple’s own install measurement, which counts installs in
              aggregate, works without that identifier.
            </p>
            <p>
              In the European Economic Area, the United Kingdom and Switzerland, Meta runs only if your answer in
              Google’s consent form allows it. Where the game asks you itself, it runs only if you allow ads and
              measurement. In Brazil the game disables Meta measurement in version 1.0.4. In other default-on
              regions we request Limited Data Use. Meta applies this setting where supported. On
              iPhone and iPad, if you answer Ask App Not to Track in Apple’s prompt, or later turn tracking off, Meta
              still receives the install and app-session records, with Limited Data Use and without the advertising
              identifier, to measure our campaigns in aggregate.
            </p>
            <p>
              When you withdraw your choice, the game stops new Meta recording and requests no further sends. A send
              that Meta’s software has already scheduled or started may still send records made while measurement was
              allowed; other records not yet sent stay on the phone while the choice is off. Meta’s software does not
              start again when you next open the game while the choice is off. Meta handles the data under its own
              terms; see the <a href={LINKS.meta}>Meta Privacy Policy</a>.
            </p>
          </>
        ),
      },
      {
        id: "choices",
        title: "Your choices",
        body: (
          <>
            <ul>
              <li>
                <strong>In the European Economic Area, the United Kingdom and Switzerland</strong>, Google’s consent
                form appears when you open the game. Your answers there decide play data, personalised ads, the
                measurement of our ads and Meta. Nothing in that list starts before you answer.
              </li>
              <li>
                <strong>On Android</strong>, the game asks for permission in Türkiye and China, and in the regions above
                if Google’s form does not appear. From version 1.0.2 it checks the device region and the SIM country
                (or the mobile network country if there is no SIM) instead of the Google Play country. This check
                stays on your device. If either is unknown, for example on a Wi-Fi tablet, the game also asks.
                Both boxes in Privacy choices start unchecked. Nothing starts until you agree. The game remembers your choices.
              </li>
              <li>
                <strong>On iPhone and iPad</strong>, version 1.0.4 no longer opens two separate game prompts on launch.
                Where Google’s form is not required, play data is on by default subject to regional restrictions and
                earlier choices. You can change this in Settings. Apple’s tracking request is separate.
              </li>
              <li>
                <strong>Brazil</strong> in version 1.0.4. When the device region or Apple storefront indicates
                Brazil, we request non-personalised ads, disable Meta measurement and skip Apple’s tracking prompt.
                On Android we also use the phone country. Play data is on by default unless a stricter choice applies.
                You can turn it off.
              </li>
              <li>
                <strong>Elsewhere</strong>, play data is on by default. Personalised ads and campaign measurement
                are also on by default where permitted. On iPhone and iPad personalised ads require Apple’s tracking permission.
                Limited campaign measurement without the advertising identifier is described above. Age restrictions take priority over ad choices. If the game receives an under-18
                signal or a required age check fails, it disables ad personalisation and Meta measurement.
              </li>
            </ul>
            <p>
              You can change your choices at any time at <strong>{CHOICES_PATH}</strong>, which opens Google’s form or
              the game’s own choices. On iPhone and iPad, <strong>{TRACKING_PATH}</strong> opens the game’s tracking
              switch in iOS Settings. Turning play data off stops it at once and resets the analytics data on your
              device, with a new app-instance ID.
            </p>
          </>
        ),
      },
      {
        id: "crashes",
        title: "Crash reports and technical data",
        body: (
          <>
            <p>
              The game sends crash and error reports to Unity Diagnostics, with an installation ID and not linked to your
              account, so we can find and fix problems. They are kept for 90 days. When Unity’s online services start,
              Unity’s services software may also send Unity technical data about how it runs. There is no switch for
              these in the game, and your privacy choices do not cover them. Unity’s purchase service may also
              send technical information about purchase errors to help diagnose problems.
            </p>
            <p>
              From version 1.0.4 on iOS, if play data sharing is enabled, the game can also send crash information to
              Google Firebase Crashlytics, including on the next launch. Google processes stack traces, device and app details
              and installation identifiers for us to diagnose bugs. When Analytics is active, reports may include
              actions taken just before a crash. We do not add your player account ID.
              Google begins removing these reports after 90 days. Turning off sharing disables automatic Crashlytics collection on the next launch. The Unity reporting described above is managed separately.
            </p>
          </>
        ),
      },
      {
        id: "purchases",
        title: "Purchases",
        body: (
          <p>
            The shop sells three packs of gems and a Coin Doubler. Gems buy costume pieces, coin packs and, from version 1.0.4, some vehicles. Nothing
            you buy is random.
            The payment is made to Apple or Google, who handle your card and the receipt; no card details reach us. The
            game receives the store’s result of the purchase and keeps a one-way ID of each delivered purchase, so that
            it is not credited twice. Your balances and what you bought are kept in your save on your device and, if
            you saved your progress to an account, in its cloud backup, so they can be restored. Where you agreed to
            play data, the purchase (which product, its price and the currency) is also recorded in Google Analytics
            for Firebase, and may be used to measure our own campaigns under the same rules as play data.{" "}
            <strong>Restore purchases</strong> is in <strong>{RESTORE_PATH}</strong> and in the Shop.
          </p>
        ),
      },
      {
        id: "others",
        title: "Who else handles data",
        body: (
          <>
            <ul>
              <li>
                <strong>Unity Technologies</strong> runs the online features (the player account, friends, rooms, Cloud
                Save, the name check, the League rankings, the gift service,{SIGN_IN.username ? " the username and the password check," : ""} and the cloud
                backup of progress for saved accounts) and Unity Diagnostics. For
                these services Unity handles data on our behalf, as our processor. See the{" "}
                <a href={LINKS.unity}>Unity privacy policy for game players</a>.
              </li>
              <li>
                <strong>Google</strong> runs Google Analytics for Firebase and Crashlytics on iOS. For these services Google
                handles the data on our behalf, as our processor. Google also runs AdMob, which shows the ads, its
                consent form, and Google Ads, with which we measure our campaigns; for these, Google uses data under its
                own terms. Google also runs{SIGN_IN.google ? " Sign in with Google," : ""} Google Play and, on Android
                from version 1.0.2, Google Play Games sign-in and payments on Google Play. See the <a href={LINKS.google}>Google Privacy Policy</a> and{" "}
                <a href={LINKS.googlePartners}>how Google uses information from apps that use its services</a>.
              </li>
              <li>
                <strong>Meta Platforms</strong> measures our ads on Facebook and Instagram, under its own terms. See
                the <a href={LINKS.meta}>Meta Privacy Policy</a>.
              </li>
              <li>
                <strong>Apple</strong> runs the App Store and its payments, Sign in with Apple,
                {SIGN_IN.gameCenter ? " Game Center," : ""} the tracking prompt and its own install measurement. See the{" "}
                <a href={LINKS.apple}>Apple Privacy Policy</a>.
              </li>
            </ul>
            <p>Each of them handles data under its own privacy policy.</p>
            <h3>Unity’s own use of the data</h3>
            <p>
              Unity’s service settings allow essential data and recommended technical data such as session
              details and engine performance. Unity may use aggregate data to improve its own services under
              its privacy policy.
            </p>
            <p>
              The game sets Unity Analytics and Unity Ads consent to denied. Unity online services and
              Unity Diagnostics operate separately.
            </p>
          </>
        ),
      },
      {
        id: "deleting",
        title: "Keeping and deleting your data",
        body: (
          <>
            <ul>
              <li>
                Online data, including your public profile, the results of your races in rooms, the name service’s
                record and the cloud backup of your progress, is kept for as long as your player account exists.
              </li>
              <li>
                Your League entry is kept until you turn off <strong>{RANKINGS_PATH}</strong> or delete your account.
              </li>
              <li>
                Our gift service’s records, kept under a scrambled form of your player ID, are not removed when you
                delete your account.
              </li>
              <li>Analytics retention is set to 14 months.</li>
              <li>Unity keeps crash reports for 90 days. For iOS reports from version 1.0.4, Google starts removing Crashlytics data after 90 days.</li>
              <li>
                After you turn play data off or delete your account, the game keeps the app-instance ID on your device,
                and only there, for up to 90 days, so you can still ask us to delete that play data.
              </li>
              <li>Progress saved on your device stays there.</li>
            </ul>
            <p>
              To delete your account, open <strong>{DELETE_PATH}</strong> in the game, or email us. This removes your
              player account, your public profile with your name, the record the name service keeps for you, the race
              results kept with your profile, your League entry, your friends list with its requests and blocks, the
              cloud backup of your
              progress, and the ways you saved your account ({savingWays("all", "en", USERNAME_YOURS).join(", ")}). If
              your account was saved with Sign in with Apple, the game also asks Apple to revoke the game’s access to your Apple account; if that cannot
              be completed, the game tells you how to remove it in iOS Settings. Progress on your device stays there
              until you delete the game. Deleting your account does not refund purchases. The steps are on the{" "}
              <Link href="/sledlings/delete-account">account deletion page</Link>.
            </p>
            <p>
              Deleting your account also turns play data off on your device and resets its ID, and play data then stays
              off on that device, wherever you are, until you turn it on again: at <strong>{CHOICES_PATH}</strong>, or,
              where Google’s consent form is used, by changing your answer for play data there from no to yes. Opening
              the form and leaving your earlier answer as it was keeps it off. Your choices for ads and Meta stay as
              they are.
            </p>
            <p>
              <strong>Play data Google already received</strong> is not linked to your name or player account: we can
              find it only with the app-instance ID. Open <strong>{ASK_PATH}</strong>: the game opens an email to us
              with the relevant identifiers. Send it and we ask Google to delete the data and confirm our request.
              Google completes removal in about two months. This also works after you have turned play data off or deleted your account, for
              up to 90 days.
            </p>
          </>
        ),
      },
      {
        id: "purposes",
        title: "Why we use data",
        body: (
          <>
            <p>
              We use account, room and purchase information to provide requested services under our agreement
              with you. Online play requires a player identifier. You can play alone without creating an account.
              We rely on legitimate interests in protecting players, responding to support requests and fixing
              faults, including Unity diagnostics. We handle requests and keep records when required by law.
            </p>
            <p>
              Where we ask permission for play data, iOS Crashlytics, personalised ads or campaign measurement,
              the basis is your consent. Where allowed by law, we rely on legitimate interests in understanding
              game performance and funding the game through optional ads. You can change choices at any time.
              Withdrawal leaves earlier lawful processing unaffected.
            </p>
            <p>
              On iOS 26.4 or later, the game requests an age range only when Apple reports that it is required.
              Google Play may provide an age signal on Android. The game uses this information on your device to
              restrict ads for players under 18. It does not save the range or include it in game analytics.
              We do not make solely automated decisions with legal or similarly significant effects.
            </p>
          </>
        ),
      },
      {
        id: "rights",
        title: "Your rights",
        body: (
          <p>
            Depending on where you live, for example in the European Union, the United Kingdom or Türkiye (KVKK), you
            may have rights of access, correction, erasure, portability, restriction and objection. Write to {mail}{" "}
            to use these rights. You can also complain to your data protection authority. The data controller is{" "}
            {DATA_CONTROLLER}.
          </p>
        ),
      },
      {
        id: "contact",
        title: "Contact",
        body: (
          <p>
            Questions about this policy: {mail}. If you email us, we use your message and address only to answer you.
            How we handle support email is explained in the{" "}
            <a href="/kvkk?lang=en#processing">personal data notice (KVKK)</a>.
          </p>
        ),
      },
      {
        id: "changes",
        title: "Changes",
        body: (
          <>
            <p>
              If the game changes what it does with data, we will update this page and its effective date first.
            </p>
            <ul>
              <li>
                <time dateTime={POLICY_EFFECTIVE}>20 December 2026</time> — Sledlings is for a general audience and is
                rated 9+ on the App Store. We described what the game does when Apple tells it a player is under 18,
                when Apple’s tracking prompt appears in version 1.0.4, and what Meta receives after Ask App Not to Track.
              </li>
              <li>
                <time dateTime="2026-12-17">17 December 2026</time> — We described the League rankings, gifts,
                what your friends see, daily quests and the quest reminder in version 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-15">15 December 2026</time> — We clarified how Google processes play data and described optional videos and iOS crash reporting in version 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-03">3 December 2026</time>, version 1.0.2: purchases in the shop, saving
                progress to an account, names you can type, more detail on play data, what deleting the account
                removes, and how the game on Android decides whether to ask you about play data and ads.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },
  tr: {
    metaTitle: "Gizlilik Politikası · Sledlings: Kart Rush",
    metaDescription:
      "Sledlings: Kart Rush verilerle ne yapar: çevrim içi oyun için anonim bir hesap, adlar, League sıralamaları, ilerlemenizin isteğe bağlı yedeği, satın almalar, Google Analytics for Firebase’teki oyun verileri, Google AdMob’dan isteğe bağlı ödüllü video reklamlar, reklamlarımızın Meta ile ölçülmesi, çökme raporları ve seçimleriniz.",
    title: "Gizlilik Politikası",
    meta: (
      <>
        <span lang="en">Sledlings: Kart Rush</span> · Yürürlük tarihi:{" "}
        <time dateTime={POLICY_EFFECTIVE}>20 Aralık 2026</time>
      </>
    ),
    intro: (
      <>
        <span lang="en">Sledlings: Kart Rush</span>, Simple Ideas (“biz”) tarafından yayımlanan, iOS ve Android için
        bir kart ve kızak yarışı oyunudur. Simple Ideas, Türkiye’de bağımsız geliştirici olarak çalışan Salih
        Salihoğlu’dur. Bu politika, oyunun verilerle ne yaptığını sade bir dille açıklar. Oyun İngilizce olduğu için
        oyundaki adları İngilizce yazıyoruz.
      </>
    ),
    summaryLabel: "Kısaca",
    summary: [
      <a key="transfers" href="#transfers">Google oyun verilerini nasıl işler? <span lang="pt-BR">Aviso para o Brasil</span></a>,
      "Hesap olmadan tek başınıza oynayabilirsiniz. İlerlemeniz, ayarlarınız ve seçimleriniz cihazınızda kalır.",
      "Çevrim içi oyun için kayıt gerekmez: oyun bir kez sorar, sonra Unity sizin için anonim bir hesap oluşturur. Diğer oyuncular adınızı, karakterinizi, aracınızı ve kostümünüzü görür. Oyun size bir listeden iki kelimelik bir ad verir; bu adı tutabilir ya da kendiniz bir ad yazabilirsiniz; yazdığınız ad kaydedilmeden önce denetlenir. Kendi adınızı seçtiyseniz League sıralamalarında puanınız ve cihazınızın bölge ayarından alınan ülke bayrağıyla da görünürsünüz; bunu Settings’ten kapatabilirsiniz. Online Race’te tanımadığınız oyuncularla karşılaşırsınız; herhangi birini engelleyebilir, sessize alabilir veya bildirebilirsiniz. Serbest metinli sohbet yoktur.",
      `İlerlemenizi yeni bir telefonda da sürdürmek isterseniz onu bir hesaba kaydedebilirsiniz: ${joinList(savingWays("ios", "tr", USERNAME_OWN), "tr")} (Android’de 1.0.2 sürümünden itibaren: ${joinList(savingWays("android", "tr", USERNAME_ANY), "tr")}). Bu isteğe bağlıdır.`,
      "Oyunun nasıl oynandığına dair oyun verileri Google Analytics for Firebase’e gider. Yasanın gerektirdiği yerlerde oyun önce size sorar; diğer yerlerde siz kapatana kadar açıktır. Size reklam göstermek veya reklam hedeflemek için asla kullanılmaz.",
      "Google AdMob videoları isteğe bağlıdır. Yarış jetonlarını ikiye katlayabilir, 1.0.4 sürümünden itibaren jetonunuz eksikse ek jeton kazandırabilir. iPhone ve iPad’de bir reklamın reklam tanımlayıcınızı kullanabilmesi için önce Apple’ın izleme sorusu size sorulur.",
      "Meta, kendi reklamlarımızı Facebook ve Instagram’da ölçmek için oyunun kurulumunu, iPhone ve iPad’de ayrıca oturumlarını, yalnızca izin verilen yerlerde alır.",
      "Çökme raporları Unity’ye gider. iOS 1.0.4 sürümünden itibaren oyun verisi paylaşımı açıksa Google Firebase Crashlytics de rapor alır. Mağaza mücevher (gem) paketleri ve bir Coin Doubler satar. Ödemeyi Apple veya Google alır; kart bilgilerinizi hiçbir zaman görmeyiz.",
      <>
        Seçimlerinizi <strong>Ayarlar › Hizmetler › Gizlilik tercihleri</strong> yolundan değiştirin. Hesabınızı{" "}
        <strong>Ayarlar › Hizmetler › Hesabı sil</strong> yolundan veya e-postayla silebilirsiniz: bkz.{" "}
        <Link href="/sledlings/delete-account?lang=tr">hesabınızı nasıl silersiniz</Link>.
      </>,
    ],
    contentsLabel: "Bu sayfada",
    sections: [
      {
        id: "players",
        title: "Oyun kimler için",
        body: (
          <>
            <p>
              Sledlings genel kitleye yönelik bir oyundur ve App Store’da 9+ olarak derecelendirilmiştir. 13 yaşından
              küçük oyuncular ancak anne babalarının veya velilerinin izniyle oynayabilir. Oyundaki reklamlar genel
              izleyiciye uygun olanlarla sınırlıdır.
            </p>
            <p>
              Yasanın gerektirdiği yerlerde Apple, bir oyuncunun 18 yaşından küçük olduğunu oyuna bildirebilir (iOS 26.4
              ve üzerinde <span lang="en">Declared Age Range</span>). Bu durumda oyun izleme yapmaz: reklamlar
              kişiselleştirilmez, Apple’ın izleme sorusunda <span lang="en">Allow</span> (İzin Ver) seçeneğine
              dokunsanız bile reklam tanımlayıcısı kullanılmaz ve Meta ölçümü kapalı kalır. Anne, baba veya veli olarak
              13 yaşından küçük çocuğunuzun bize kişisel veri verdiğini düşünüyorsanız {mail} adresine yazın; bu
              verileri sileriz.
            </p>
          </>
        ),
      },
      {
        id: "alone",
        title: "Tek başınıza oynamak",
        body: (
          <p>
            Hesap olmadan oynayabilirsiniz. İlerlemeniz, ayarlarınız ve gizlilik seçimleriniz cihazınızda saklanır.
            Bir kez çevrim içi olduktan sonra oyun, arkadaşlarınız durumunuzu görebilsin, hediyeler size ulaşabilsin
            ve League’deki kaydınız güncel kalsın diye her açılışta oyuncu hesabınıza arka planda bağlanır. Tek
            oyunculu ilerlemeniz ise yalnızca onu bir hesaba kaydettiyseniz çevrim içi olarak yedeklenir (bkz.{" "}
            <a href="#account">ilerlemenizi bir hesaba kaydetmek</a>). Oyun verileri, isteğe bağlı reklam videosu ve
            çökme raporları tek oyunculu yarışlarda da, her biri kendi seçimine bağlı olarak, sonraki bölümlerde
            anlatıldığı gibi çalışır.
          </p>
        ),
      },
      {
        id: "online",
        title: "Çevrim içi oyun",
        body: (
          <>
            <p>
              Çevrim içi oyun, <strong lang="en">Online Race</strong> veya <strong lang="en">Friends</strong> düğmesine
              ilk bastığınızda, bir davet açtığınızda, <strong lang="en">League</strong>’i açtığınızda ya da{" "}
              <strong lang="en">Show me in rankings</strong> seçeneğini açtığınızda başlar. Oyun önce <strong lang="en">Play online</strong>{" "}
              diye sorar: çevrim içi olmak anonim bir hesap oluşturur ve diğer oyuncular adınızı, karakterinizi ve
              aracınızı görebilir. Devam ettiğinizde Unity Authentication sizin için bir oyuncu kimliğiyle tanınan
              anonim bir oyuncu hesabı oluşturur. E-posta adresi veya şifre vermezsiniz. Bundan sonra oyun, siz hesabı
              silene kadar bu hesaba arka planda bağlanır. Hesapla birlikte şunlar Unity’de tutulur:
            </p>
            <ul>
              <li>
                <p>
                  <strong>Adınız.</strong> Oyun size sabit bir listeden iki kelimelik bir ad verir, örneğin{" "}
                  <span lang="en">“Swift Otter”</span>. Bu adı tutabilir ya da kendiniz bir ad yazabilirsiniz: tek
                  kelime, A’dan Z’ye harfler, 3 ile 12 harf arası. Yazdığınız ad kaydedilmeden önce ad hizmetimiz onu
                  denetler; saldırgan olan veya oyunun ekibinden biri gibi görünmeye çalışan adları reddeder. Unity
                  adınıza birkaç rakam ekler; rakamlarıyla birlikte bu ad <strong>arkadaş kodunuzdur</strong>. Adınızı
                  değiştirdiğinizde rakamlar da değişir. Seçtiğiniz ilk ad ücretsizdir. Sonra adınızı değiştirmek 50
                  mücevhere mal olur ve ücretli bir değişiklikten sonra bir sonrakini yapmak için yedi gün beklersiniz.
                </p>
                <p>
                  Ad hizmeti, hesabınızla birlikte en son onayladığı adı, henüz bir ad seçip seçmediğinizi, adınızı bir
                  sonraki ne zaman değiştirebileceğinizi, son değişikliğinizin makbuzunu ve adınızı sıfırlayıp
                  sıfırlamadığımızı tutar. Bu kaydı kendi hesabınızdan okuyabilirsiniz; diğer oyuncular okuyamaz.
                </p>
              </li>
              <li>
                <strong>Unity Cloud Save’de herkese açık bir profil:</strong> oyuncu kimliğiniz, adınız ve yarıştığınız
                karakter, araç ve kostüm. Oyunun diğer oyuncuları okuyabilir.
              </li>
              <li>
                <strong>Odalardaki yarışlarınızın sonuçları:</strong> varış sırası ve süreler, yarışçıların oyuncu
                kimlikleri karıştırılmış (özetlenmiş, <span lang="en">hash</span>) biçimde. Profilinizle birlikte, aynı
                herkese açık alanda tutulur.
              </li>
              <li>
                <strong>Arkadaş listeniz</strong>, arkadaşlık istekleri ve engellediğiniz oyuncularla birlikte.
                Arkadaşlarınız sizin çevrim içi mi, bir odada mı, yarışta mı yoksa çevrim dışı mı olduğunuzu, seçtiğiniz
                karakteri ve odanız onlara açıksa odanın kodunu görür.
              </li>
              <li>
                <strong>Odalar:</strong> bir odanın yarış yürütmek için ihtiyaç duyduğu bilgiler. Yarışırken yarış
                verileri (örneğin her yarışçının konumu) Unity’nin sunucuları üzerinden odadaki oyuncular arasında
                iletilir.
              </li>
              <li>
                <strong><span lang="en">League</span> sıralamaları.</strong> Kendi adınızı seçtiğinizde{" "}
                <span lang="en">League</span> sıralamalarına eklenirsiniz. Her oyuncu dünyadaki ilk 100 kaydı görebilir:
                her kaydın adını, karakterini, lig puanını, dünya ve ülke sıralamasını ve ülkesinin bayrağını. Ülke,
                sıralamaya girdiğinizde bir kez cihazınızın bölge ayarından okunur; konumunuzdan, SIM kartınızdan veya
                IP adresinizden okunmaz. Puanların gerçek olduğunu denetlemek için kaç yarış oynadığınızı da tutarız;
                diğer oyuncular bunu görmez. Sıralamalardan çıkmak için <strong>Ayarlar › Hizmetler › Sıralamalarda beni göster</strong>{" "}
                seçeneğini kapatın: kaydınız kaldırılır ve bu seçim hesabınızla birlikte saklanır. Hesabınızı silmek de
                kaydınızı kaldırır.
              </li>
              <li>
                <strong>Hediyeler.</strong> Oyun açıkken, size bir hediye gönderip göndermediğimizi yaklaşık dakikada
                bir kontrol eder. Hediye hizmetimiz, oyuncu kimliğinizin karıştırılmış (özetlenmiş) bir biçimiyle,
                oyununuzun en son ne zaman kontrol ettiğini, aldığınız hediyeleri ve bir hediyenin yalnızca bir kez
                teslim edilmesi için cihazınızdaki oyuna ait rastgele bir kimliği tutar. Bu kayıtlar hesabınızı
                sildiğinizde kaldırılmaz.
              </li>
            </ul>
            <p>
              Her çevrim içi hizmette olduğu gibi Unity’nin hizmetleri cihazınızın IP adresini görür ve buradan yaklaşık
              bir konum çıkarabilir. Tek oyunculu ilerlemeniz, onu bir hesaba kaydetmediğiniz sürece (bkz.{" "}
              <a href="#account">aşağısı</a>) çevrim içi kaydedilmez; cihazınızda kalır.
            </p>
            <p>
              <strong>Sürüm kontrolü.</strong> Çevrim içi olduğunuzda oyun, sürümünün hâlâ çevrim içi yarışabildiğini
              anlamak için önce bu web sitesinden küçük bir dosya okur. Oyun bu istekle sizinle veya hesabınızla ilgili
              hiçbir şey göndermez; her web sitesi gibi bizimki de isteğin IP adresini alır (bkz.{" "}
              <a href="/kvkk?lang=tr">KVKK aydınlatma metni</a>).
            </p>
          </>
        ),
      },
      {
        id: "other-players",
        title: "Online Race ve diğer oyuncular",
        body: (
          <>
            <p>
              <strong lang="en">Online Race</strong> sizi aynı anda arama yapan, tanımıyor olabileceğiniz oyuncularla
              aynı yarışa koyar. Bu oyuncular adınızı, karakterinizi, aracınızı ve kostümünüzü görür ve size arkadaşlık
              isteği gönderebilir. Arkadaş odalarında odanın koduna veya bir davete sahip kişilerle yarışırsınız; oda
              sahibi Online Race oyuncularını da odaya alabilir.
            </p>
            <p>
              Bir yarışta veya odada, arkadaş listenizde ya da birlikte yarıştığınız oyuncular listesinde bir oyuncuya
              dokunarak onu <strong lang="en">Block</strong> (engelle), <strong lang="en">Mute</strong> (sessize al)
              veya <strong lang="en">Report</strong> (bildir) seçenekleriyle yönetebilirsiniz. Oda sahibi bir oyuncuyu o
              odadan da çıkarabilir. <strong lang="en">Report</strong> sizden bir neden ister, oyuncuyu hemen engeller ve
              sessize alır, ardından kendi e-posta uygulamanızda bize gönderilecek bir e-posta açar; içinde bildirilen
              oyuncunun adı ve arkadaş kodu, iki oyuncunun kimliği, neden ve uygulama sürümü bulunur. Nedenler{" "}
              <strong lang="en">Offensive name</strong> (saldırgan ad), <strong lang="en">Harassment</strong> (taciz),{" "}
              <strong lang="en">Cheating</strong> (hile) ve <strong lang="en">Other conduct</strong> (diğer
              davranışlar) seçenekleridir. Siz bu e-postayı gönderene kadar hiçbir şey gönderilmez; gönderdiğinizde
              e-posta adresinizi de alırız ve onu yalnızca bildirimi ele almak için kullanırız.
            </p>
            <p>
              Bildirilen bir ad <Link href="/sledlings/terms?lang=tr#online">adlarla ilgili kurallara</Link> aykırıysa
              onu listeden rastgele bir adla değiştiririz; o oyuncuya bu, oyunu bir sonraki açışında bildirilir.
              Bildirimleri bir gün içinde ele almayı hedefliyoruz.
            </p>
            <p>
              Serbest metinli sohbet yoktur. Bir oyuncunun yazıp başkalarının gördüğü tek
              şey, kaydedilmeden önce denetlenen adıdır. Mesajlar hazır ifadelerden ve <span lang="en">emote</span>’lardan
              (animasyonlu tepkiler) oluşur.
            </p>
          </>
        ),
      },
      {
        id: "account",
        title: "İlerlemenizi bir hesaba kaydetmek (isteğe bağlı)",
        body: (
          <>
            <p>
              <strong>Ayarlar › Hizmetler › Hesabını koru</strong> yolundan çevrim içi hesabınızı bir veya daha fazla yolla
              kaydedebilirsiniz: iPhone ve iPad’de {joinList(savingWays("ios", "tr", USERNAME_WITH), "tr")}; Android’de
              1.0.2 sürümünden itibaren {joinList(savingWays("android", "tr", USERNAME_WITH), "tr")}. Oyunda hiçbir şey
              bunu gerektirmez. {joinList(providerWays("tr"), "tr", "and")} için, yeni bir cihazda hesabınıza geri
              dönebilmeniz amacıyla sağlayıcının hesabınız için verdiği tanımlayıcıyı saklarız. Oyun Apple’dan ad veya
              e-posta adresi istemez ve hiçbir {joinList(profileWays("tr"), "tr")} profilini okumaz. E-posta adresiyle
              giriş yoktur.
            </p>
            {SIGN_IN.username && (
              <p>
                <strong>Kullanıcı adı ve şifre.</strong> Bir kullanıcı adı (3 ile 20 karakter arası) ve bir şifre
                seçersiniz. Unity kullanıcı adını hesabınızla birlikte saklar ve giriş yaptığınızda şifrenizi denetler.
                Oyun şifrenizi ne cihazınızda ne de kendi kayıtlarında saklar; şifre hiçbir günlüğe veya analitik olaya
                yazılmaz. Kullanıcı adınız gizlidir: diğer oyuncular onu asla görmez ve oyundaki adınız değildir.
                Unutulan bir şifre sıfırlanamaz; bu yüzden oyun sizden başka bir yol da eklemenizi ister. Kullanıcı adı
                bir hesaptan kaldırılamaz; hesabı silmek onu da siler.
              </p>
            )}
            {SIGN_IN.google && (
              <p>
                <strong>Google.</strong> Oyun Google’dan yalnızca kim olduğunuzu doğrulamasını ister (OpenID ile giriş).
                Adınızı, e-posta adresinizi, fotoğrafınızı veya kişilerinizi istemez; Google bunları göndermez. Google
                oyuna, Google hesabınızın tanımlayıcısını içeren imzalı bir belirteç verir; oyun bunu Unity’ye iletir,
                Unity de yeni bir cihazda hesabınıza geri dönebilmeniz için bu tanımlayıcıyı hesabınızla birlikte saklar.
                Oyun belirteci hiçbir yerde saklamaz.
              </p>
            )}
            <p>
              Bundan sonra ilerlemeniz Unity Cloud Save’e yedeklenir: madalyalar, süreler, jetonlar ve mücevherler, sahip
              olduğunuz öğeler, kıyafetiniz, görevler ve Coin Doubler. Hesap başına bir yedek vardır ve onu yalnızca kendi
              hesabınız okuyabilir. Cihazınızdaki ilerleme ile yedek farklıysa oyun hangisini tutacağınızı sorar.
            </p>
          </>
        ),
      },
      {
        id: "analytics",
        title: "Oyun verileri",
        body: (
          <>
            <p>
              “Oyun verileri”, oyunun nasıl oynandığını anlayıp oyunu geliştirebilmemiz için oyunun bir Google hizmeti
              olan Google Analytics for Firebase’e gönderdiği oyun olaylarıdır. Oyun verileri size reklam göstermek veya
              reklam hedeflemek için asla kullanılmaz: oyun Google’a reklam kişiselleştirmesine izin verilmediğini her
              zaman bildirir; Google Analytics’imizde Google sinyalleri ve yeniden pazarlama kapalıdır. Reklamlara ve
              ölçüme izin verdiğiniz yerlerde (bkz. <a href="#choices">seçimleriniz</a>) oyun verileri kendi reklam
              kampanyalarımızı ölçmek için de kullanılabilir; örneğin bir reklamın oyuna kaç oyuncu getirdiğini görmek
              için. Olaylar ad, arkadaş kodu, oda kodu, oyuncu hesabı kimliği veya yazılmış metin içermez. Olaylar
              şunlardır:
            </p>
            <ul>
              <li>
                oyunun açılışı, ne kadar sürdüğü ve ne kadar akıcı çalıştığı; telefonun belleğinin azaldığına dair bir
                uyarı da dahil;
              </li>
              <li>eğitim ve ilk adımlarınız;</li>
              <li>
                başlatılan ve bitirilen yarışlar: parkur, yarış türü, sıranız ve süreniz, karakter ve araç, taklalar,
                düşüşler ve öğeler ve oyunun ne kadar akıcı çalıştığı;
              </li>
              <li>yoldaki ilerlemeniz ve ilerleme aşamaları;</li>
              <li>
                günlük görevler: hangi görevin ödülünü aldığınız ve kazandığınız jetonlar, görev hatırlatıcısına izin
                verip vermediğiniz ve oyunu bu hatırlatıcıdan açıp açmadığınız;
              </li>
              <li>değiştirdiğiniz ayarlar ve açtığınız sayfalar, mağazanın hangi sekmesi dahil;</li>
              <li>
                kazandığınız ve harcadığınız jetonlar ve mücevherler, almaya gücünüzün yetmediği şeyler ve bir satın
                almanın adımları (açıldı, tamamlandı, iptal edildi veya başarısız oldu); ödeme bilgileriniz asla;
              </li>
              <li>denediğiniz, satın aldığınız ve giydiğiniz kostüm parçaları;</li>
              <li>video teklifleri, oynatma, reklamın yeri, ağı, geliri ve para birimi, Online, Race now ve Leave
                düğmelerine dokunuşlar, eşleşme sonuçları ve grup büyüklüğü;</li>
              <li>
                çevrim içi adımlar: bir yarış bulmanın ne kadar sürdüğü, açılan ve katılınan odalar ve hangi yolla
                katıldığınız (kod, davet, arkadaş listeniz) ve bağlantının sürüp sürmediği;
              </li>
              <li>
                arkadaşlar: gönderilen bir istek, eklenen bir arkadaş, bir davet, bir engelleme ve bir bildirim için
                seçilen neden (kimin bildirildiği asla);
              </li>
              <li>adınız: yazdığınız bir adın kabul edilip edilmediği (adın kendisi asla);</li>
              <li>hesabınızı kaydetmek: hangi yolu seçtiğiniz ve işe yarayıp yaramadığı (hesabın kendisi asla).</li>
            </ul>
            <p>
              1.0.4 sürümünden itibaren iOS, ikinci yarış tamamlandığında veya Ayarlar’da bildirim izni isteyebilir.
              <strong> Bana hatırlat</strong> cihazınızda tek bir hatırlatıcı planlar. İletmek için veri gönderilmez.
            </p>
            <p>
              Google Analytics bu olaylarla birlikte oyununuzla ilgili birkaç bilgiyi de tutar; örneğin yolda ne kadar
              ilerlediğiniz, bir şey satın alıp almadığınız, hesabınızın kayıtlı olup olmadığı ve telefonunuzu hangi
              yönde tuttuğunuz.
            </p>
            <p>
              Google Analytics bu olaylarla birlikte, oyun için cihazınızda oluşturulan rastgele bir kimlik olan uygulama
              örneği kimliğini (<span lang="en">app-instance ID</span>); iPhone ve iPad’de ayrıca satıcı tanımlayıcısını
              (IDFV); Android’de ise kampanyalarımızın ölçülmesine izin verildiği sürece cihazın reklam kimliğini de
              kullanır. İlk açılış, oturumlar, ekranlar, görüntülenen reklamlar ve uygulama güncellemeleri gibi bazı olayları kendisi kaydeder;
              uygulama sürümü, cihaz modeli, işletim sistemi ve dili ile yaklaşık konumunuz (ülke, bölge, şehir) gibi
              bilgileri de tutar. Google bu konumu belirlemek için IP adresinizi kullanır ve Google’a göre IP adresini
              saklamaz. Google Analytics’i oyun verilerini 14 ay saklayacak şekilde ayarladık.
            </p>
          </>
        ),
      },
      {
        id: "transfers",
        title: "Veriler nerede işlenir?",
        body: (
          <>
            <p>
              Destek ekibimiz Türkiye’dedir. Unity çevrim içi oyun, yedekleme ve tanılama hizmetlerini sunar.
              Google analiz, iOS çökme raporları ve reklamları, Apple ve Google mağazaları işletir.
              Meta izin verilen yerlerde kampanyaları ölçer. Vercel bu siteyi barındırır. Veriler ABD’de ve
              başka ülkelerde işlenebilir. Aktarım yapılan ülkeler, aktarım düzenlemeleri ve uygulanan
              güvencelerin örnekleri için {mail} adresine yazabilirsiniz.
            </p>
            {brazilNotice}
          </>
        ),
      },
      {
        id: "ads",
        title: "Reklamlar",
        body: (
          <>
            <p>
              Oyunda tek tür reklam vardır: izlemeyi sizin seçtiğiniz bir video. Jeton kazandıran bir yarıştan sonra,
              çevrim içi ve oda yarışları da dahil, sonuç ekranı kısa bir video izlerseniz o yarışın jetonlarını ikiye
              katlamayı önerir. Sonuna kadar izlerseniz jetonlar ikiye katlanır; erken kapatırsanız hiçbir şey değişmez.
              Banner reklam yoktur ve hiçbir reklam kendiliğinden başlamaz. Reklamlar{" "}
              <strong>Google AdMob</strong>’dan gelir.
            </p>
            <p>
              1.0.4 sürümünden itibaren Garaj veya Gardırop’ta jetonunuz yetmediğinde günde iki kez video izleyip her seferinde 80 jeton
              kazanabilirsiniz. Yarış sonu teklifi günde en fazla 20 kez görünür. Bunun yerine yarışmaya devam edebilirsiniz.
            </p>
            <p>
              Bir reklamı göstermek ve ölçmek için AdMob IP adresinizi (ve buradan yaklaşık bir konumu), cihazın ve
              uygulamanın teknik bilgilerini, reklamla nasıl etkileşime girdiğinizi ve izin verdiğiniz yerlerde cihazın
              reklam tanımlayıcısını alır. Reklamlar yalnızca izin verdiğiniz yerlerde kişiselleştirilir (bkz.{" "}
              <a href="#choices">seçimleriniz</a>); aksi hâlde kişiselleştirilmez, ancak Google bunları sunmak, saymak
              ve dolandırıcılığa karşı korumak için yine bazı verileri kullanır. Tüm reklamlar genel izleyiciye uygun
              olanlarla sınırlıdır. Google bu verileri kendi şartlarına göre kullanır; bkz.{" "}
              <a href={LINKS.googleAds}>Google’ın reklamcılıkta verileri nasıl kullandığı</a>.
            </p>
            <p>
              <strong>Apple’ın izleme sorusu.</strong> iPhone ve iPad’de reklam tanımlayıcısı (IDFA) yalnızca Apple’ın
              kendi sorusunda <span lang="en">Allow</span> (İzin Ver) seçeneğine dokunursanız kullanılır. Oyun bundan
              önce kendine ait bir ekran göstermez. Soru, oyunu ilk açtığınızda çıkar. Google’ın izin formunun gerektiği
              yerlerde bu formdan sonra ve yalnızca orada kişiselleştirilmiş reklamlara izin verirseniz çıkar. Oyunun
              izleme yapmadığı Brezilya’da çıkmaz. Video ve ödülü, cevabınız ne olursa olsun aynıdır.
            </p>
          </>
        ),
      },
      {
        id: "meta",
        title: "Facebook ve Instagram reklamlarımızın ölçülmesi",
        body: (
          <>
            <p>
              Oyunun reklamını Facebook ve Instagram’da yapıyoruz. Bu reklamları ölçmek için oyun Meta’nın yazılımını
              kullanır: Meta, Android’de ve iOS’ta oyunun kurulduğuna dair bir kayıt alır. iPhone ve iPad’de ayrıca
              oyunun ne zaman açıldığını, ne kadar açık kaldığını ve kesintilerini de alabilir. Meta bunları
              reklamlarımızı ölçmek için kullanır. İzin verdiğiniz yerlerde reklam tanımlayıcısını alabilir; iPhone ve
              iPad’de yalnızca Apple’ın sorusunda izlemeye izin verirseniz. Apple’ın kurulumları toplu olarak sayan kendi
              ölçümü bu tanımlayıcı olmadan çalışır.
            </p>
            <p>
              Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de Meta yalnızca Google’ın izin formundaki cevabınız
              buna izin veriyorsa çalışır. Oyunun size kendisinin sorduğu yerlerde yalnızca reklamlara ve ölçüme izin
              verirseniz çalışır. 1.0.4 sürümünde Brezilya için Meta ölçümü kapalıdır. Ölçümün varsayılan olarak
              açık olduğu diğer bölgelerde Sınırlı Veri Kullanımı talep ederiz. Meta bu ayarı desteklediği yerlerde uygular. iPhone ve iPad’de Apple’ın sorusunda{" "}
              <span lang="en">Ask App Not to Track</span> (Uygulamadan İzlememesini İste) derseniz ya da izlemeyi
              sonradan kapatırsanız Meta, kampanyalarımızı toplu olarak ölçmek için kurulum ve uygulama oturumu
              kayıtlarını yine alır; bu kayıtlar Sınırlı Veri Kullanımı ile ve reklam tanımlayıcısı olmadan gönderilir.
            </p>
            <p>
              Seçiminizi geri aldığınızda oyun yeni Meta kayıtlarını durdurur ve başka gönderim istemez. Meta’nın
              yazılımının önceden planladığı veya başlattığı bir gönderim, ölçüme izin verildiği sırada oluşan kayıtları
              yine de gönderebilir; henüz gönderilmemiş diğer kayıtlar, seçim kapalı kaldıkça telefonda bekler. Seçim
              kapalıyken oyunu bir sonraki açışınızda Meta’nın yazılımı yeniden başlamaz. Meta verileri kendi
              şartlarına göre işler; bkz. <a href={LINKS.meta}>Meta Gizlilik Politikası</a>.
            </p>
          </>
        ),
      },
      {
        id: "choices",
        title: "Seçimleriniz",
        body: (
          <>
            <ul>
              <li>
                <strong>Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de</strong> oyunu açtığınızda Google’ın izin
                formu çıkar. Oradaki cevaplarınız oyun verilerini, kişiselleştirilmiş reklamları, reklamlarımızın
                ölçülmesini ve Meta’yı belirler. Bunların hiçbiri siz cevap vermeden başlamaz.
              </li>
              <li>
                <strong>Android’de</strong> oyun Türkiye ve Çin’de, ayrıca Google formunun çıkmadığı yukarıdaki
                bölgelerde izin ister. 1.0.2 sürümünden itibaren cihazın bölgesini ve Google Play ülkesi yerine SIM kartın
                ülkesini (SIM yoksa mobil ağın ülkesini) kontrol eder. Bu bilgi cihazdan çıkmaz. Bunlardan biri
                bilinmiyorsa, örneğin yalnızca Wi-Fi kullanan bir tablette, oyun yine sorar. Gizlilik tercihlerindeki
                iki kutu başlangıçta boş gelir. Siz onay vermeden ilgili işlemler başlamaz. Oyun seçimlerinizi hatırlar.
              </li>
              <li>
                <strong>iPhone ve iPad’de</strong> 1.0.4 sürümü açılışta oyuna ait iki ayrı izin penceresi göstermez.
                Google formunun gerekmediği yerlerde bölgesel kısıtlamalar ve önceki tercihleriniz saklı kalmak üzere
                oyun verilerinin paylaşımı başlangıçta açıktır. Bunu Ayarlar’dan değiştirebilirsiniz. Apple’ın takip
                izni ayrıdır.
              </li>
              <li>
                <strong>Brezilya</strong> için 1.0.4 sürümünde cihaz veya Apple mağaza bölgesi Brezilya ise
                kişiselleştirilmemiş reklam ister, Meta ölçümünü kapatır ve Apple’ın takip iznini sormayız.
                Android’de telefonun bildirdiği ülkeyi de kontrol ederiz. Daha sıkı bir tercih geçerli değilse
                oyun verileri başlangıçta açıktır. İstediğiniz zaman kapatabilirsiniz.
              </li>
              <li>
                <strong>Diğer bölgelerde</strong> oyun verileri başlangıçta açıktır. İzin verilen yerlerde reklam
                kişiselleştirmesi ve kampanya ölçümü de başlangıçta açıktır. iPhone ve iPad’de reklam kişiselleştirmesi için Apple’ın takip izni gerekir.
                Reklam kimliği olmadan yapılan sınırlı kampanya ölçümünü yukarıda açıkladık. Yaş kısıtlamaları reklam tercihlerinden önce gelir. Oyuna 18 yaşından
                küçük olduğunuz bildirilirse veya zorunlu yaş kontrolü başarısız olursa reklam kişiselleştirmesi
                ve Meta ölçümü kapatılır.
              </li>
            </ul>
            <p>
              Seçimlerinizi istediğiniz zaman <strong>Ayarlar › Hizmetler › Gizlilik tercihleri</strong> yolundan değiştirebilirsiniz;
              bu yol Google’ın formunu ya da oyunun kendi seçimlerini açar. iPhone ve iPad’de{" "}
              <strong>Ayarlar › Hizmetler › Takip ayarları</strong> yolu, iOS Ayarlar’ında oyunun izleme anahtarını açar. Oyun
              verilerini kapattığınızda toplama hemen durur ve cihazınızdaki analitik veriler yeni bir uygulama örneği
              kimliğiyle sıfırlanır.
            </p>
          </>
        ),
      },
      {
        id: "crashes",
        title: "Çökme raporları ve teknik veriler",
        body: (
          <>
            <p>
              Oyun, sorunları bulup düzeltebilmemiz için çökme ve hata raporlarını, hesabınıza bağlanmadan, bir kurulum
              kimliğiyle Unity Diagnostics’e gönderir. Raporlar 90 gün saklanır. Unity’nin çevrim içi hizmetleri
              başladığında Unity’nin hizmet yazılımı da Unity’ye kendi çalışmasıyla ilgili teknik veriler gönderebilir.
              Oyunda bunlar için bir anahtar yoktur ve gizlilik seçimleriniz bunları kapsamaz. Unity’nin satın alma
              hizmeti de sorunların incelenebilmesi için satın alma hatalarıyla ilgili teknik bilgi gönderebilir.
            </p>
            <p>
              iOS’ta 1.0.4 sürümünden itibaren oyun verisi paylaşımı açıksa oyun, bir sonraki açılışta Google
              Firebase Crashlytics’e de çökme bilgisi gönderebilir. Google, hataları bulabilmemiz için çağrı yığınlarını,
              cihaz ve uygulama bilgilerini ve kurulum kimliklerini bizim adımıza işler. Analytics açıkken raporlar
              çökmeden hemen önce oyunda yaptığınız işlemleri de içerebilir. Oyuncu hesap kimliğinizi
              eklemeyiz. Google 90 gün sonra bu kayıtları silmeye başlar. Paylaşımı kapattığınızda bir sonraki açılıştan itibaren otomatik Crashlytics toplaması durur. Yukarıdaki Unity raporları ayrı yönetilir.
            </p>
          </>
        ),
      },
      {
        id: "purchases",
        title: "Satın almalar",
        body: (
          <p>
            Mağaza üç mücevher (<span lang="en">gem</span>) paketi ve bir <span lang="en">Coin Doubler</span> satar.
            Mücevherlerle kostüm parçaları, jeton paketleri ve 1.0.4 sürümünden itibaren bazı araçlar alınır. Satın aldığınız hiçbir şey rastgele değildir. Ödeme, kartınızı ve
            makbuzu yöneten Apple’a veya Google’a yapılır; kart bilgileri bize hiç ulaşmaz. Oyun, mağazadan satın
            almanın sonucunu alır ve aynı satın almanın iki kez yüklenmemesi için teslim edilen her satın almanın tek
            yönlü (geri çözülemeyen) bir kimliğini tutar. Bakiyeleriniz ve satın aldıklarınız cihazınızdaki kayıtta ve,
            ilerlemenizi bir hesaba kaydettiyseniz, geri yüklenebilmeleri için o hesabın bulut yedeğinde tutulur. Oyun
            verilerine izin verdiğiniz yerlerde satın alma (hangi ürün, fiyatı ve para birimi) Google Analytics for
            Firebase’e de kaydedilir ve oyun verileriyle aynı kurallar altında kendi kampanyalarımızı ölçmek için
            kullanılabilir. <strong lang="en">Restore purchases</strong> (satın almaları geri yükle){" "}
            <strong>Ayarlar › Hizmetler</strong> yolunda ve mağazada (<span lang="en">Shop</span>) bulunur.
          </p>
        ),
      },
      {
        id: "others",
        title: "Verileri başka kimler işler",
        body: (
          <>
            <ul>
              <li>
                <strong>Unity Technologies</strong> çevrim içi özellikleri (oyuncu hesabı, arkadaşlar, odalar, Cloud
                Save, ad denetimi, League sıralamaları, hediye hizmeti,{SIGN_IN.username ? " kullanıcı adı ve şifre denetimi," : ""} kaydedilen hesaplar için
                ilerlemenin bulut yedeği) ve Unity Diagnostics’i çalıştırır. Bu
                hizmetler için Unity verileri bizim adımıza, veri işleyen olarak işler. Bkz.{" "}
                <a href={LINKS.unity}>Unity’nin oyunculara yönelik gizlilik politikası</a>.
              </li>
              <li>
                <strong>Google</strong>, Google Analytics for Firebase ve iOS’ta Crashlytics hizmetlerini sunar.
                Google verileri bizim adımıza, veri işleyen olarak işler. Google ayrıca reklamları gösteren AdMob’u,
                onun izin formunu ve kampanyalarımızı ölçtüğümüz Google Ads’i çalıştırır; bunlarda Google verileri kendi
                şartlarına göre kullanır. Google,{SIGN_IN.google ? " Google ile girişi," : ""} Google Play’i ve Android’de 1.0.2
                sürümünden itibaren Google Play Games girişini ve Google Play’deki ödemeleri de çalıştırır. Bkz.{" "}
                <a href={LINKS.google}>Google Gizlilik Politikası</a> ve{" "}
                <a href={LINKS.googlePartners}>Google’ın, hizmetlerini kullanan uygulamalardan gelen bilgileri nasıl
                kullandığı</a>.
              </li>
              <li>
                <strong>Meta Platforms</strong>, Facebook ve Instagram’daki reklamlarımızı kendi şartlarına göre ölçer.
                Bkz. <a href={LINKS.meta}>Meta Gizlilik Politikası</a>.
              </li>
              <li>
                <strong>Apple</strong> App Store’u ve oradaki ödemeleri, Apple ile Giriş Yap’ı,
                {SIGN_IN.gameCenter ? " Game Center’ı," : ""} izleme sorusunu ve kendi kurulum ölçümünü çalıştırır. Bkz.{" "}
                <a href={LINKS.apple}>Apple Gizlilik Politikası</a>.
              </li>
            </ul>
            <p>Her biri verileri kendi gizlilik politikasına göre işler.</p>
            <h3>Unity’nin verileri kendi amaçlarıyla kullanması</h3>
            <p>
              Unity hizmet ayarları temel veriler ile oturum ve motor performansı gibi önerilen teknik verilere
              izin verir. Unity toplu verileri kendi gizlilik politikası kapsamında hizmetlerini iyileştirmek için kullanabilir.
            </p>
            <p>
              Oyun, Unity Analytics ve Unity Ads için izin durumunu kapalı tutar. Çevrim içi hizmetler ve Unity
              Diagnostics ayrı çalışır.
            </p>
          </>
        ),
      },
      {
        id: "deleting",
        title: "Verilerin saklanması ve silinmesi",
        body: (
          <>
            <ul>
              <li>
                Herkese açık profiliniz, odalardaki yarışlarınızın sonuçları, ad hizmetinin kaydı ve ilerlemenizin bulut
                yedeği dahil çevrim içi veriler, oyuncu hesabınız var olduğu sürece saklanır.
              </li>
              <li>
                <span lang="en">League</span>’deki kaydınız, <strong>Ayarlar › Hizmetler › Sıralamalarda beni göster</strong> seçeneğini
                kapatana veya hesabınızı silene kadar saklanır.
              </li>
              <li>
                Hediye hizmetimizin oyuncu kimliğinizin karıştırılmış (özetlenmiş) bir biçimiyle tuttuğu kayıtlar,
                hesabınızı sildiğinizde kaldırılmaz.
              </li>
              <li>Analytics saklama süresi 14 aydır.</li>
              <li>Unity çökme raporlarını 90 gün saklar. Google, iOS 1.0.4 ve sonrasında Crashlytics verilerini 90 gün sonra silmeye başlar.</li>
              <li>
                Oyun verilerini kapattıktan veya hesabınızı sildikten sonra, o oyun verilerinin silinmesini yine de
                isteyebilmeniz için oyun uygulama örneği kimliğini en fazla 90 gün boyunca yalnızca cihazınızda tutar.
              </li>
              <li>Cihazınızda saklanan ilerleme orada kalır.</li>
            </ul>
            <p>
              Hesabınızı silmek için oyunda <strong>Ayarlar › Hizmetler › Hesabı sil</strong> yolunu açın ya da bize e-posta
              gönderin. Bu; oyuncu hesabınızı, adınızla birlikte herkese açık profilinizi, ad hizmetinin sizin için
              tuttuğu kaydı, profilinizle tutulan yarış sonuçlarını, <span lang="en">League</span>’deki kaydınızı,
              istekleri ve engellemeleriyle birlikte arkadaş
              listenizi, ilerlemenizin bulut yedeğini ve hesabınızı kaydettiğiniz yolları (
              {savingWays("all", "tr", USERNAME_YOURS).join(", ")}) kaldırır. Hesabınız Apple ile Giriş Yap ile
              kaydedildiyse oyun ayrıca Apple’dan, oyunun Apple hesabınıza
              erişimini iptal etmesini ister; bu tamamlanamazsa oyun, erişimi iOS Ayarlar’ından nasıl kaldıracağınızı
              söyler. Cihazınızdaki ilerleme, oyunu silene kadar orada kalır. Hesabınızı silmek satın almaları iade
              etmez. Adımlar <Link href="/sledlings/delete-account?lang=tr">hesap silme sayfasında</Link>.
            </p>
            <p>
              Hesabınızı silmek ayrıca cihazınızda oyun verilerini kapatır ve kimliğini sıfırlar; oyun verileri bundan
              sonra, nerede olursanız olun, siz yeniden açana kadar o cihazda kapalı kalır:{" "}
              <strong>Ayarlar › Hizmetler › Gizlilik tercihleri</strong> yolundan ya da Google’ın izin formunun kullanıldığı yerlerde
              oradaki oyun verileri cevabınızı hayırdan evete çevirerek. Formu açıp önceki cevabınızı olduğu gibi
              bırakmak oyun verilerini kapalı tutar. Reklam ve Meta seçimleriniz olduğu gibi kalır.
            </p>
            <p>
              <strong>Google’ın daha önce aldığı oyun verileri</strong> adınıza veya oyuncu hesabınıza bağlı değildir:
              onları ancak uygulama örneği kimliğiyle bulabiliriz. <strong>Ayarlar › Hizmetler › Oyun verilerimin silinmesini iste</strong> yolunu açın:
              oyun ilgili kimliklerle bir e-posta hazırlar. Gönderdiğinizde Google’dan silme işlemini ister ve size
              haber veririz. Google silme işlemini yaklaşık iki ay içinde tamamlar. Bu, oyun verilerini
              kapattıktan veya hesabınızı sildikten sonra da 90 güne kadar çalışır.
            </p>
          </>
        ),
      },
      {
        id: "purposes",
        title: "Verileri neden işliyoruz?",
        body: (
          <>
            <p>
              Hesap, oda ve satın alma bilgilerini talep ettiğiniz hizmetleri sözleşmemiz kapsamında sunmak için
              kullanırız. Çevrim içi oyun için oyuncu kimliği gerekir. Tek başınıza hesap açmadan oynayabilirsiniz.
              Oyuncuları korumak, destek vermek ve Unity tanılama raporlarıyla hataları gidermek için meşru
              menfaatimize dayanırız. Yasal zorunluluk varsa kayıt tutar ve başvuruları yanıtlarız.
            </p>
            <p>
              Oyun verileri, iOS Crashlytics, kişiselleştirilmiş reklam veya kampanya ölçümünde izin istediğimiz
              yerlerde hukuki dayanağımız rızanızdır. Kanunun izin verdiği yerlerde oyunun performansını anlamak ve
              isteğe bağlı reklamlarla oyunu finanse etmek için meşru menfaatimize dayanırız. Seçimlerinizi dilediğiniz
              zaman değiştirebilirsiniz. Rızanızı geri çekmeniz önceki hukuka uygun işlemleri etkilemez.
            </p>
            <p>
              Oyun, iOS 26.4 ve üzeri sürümlerde yalnızca Apple zorunlu olduğunu bildirdiğinde yaş aralığını ister.
              Android’de Google Play yaş bilgisi iletebilir. Oyun bu bilgiyi 18 yaş altındaki
              oyuncular için reklamları sınırlamak üzere cihazda kullanır. Yaş aralığını kaydetmez, oyun analizlerine
              eklemez. Yalnız otomatik işleme dayalı hukuki veya benzer ağırlıkta sonuç doğuran kararlar vermeyiz.
            </p>
          </>
        ),
      },
      {
        id: "rights",
        title: "Haklarınız",
        body: (
          <p>
            Yaşadığınız yere bağlı olarak (örneğin Avrupa Birliği, Birleşik Krallık veya Türkiye’de KVKK kapsamında)
            erişim, düzeltme, silme, taşıma, işlemeyi kısıtlama ve itiraz haklarınız olabilir. Bu
            haklarınızı kullanmak için {mail} adresine yazın. Ayrıca veri koruma otoritenize şikâyette bulunabilirsiniz.
            Veri sorumlusu: {DATA_CONTROLLER}.
          </p>
        ),
      },
      {
        id: "contact",
        title: "İletişim",
        body: (
          <p>
            Bu politikayla ilgili sorular: {mail}. Bize e-posta gönderirseniz mesajınızı ve adresinizi yalnızca size
            yanıt vermek için kullanırız. Destek yazışmalarının nasıl işlendiği{" "}
            <a href="/kvkk?lang=tr#processing">KVKK aydınlatma metninde</a> açıklanır.
          </p>
        ),
      },
      {
        id: "changes",
        title: "Değişiklikler",
        body: (
          <>
            <p>
              Oyun verilerle yaptıklarını değiştirirse önce bu sayfayı ve yürürlük tarihini güncelleriz.
            </p>
            <ul>
              <li>
                <time dateTime={POLICY_EFFECTIVE}>20 Aralık 2026</time> — Sledlings genel kitleye yöneliktir ve App
                Store’da 9+ olarak derecelendirilmiştir. Apple bir oyuncunun 18 yaşından küçük olduğunu bildirdiğinde
                oyunun ne yaptığını, 1.0.4 sürümünde Apple’ın izleme sorusunun ne zaman çıktığını ve{" "}
                <span lang="en">Ask App Not to Track</span> cevabından sonra Meta’nın ne aldığını açıkladık.
              </li>
              <li>
                <time dateTime="2026-12-17">17 Aralık 2026</time> — 1.0.4 sürümündeki League sıralamalarını,
                hediyeleri, arkadaşlarınızın gördüklerini, günlük görevleri ve görev hatırlatıcısını açıkladık.
              </li>
              <li>
                <time dateTime="2026-12-15">15 Aralık 2026</time> — Google’ın oyun verilerini nasıl işlediğini, 1.0.4 sürümündeki isteğe bağlı videoları ve iOS çökme raporlarını açıkladık.
              </li>
              <li>
                <time dateTime="2026-12-03">3 Aralık 2026</time>, 1.0.2 sürümü: mağazadaki satın almalar,
                ilerlemenin bir hesaba kaydedilmesi, kendiniz yazabileceğiniz adlar, oyun verileri hakkında daha fazla
                ayrıntı, hesap silmenin kaldırdıkları ve Android’de oyunun oyun verileri ile reklamlar hakkında size sorup
                sormayacağına nasıl karar verdiği.
              </li>
            </ul>
          </>
        ),
      },
    ],
  },
};

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const lang = await readPolicyLang(searchParams);
  return legalDocMetadata(PAGE_PATH, COPY[lang], lang);
}

export default async function SledlingsPrivacyPage({ searchParams }: { searchParams: SearchParams }) {
  const lang = await readPolicyLang(searchParams);
  return <LegalDoc path={PAGE_PATH} copy={COPY[lang]} lang={lang} />;
}
