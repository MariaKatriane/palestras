<span class="etapa">Workshop · 2 horas</span>

# Do problema ao MVP com IA

Ideia na cabeça → produto testável na mão

**Maria Katriane** · Product Manager

Nota: Cumprimentar e explicar o formato: 30 min de teoria, 1h30 de prática. Ninguém precisa saber programar.

---

## Como será nossa tarde

| Tempo | O que fazemos |
| ----- | ------------- |
| 0:00 – 0:30 | **Teoria**: os conceitos, sempre com exemplo |
| 0:30 – 2:00 | **Prática**: cada pessoa monta o seu MVP, passo a passo |

- Tudo com **um exemplo só**, que vamos acompanhar do início ao fim
- Na prática, vocês escolhem a **própria ideia**

Nota: Mostrar o mapa do dia. Dizer que a teoria é curta de propósito.

---

## Nosso exemplo para o dia

**Doce Pedido**: um app para a *Ana*, confeiteira, receber encomendas de bolos

- Hoje ela recebe pedidos por WhatsApp, de forma bagunçada
- Esquece datas, perde pedidos, confunde sabores
- Vamos acompanhar a Ana em **cada etapa**

Nota: Exemplo simples, que todo mundo entende. Repetir o nome Ana ao longo da teoria.

---

<!-- .slide: data-background-color="#fcc2d7" -->

# PARTE 1

## Teoria

30 minutos

---

## O que é MVP?

<div class="caixa">

**MVP** = *Minimum Viable Product*<br>
A **menor versão** do produto que já resolve **o problema principal**

</div>

- Não é o produto pela metade
- É o produto **enxuto**, para aprender rápido

**Ana:** em vez de um app completo, um formulário de encomenda + uma lista de pedidos

Nota: Ideia central: aprender com o mínimo de esforço. 5 minutos nesta seção, contando os próximos 2 slides.

---

## Etapas do caminho

1. Problema e MVP
2. Processos
3. Diagramas
4. Protótipo com IA
5. Arquitetura e código
6. Testes
7. Documentação e evolução

A **IA ajuda em todas**, mas quem decide é você

--

### Regra de ouro com IA

- A IA **sugere**, você **decide**
- Quanto melhor o pedido (*prompt*), melhor a resposta
- Sempre **revise** o que ela entrega

---

<span class="etapa">1 · Problema e MVP</span>

## Qual dor eu resolvo?

- Converse com **3 pessoas** que têm o problema
- Pergunte: *"Como você faz isso hoje? O que mais te irrita?"*

**Ana:**

- "Perco pedidos no meio das mensagens"
- "Esqueço a data de entrega"
- "Não sei quanto vou faturar no mês"

Nota: Dor = problema real, na fala do usuário. Não é ideia de funcionalidade.

--

### Proposta de valor

Frase simples que diz **para quem**, **qual problema** e **como resolvemos**:

> Para **confeiteiras** que perdem encomendas no WhatsApp, o **Doce Pedido** é um app que **organiza pedidos e datas** em um só lugar.

--

### Priorizar: o que entra no MVP?

| Funcionalidade | Essencial? |
| -------------- | ---------- |
| Cadastrar encomenda | **Sim** |
| Ver lista por data de entrega | **Sim** |
| Lembrete de entrega | Depois |
| Pagamento online | Depois |
| Relatório de faturamento | Depois |

Pergunta-filtro: *"Sem isso o problema continua?"*

--

### Usando IA aqui

```text
Sou confeiteira e perco encomendas no WhatsApp.
Me ajude a: 1) listar 5 dores, 2) escrever uma proposta
de valor, 3) sugerir as 3 funcionalidades essenciais
de um MVP. Seja simples.
```

Peça sempre: **papel + contexto + o que quer + formato**

---

<span class="etapa">2 · Modelagem de processos</span>

## Fluxograma

Desenha **o passo a passo** e as **decisões** de um processo

- **Entrada**: o que chega (dados do pedido)
- **Decisão**: um "sim ou não" (tem a data livre?)
- **Saída**: o resultado (pedido confirmado)

--

### Fluxograma da Ana

```mermaid
flowchart LR
  A[Cliente pede um bolo] --> B{Data está livre?}
  B -- Sim --> C[Confirma pedido]
  B -- Não --> D[Sugere outra data]
  C --> E[Pedido entra na lista]
```

*Mermaid* é um texto que vira desenho. A IA escreve esse texto para você.

--

### Jornada do usuário

Os passos da pessoa, **do problema até a solução**

| Etapa | O que faz | O que sente |
| ----- | --------- | ----------- |
| Descobre | Vê o app no Instagram | Curiosa |
| Pede | Preenche o formulário | Aliviada |
| Acompanha | Vê o status | Segura |

