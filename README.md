# Treino ABCDE

App de treino de academia (treinos A a E, blocos de 8 semanas, cronômetro e cargas), feito por João Henrique. Roda direto no navegador e pode ser adicionado à Tela de Início do iPhone.

Os dados de cada pessoa (cargas, histórico, nome, cor) ficam só no aparelho dela. Nada disso está neste repositório.

## 1. Ter a sua própria cópia

Dá para fazer tudo no iPhone, pelo Safari. Use o site do GitHub no modo computador: os menus ficam iguais aos deste passo a passo.

1. Crie uma conta grátis em [github.com](https://github.com) (se ainda não tiver) e **confirme o e-mail**: abra o e-mail que o GitHub mandou e toque no link de confirmação. Sem isso o GitHub não deixa fazer o Fork.
2. No Safari, faça login no GitHub e abra [github.com/JOAOHENRIV1/Treino](https://github.com/JOAOHENRIV1/Treino).
3. Toque em **aA** (na barra de endereço) > **Solicitar Site para Computador**.
4. Toque em **Fork** (no alto, à direita). Na tela seguinte, deixe tudo como está e toque em **Create fork**. Se aparecer que o nome **Treino** já existe na sua conta, troque o nome (ex.: `Treino-app`) e toque em **Create fork** de novo.
5. Na sua cópia, toque em **Settings** (no alto) e, no menu da esquerda, em **Pages**.
6. Em **Build and deployment**: em **Source**, deixe **Deploy from a branch**. Em **Branch**, troque **None** por **main**, deixe a pasta como **/ (root)** e toque em **Save**.
7. Para o GitHub publicar a cópia, faça uma mudança pequena: volte para a página inicial da sua cópia (aba **Code**), toque no arquivo `README.md`, no lápis (**Edit**), apague um espaço qualquer ou adicione uma letra no fim e toque em **Commit changes...** > **Commit changes**.
8. Espere uns 2 minutos e abra de novo **Settings** > **Pages**. Quando aparecer **Your site is live at**, toque em **Visit site**: esse é o link do seu app. Não digite endereço de exemplo: o link só existe depois do passo 6 e é formado pelo seu nome de usuário do GitHub (o fim dele é o nome da cópia, **Treino** ou o nome que você escolheu no passo 4).
9. Com o seu app aberto no **Safari** (pode voltar para o site para celular: **aA** > **Solicitar Site para Celular**), toque em **Compartilhar** > **Adicionar à Tela de Início**.

O que você mudar na sua cópia não mexe no app original, e o contrário também.

### Se você já usa o app por outro link

Cada link guarda os dados separados. Para levar suas cargas e seu histórico para a sua cópia:

1. No app antigo, aba **Progresso** > **Baixar backup** e salve o arquivo no **Arquivos**.
2. No app novo (o seu link), aba **Progresso** > **Restaurar backup** e escolha esse arquivo.

Só depois disso remova o app antigo da Tela de Início.

### Se der erro

- **Pede para confirmar o e-mail** ou **não deixa fazer o Fork**: confirme o e-mail da conta (passo 1) e tente de novo.
- **O nome já existe**: troque o nome no passo 4.
- **Não aparece o botão Fork ou Settings**: confira se está logado e se pediu o site para computador (passo 3).
- **Página 404 "There isn't a GitHub Pages site here"**: o link aberto não é o do seu app (por exemplo, um endereço de exemplo) ou o Pages ainda não terminou. Faça os passos 6 e 7, espere 2 minutos e abra o link pelo botão **Visit site** em **Settings** > **Pages**.
- **O link não aparece em Pages**: confira o passo 6 e faça o passo 7, depois espere mais 2 minutos.

## 2. Como editar

Dá para editar pelo próprio site do GitHub: abra o arquivo, toque no lápis (**Edit**), mude e toque em **Commit changes**. O site atualiza sozinho em 1 ou 2 minutos (no iPhone, feche e abra o app).

| O que mudar | Onde |
|---|---|
| Exercícios do primeiro bloco | `index.html`, procure `const B1=` |
| Blocos reserva (botão "Usar bloco reserva") | `index.html`, `const B1=` e `const B2=` (lista `RES`) |
| Séries, repetições, descanso e cardio de cada treino | `index.html`, procure `const T=` |
| Mandar um treino novo para quem já usa o app | `plano.json` (veja abaixo) |
| Cores do app | `index.html`, procure `data-cor=` (CSS) e `CORES=` (nomes e cores) |
| Ícones | pasta `icons/` (um por cor, nos tamanhos 180, 192 e 512) |
| Crédito "por João Henrique" | `index.html`, procure `por João Henrique` (aparece 2 vezes) |
| Linha "Versão do app" (fim da aba Ciclo) | `index.html`, procure `Versão do app` |
| Botão "Check-in Wellhub" (aba Treino) | `index.html`, procure `whBtn` (abre o app pelo link `gympass://`; pode apagar o botão se não usar) |
| Nome do app na Tela de Início | `manifest.json` e a tag `<title>` no `index.html` |

### Formato dos exercícios

Cada exercício é uma lista de 3 opções: a principal e duas alternativas (para quando o aparelho estiver ocupado). Exemplo:

```
['Supino reto com halteres','Supino reto na máquina','Supino reto no Smith']
```

Cada treino precisa ter o mesmo número de exercícios que está em `const T=` (A: 6, B: 5, C: 5, D: 6, E: 5). Se mudar a quantidade, mude nos dois lugares.

Mudanças em `const B1=` valem para quem abrir o app pela primeira vez. Quem já usa continua com o bloco que tem salvo; para essas pessoas, use o `plano.json`.

### Treino novo com o plano.json

Para mandar um bloco novo, preencha o `plano.json` assim e troque o `id` a cada treino novo:

```json
{
 "id": "bloco-2",
 "nota": "Texto curto que aparece junto do treino novo.",
 "A": [["Exercício 1","Alternativa","Alternativa"], ...],
 "B": [...], "C": [...], "D": [...], "E": [...]
}
```

O app avisa "Treino novo do Claude pronto" e a pessoa aplica na aba **Ciclo**. Com `"id": null` nada acontece.

Observação: o app recusa exercícios com "francês", "testa", "overhead" e parecidos (restrição pessoal do autor). Para tirar isso, troque a linha que começa com `const BAN=` no `index.html` por `const BAN=/^$/;`.

## 3. A pasta amigo/

A pasta `amigo/` é uma cópia separada do app que o João usa para compartilhar. Na sua cópia ela não é necessária: pode apagar a pasta inteira, se quiser. O app principal continua funcionando normalmente.

## Cuidados

- Antes de mudanças grandes, faça o backup na aba **Progresso** do app.
- Não mude o nome da chave `treinoABCDE.v2` no `index.html`: é onde o app guarda os dados no aparelho. Se mudar, o app abre vazio.
