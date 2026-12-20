import type { ReactNode } from "react";
import { DATA_CONTROLLER } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";
import type { LegalCopy } from "../LegalDoc";

const mail = <a href={"mailto:" + CONTACT_EMAIL + "?subject=Sledlings%20privacy"}>{CONTACT_EMAIL}</a>;

export function portuguesePolicy(brazilNotice: ReactNode, effectiveDate: string): LegalCopy {
  return {
    metaTitle: "Política de Privacidade · Sledlings: Kart Rush",
    metaDescription: "Como o Sledlings: Kart Rush usa dados de jogo, perfil online, anúncios, compras e relatórios de falhas e como mudar suas preferências de privacidade.",
    title: "Política de Privacidade",
    meta: <>Sledlings: Kart Rush · <time dateTime={effectiveDate}>Em vigor desde 20 de dezembro de 2026</time></>,
    intro: (
      <>
        Sledlings: Kart Rush é um jogo de corrida de karts e trenós para iOS e Android publicado pela Simple Ideas
        (“nós”). A Simple Ideas é Salih Salihoğlu, desenvolvedor independente na Turquia. Aqui explicamos em linguagem
        simples como o jogo usa os dados.
      </>
    ),
    summaryLabel: "Em resumo",
    summary: [
      (
        <span key="transfers">
          <a href="#transfers">Como o Google trata os dados de jogo. Aviso para o Brasil</a>
        </span>
      ),
      "Você pode jogar sozinho sem conta. O progresso, os ajustes e as escolhas ficam no aparelho.",
      "Para jogar online, não é preciso se cadastrar. O jogo pergunta uma vez e a Unity cria uma conta anônima. Os outros veem seu nome, piloto, veículo e visual. Você pode manter o nome de duas palavras sugerido ou digitar um, que verificamos antes de salvar. Com um nome próprio, você aparece no ranking da Liga com seus pontos e a bandeira do país. Pode ocultar sua participação nos Ajustes. Na Corrida online você encontra desconhecidos e pode bloquear, silenciar ou denunciar qualquer pessoa. Não há bate-papo com texto livre.",
      "Se quiser manter o progresso ao trocar de celular, você pode vinculá-lo à Apple, ao Google, ao Game Center ou a um nome de usuário e senha. No Android, a partir da versão 1.0.2, as opções são Google Play Games, Google ou nome de usuário e senha. É opcional.",
      "O Google Analytics para Firebase recebe dados sobre como o jogo é usado. Onde a lei exige, pedimos permissão antes. Nos demais locais o envio fica ativo até você desativá-lo. Esses dados nunca servem para exibir ou direcionar anúncios a você.",
      "Os vídeos do Google AdMob são opcionais. Podem dobrar as moedas da corrida ou, desde a versão 1.0.4, ajudar quando faltam moedas. No iPhone e no iPad, a Apple pede autorização de rastreamento antes que um anúncio possa usar o identificador de publicidade.",
      "Apenas onde permitido, a Meta recebe informações sobre a instalação e, no iPhone e no iPad, as sessões para medir nossos anúncios no Facebook e no Instagram.",
      "A Unity recebe relatórios de falhas. Desde a versão 1.0.4 para iOS, o Google Firebase Crashlytics também os recebe quando você compartilha dados de jogo. A loja vende pacotes de gemas e Moedas em dobro. A Apple ou o Google processa o pagamento. Nunca vemos os dados do cartão.",
      (
        <span key="deletion">
          Mude suas preferências em <strong>Ajustes › Serviços › Gerenciar opções de privacidade</strong>. Use
          <strong>Ajustes › Serviços › Excluir conta</strong> ou envie um e-mail para <a
          href="/sledlings/delete-account?lang=pt">excluir sua conta</a>.
        </span>
      ),
    ],
    contentsLabel: "Nesta página",
    sections: [
      {
        id: "players",
        title: "Para quem é o jogo",
        body: (
          <>
            <p>
              Sledlings é destinado ao público em geral e tem classificação 9+ na App Store. Menores de 13 anos precisam da
              permissão de um dos pais ou do responsável para jogar. Só admitimos anúncios adequados ao público em geral.
            </p>
            <p>
              Quando a lei exige, a Apple pode informar que o jogador é menor de 18 anos por meio da faixa etária declarada
              no iOS 26.4 ou posterior. Nesse caso, o jogo não rastreia, não personaliza anúncios, não usa o identificador
              de publicidade mesmo que você aceite o pedido da Apple e mantém a medição da Meta desativada. Se você é pai,
              mãe ou responsável e acredita que uma criança menor de 13 anos nos forneceu dados pessoais, escreva para
              {mail} e nós os excluiremos.
            </p>
          </>
        ),
      },
      {
        id: "alone",
        title: "Jogar sozinho",
        body: (
          <>
            <p>
              Você pode jogar sem conta. Progresso, ajustes e escolhas de privacidade ficam no aparelho. Depois do primeiro
              acesso online, o jogo entra na sua conta em segundo plano a cada abertura para que os amigos vejam seu status,
              os presentes cheguem e a Liga fique atualizada. O progresso individual só tem backup online se você decidir <a
              href="#account">salvá-lo em uma conta</a>. Os dados de jogo, os vídeos opcionais e os relatórios de falhas
              também funcionam nas corridas individuais, conforme as escolhas descritas a seguir.
            </p>
          </>
        ),
      },
      {
        id: "online",
        title: "Jogo online",
        body: (
          <>
            <p>
              Ao abrir pela primeira vez Corrida online, Amigos, um convite ou a Liga, ou ativar “Mostrar meu nome no
              ranking”, o jogo pergunta se você quer jogar online. Explica que será criada uma conta anônima e que os outros
              verão seu nome, piloto e veículo. Se continuar, a Unity Authentication cria a conta com um identificador de
              jogador, sem pedir e-mail ou senha. O jogo entra nela em segundo plano até você excluí-la. A Unity guarda com
              a conta os dados a seguir.
            </p>
            <ul>
              <li>
                O jogo sugere um nome com duas palavras de uma lista fixa, como “Swift Otter”. Você pode mantê-lo ou digitar
                uma palavra de 3 a 12 letras de A a Z. Antes de salvar, nosso serviço recusa nomes ofensivos ou que simulem
                fazer parte da equipe. A Unity acrescenta dígitos ao nome para formar o código de amigo. Os dígitos mudam
                quando o nome muda. A primeira escolha é grátis. As próximas custam 50 gemas cada. Depois de uma troca paga, é
                preciso esperar sete dias para trocar de novo.
              </li>
              <li>
                O serviço registra o último nome aprovado, se você já escolheu um nome, quando poderá trocá-lo, o comprovante
                da última troca e se redefinimos seu nome. Só você pode consultar esse registro pela sua conta.
              </li>
              <li>
                O perfil público no Unity Cloud Save contém identificador de jogador, nome, piloto, veículo e visual. Outros
                jogadores podem consultá-lo.
              </li>
              <li>
                No mesmo espaço público do perfil ficam os resultados das corridas em salas, com ordem de chegada, tempos e
                identificadores de jogador transformados por uma função hash.
              </li>
              <li>
                A lista de amigos inclui pedidos de amizade e jogadores bloqueados. Seus amigos veem se você está online, em
                uma sala, em uma corrida ou offline, o piloto selecionado e, se a sala estiver aberta a eles, o código.
              </li>
              <li>
                As salas usam as informações necessárias à corrida. Durante a prova os participantes trocam dados como as
                posições por meio dos servidores da Unity.
              </li>
              <li>
                Ao escolher seu próprio nome, você entra no ranking da Liga. Todos veem os 100 melhores do mundo com nome,
                piloto, pontos, classificação mundial e nacional e bandeira. Lemos o país uma única vez ao entrar, pela região
                do aparelho. Não usamos localização, chip nem endereço IP para isso. Guardamos o número de corridas para
                validar os pontos. Outros jogadores não veem esse número. Desative <strong>Ajustes › Serviços › Mostrar meu
                nome no ranking</strong> para sair do ranking. A conta guarda a escolha. A exclusão da conta também remove sua
                posição.
              </li>
              <li>
                Enquanto está aberto, o jogo verifica cerca de uma vez por minuto se enviamos um presente. Para entregar cada
                presente uma única vez, o serviço guarda, sob uma versão ofuscada do identificador de jogador, a última
                consulta, os presentes recebidos e um identificador aleatório do jogo no aparelho. Esses registros permanecem
                após a exclusão da conta.
              </li>
            </ul>
            <p>
              Como outros serviços online, a Unity vê o endereço IP do aparelho e pode estimar sua localização. O progresso
              individual fica no dispositivo, a menos que você decida <a href="#account">salvá-lo em uma conta</a>.
            </p>
            <p>
              Antes de conectar, o jogo consulta um pequeno arquivo neste site para verificar se a versão ainda permite
              corridas online. A solicitação não inclui informações sobre você ou a conta. Como qualquer site, recebemos o
              endereço IP da solicitação. Veja o <a href="/kvkk?lang=en">aviso sobre dados pessoais</a>.
            </p>
          </>
        ),
      },
      {
        id: "other-players",
        title: "Corrida online e outros jogadores",
        body: (
          <>
            <p>
              A Corrida online reúne pessoas que buscam uma prova ao mesmo tempo, inclusive desconhecidos. Elas veem seu
              nome, piloto, veículo e visual e podem pedir amizade. Nas salas de amigos entram pessoas com código ou
              convite. O anfitrião também pode admitir jogadores da Corrida online.
            </p>
            <p>
              Toque em alguém na corrida, na sala, na lista de amigos ou na lista de antigos adversários para bloquear,
              silenciar ou denunciar. O anfitrião também pode remover alguém da sala. Ao denunciar, escolha entre nome
              ofensivo, assédio, trapaça e outra conduta. O jogo bloqueia e silencia o jogador na hora e abre um rascunho no
              seu aplicativo de e-mail com nome e código de amigo da pessoa, identificadores dos dois jogadores, motivo e
              versão do aplicativo. Só recebemos a denúncia quando você envia o e-mail. Nesse momento, recebemos também seu
              endereço, usado apenas para tratar a denúncia.
            </p>
            <p>
              Se o nome violar as <a href="/sledlings/terms?lang=pt#online">regras para nomes</a>, vamos substituí-lo por um nome
              aleatório da lista e avisar o jogador na próxima abertura. Procuramos agir em até um dia.
            </p>
            <p>
              As mensagens são frases prontas e emotes. Não é possível trocar texto livre. Apenas o nome digitado,
              verificado antes de ser salvo, fica visível para os outros.
            </p>
          </>
        ),
      },
      {
        id: "account",
        title: "Salvar seu progresso em uma conta é opcional",
        body: (
          <>
            <p>
              Em <strong>Ajustes › Serviços › Proteja sua conta</strong> você pode vincular uma ou mais formas de acesso. No
              iPhone e no iPad, pode usar Iniciar sessão com a Apple, Google, Game Center ou um nome de usuário e senha. No
              Android, desde 1.0.2, Google Play Games, Google ou nome de usuário e senha. Nenhuma função exige isso. Com
              Apple, Game Center e Google Play Games, guardamos o identificador do provedor para recuperar o acesso em outro
              aparelho. Não pedimos nome nem e-mail à Apple e não lemos perfis do Game Center ou Google Play Games. Não há
              acesso por e-mail.
            </p>
            <p>
              Você escolhe um nome de usuário de 3 a 20 caracteres e uma senha. A Unity guarda esse nome na conta e verifica
              a senha ao entrar. O jogo não armazena a senha no aparelho, nos próprios registros nem em logs ou eventos de
              análise. O nome de usuário é privado e diferente do nome visível no jogo. Uma senha esquecida não pode ser
              redefinida. Por isso o jogo pede outra forma de acesso. Só é possível remover o nome de usuário excluindo a
              conta.
            </p>
            <p>
              O jogo pede ao Google apenas a confirmação da identidade via OpenID. Não solicita nem recebe nome, e-mail,
              foto ou contatos. O Google fornece um token assinado com o identificador da conta Google. O jogo o repassa à
              Unity sem armazená-lo. A Unity guarda o identificador com a conta para recuperar o acesso em outro aparelho.
            </p>
            <p>
              O Unity Cloud Save faz backup de medalhas, tempos, moedas, gemas, itens, visual, missões e Moedas em dobro. Há
              um backup por conta e só ela pode acessá-lo. Se houver diferença entre o aparelho e a nuvem, você escolhe qual
              progresso manter.
            </p>
          </>
        ),
      },
      {
        id: "analytics",
        title: "Dados de jogo",
        body: (
          <>
            <p>
              São os eventos enviados ao Google Analytics para Firebase, serviço do Google, para entendermos como se joga e
              melhorarmos o jogo. Nunca os usamos para exibir ou direcionar anúncios. Sempre informamos ao Google que a
              personalização de anúncios não é permitida. Os indicadores do Google e o remarketing estão desativados no
              Analytics. Se permitir anúncios e medição, os dados também podem medir nossas campanhas, por exemplo quantos
              jogadores vieram por um anúncio. Veja <a href="#choices">suas escolhas</a>. Os eventos não contêm nomes,
              códigos de amigo ou sala, identificadores de contas de jogador nem texto digitado. Registramos os itens a
              seguir.
            </p>
            <ul>
              <li>Inicialização, tempo de abertura, fluidez e alertas de pouca memória</li>
              <li>Tutorial e primeiros passos</li>
              <li>
                Corridas iniciadas e concluídas com pista, tipo, colocação, tempo, piloto, veículo, manobras, quedas, itens e
                fluidez
              </li>
              <li>Progresso na estrada e marcos alcançados</li>
              <li>
                Missões diárias resgatadas e moedas recebidas, permissão para lembrete e abertura do jogo por meio dele
              </li>
              <li>Ajustes alterados e páginas abertas, inclusive a aba da loja</li>
              <li>
                Moedas e gemas ganhas e gastas, compras sem saldo suficiente e etapas de compra, como abertura, conclusão,
                cancelamento ou falha, sem dados de pagamento
              </li>
              <li>Peças de roupa experimentadas, compradas e usadas</li>
              <li>
                Ofertas e reprodução de vídeos, receita publicitária informada com posicionamento, rede, valor e moeda, ações
                para jogar online, correr agora e sair, resultados da busca e tamanho do grupo
              </li>
              <li>
                Tempo de busca, salas criadas e acessadas, entrada por código, convite ou lista de amigos e estabilidade da
                conexão
              </li>
              <li>
                Pedidos de amizade, amigos adicionados, convites, bloqueios e motivo de denúncia, sem identificar as pessoas
              </li>
              <li>Aceitação do nome digitado, sem incluir o nome</li>
              <li>Método de proteção da conta e resultado, sem identificar a conta</li>
            </ul>
            <p>
              Desde 1.0.4, o iOS pode pedir permissão para notificações após a segunda corrida concluída ou nos Ajustes. O
              lembrete agenda um único aviso local. Não há transmissão de dados para entregá-lo.
            </p>
            <p>
              O Google Analytics também guarda informações como seu avanço, se fez compras ou protegeu a conta e em que
              orientação segura o celular.
            </p>
            <p>
              O Analytics usa um identificador aleatório da instância do aplicativo criado no dispositivo. No iPhone e no
              iPad também usa o identificador do fornecedor (IDFV) e, no Android, o identificador de publicidade quando a
              medição é permitida. Registra automaticamente eventos como primeira abertura, sessões, telas, anúncios vistos
              e atualizações. Registra ainda versão, modelo, sistema operacional, idioma e localização aproximada (país,
              região e cidade). O Google usa seu endereço IP para estimar a localização e afirma que não guarda o endereço.
              Configuramos a retenção dos dados de jogo por 14 meses.
            </p>
          </>
        ),
      },
      {
        id: "transfers",
        title: "Onde tratamos os dados",
        body: (
          <>
            <p>
              Nosso atendimento fica na Turquia. A Unity cuida do multijogador, dos backups e diagnósticos. O Google cuida
              do Analytics, dos relatórios de falhas no iOS e dos anúncios. Apple e Google operam as lojas. A Meta mede
              campanhas onde está habilitada. A Vercel hospeda este site. Os dados podem ser tratados nos Estados Unidos e
              em outros países. Para saber os destinos e mecanismos de transferência e obter cópias das garantias
              aplicáveis, escreva para {mail}.
            </p>
            {brazilNotice}
          </>
        ),
      },
      {
        id: "ads",
        title: "Anúncios",
        body: (
          <>
            <p>
              O Google AdMob oferece apenas vídeos que você escolhe assistir. Não há banners nem anúncios automáticos. Após
              uma corrida que rendeu moedas, inclusive online ou em sala, você pode assistir a um vídeo curto nos
              resultados. Assistir até o fim dobra as moedas daquela corrida. Fechar antes mantém o prêmio original.
            </p>
            <p>
              Desde 1.0.4, se faltarem moedas para uma compra na Garagem ou no Guarda-roupa, você também pode receber uma
              oferta de 80 moedas por vídeo até duas vezes ao dia. A oferta de corrida é limitada a 20 por dia. Você pode
              simplesmente continuar correndo.
            </p>
            <p>
              Para exibir e medir anúncios, o AdMob recebe seu IP e a localização aproximada calculada a partir dele, dados
              técnicos do dispositivo e aplicativo, interações com o anúncio e, se permitido, o identificador de
              publicidade. Só personalizamos anúncios com permissão. Veja <a href="#choices">suas escolhas</a>. Mesmo sem
              personalização, o Google usa alguns dados para exibir, contar e proteger anúncios contra fraudes. Só
              permitimos anúncios para o público em geral. O Google segue termos próprios. Veja <a
              href="https://policies.google.com/technologies/ads">como o Google usa dados em publicidade</a>.
            </p>
            <p>
              No iPhone e no iPad, o identificador de publicidade (IDFA) só é usado se você permitir o rastreamento no aviso
              da Apple. Ele aparece na primeira abertura, sem uma tela prévia do jogo. Onde o formulário do Google é
              obrigatório, o aviso vem depois e apenas se você permitir anúncios personalizados. No Brasil, não há
              rastreamento nem aviso da Apple. A resposta não muda o vídeo nem o prêmio.
            </p>
          </>
        ),
      },
      {
        id: "meta",
        title: "Medição dos nossos anúncios no Facebook e no Instagram",
        body: (
          <>
            <p>
              Anunciamos o jogo no Facebook e no Instagram. Para medir os anúncios, o software da Meta informa a instalação
              no Android e no iOS. No iPhone e no iPad, a Meta também pode receber o horário de abertura, a duração e as
              interrupções de uso. A Meta pode receber o identificador de publicidade quando permitido, no iPhone e no iPad
              só com autorização de rastreamento no aviso da Apple. A Apple conta instalações de forma agregada sem esse
              identificador.
            </p>
            <p>
              No Espaço Econômico Europeu, Reino Unido e Suíça, a Meta só funciona se sua resposta no formulário do Google
              permitir. Onde o jogo pergunta diretamente, você precisa autorizar anúncios e medição. No Brasil, a versão
              1.0.4 desativa a medição da Meta. Nas outras regiões onde ela começa ativa, solicitamos o uso limitado de
              dados (Limited Data Use), aplicado pela Meta onde disponível. No iPhone e no iPad, se você pedir ao aplicativo
              para não rastrear ou desativar o rastreamento depois, a Meta ainda recebe registros de instalação e sessões
              com uso limitado de dados e sem identificador de publicidade para medir nossas campanhas de forma agregada.
            </p>
            <p>
              Se retirar a permissão para medição, o jogo interrompe novos registros da Meta e deixa de solicitar envios. Um
              envio já agendado ou iniciado pela Meta ainda pode transmitir registros feitos durante a autorização. Os
              demais ficam no celular enquanto a opção estiver desativada. Nesse período o software da Meta não inicia na
              próxima abertura. A Meta trata os dados nos próprios termos. Veja a <a
              href="https://www.facebook.com/privacy/policy/">Política de Privacidade da Meta</a>.
            </p>
          </>
        ),
      },
      {
        id: "choices",
        title: "Suas escolhas",
        body: (
          <>
            <ul>
              <li>
                No Espaço Econômico Europeu, Reino Unido e Suíça, o formulário de consentimento do Google aparece ao abrir o
                jogo quando exigido. Suas respostas determinam o compartilhamento de dados de jogo, anúncios personalizados,
                medição de campanhas e Meta. Nada disso começa antes da resposta.
              </li>
              <li>
                No Android, o jogo pede permissão na Turquia e China e nas regiões acima se o formulário do Google não
                aparecer. Desde a versão 1.0.2 verifica a região do aparelho e, em vez do país do Google Play, o país do chip
                ou da rede móvel se não houver chip. Esse dado só é usado no aparelho para a decisão. Se faltar algum deles,
                por exemplo em um tablet só com Wi-Fi, o jogo também pergunta. As duas caixas de privacidade começam
                desmarcadas. Cada função só começa com sua autorização. O jogo mantém sua escolha.
              </li>
              <li>
                No iPhone e no iPad, a versão 1.0.4 não abre mais dois pedidos próprios ao iniciar. Onde o formulário do
                Google não é necessário, o compartilhamento de dados de jogo começa ativo, respeitando as restrições regionais
                e escolhas anteriores. Você pode mudar isso nos Ajustes. O pedido de rastreamento da Apple é separado.
              </li>
              <li>
                Na versão 1.0.4, se a região do aparelho ou a loja da Apple indicar Brasil, pedimos anúncios sem
                personalização, desativamos a medição da Meta e não solicitamos rastreamento pela Apple. No Android também
                usamos o país do telefone. O compartilhamento de dados de jogo começa ativo, salvo se houver uma escolha mais
                restritiva. Você pode desativá-lo.
              </li>
              <li>
                Nos demais locais, os dados de jogo começam ativos, assim como a personalização e a medição de campanhas onde
                permitidas. No iPhone e no iPad, a personalização exige permissão de rastreamento da Apple. A medição limitada
                sem identificador está descrita acima. Restrições de idade têm prioridade. Se o sistema indicar idade inferior
                a 18 anos ou uma verificação obrigatória falhar, o jogo desativa a personalização e a medição da Meta.
              </li>
            </ul>
            <p>
              A qualquer momento, <strong>Ajustes › Serviços › Gerenciar opções de privacidade</strong> abre o formulário do
              Google ou as opções do jogo. No iPhone e no iPad, <strong>Ajustes › Serviços › Ajustes de
              rastreamento</strong> abre o controle de rastreamento nos Ajustes do iOS. Ao desativar os dados de jogo, a
              coleta para imediatamente e os dados locais de análise são redefinidos com um novo identificador de instância.
            </p>
          </>
        ),
      },
      {
        id: "crashes",
        title: "Relatórios de falhas e dados técnicos",
        body: (
          <>
            <p>
              Para encontrarmos e corrigirmos problemas, o jogo envia à Unity Diagnostics relatórios de erros e falhas com
              um identificador de instalação, sem vínculo com a conta. Eles ficam armazenados por 90 dias. Ao iniciar, o
              software dos serviços online da Unity também pode enviar dados técnicos de funcionamento à Unity. Esses envios
              não têm controle no jogo e não fazem parte das opções de privacidade. O serviço de compras da Unity pode
              enviar dados técnicos sobre erros de compra para diagnóstico.
            </p>
            <p>
              Desde 1.0.4 no iOS, se o compartilhamento de dados de jogo estiver ativo, o jogo também pode enviar
              informações de falhas ao Google Firebase Crashlytics, inclusive na próxima abertura. O Google trata por nossa
              conta rastros de execução, dados do dispositivo e aplicativo e identificadores da instalação para diagnosticar
              erros. Com o Analytics ativo, os relatórios podem incluir ações anteriores à falha. Não incluímos o
              identificador de jogador. O Google começa a remover os relatórios após 90 dias. Ao desligar o
              compartilhamento, a coleta automática do Crashlytics é desativada na próxima abertura. Os relatórios da Unity
              são independentes.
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
              A loja vende três pacotes de gemas e Moedas em dobro. Você usa gemas para comprar peças de roupa, pacotes de
              moedas e, desde 1.0.4, alguns veículos. O conteúdo é fixo. A Apple ou o Google recebe o pagamento e processa o
              cartão e o recibo. Não recebemos dados do cartão. O jogo recebe o resultado da loja e guarda um identificador
              irreversível de cada compra entregue para evitar créditos em duplicidade. Saldos e compras ficam salvos no
              aparelho e, se você vinculou o progresso, no backup na nuvem para restauração. Se aceitou compartilhar dados
              de jogo, o Google Analytics para Firebase registra o produto, preço e moeda. Podemos usar esses dados para
              medir nossas campanhas segundo as mesmas regras. Você pode restaurar compras em <strong>Ajustes ›
              Serviços</strong> e na loja.
            </p>
          </>
        ),
      },
      {
        id: "others",
        title: "Quem mais trata dados",
        body: (
          <>
            <ul>
              <li>
                A Unity Technologies opera a Unity Diagnostics e os recursos online, incluindo conta, amigos, salas, Cloud
                Save, verificação de nomes, ranking da Liga, presentes, verificação de usuário e senha e backup do progresso
                de contas vinculadas. Atua como operadora em nosso nome. Veja a <a
                href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Política de Privacidade da Unity para
                jogadores</a>.
              </li>
              <li>
                O Google atua como operador em nosso nome no Google Analytics para Firebase e no Crashlytics para iOS. Aplica
                seus próprios termos ao AdMob, que veicula anúncios, ao formulário de consentimento e ao Google Ads, que mede
                nossas campanhas. Também oferece Login com o Google, Google Play e, no Android desde 1.0.2, acesso pelo Google
                Play Games e pagamentos no Google Play. Veja a <a href="https://policies.google.com/privacy">Política de
                Privacidade do Google</a> e <a href="https://policies.google.com/technologies/partner-sites">como o Google usa
                informações de aplicativos que utilizam seus serviços</a>.
              </li>
              <li>
                A Meta Platforms mede nossos anúncios no Facebook e no Instagram sob seus próprios termos. Veja a <a
                href="https://www.facebook.com/privacy/policy/">Política de Privacidade da Meta</a>.
              </li>
              <li>
                A Apple opera a App Store e seus pagamentos, Iniciar sessão com a Apple, Game Center, o pedido de rastreamento
                e sua medição de instalações. Veja a <a href="https://www.apple.com/legal/privacy/">Política de Privacidade da
                Apple</a>.
              </li>
            </ul>
            <p>Cada fornecedor trata dados conforme sua própria política de privacidade.</p>
            <h3>Uso dos dados pela própria Unity</h3>
            <p>
              As configurações dos serviços da Unity permitem dados essenciais e dados técnicos recomendados, como
              informações de sessão e desempenho do motor. A Unity pode usar dados agregados para melhorar seus serviços
              conforme sua política.
            </p>
            <p>
              O jogo define o consentimento para Unity Analytics e Unity Ads como negado. Os serviços online da Unity e a
              Unity Diagnostics funcionam separadamente.
            </p>
          </>
        ),
      },
      {
        id: "deleting",
        title: "Retenção e exclusão de dados",
        body: (
          <>
            <ul>
              <li>
                Dados online como perfil público, resultados de corridas em salas, registro do serviço de nomes e backup do
                progresso ficam armazenados enquanto existir a conta.
              </li>
              <li>
                Sua posição na Liga permanece até você desativar <strong>Ajustes › Serviços › Mostrar meu nome no
                ranking</strong> ou excluir a conta.
              </li>
              <li>
                Os registros de presentes sob uma versão ofuscada do identificador de jogador permanecem após a exclusão da
                conta.
              </li>
              <li>A retenção do Analytics é de 14 meses.</li>
              <li>
                A Unity guarda relatórios de falhas por 90 dias. No iOS, desde 1.0.4, o Google começa a remover os dados do
                Crashlytics após 90 dias.
              </li>
              <li>
                Quando você desativa os dados de jogo ou exclui a conta, o identificador de instância fica somente no seu
                dispositivo por até 90 dias para que ainda possa solicitar a exclusão dos dados.
              </li>
              <li>O progresso local continua no dispositivo.</li>
            </ul>
            <p>
              Use <strong>Ajustes › Serviços › Excluir conta</strong> ou escreva por e-mail. Isso exclui a conta, o perfil
              público com nome, o registro do serviço de nomes, os resultados salvos com o perfil, a posição na Liga, a
              lista de amigos com pedidos e bloqueios, o backup na nuvem e os acessos vinculados (Apple, Google, Game
              Center, Google Play Games, usuário e senha). Se usou Iniciar sessão com a Apple, o jogo também pede à Apple
              que revogue o acesso à conta Apple. Se não conseguir, mostra como removê-lo nos Ajustes do iOS. O progresso
              local permanece até desinstalar o jogo. Excluir a conta não gera reembolso. Veja o passo a passo na <a
              href="/sledlings/delete-account?lang=pt">página de exclusão da conta</a>.
            </p>
            <p>
              Excluir a conta também desativa os dados de jogo no aparelho e redefine seu identificador. Eles continuam
              desativados onde você estiver até você reativá-los em <strong>Ajustes › Serviços › Gerenciar opções de
              privacidade</strong> ou, onde se usa o formulário do Google, mudar a resposta sobre dados de jogo de não para
              sim. Abrir o formulário sem mudar a resposta mantém a opção desativada. Suas escolhas de anúncios e Meta
              permanecem.
            </p>
            <p>
              Os dados já recebidos pelo Google não estão ligados ao nome nem à conta de jogador. Só podemos localizá-los
              pelo identificador de instância. Em <strong>Ajustes › Serviços › Pedir exclusão dos dados de jogo</strong> o
              jogo prepara um e-mail com os identificadores relevantes. Envie a mensagem e solicitaremos a exclusão ao
              Google e confirmaremos o pedido. O Google conclui a remoção em cerca de dois meses. Isso também funciona por
              até 90 dias após desativar os dados de jogo ou excluir a conta.
            </p>
          </>
        ),
      },
      {
        id: "purposes",
        title: "Por que usamos os dados",
        body: (
          <>
            <p>
              Usamos informações de conta, sala e compras para prestar os serviços solicitados conforme nosso contrato.
              Jogar online exige um identificador de jogador. Você pode jogar sozinho sem conta. Baseamo-nos em interesses
              legítimos para proteger jogadores, responder ao suporte e corrigir falhas, inclusive com diagnósticos da
              Unity. Atendemos solicitações e guardamos registros quando a lei exige.
            </p>
            <p>
              Quando pedimos permissão para dados de jogo, Crashlytics no iOS, anúncios personalizados ou medição de
              campanhas, a base é seu consentimento. Onde a lei permite, temos interesse legítimo em entender o desempenho e
              financiar o jogo com anúncios opcionais. Você pode mudar suas escolhas a qualquer momento. A revogação não
              afeta a legalidade do tratamento anterior.
            </p>
            <p>
              No iOS 26.4 ou posterior, o jogo só pede a faixa etária quando a Apple informa que é obrigatório. No Android,
              o Google Play pode informar a faixa etária. O jogo usa o dado no aparelho para limitar anúncios a menores de
              18 anos. Não guarda a faixa nem a inclui nas análises. Não tomamos decisões exclusivamente automatizadas com
              efeitos jurídicos ou de importância semelhante.
            </p>
          </>
        ),
      },
      {
        id: "rights",
        title: "Seus direitos",
        body: (
          <>
            <p>
              Dependendo de onde você mora, por exemplo na União Europeia, no Reino Unido ou na Turquia (KVKK), você pode
              ter direitos de acesso, correção, exclusão, portabilidade, limitação e oposição. Para exercê-los, escreva para
              {mail}. Também pode reclamar à autoridade de proteção de dados. O controlador é {DATA_CONTROLLER}.
            </p>
          </>
        ),
      },
      {
        id: "contact",
        title: "Contato",
        body: (
          <>
            <p>
              Para perguntas sobre esta política, escreva para {mail}. Usamos a mensagem e o endereço somente para
              responder. O <a href="/kvkk?lang=en#processing">aviso sobre dados pessoais (KVKK)</a> explica como tratamos
              e-mails de suporte.
            </p>
          </>
        ),
      },
      {
        id: "changes",
        title: "Alterações",
        body: (
          <>
            <p>Se mudarmos o uso de dados no jogo, atualizaremos primeiro esta página e a data de vigência.</p>
            <ul>
              <li>
                <time dateTime="2026-12-20">20 de dezembro de 2026</time> — Sledlings atende ao público em geral e tem
                classificação 9+ na App Store. Explicamos o que acontece quando a Apple indica idade inferior a 18 anos,
                quando aparece o pedido de rastreamento em 1.0.4 e o que a Meta recebe se você negar o rastreamento.
              </li>
              <li>
                <time dateTime="2026-12-17">17 de dezembro de 2026</time> — Explicamos a Liga, os presentes, o que amigos
                veem, as missões diárias e o lembrete em 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-15">15 de dezembro de 2026</time> — Esclarecemos como o Google trata os dados de jogo,
                os vídeos opcionais e os relatórios de falhas no iOS em 1.0.4.
              </li>
              <li>
                <time dateTime="2026-12-03">3 de dezembro de 2026</time> — Na versão 1.0.2 explicamos compras, backup em
                conta, nomes digitados, dados de jogo, efeitos da exclusão e como o Android decide quando perguntar sobre
                dados e anúncios.
              </li>
            </ul>
          </>
        ),
      },
    ],
  };
}