---

<span class="etapa">3 · Diagramas de software</span>

## Quatro desenhos, quatro perguntas

| Diagrama | Responde |
| -------- | -------- |
| **Casos de uso** | Quem usa e o que faz? |
| **Sequência** | Quem fala com quem, em qual ordem? |
| **Atividades** | Qual o fluxo de ações? |
| **Classes** | Quais "coisas" existem e como se ligam? |

Nota: Não aprofundar notação UML. O objetivo é saber para que serve cada um.

--

### Casos de uso

- **Atores:** Cliente, Confeiteira
- **Cliente:** faz encomenda, acompanha status
- **Confeiteira:** vê pedidos, muda status

*Pense nos "verbos" do sistema.*

--

### Sequência

```mermaid
sequenceDiagram
  Cliente->>App: Envia encomenda
  App->>Banco: Salva pedido
  Banco-->>App: OK
  App-->>Cliente: Pedido recebido
```

--

### Classes

```mermaid
classDiagram
  class Cliente { nome; telefone }
  class Pedido { sabor; dataEntrega; status }
  Cliente "1" --> "*" Pedido
```

Um cliente tem **vários** pedidos

---

<span class="etapa">4 · Prototipação com IA</span>

## Da descrição à tela

Você **escreve** o que quer; a IA **desenha** as telas

```text
Crie um app mobile "Doce Pedido" com 3 telas:
1) formulário de encomenda (nome, sabor, data)
2) lista de pedidos ordenada por data
3) detalhe do pedido com botão "Entregue".
Estilo rosa, simples e moderno.
```

--

### Ferramentas de protótipo

- **Lovable**, **Bolt.new**, **v0** → geram telas **e** app funcionando, a partir de texto
- **Google Stitch** → telas a partir de descrição
- **Figma** → desenho manual, mais controle

Para iniciantes: comece pelo **Lovable**

---

<span class="etapa">5 · Arquitetura e desenvolvimento</span>

## O app por dentro

```text
Tela (o que a pessoa vê)
   ↓
Lógica (as regras)
   ↓
Banco de dados (onde guarda)
```

**Ana:** tela de formulário → salva → tabela `pedidos`

--

### Banco de dados em uma tabela

| id | cliente | sabor | entrega | status |
| -- | ------- | ----- | ------- | ------ |
| 1 | Marta | Chocolate | 20/12 | Novo |
| 2 | João | Morango | 22/12 | Pronto |

--

### APIs e IA para código

- **API** = um "garçom" que leva e traz informação entre sistemas (ex.: enviar WhatsApp)
- IA gera código, mas **você testa**
- Ferramentas como Lovable já criam tela + banco (**Supabase**) sozinhas

---

<span class="etapa">6 e 7 · Testar e evoluir</span>

## Testes e feedback

- **Cenário de teste:** *"Cadastro uma encomenda com data passada. O que acontece?"*
- Teste o **caminho feliz** e o **caminho do erro**
- Mostre a **3 pessoas** e **observe sem ajudar**
- Pergunte: *"Onde você travou?"*

--

### Documentar e evoluir

- A IA escreve o **README**, a lista de funcionalidades e o manual de uso
- Anote o que o teste mostrou
- Monte o **backlog**: lembrete, pagamento, relatório

**Ana:** versão 2 = lembrete de entrega

---

<!-- .slide: data-background-color="#fcc2d7" -->

# PARTE 2

## Prática

1h30 · mão na massa

---

## Roteiro da prática

| Passo | Tempo | Entrega |
| ----- | ----- | ------- |
| 1 | 15 min | Problema e MVP definidos |
| 2 | 15 min | Fluxograma e jornada |
| 3 | 10 min | Diagramas |
| 4 | 30 min | Protótipo + MVP no ar |
| 5 | 15 min | Testes e feedback |
| 6 | 5 min | Documentação e próximos passos |

Nota: Passar pelo relógio. Mostrar o tempo no projetor se possível.

---

## Ferramentas que vamos usar

| Para | Ferramenta |
| ---- | ---------- |
| Conversar com a IA | **ChatGPT**, **Claude** ou **Gemini** |
| Desenhar diagramas | **mermaid.live** |
| Protótipo e app | **Lovable** (alternativas: Bolt.new, v0) |
| Banco de dados | **Supabase** (o Lovable conecta) |
| Telas manuais | **Figma** |
| Formulário de feedback | **Google Forms** |
| Documentação | **Notion** ou Google Docs |

Tudo tem plano gratuito.

Nota: Pedir para criarem as contas ANTES (Lovable e uma IA de chat). Plano gratuito pode ter limite de uso: ter alternativa pronta.

---

<span class="etapa">Passo 1 · 15 min</span>

## Problema e MVP

