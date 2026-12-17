import{n as e,t}from"./index-Dgb_xD4D.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`Um polyfill para Intl.DateTimeFormat testado pela `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`suíte oficial de testes de conformidade do ECMAScript`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`tamanho`})]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsx)(r.p,{children:`Os calendários gregoriano e ISO 8601 são integrados. Os demais exigem módulos
opcionais e padrões de localidade. Se o calendário solicitado não estiver
carregado, será usado um dos calendários carregados.`})}),`
`,(0,n.jsxs)(r.p,{children:[`As strings de deslocamento de `,(0,n.jsx)(r.code,{children:`timeZone`}),` usam formatos de hora e minuto como `,(0,n.jsx)(r.code,{children:`+05:30`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Os pacotes de fusos horários mantêm as transições históricas e as regras futuras
recorrentes dos arquivos TZif da IANA. O horário de verão continua após 2100 conforme as
regras da versão fixada. Mudanças legais posteriores exigem dados de fuso horário
atualizados.`}),`
`,(0,n.jsxs)(r.h2,{id:`conformidade-com-a-especificação-ecma-402`,children:[`Conformidade com a especificação ECMA-402`,(0,n.jsx)(r.a,{className:`header-link`,href:`#conformidade-com-a-especificação-ecma-402`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Os caches de slots privados, localidades e padrões capturam seus métodos de WeakMap
durante o carregamento dos módulos.`}),`
`,(0,n.jsxs)(r.p,{children:[`Este pacote implementa `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`. Consulte o `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),` para conhecer a cobertura dos testes e as limitações conhecidas.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A renderização dos padrões preserva campos não reconhecidos como partes `,(0,n.jsx)(r.code,{children:`unknown`}),`.
Campos de dois dígitos mantêm seus dois últimos pontos de código Unicode, inclusive
dígitos suplementares.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A exibição de anos não positivos do calendário segue a
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402, §11.5.4, etapa 15.f.iv`}),`:
o ano exibido é `,(0,n.jsx)(r.code,{children:`1 - year`}),`. Por exemplo, o ano 0 do calendário budista é exibido como 1.
O ICU nativo atualmente exibe 0. A aritmética do calendário mantém o ano original. Os
registros de hora local gregorianos/ISO mantêm os anos astronômicos com sinal conforme a
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12, Tabela 17`}),`.
A formatação converte o ano 0 em 1 a.C. e o ano −1 em 2 a.C.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A análise interna dos padrões de localidade segue a
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),` e usa operações de
string capturadas. O relatório acima continua acompanhando a conformidade total do
formatador.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A alocação do resultado de `,(0,n.jsx)(r.code,{children:`formatToParts`}),` segue a
`,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),`. Cada parte
retornada tem propriedades de dados próprias `,(0,n.jsx)(r.code,{children:`type`}),` e `,(0,n.jsx)(r.code,{children:`value`}),`, graváveis, enumeráveis e
configuráveis.`]}),`
`,(0,n.jsxs)(r.p,{children:[`As implementações em TypeScript e Rust também executam comparações independentes com
snapshots do ICU4J 79.1 na integração contínua do Bazel: 12.808 casos que abrangem 17
localidades, calendários, sistemas de numeração, horário de verão, estilos, frações de
segundo e partes de intervalos. Os snapshots mantêm as evidências brutas do ICU4J e do
ICU4C, inclusive as diferenças exigidas pelo ECMA-402. Isso não implica paridade total
com o ICU. Consulte a `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`cobertura dos snapshots`}),`.
O ICU4C 79 verifica de forma independente 145 strings de intervalos nos limites entre
períodos do dia em relação ao ICU4J, inclusive relógios de 12 e 24 horas e períodos
flexíveis explícitos. A auditoria completa também captura strings e partes do ICU4C para
5.678 intervalos. Diferenças não classificadas fazem a auditoria falhar. Os dados dos
campos dos extremos verificam as correções da especificação. Os modelos de intervalo
gerados são expandidos antes da correspondência. Testes de tamanho de pacote controlam o
crescimento dos dados de localidade.`]}),`
`,(0,n.jsxs)(r.h3,{id:`recursos-implementados`,children:[`Recursos implementados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos-implementados`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`-métodos-principais`,children:[`✅ Métodos principais`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-métodos-principais`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(date)`})}),` - Formata uma única data/hora`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(date)`})}),` - Formata uma data/hora e retorna um array de partes`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRange(startDate, endDate)`})}),` - Formata um intervalo de datas (`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Proposta`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` - Formata um intervalo de datas e retorna um array de partes com indicação da origem`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - Retorna as opções de formatação resolvidas`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Os padrões de intervalo podem usar campos de larguras diferentes dos padrões de data
única. Intervalos reduzidos a uma data reutilizam a saída de data única. Campos
compartilhados usam o início do intervalo.`}),`
`,(0,n.jsxs)(r.h4,{id:`entradas-temporal`,children:[`Entradas Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#entradas-temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Quando `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),` está disponível antes da importação deste polyfill, os
quatro métodos de formatação aceitam valores `,(0,n.jsx)(r.code,{children:`Temporal.PlainDate`}),`, `,(0,n.jsx)(r.code,{children:`PlainDateTime`}),`,
`,(0,n.jsx)(r.code,{children:`PlainTime`}),`, `,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),`, `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),` e `,(0,n.jsx)(r.code,{children:`Instant`}),`. Os valores Plain usam os
próprios campos de hora local. Já `,(0,n.jsx)(r.code,{children:`Instant`}),` usa o fuso horário do formatador. Os
extremos do intervalo devem ter o mesmo tipo Temporal. O valor `,(0,n.jsx)(r.code,{children:`ZonedDateTime`}),` é
rejeitado, como exige a `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`integração de Temporal com Intl`}),`.
A formatação lê os recursos intrínsecos capturados de Temporal, ignora sobrescritas na
instância e converte os campos de entrada sem alterar o estado legado de `,(0,n.jsx)(r.code,{children:`RegExp`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Em ambientes de execução sem Temporal nativo, instale
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),` e carregue-o primeiro:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`As opções selecionam apenas os campos relevantes para o tipo de entrada. Opções sem
campos em comum com a entrada geram `,(0,n.jsx)(r.code,{children:`TypeError`}),`. Calendários incompatíveis geram
`,(0,n.jsx)(r.code,{children:`RangeError`}),`. Os calendários aceitos são `,(0,n.jsx)(r.code,{children:`gregory`}),`, `,(0,n.jsx)(r.code,{children:`iso8601`}),`, `,(0,n.jsx)(r.code,{children:`buddhist`}),`, `,(0,n.jsx)(r.code,{children:`coptic`}),`,
`,(0,n.jsx)(r.code,{children:`ethiopic`}),`, `,(0,n.jsx)(r.code,{children:`ethioaa`}),`, `,(0,n.jsx)(r.code,{children:`roc`}),`, `,(0,n.jsx)(r.code,{children:`indian`}),`, `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`, `,(0,n.jsx)(r.code,{children:`islamic-tbla`}),`,
`,(0,n.jsx)(r.code,{children:`islamic-umalqura`}),`, `,(0,n.jsx)(r.code,{children:`persian`}),`, `,(0,n.jsx)(r.code,{children:`japanese`}),`, `,(0,n.jsx)(r.code,{children:`hebrew`}),`, `,(0,n.jsx)(r.code,{children:`chinese`}),` e `,(0,n.jsx)(r.code,{children:`dangi`}),`. Para
`,(0,n.jsx)(r.code,{children:`PlainYearMonth`}),` e `,(0,n.jsx)(r.code,{children:`PlainMonthDay`}),`, o calendário deve corresponder exatamente ao do
formatador, inclusive no caso de `,(0,n.jsx)(r.code,{children:`iso8601`}),`. Os aliases de calendário são convertidos
para a forma canônica. A opção `,(0,n.jsx)(r.code,{children:`calendar: 'islamicc'`}),` seleciona `,(0,n.jsx)(r.code,{children:`islamic-civil`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`-opções-datestyle-e-timestyle`,children:[`✅ Opções dateStyle e timeStyle`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-opções-datestyle-e-timestyle`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Proposta`}),`: `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle e timeStyle de Intl.DateTimeFormat`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Valores`}),`: `,(0,n.jsx)(r.code,{children:`'full'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`, `,(0,n.jsx)(r.code,{children:`'medium'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Uso`}),`: podem ser usadas separadamente ou em conjunto para formatar datas e horas rapidamente`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Exemplo`}),`:`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`importação-global`,children:[`Importação global`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importação-global`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`A importação global não inclui declarações de tipos do TypeScript. Para projetos TypeScript, recomendamos importar módulos ES.`}),(0,n.jsx)(r.p,{children:`Se optar pela importação global, inclua manualmente no projeto os arquivos de declaração de tipos correspondentes (.d.ts) para evitar erros de tipo.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`módulos-es`,children:[`Módulos ES`,(0,n.jsx)(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`dateStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`timeStyle`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`-opções-ampliadas-de-timezonename`,children:[`✅ Opções ampliadas de timeZoneName`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-opções-ampliadas-de-timezonename`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`A formatação de fusos horários históricos preserva os nomes diretos do CLDR anteriores a
1970 e inclui os segundos do deslocamento quando recorre a nomes GMT localizados.`}),`
`,(0,n.jsxs)(r.p,{children:[`Há suporte para os 6 valores de `,(0,n.jsx)(r.code,{children:`timeZoneName`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` - Formato padrão curto (por exemplo, "EST", "PST")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` - Formato padrão longo (por exemplo, "Eastern Standard Time")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortOffset'`})}),` - Formato curto com deslocamento em relação ao UTC (por exemplo, "GMT-5")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longOffset'`})}),` - Formato longo com deslocamento em relação ao UTC (por exemplo, "GMT-05:00")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'shortGeneric'`})}),` - Formato genérico curto sem indicação de local (por exemplo, "ET", "PT")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'longGeneric'`})}),` - Formato genérico longo sem indicação de local (por exemplo, "Eastern Time")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`-recursos-adicionais`,children:[`✅ Recursos adicionais`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-recursos-adicionais`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`dayPeriod`}),` - Formata períodos do dia (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`fractionalSecondDigits`}),` - Controla a precisão decimal dos segundos (1 a 3 dígitos)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`era`}),` - Formata as informações de era (`,(0,n.jsx)(r.code,{children:`'narrow'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'long'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`hour12`}),` e `,(0,n.jsx)(r.strong,{children:`hourCycle`}),` - Controlam o formato de 12 ou 24 horas`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Suporte completo aos fusos horários da IANA`}),` - Mais de 600 fusos horários com transições precisas de horário de verão`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Fusos horários com deslocamento UTC`}),` - Suporte direto a deslocamentos (por exemplo, `,(0,n.jsx)(r.code,{children:`'+01:00'`}),`, `,(0,n.jsx)(r.code,{children:`'-05:30'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`recursos-não-implementados-propostas-no-estágio-27-ainda-não-finalizadas`,children:[`Recursos não implementados (propostas no estágio 2.7, ainda não finalizadas)`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos-não-implementados-propostas-no-estágio-27-ainda-não-finalizadas`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Opção eraDisplay`}),` - Controla a visibilidade da era (`,(0,n.jsx)(r.code,{children:`'always'`}),`, `,(0,n.jsx)(r.code,{children:`'never'`}),`, `,(0,n.jsx)(r.code,{children:`'auto'`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Suporte a monthCode`}),` - Códigos de mês ISO 8601 para calendários não gregorianos`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`recursos`,children:[`Recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`instalação`,children:[`Instalação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`requisitos`,children:[`Requisitos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Este pacote exige os seguintes recursos:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:(0,n.jsx)(r.code,{children:`Intl.getCanonicalLocales`})}),` ou `,(0,n.jsx)(r.a,{href:`intl-getcanonicallocales`,children:`polyfill`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:(0,n.jsx)(r.code,{children:`Intl.Locale`})}),` ou `,(0,n.jsx)(r.a,{href:`intl-locale`,children:`polyfill`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` com `,(0,n.jsx)(r.code,{children:`formatToParts`}),` e suporte ao sistema de numeração selecionado ou o `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`polyfill de NumberFormat`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`A opção `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` e a extensão `,(0,n.jsx)(r.code,{children:`nu`}),` da localidade aceitam os sistemas numéricos
do CLDR, inclusive dígitos suplementares como os do adlam. Os campos de dois dígitos
mantêm dois dígitos completos. Carregue o polyfill de NumberFormat quando o ambiente não
oferecer o sistema de numeração solicitado.`]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`via-polyfill-fastlyio`,children:[`Via polyfill-fastly.io`,(0,n.jsx)(r.a,{className:`header-link`,href:`#via-polyfill-fastlyio`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Use o `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`Construtor de URL do polyfill-fastly.io`}),` para criar uma tag de script do polyfill de `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),`. Por padrão, a URL gerada não inclui dados de localidade. Para adicioná-los, acrescente `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),` à lista de recursos junto com os dados de localidade dos demais polyfills necessários. Por exemplo:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`simples`,children:[`Simples`,(0,n.jsx)(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`O polyfill também substitui `,(0,n.jsx)(r.code,{children:`Date.prototype.toLocaleString`}),`, `,(0,n.jsx)(r.code,{children:`toLocaleDateString`}),` e
`,(0,n.jsx)(r.code,{children:`toLocaleTimeString`}),` pelas versões com o comportamento do ECMA-402, inclusive os padrões
de data e hora quando apenas `,(0,n.jsx)(r.code,{children:`timeZone`}),` está definido. Datas inválidas retornam
`,(0,n.jsx)(r.code,{children:`"Invalid Date"`}),`. Com datas válidas, localidades e opções inválidas geram exceções.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Substituir `,(0,n.jsx)(r.code,{children:`Object.prototype.isPrototypeOf`}),` não afeta a construção do formatador.`]}),`
`,(0,n.jsxs)(r.h3,{id:`namespaces-de-temporal`,children:[`Namespaces de Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#namespaces-de-temporal`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat reconhece as marcas intrínsecas de Temporal, inclusive em namespaces
empacotados separadamente. Ao carregar um namespace isolado, registre-o uma única vez
antes da formatação:`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsx)(r.code,{className:`language-js code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`Temporal`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:`O instalador do Temporal do FormatJS faz esse registro automaticamente. As funções de
leitura são capturadas no registro. Ocultar campos da instância não altera o valor
formatado. Os métodos de localidade de Temporal reutilizam os dados de localidade,
calendário e fuso horário carregados pelo formatador.`}),`
`,(0,n.jsxs)(r.h3,{id:`calendários-opcionais`,children:[`Calendários opcionais`,(0,n.jsx)(r.a,{className:`header-link`,href:`#calendários-opcionais`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O polyfill básico e `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),` incluem os calendários gregoriano e ISO 8601.
O ISO 8601 usa padrões próprios do CLDR, inclusive datas numéricas com o ano primeiro,
como `,(0,n.jsx)(r.code,{children:`2024-01-15`}),`. A formatação gregoriana segue a ordem de data da localidade. Pacotes
antigos sem padrões ISO usam seus padrões gregorianos. Os demais calendários exigem
tanto o módulo aritmético quanto os nomes e padrões localizados. Carregue-os antes de
construir um formatador:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword control-flow`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`calendar`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'hebrew'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Os módulos de calendário são registrados automaticamente e também podem entrar na fila
antes da instalação do polyfill. A aritmética e os padrões de localidade podem chegar em
qualquer ordem. Apenas os calendários com ambos carregados participam da negociação de
calendário. Se o calendário solicitado não estiver carregado, será usado um dos
calendários carregados. Formatadores existentes mantêm o calendário selecionado na
construção.`}),`
`,(0,n.jsxs)(r.p,{children:[`Instale `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),` para cada calendário
necessário. Importe o pacote e sua entrada `,(0,n.jsx)(r.code,{children:`locale-data/<locale>.js`}),` como mostrado
acima. É preciso usar `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat`}),` 7.7.0 ou posterior.`]}),`
`,(0,n.jsx)(r.p,{children:`Ao atualizar da versão 7.7.x, substitua estas importações:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` por `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),`.`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` por `,(0,n.jsx)(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`O arquivo `,(0,n.jsx)(r.code,{children:`add-all-calendars.js`}),` foi removido. Importe o pacote de cada calendário
necessário. Esses pacotes não instalam `,(0,n.jsx)(r.code,{children:`globalThis.Temporal`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Provedores personalizados podem usar as mesmas APIs de registro. O método
`,(0,n.jsx)(r.code,{children:`__addCalendarData`}),` aceita `,(0,n.jsx)(r.code,{children:`{calendar, dateFromTime}`}),`. O callback recebe milissegundos
ajustados ao fuso horário e retorna `,(0,n.jsx)(r.code,{children:`{era, year, month, day}`}),` (mês a partir de zero, dia
a partir de um e ano dentro da era). O método `,(0,n.jsx)(r.code,{children:`__addCalendarLocaleData`}),` aceita
`,(0,n.jsx)(r.code,{children:`{locale, calendar, data, formats}`}),` com nomes e padrões desse calendário no estilo do
CLDR. Os dois registros precisam estar carregados para que o calendário possa ser
selecionado. Essa API de provedores é uma extensão do FormatJS.`]}),`
`,(0,n.jsx)(r.p,{children:`Os módulos aritméticos também exportam seu registro para uso como ponyfill:`}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:`hebrew`}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`.js`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Promise`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`all`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`adição-do-banco-de-dados-de-fusos-horários-da-iana`,children:[`Adição do banco de dados de fusos horários da IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#adição-do-banco-de-dados-de-fusos-horários-da-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Os dados de fuso horário usam a versão 2026f do tzdb da IANA. Cuba permanece em UTC-04 até 7 de novembro de 2027. Essa versão também corrige as transições de 1965 e 1966 no Brasil.`}),`
`,(0,n.jsx)(r.p,{children:`Oferecemos 2 conjuntos pré-processados de fusos horários da IANA:`}),`
`,(0,n.jsxs)(r.h4,{id:`full-contém-todos-os-fusos-horários-do-banco-de-dados-da-iana`,children:[`Full: contém TODOS os fusos horários do banco de dados da IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#full-contém-todos-os-fusos-horários-do-banco-de-dados-da-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`golden-contém-uma-seleção-de-fusos-horários-populares-do-banco-de-dados-da-iana`,children:[`Golden: contém uma seleção de fusos horários populares do banco de dados da IANA`,(0,n.jsx)(r.a,{className:`header-link`,href:`#golden-contém-uma-seleção-de-fusos-horários-populares-do-banco-de-dados-da-iana`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Use campos de data com `,(0,n.jsx)(r.code,{children:`timeZoneName`}),` para obter um rótulo como `,(0,n.jsx)(r.code,{children:`Jan 15, 2026, EST`}),`.
Fusos com nome explícito e transições exigem o pacote de dados correspondente. Um nome
ou alias indisponível gera `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`fusos-horários-com-deslocamento-utc`,children:[`Fusos horários com deslocamento UTC`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fusos-horários-com-deslocamento-utc`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`A opção `,(0,n.jsx)(r.code,{children:`timeZone`}),` aceita nomes da IANA e deslocamentos UTC com precisão de minutos. `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,(0,n.jsxs)(r.h4,{id:`formatos-aceitos`,children:[`Formatos aceitos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatos-aceitos`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Os seguintes formatos de deslocamento UTC são aceitos:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH:MM`}),` - por exemplo, `,(0,n.jsx)(r.code,{children:`"+01:00"`}),`, `,(0,n.jsx)(r.code,{children:`"-05:00"`}),` (formato recomendado)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HHMM`}),` - por exemplo, `,(0,n.jsx)(r.code,{children:`"+0100"`}),`, `,(0,n.jsx)(r.code,{children:`"-0500"`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`±HH`}),` - por exemplo, `,(0,n.jsx)(r.code,{children:`"+01"`}),`, `,(0,n.jsx)(r.code,{children:`"-05"`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),` normaliza os deslocamentos para `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`. Deslocamentos que contêm segundos geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h4,{id:`exemplo-de-uso`,children:[`Exemplo de uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemplo-de-uso`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  year`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  month`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  day`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` dtf `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en-GB'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'+01:00'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZoneName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'longOffset'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h4,{id:`compatibilidade`,children:[`Compatibilidade`,(0,n.jsx)(r.a,{className:`header-link`,href:`#compatibilidade`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`Deslocamentos UTC e fusos `,(0,n.jsx)(r.code,{children:`Etc/GMT±N`}),` da IANA funcionam sem carregar dados de fuso horário.`]}),`
`,(0,n.jsxs)(r.li,{children:[`Compatível com bibliotecas como `,(0,n.jsx)(r.code,{children:`@date-fns/tz`}),` em ambientes React Native/Hermes`]}),`
`,(0,n.jsx)(r.li,{children:`Segue o mesmo comportamento das implementações nativas do Chrome e do Node.js 22+`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`fuso-horário-padrão`,children:[`Fuso horário padrão`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fuso-horário-padrão`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O polyfill dá preferência ao nome principal do fuso horário de Intl do ambiente. Se o
pacote tiver apenas o alias usado no ambiente, usa esse alias. Se nenhum dos dois
estiver disponível, usa `,(0,n.jsx)(r.code,{children:`UTC`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Passe `,(0,n.jsx)(r.code,{children:`timeZone`}),` para escolher o fuso de cada formatador ou chame `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),`
para substituir o padrão. Se um novo pacote deixar de incluir o fuso definido, os novos
formatadores usarão o fuso do ambiente ou UTC até que o fuso volte a ficar disponível.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Como `,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` não faz parte da especificação, confirme se ele existe após o carregamento dos dados de fuso horário e antes de chamá-lo. Por exemplo:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`in`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`testes`,children:[`Testes`,(0,n.jsx)(r.a,{className:`header-link`,href:`#testes`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O alvo `,(0,n.jsx)(r.code,{children:`:test262`}),` do Bazel executa a suíte original e compara os resultados com uma referência de falhas já revisada. Passar nessa verificação não significa que todos os testes passaram. Consulte o `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),`. Execute `,(0,n.jsx)(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` para exigir que não haja falhas.`]}),`
`,(0,n.jsxs)(r.h2,{id:`fusos-horários-com-deslocamento`,children:[`Fusos horários com deslocamento`,(0,n.jsx)(r.a,{className:`header-link`,href:`#fusos-horários-com-deslocamento`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`A opção `,(0,n.jsx)(r.code,{children:`timeZone`}),` aceita deslocamentos nos formatos `,(0,n.jsx)(r.code,{children:`±HH`}),`, `,(0,n.jsx)(r.code,{children:`±HHMM`}),` e `,(0,n.jsx)(r.code,{children:`±HH:MM`}),`.
Deslocamentos com segundos ou componentes fracionários geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`, inclusive
quando os segundos são explicitamente iguais a zero.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Carregar os dados da localidade `,(0,n.jsx)(r.code,{children:`und`}),` preserva os dados existentes de inglês. Os padrões
da raiz permanecem separados dos padrões de cada idioma, independentemente da ordem de
registro.`]}),`
`,(0,n.jsxs)(r.h2,{id:`carimbos-de-data-e-hora-fracionários`,children:[`Carimbos de data e hora fracionários`,(0,n.jsx)(r.a,{className:`header-link`,href:`#carimbos-de-data-e-hora-fracionários`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Antes da conversão de calendário, a formatação trunca em direção a zero os carimbos de
data e hora com frações de milissegundo. Por exemplo, `,(0,n.jsx)(r.code,{children:`-0.9`}),` é formatado como a época
Unix, assim como `,(0,n.jsx)(r.code,{children:`0`}),`. A mesma regra vale para os dois extremos do intervalo. Os
argumentos numéricos passam uma vez pela conversão padrão `,(0,n.jsx)(r.code,{children:`ToNumber`}),`. Valores BigInt e
Symbol geram `,(0,n.jsx)(r.code,{children:`TypeError`}),`. Omitir a data em `,(0,n.jsx)(r.code,{children:`format()`}),` ou `,(0,n.jsx)(r.code,{children:`formatToParts()`}),` faz com que
se use a hora atual.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A formatação de Temporal Instant preserva o arredondamento de nanossegundos para baixo
mesmo quando a função global `,(0,n.jsx)(r.code,{children:`Number`}),` ou `,(0,n.jsx)(r.code,{children:`Number.isSafeInteger`}),` é substituída após a
inicialização.`]}),`
`,(0,n.jsxs)(r.h2,{id:`métodos-nativos`,children:[`Métodos nativos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#métodos-nativos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Os métodos de DateTimeFormat não podem ser instanciados com `,(0,n.jsx)(r.code,{children:`new`}),` e não têm uma
propriedade `,(0,n.jsx)(r.code,{children:`prototype`}),` própria. O valor de `,(0,n.jsx)(r.code,{children:`length`}),` do construtor é `,(0,n.jsx)(r.code,{children:`0`}),` e o de
`,(0,n.jsx)(r.code,{children:`supportedLocalesOf.length`}),` é `,(0,n.jsx)(r.code,{children:`1`}),`, de acordo com a quantidade de argumentos obrigatórios
de cada um.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Datas fora dos limites exatos de ±8.640.000.000.000.000 milissegundos de TimeClip geram
`,(0,n.jsx)(r.code,{children:`RangeError`}),`, inclusive valores que ultrapassam qualquer um dos extremos em apenas um
milissegundo. Os cálculos de ano usam aritmética gregoriana para que extremos válidos
também sejam formatados quando o deslocamento do fuso horário local os leva para fora do
intervalo nativo de Date.`]}),`
`,(0,n.jsx)(r.p,{children:`Os métodos de DateTimeFormat exigem um receptor inicializado antes de converter os
argumentos de data. Herdar o protótipo não cria uma instância de DateTimeFormat.`}),`
`,(0,n.jsxs)(r.p,{children:[`As opções resolvidas seguem a ordem de propriedades da especificação: `,(0,n.jsx)(r.code,{children:`hour12`}),` vem
depois de `,(0,n.jsx)(r.code,{children:`hourCycle`}),` e as propriedades de estilo vêm depois das propriedades de
componentes.`]}),`
`,(0,n.jsx)(r.p,{children:`O ano astronômico zero do calendário gregoriano é formatado como 1 a.C. O ano 1 inicia a era d.C.`}),`
`,(0,n.jsxs)(r.p,{children:[`Deslocamentos UTC iguais a zero são normalizados para `,(0,n.jsx)(r.code,{children:`+00:00`}),`. A correspondência de
fusos por nome ignora a diferença entre maiúsculas e minúsculas apenas para letras
ASCII. Caracteres visualmente semelhantes fora de ASCII são rejeitados.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Seguindo o comportamento de fusos horários do Temporal no estágio 4,
`,(0,n.jsx)(r.code,{children:`resolvedOptions().timeZone`}),` preserva identificadores por nome com a capitalização da
IANA: `,(0,n.jsx)(r.code,{children:`asia/calcutta`}),` vira `,(0,n.jsx)(r.code,{children:`Asia/Calcutta`}),` e `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),` continua `,(0,n.jsx)(r.code,{children:`Etc/GMT`}),`. A formatação
usa os dados de transição e os nomes localizados do fuso vinculado. O método
`,(0,n.jsx)(r.code,{children:`__setDefaultTimeZone`}),` também preserva os nomes. A função `,(0,n.jsx)(r.code,{children:`shouldPolyfill()`}),` aceita a
canonização nativa de aliases, inclusive de `,(0,n.jsx)(r.code,{children:`Etc/UTC`}),` para `,(0,n.jsx)(r.code,{children:`UTC`}),`. Ela verifica
deslocamentos numéricos e se os métodos de localidade, intervalos e partes podem ser
chamados. Se a detecção de recursos gerar uma exceção, o polyfill também será
selecionado. Esse detector não certifica a conformidade da integração com Temporal,
inclusive quanto a entradas Temporal e preservação de identificadores.`]}),`
`,(0,n.jsx)(r.p,{children:`As opções do construtor são lidas uma vez na ordem da especificação. Os campos de data
padrão são aplicados aos registros internos sem gravar nas opções de quem fez a chamada.`}),`
`,(0,n.jsx)(r.p,{children:`Pacotes de localidade antigos sem um conector equivalente a “às” usam seu conector
padrão de data e hora.`}),`
`,(0,n.jsxs)(r.p,{children:[`Todas as localidades aceitam os ciclos horários explícitos `,(0,n.jsx)(r.code,{children:`h11`}),`, `,(0,n.jsx)(r.code,{children:`h12`}),`, `,(0,n.jsx)(r.code,{children:`h23`}),` e `,(0,n.jsx)(r.code,{children:`h24`}),`
por meio de opções e extensões Unicode. As preferências da localidade continuam
determinando o padrão.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A opção `,(0,n.jsx)(r.code,{children:`hour12`}),` seleciona a preferência específica da localidade para relógios de 12 ou
24 horas. Por exemplo, o inglês usa `,(0,n.jsx)(r.code,{children:`h12`}),` ou `,(0,n.jsx)(r.code,{children:`h23`}),` e o japonês usa `,(0,n.jsx)(r.code,{children:`h11`}),` ou `,(0,n.jsx)(r.code,{children:`h23`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat reutiliza os campos dos padrões analisados no registro da localidade,
preservando as propriedades estáticas legadas de RegExp durante a correspondência de
formatos no construtor.`}),`
`,(0,n.jsx)(r.p,{children:`As preferências de ciclo horário só afetam a correspondência quando se solicita a hora.
Formatos apenas com minutos ou segundos mantêm os campos solicitados.`}),`
`,(0,n.jsx)(r.p,{children:`A formatação de intervalos compara os extremos com a precisão exibida e mantém
inalterados os padrões alternativos de localidade compartilhados entre instâncias do
formatador.`}),`
`,(0,n.jsxs)(r.p,{children:[`A opção `,(0,n.jsx)(r.code,{children:`dayPeriod`}),` usa períodos do dia localizados do CLDR, inclusive meio-dia e
períodos variáveis como “à noite”. Os nomes seguem a largura solicitada.`]}),`
`,(0,n.jsx)(r.p,{children:`O espaçamento de AM/PM segue os padrões do CLDR para a localidade, inclusive espaços
estreitos inseparáveis quando especificados.`}),`
`,(0,n.jsxs)(r.p,{children:[`Os dados de localidade registram as variantes de conteúdo padrão do CLDR, como `,(0,n.jsx)(r.code,{children:`en-US`}),`
para inglês. Carregar dados regionais preserva os dados de idioma carregados
explicitamente.`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatRangeToParts`}),` identifica cada parte como `,(0,n.jsx)(r.code,{children:`startRange`}),`, `,(0,n.jsx)(r.code,{children:`endRange`}),` ou `,(0,n.jsx)(r.code,{children:`shared`}),`.
Quando não há um padrão de intervalo disponível, cada extremo mantém seus literais e o
separador é compartilhado.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Definir `,(0,n.jsx)(r.code,{children:`hourCycle: "h24"`}),` explicitamente formata a meia-noite como `,(0,n.jsx)(r.code,{children:`24`}),` tanto em datas
individuais quanto em intervalos. Use `,(0,n.jsx)(r.code,{children:`h23`}),` para exibir a meia-noite como `,(0,n.jsx)(r.code,{children:`00`}),`. A opção
`,(0,n.jsx)(r.code,{children:`hour12: false`}),` seleciona `,(0,n.jsx)(r.code,{children:`h23`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`A formatação de intervalos ignora limites não exibidos de AM/PM e de períodos flexíveis
do dia. Mudanças não exibidas entre o fim da tarde e a noite não fazem mais com que
intervalos de um mesmo dia no formato de 24 horas repitam a data.`}),`
`,(0,n.jsxs)(r.p,{children:[`A largura dos campos do intervalo segue o padrão de intervalo da localidade selecionada.
Por exemplo, intervalos de 12 horas podem usar horas sem zero à esquerda enquanto
`,(0,n.jsx)(r.code,{children:`format()`}),` e `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` mantêm `,(0,n.jsx)(r.code,{children:`hour: '2-digit'`}),`. Estilos combinados de data e
hora compartilham a data em intervalos de tempo do mesmo dia quando os dados de
localidade oferecem um padrão correspondente.`]}),`
`,(0,n.jsxs)(r.h2,{id:`benchmarks`,children:[`Benchmarks`,(0,n.jsx)(r.a,{className:`header-link`,href:`#benchmarks`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Execute `,(0,n.jsx)(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` no repositório. O benchmark
usa entradas UTC fixas e controles nativos para `,(0,n.jsx)(r.code,{children:`format`}),`, `,(0,n.jsx)(r.code,{children:`formatRange`}),` e
`,(0,n.jsx)(r.code,{children:`formatRangeToParts`}),`, inclusive intervalos no mesmo dia, entre datas diferentes e
reduzidos a uma única data. Cada tarefa cronometrada agrupa 16 chamadas, sem contar a
construção nem o registro de dados de localidade.`]}),`
`,(0,n.jsxs)(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,(0,n.jsx)(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de data`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`849,803`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`772,347`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`822,550`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`727,054`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`996,306`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`306,935`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,979`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`90,907`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`296,790`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`286,306`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`81,258`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de data e hora`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`600,028`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`507,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de frações de segundo`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`673,757`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`586,938`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação do nome do fuso`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`448,480`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`394,450`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`990,488`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Construção + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2,837`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3,085`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação do núcleo Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de data`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.151`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`868,526`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.153`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`867,064`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRange`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.349`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`298,607`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatRangeToParts`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.245`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`308,131`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de data e hora`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.283`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`438,087`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação de frações de segundo`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.978`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`505,553`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação do nome do fuso`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`2.599`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`384,765`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Construção + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`44.814`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};