# Treino ABCDE

App de treino de academia (treinos A a E, blocos de 8 semanas, cronômetro e cargas), feito por João Henrique. Roda direto no navegador e pode ser adicionado à Tela de Início do iPhone.

Os dados de cada pessoa (cargas, histórico, nome, cor) ficam só no aparelho dela. Nada disso está neste repositório.

## 1. Ter a sua própria cópia

1. Crie uma conta grátis em [github.com](https://github.com) (se ainda não tiver).
2. Nesta página, toque em **Fork** (no alto, à direita) e depois em **Create fork**. Agora existe uma cópia do app na sua conta.
3. Na sua cópia, abra **Settings** > **Pages**.
4. Em **Branch**, escolha **main**, deixe a pasta como **/ (root)** e toque em **Save**.
5. Espere uns 2 minutos e recarregue a página. Vai aparecer o link do seu app, no formato `https://SEU-USUARIO.github.io/Treino/`.
6. No iPhone, abra esse link no **Safari**, toque em **Compartilhar** > **Adicionar à Tela de Início**.

O que você mudar na sua cópia não mexe no app original, e o contrário também.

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
