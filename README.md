# Hollow Manor

Survival horror em 3D no estilo clássico: uma mansão isolada, munição contada, portas trancadas, quebra-cabeças e coisas que não deveriam estar vivas. Tem um segundo andar com uma ala inteira para explorar e o Carrasco esperando na Galeria dos Troféus.

## Como jogar (Windows 10/11)

### App (recomendado)

Vá em **[Releases](../../releases/latest)** e baixe um destes:

- **`HollowManor-Instalador.exe`**: instala o jogo com atalho no Menu Iniciar e na área de trabalho.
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

## Controles

| Tecla | Ação |
|---|---|
| WASD | Mover |
| Shift | Correr |
| Botão direito / Q | Mirar |
| Clique / F | Atirar |
| 1–5 | Barra rápida |
| R | Recarregar |
| E | Interagir |
| Espaço | Empurrar |
| H | Curar |
| Tab | Inventário |
| M | Mapa |
| F11 | Tela cheia (app) |

## Dicas

- Use um navegador atualizado com aceleração de hardware ligada. Em notebooks com duas placas de vídeo, coloque o Edge/Chrome para usar a placa dedicada (*Configurações → Sistema → Tela → Elementos gráficos*).
- Se ficar pesado, baixe a **Qualidade gráfica** ou a **Distância de visão** em **Opções**. Se o seu PC aguentar, suba a Distância de visão para *Longa* ou *Máxima*.
- O app e a versão de navegador guardam o save cada um no seu lugar: o progresso de um não passa para o outro.