1. Escolha **uma ideia** (ou use o Doce Pedido)
2. Escreva em 3 linhas: **quem** tem o problema, **qual**, **como resolve**
3. Cole este prompt na IA:

```text
Tenho a ideia: [SUA IDEIA].
Faça: 1) 5 dores prováveis do usuário,
2) uma proposta de valor em 1 frase,
3) 10 funcionalidades possíveis,
4) escolha as 3 essenciais para um MVP e explique.
Linguagem simples, para iniciante.
```

4. **Entrega:** proposta de valor + 3 funcionalidades

--

### Dica do passo 1

- Ideia **pequena** vence ideia grande
- Se a IA listar muita coisa, corte: *"Sem isso o problema continua?"*
- Escreva as 3 funcionalidades num papel: serão sua guia

---

<span class="etapa">Passo 2 · 15 min</span>

## Fluxograma e jornada

1. Peça à IA:

```text
Escreva um fluxograma em Mermaid do processo
principal do meu app: [DESCREVA EM 1 FRASE].
Inclua entrada, pelo menos uma decisão e a saída.
Só o código.
```

2. Abra **mermaid.live**, cole o código, veja o desenho
3. Se errar, peça: *"Corrija o erro de sintaxe"*

--

### Jornada do usuário

```text
Monte uma tabela de jornada do usuário do meu app
com colunas: etapa, o que a pessoa faz, o que sente,
oportunidade de melhoria. 5 etapas.
```

**Entrega:** 1 fluxograma + 1 jornada

---

<span class="etapa">Passo 3 · 10 min</span>

## Diagramas de software

Use **o mesmo caminho**: pedir em Mermaid, colar no **mermaid.live**

```text
Com base no meu app [DESCRIÇÃO], gere em Mermaid:
1) diagrama de sequência do fluxo principal
2) diagrama de classes com os dados principais
Só os códigos.
```

Casos de uso e atividades: peça em **lista de texto** se der tempo

**Entrega:** sequência + classes (para ajudar no próximo passo)

Nota: Se alguém atrasar, pular este passo. Diagramas não bloqueiam o protótipo.

---

<span class="etapa">Passo 4 · 30 min</span>

## Protótipo + MVP no ar

1. Entre em **lovable.dev** e faça login
2. Cole um prompt completo (modelo abaixo)
3. Espere gerar e **teste no preview**
4. Peça **um ajuste por vez**

--

### Prompt para o Lovable

```text
Crie um app web chamado [NOME] para [PÚBLICO].
Problema: [DOR]. Funcionalidades do MVP:
1) [F1] 2) [F2] 3) [F3].
Telas: [LISTE AS TELAS].
Salve os dados em um banco de dados.
Estilo rosa, moderno, para celular.
Textos em português.
```

--

### Ajustando

Um pedido por vez, curto:

- *"Coloque a lista ordenada pela data"*
- *"Adicione o campo telefone no formulário"*
- *"O botão está pequeno, aumente"*

Se quebrar: **volte a versão anterior** (histórico do Lovable)

**Entrega:** app funcionando com link para compartilhar

Nota: Maior parte do tempo. Circular pela sala ajudando. Quem não conseguir conta: usar uma conta compartilhada da facilitadora ou o Figma.

---

<span class="etapa">Passo 5 · 15 min</span>

## Testes e feedback

1. Peça à IA cenários de teste:

```text
Liste 8 cenários de teste para o meu app [DESCRIÇÃO],
incluindo erros comuns (campo vazio, data errada).
Em tabela: cenário, passo a passo, resultado esperado.
```

2. Execute **3 cenários** e anote falhas
3. Troque de computador com **um colega**: ele usa, você observa **em silêncio**
4. Pergunte: *"Onde você travou? O que faltou?"*

**Entrega:** lista de falhas + 1 feedback

---

<span class="etapa">Passo 6 · 5 min</span>

## Documentação e próximos passos

```text
Com base no que construímos, gere: 1) um README com
descrição, funcionalidades e como usar, 2) um backlog
de 5 melhorias priorizadas, a partir destas falhas: [FALHAS].
```

- Salve no **Notion** ou Google Docs
- Compartilhe o **link do app** com a turma

---

## Checklist final

- ☐ Problema e proposta de valor
- ☐ 3 funcionalidades essenciais
- ☐ Fluxograma e jornada
- ☐ Diagramas de sequência e classes
- ☐ Protótipo funcionando
- ☐ Testes e feedback
- ☐ README e backlog

---

## Para continuar depois

- Teste com **mais usuários reais**
- Evolua **uma funcionalidade por vez**
- Estude: Mermaid, Figma, Supabase
- Quando crescer: converse com quem programa

---

# Obrigada! ✿

**Maria Katriane** · Product Manager

Perguntas?
