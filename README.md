# Hollow Manor

Survival horror em 3D no estilo clássico: uma mansão isolada, munição contada, portas trancadas, quebra-cabeças e coisas que não deveriam estar vivas. Tem um segundo andar com uma ala inteira para explorar e o Carrasco esperando na Galeria dos Troféus.

## Como jogar (Windows 10/11)

### App (recomendado)

Vá em **[Releases](../../releases/latest)** e baixe um destes:

- **`HollowManor-Instalador.exe`**: instalador em português; cria atalho no Menu Iniciar, pergunta se você quer o atalho na área de trabalho e já pode abrir o jogo no final.
- **`HollowManor.exe`**: versão portátil, sem instalar; é só dar dois cliques.

O jogo abre na própria janela. **F11** alterna a tela cheia.
Se aparecer *"O Windows protegeu o computador"*, clique em **Mais informações → Executar assim mesmo** (o app não tem assinatura digital paga).

### Versão de navegador

1. Na mesma página de Releases, baixe o `HollowManor.zip`.
2. Extraia o zip inteiro (botão direito → *Extrair Tudo*). Não rode de dentro do zip.
3. Dê dois cliques em **`Jogar.bat`**.
   - Se aparecer *"O Windows protegeu o computador"*, clique em **Mais informações → Executar assim mesmo**.
4. O jogo abre numa janela do Edge (ou do Chrome).

Não precisa instalar nada. Se o Python estiver instalado, o lançador usa ele; se não, usa o PowerShell, que já vem no Windows.

**Mac:** dois cliques em `Jogar.command` (precisa de Python 3).
**Qualquer sistema com Python 3.8+:** `python jogar.py`

## Novidades da versão 1.4

- **Sustos novos, em 3D:** no lugar da cara desenhada, quem salta na tela é o próprio monstro (zumbi, brutamonte, rastejante, cão, Carrasco, chefe ou fantasma), com a boca escancarada, luz de baixo e a cabeça tremendo. O zumbi do susto é igual ao que te pegou.
- Ao morrer, o **VOCÊ MORREU** aparece primeiro, e logo depois vem o susto.
- **Controle** (Xbox, PlayStation e outros): dá para jogar e usar os menus todos pelo controle, que vibra no susto, ao levar dano e ao atirar. Veja os botões em **Controles**.
- Botão **Sair do jogo** no menu principal e na pausa.

## Novidades da versão 1.3

- Agarrões novos: quando um inimigo te agarra, aperte **E**, **Espaço** ou **clique sem parar** para se soltar antes da mordida.
- As **lareiras** são os pontos de salvar: acenda uma com **E** para gravar o jogo.
- Jardim externo novo, com uma horda de zumbis, munição de escopeta e um diário.
- Janelas de verdade (vidro, cortinas, céu noturno) que quebram quando os cães entram.
- O andar de cima agora aparece certo do alto da escada e do saguão.
- Portas com batente e parede por cima; zumbis não atravessam mais porta aberta nem parede quando são empurrados.
- Câmera bate menos nas paredes e nos cantos.
- Barra rápida com 8 espaços e inventário separado em Armas, Cura, Chaves e Arquivos.
- Ao morrer e jogar de novo, a mansão volta ao estado inicial (janelas, sangue e tudo mais).
- **1.3.1:** a passagem em arco entre a galeria e o salão ganhou parede e batente (a quina não pisca mais), e os quadros voltaram para a altura certa (alguns ficavam escondidos acima do teto).
- **1.3.2:** as duas folhas da porta principal agora se encontram no meio (antes ficava uma fresta com a luz de fora).
- **1.3.3:** quinas corrigidas no resto da casa: nenhuma parede atravessa mais a da sala ao lado (fim da faixa de azulejo da cozinha aparecendo no canto do jardim).
- **1.3.4:** o susto da fantasma não deve mais bugar o vídeo no Windows, e pausar no meio do susto não deixa mais a tela presa no preto.

## Novidades da versão 1.2

- Personagens novos, modelados em 3D: a agente, os zumbis, o brutamonte, o Carrasco, o fantasma, o chefe e os cães (as animações continuam as mesmas).
- Jogo mais leve: o cenário e os personagens usam bem menos chamadas de desenho por quadro.
- Distância de visão maior por padrão (dá para mudar em **Opções**).
- Instalador novo, com imagem do jogo e em português.

## Controles

| Tecla | Ação |
|---|---|
| WASD | Mover |
| Shift | Correr |
| Botão direito / Q | Mirar |
| Clique / F | Atirar |
| 1–8 | Barra rápida |
| R | Recarregar |
| E | Interagir |
| Espaço | Empurrar |
| H | Curar |
| Tab | Inventário |
| M | Mapa |
| F11 | Tela cheia (app) |

| Controle (Xbox / PlayStation) | Ação |
|---|---|
| Analógico esquerdo / direito | Mover / Olhar |
| LB / L1 (segurar) | Correr |
| LT / L2 (segurar) | Mirar |
| RT / R2 | Atirar |
| A / X | Interagir, se soltar |
| B / Círculo | Empurrar |
| X / Quadrado | Recarregar |
| Y / Triângulo | Inventário |
| RB / R1 | Curar |
| Cruz ◀ ▶ / ▲ | Trocar de arma / Lanterna |
| View / Start | Mapa / Pausar |

## Dicas

- Use um navegador atualizado com aceleração de hardware ligada. Em notebooks com duas placas de vídeo, coloque o Edge/Chrome para usar a placa dedicada (*Configurações → Sistema → Tela → Elementos gráficos*).
- Se ficar pesado, baixe a **Qualidade gráfica** ou a **Distância de visão** em **Opções**. Se o seu PC aguentar, suba a Distância de visão para *Longa* ou *Máxima*.
- O app e a versão de navegador guardam o save cada um no seu lugar: o progresso de um não passa para o outro.
