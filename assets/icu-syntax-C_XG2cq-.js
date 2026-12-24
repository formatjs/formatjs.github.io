import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,IcuEditor:o}=r;return i||a(`Admonition`,!0),o||a(`IcuEditor`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Se você está traduzindo texto, precisará de uma maneira para que seus tradutores expressem as sutilezas de ortografia, gramática e conjugação inerentes a cada idioma. Usamos a `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxe ICU Message`}),`, que também é usada em Java e PHP.`]}),`
`,n.jsxs(r.p,{children:[`A biblioteca `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` recebe a mensagem e os dados de entrada e cria uma string formatada adequadamente. Esse recurso está incluído em todas as integrações que fornecemos.`]}),`
`,n.jsx(r.p,{children:`As seções a seguir descrevem a sintaxe ICU Message e mostram como usar esses recursos fornecidos pelas bibliotecas FormatJS:`}),`
`,n.jsxs(r.h2,{id:`princípios-básicos`,children:[`Princípios básicos`,n.jsx(r.a,{className:`header-link`,href:`#princípios-básicos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`A transformação mais simples para a mensagem é uma string literal.`}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello everyone
`})})}),`
`,n.jsxs(r.p,{children:[`Todas as outras transformações são feitas usando substituições chamadas "argumentos". Eles são delimitados por chaves (`,n.jsx(r.code,{children:`{`}),` e `,n.jsx(r.code,{children:`}`}),`) e referenciam um valor nos dados de entrada.`]}),`
`,n.jsxs(r.h2,{id:`argumento-simples`,children:[`Argumento simples`,n.jsx(r.a,{className:`header-link`,href:`#argumento-simples`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Você pode usar um argumento `,n.jsx(r.code,{children:`{key}`}),` para inserir um valor na mensagem. A chave é procurada nos dados de entrada e a string é interpolada com seu valor.`]}),`
`,n.jsx(o,{defaultMessage:`Hello {who}`,defaultValues:`{"who": "Minh"}`}),`
`,n.jsxs(r.h2,{id:`argumento-formatado`,children:[`Argumento formatado`,n.jsx(r.a,{className:`header-link`,href:`#argumento-formatado`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os valores também podem ser formatados com base no seu tipo. Você usa um argumento `,n.jsx(r.code,{children:`{key, type, format}`}),` para fazer isso.`]}),`
`,n.jsx(r.p,{children:`Os elementos do argumento são:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`key`}),` indica onde encontrar o valor nos dados de entrada`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`type`}),` é opcional e define como interpretar o valor (veja abaixo)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`format`}),` é opcional e permite ajustar a exibição desse tipo de dado`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsxs(r.h3,{id:`tipo-number`,children:[`Tipo `,n.jsx(r.code,{children:`number`}),n.jsx(r.a,{className:`header-link`,href:`#tipo-number`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Esse tipo é usado para formatar números de acordo com a localidade. Ele aceita os seguintes valores para o elemento opcional `,n.jsx(r.code,{children:`format`}),` do argumento:`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsx(o,{defaultMessage:`Almost {pctBlack, number, ::percent} of them are black.`,defaultValues:`{"pctBlack": 0.33}`}),`
`,n.jsxs(r.p,{children:[`Internamente, ele usa a API Intl.NumberFormat. Você pode definir valores personalizados para o elemento `,n.jsx(r.code,{children:`format`}),`, que são passados ao construtor de Intl.NumberFormat.`]}),`
`,n.jsx(r.p,{children:`Às vezes, incorporar a forma como o número será formatado oferece ótimo contexto aos tradutores. Também oferecemos suporte a esqueletos de número ICU usando a mesma sintaxe:`}),`
`,n.jsxs(r.p,{children:[`Para unidades, `,n.jsx(r.code,{children:`unit/fluid-ounce`}),` e `,n.jsx(r.code,{children:`unit/kilometer-per-hour`}),` mantêm o identificador completo da unidade. A grafia legada `,n.jsx(r.code,{children:`measure-unit/volume-fluid-ounce`}),` inclui um prefixo de tipo em vez disso.`]}),`
`,n.jsx(o,{defaultMessage:`The price of this bagel is {num, number, ::sign-always compact-short currency/GBP}`,defaultValues:`{"num": 10}`}),`
`,n.jsxs(r.p,{children:[`Você pode ler mais sobre isso `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`aqui`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Para controle fino sobre a precisão decimal, você pode usar os símbolos de precisão fracionária `,n.jsx(r.code,{children:`#`}),` e `,n.jsx(r.code,{children:`0`}),`, que especificam o número de casas decimais a exibir:`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123.456789}`}),`
`,n.jsxs(r.p,{children:[`Observe que o símbolo `,n.jsx(r.code,{children:`#`}),` não renderiza zeros à direita, como visto neste exemplo:`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123}`}),`
`,n.jsxs(r.p,{children:[`Para renderizar zeros à direita, use o símbolo `,n.jsx(r.code,{children:`0`}),`:`]}),`
`,n.jsx(o,{defaultMessage:`The very precise number is {num, number, ::.00}`,defaultValues:`{"num": 123.4}`}),`
`,n.jsxs(r.p,{children:[`Para mais detalhes, consulte `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#fraction-precision`,children:`Precisão fracionária`}),`.`]}),`
`,n.jsxs(r.h3,{id:`tipo-date`,children:[`Tipo `,n.jsx(r.code,{children:`date`}),n.jsx(r.a,{className:`header-link`,href:`#tipo-date`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Esse tipo é usado para formatar datas de acordo com a localidade. Ele aceita os seguintes valores para o elemento opcional format do argumento:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` é usado para formatar datas da forma mais curta possível`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` é usado para formatar datas com representação textual curta do mês`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` é usado para formatar datas com representação textual longa do mês`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` é usado para formatar datas com o máximo de detalhes`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Sale begins {start, date, medium}`,defaultValues:`{"start": 1705024329653}`}),`
`,n.jsxs(r.p,{children:[`Internamente, ele usa a API `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. Você pode definir valores personalizados para o elemento format, que são passados ao construtor de `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`.`]}),`
`,n.jsxs(r.h3,{id:`tipo-time`,children:[`Tipo `,n.jsx(r.code,{children:`time`}),n.jsx(r.a,{className:`header-link`,href:`#tipo-time`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Esse tipo é usado para formatar horários de acordo com a localidade. Ele aceita os seguintes valores para o elemento opcional format do argumento:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` é usado para formatar horários com horas e minutos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` é usado para formatar horários com horas, minutos e segundos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` é usado para formatar horários com horas, minutos, segundos e fuso horário`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` é igual a long`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Coupon expires at {expire, time, short}`,defaultValues:`{"expire": 1662684029921}`}),`
`,n.jsxs(r.p,{children:[`Internamente, ele usa a API `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. Você pode definir valores personalizados para o elemento format, que são passados ao construtor de `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`.`]}),`
`,n.jsxs(r.h3,{id:`esqueletos-datetime-suportados`,children:[`Esqueletos DateTime suportados`,n.jsx(r.a,{className:`header-link`,href:`#esqueletos-datetime-suportados`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`De forma semelhante ao tipo `,n.jsx(r.code,{children:`number`}),`, também oferecemos suporte a esqueletos DateTime do ICU. O ICU fornece uma `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table`,children:`ampla variedade de padrões`}),` para personalizar o formato de data e hora. No entanto, nem todos estão disponíveis via API Intl da ECMA-402. Portanto, oferecemos suporte apenas aos seguintes padrões`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Símbolo`}),n.jsx(r.th,{children:`Significado`}),n.jsx(r.th,{children:`Observações`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Designador de era`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`ano`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`mês no ano`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`mês isolado no ano`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`dia no mês`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`dia da semana`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`dia da semana local`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` não é suportado`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`dia da semana local isolado`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` não é suportado`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`marcador AM/PM`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Hora [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Hora [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Hora [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Hora [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minuto`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Segundo`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Fuso horário`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.h3,{id:`formato-select`,children:[`Formato `,n.jsx(r.code,{children:`{select}`}),n.jsx(r.a,{className:`header-link`,href:`#formato-select`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, select, matches}`}),` é usado para escolher a saída comparando um valor com uma dentre várias opções. (É semelhante à instrução `,n.jsx(r.code,{children:`switch`}),` disponível em algumas linguagens de programação.) A `,n.jsx(r.code,{children:`key`}),` é procurada nos dados de entrada. O valor correspondente é comparado a um dos `,n.jsx(r.code,{children:`matches`}),` e o `,n.jsx(r.code,{children:`output`}),` correspondente é retornado. O argumento `,n.jsx(r.code,{children:`key`}),` deve seguir `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr31/#Pattern_Syntax`,children:`Unicode Pattern_Syntax`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`matches`}),` é uma lista separada por espaços de casos de correspondência individuais, em que cada caso tem o formato `,n.jsx(r.code,{children:`match {output}`}),`. (Um caso de correspondência é semelhante à instrução `,n.jsx(r.code,{children:`case`}),` do switch encontrado em algumas linguagens de programação.) O `,n.jsx(r.code,{children:`match`}),` é um valor literal. Se for igual ao valor de `,n.jsx(r.code,{children:`key`}),`, o `,n.jsx(r.code,{children:`output`}),` correspondente será usado.`]}),`
`,n.jsxs(r.p,{children:[`O próprio `,n.jsx(r.code,{children:`output`}),` é uma mensagem, podendo ser uma string literal ou também conter mais argumentos aninhados dentro dele.`]}),`
`,n.jsxs(r.p,{children:[`O caso de correspondência `,n.jsx(r.code,{children:`other`}),` é especial e é usado se nada mais corresponder. (Isso é semelhante ao caso `,n.jsx(r.code,{children:`default`}),` do switch encontrado em algumas linguagens de programação.) Observe que `,n.jsx(r.code,{children:`other`}),` é tratado como uma palavra-chave reservada no padrão de correspondência, não como uma consulta de variável, portanto ele sempre servirá de alternativa mesmo que seus dados de entrada contenham um campo chamado `,n.jsx(r.code,{children:`other`}),`.`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` é obrigatório conforme a implementação de `,n.jsx(r.code,{children:`icu4j`}),`. Lançaremos um erro
se `,n.jsx(r.code,{children:`select`}),` for usado sem `,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsx(o,{defaultMessage:`{gender, select,
  male {He will respond shortly.}
  female {She will respond shortly.}
  other {They will respond shortly.}
}`,defaultValues:`{"gender": "male"}`}),`
`,n.jsx(r.p,{children:`Aqui está um exemplo de argumentos aninhados.`}),`
`,n.jsx(o,{defaultMessage:`{isTaxed, select,
  yes {An additional {tax, number, percent} tax will be collected.}
  other {No taxes apply.}
}`,defaultValues:`{"isTaxed": "yes", "tax": 0.4}`}),`
`,n.jsxs(r.h3,{id:`formato-plural`,children:[`Formato `,n.jsx(r.code,{children:`{plural}`}),n.jsx(r.a,{className:`header-link`,href:`#formato-plural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, plural, matches}`}),` é usado para escolher a saída com base nas regras de plural da localidade atual. É muito semelhante ao formato `,n.jsx(r.code,{children:`{select}`}),` acima, exceto que o valor esperado é um número e é mapeado para uma categoria de plural.`]}),`
`,n.jsx(r.p,{children:`A correspondência é um valor literal e é comparada a uma destas categorias de plural. Nem todos os idiomas usam todas as categorias de plural.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para indicar a ausência de itens. (Exemplos são árabe e letão.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para um item (singular). Muitos idiomas, mas não todos, usam essa categoria de plural. (Muitos idiomas asiáticos populares, como chinês e japonês, não usam essa categoria.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para dois itens (dual). (Exemplos são árabe e galês.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para um número pequeno (paucal) de itens. Em alguns idiomas, ela se aplica a 2 a 4 itens; em outros, a 3 a 10 itens. Há ainda idiomas com regras mais complexas.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para um número maior de itens. (Exemplos são árabe, polonês e russo.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: esta categoria é usada se o valor não corresponder a nenhuma das outras categorias de plural. Observe que ela é usada para "plural" em idiomas (como o inglês) que têm uma dicotomia simples entre "singular" e "plural".`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: usado para corresponder a um valor específico independentemente das categorias de plural da localidade atual.`]}),`
`]}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[`Não use `,n.jsx(r.code,{children:`=1`}),` no lugar de `,n.jsx(r.code,{children:`one`}),`. `,n.jsx(r.code,{children:`one`}),` nem sempre significa `,n.jsx(r.code,{children:`1`}),`, mas sim
`,n.jsx(r.code,{children:`singular`}),`, que pode corresponder a mais do que o número `,n.jsx(r.code,{children:`1`}),` em certas
localidades. Algumas localidades consideram todos os números terminados em `,n.jsx(r.code,{children:`1`}),`
(como 1, 11, 111) como `,n.jsx(r.code,{children:`singular`}),`.`]})}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` é obrigatório conforme a implementação de `,n.jsx(r.code,{children:`icu4j`}),`. Lançaremos um erro
se `,n.jsx(r.code,{children:`plural`}),` for usado sem `,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  one {Cart: {itemCount, number} item}
  other {Cart: {itemCount, number} items}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have {itemCount, number} item.}
  other {You have {itemCount, number} items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.p,{children:[`No `,n.jsx(r.code,{children:`output`}),` da correspondência, você pode usar o token especial `,n.jsx(r.code,{children:`#`}),` como marcador para o valor numérico e ele será formatado como se fosse `,n.jsx(r.code,{children:`{key, number}`}),`. Esse é o estilo que preferimos usar.`]}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have # item.}
  other {You have # items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.h3,{id:`formato-selectordinal`,children:[`Formato `,n.jsx(r.code,{children:`{selectordinal}`}),n.jsx(r.a,{className:`header-link`,href:`#formato-selectordinal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, selectordinal, matches}`}),` é usado para escolher a saída com base nas regras de plural ordinal (1º, 2º, 3º etc.) da localidade atual. É muito semelhante ao formato {plural} acima, exceto que o valor é mapeado para uma categoria de plural ordinal.`]}),`
`,n.jsx(r.p,{children:`A correspondência é um valor literal e é comparada a uma destas categorias de plural. Nem todos os idiomas usam todas as categorias de plural.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para indicar a ausência de itens. (Exemplos são árabe e letão.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para um item. Muitos idiomas, mas não todos, usam essa categoria de plural. (Muitos idiomas asiáticos populares, como chinês e japonês, não usam essa categoria.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para dois itens. (Exemplos são árabe e galês.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para um número pequeno de itens. Em alguns idiomas, ela se aplica a 2 a 4 itens; em outros, a 3 a 10 itens. Há ainda idiomas com regras mais complexas.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: esta categoria é usada em idiomas com uma forma gramatical específica para um número maior de itens. (Exemplos são árabe, polonês e russo.)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: esta categoria é usada se o valor não corresponder a nenhuma das outras categorias de plural. Observe que ela é usada para "plural" em idiomas (como o inglês) que têm uma dicotomia simples entre "singular" e "plural".`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: usado para corresponder a um valor específico independentemente das categorias de plural da localidade atual.`]}),`
`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` é obrigatório conforme a implementação de `,n.jsx(r.code,{children:`icu4j`}),`. Lançaremos um erro
se `,n.jsx(r.code,{children:`selectordinal`}),` for usado sem `,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsxs(r.p,{children:[`No `,n.jsx(r.code,{children:`output`}),` da correspondência, o token especial `,n.jsx(r.code,{children:`#`}),` pode ser usado como marcador para o valor numérico e será formatado como se fosse `,n.jsx(r.code,{children:`{key, number}`}),`.`]}),`
`,n.jsx(o,{defaultMessage:`It's my cat's {year, selectordinal,
  one {#st}
  two {#nd}
  few {#rd}
  other {#th}
} birthday!`,defaultValues:`{"year": 2}`}),`
`,n.jsxs(r.h2,{id:`formatação-de-texto-rico`,children:[`Formatação de texto rico`,n.jsx(r.a,{className:`header-link`,href:`#formatação-de-texto-rico`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Também oferecemos suporte à formatação de texto rico incorporada em nossa mensagem usando tags. Isso permite que desenvolvedores incorporem o máximo de texto possível para que as frases não precisem ser divididas em pedaços.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`OBSERVAÇÃO: Isso não é uma tag XML/HTML`})}),`
`,n.jsxs(r.h3,{id:`formato-da-mensagem`,children:[`Formato da mensagem`,n.jsx(r.a,{className:`header-link`,href:`#formato-da-mensagem`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis>
`}),n.jsx(r.span,{className:`code-line`,children:`with <link>{pct, number, ::percent} discount</link>
`})]})}),`
`,n.jsxs(r.h3,{id:`uso-em-javascript`,children:[`Uso em JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#uso-em-javascript`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Você precisa fornecer funções manipuladoras para cada tag para especificar como elas devem ser renderizadas:`}),`
`,n.jsx(r.pre,{className:`language-javascript`,children:n.jsxs(r.code,{className:`language-javascript code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'en'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` output `,n.jsx(r.span,{className:`token operator`,children:`=`}),` message`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`price`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`pct`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Handler functions for rich text tags`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`boldThis`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token parameter`,children:`chunks`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`<b>`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`join`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`''`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`</b>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function-variable function`,children:`link`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token parameter`,children:`chunks`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`<a href="https://example.com">`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`join`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`''`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`</a>`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`output`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "<b>$2</b> with <a href="https://example.com">20% discount</a>"`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`exemplo-em-react`,children:[`Exemplo em React`,n.jsx(r.a,{className:`header-link`,href:`#exemplo-em-react`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Em aplicações React, você pode retornar elementos React das funções manipuladoras:`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`PriceDisplay`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`id`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`price.message`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`defaultMessage`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`values`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]})]})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        price`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        pct`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        `,n.jsx(r.span,{className:`token function-variable function`,children:`boldThis`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token tag`,children:n.jsxs(r.span,{className:`token script language-javascript`,children:[`        `,n.jsx(r.span,{className:`token function-variable function`,children:`link`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`a`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`href`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://example.com`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`a`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token script language-javascript`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Renders: Our price is <b>$2</b> with <a href="https://example.com">20% discount</a>`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,title:`Comportamento personalizado`,children:[n.jsxs(r.p,{children:[`A formatação de texto rico exige funções manipuladoras para processar as tags. Os nomes
das tags (como `,n.jsx(r.code,{children:`boldThis`}),` e `,n.jsx(r.code,{children:`link`}),`) são arbitrários — você os define na sua
mensagem e fornece as funções manipuladoras correspondentes no objeto `,n.jsx(r.code,{children:`values`}),`.`]}),n.jsxs(r.p,{children:[`Você também pode configurar manipuladores padrão globalmente usando a configuração
`,n.jsx(r.a,{href:`/docs/intl#defaultrichtextelements`,children:`defaultRichTextElements`}),`
no `,n.jsx(r.code,{children:`IntlProvider`}),`, para não precisar passá-los em todas as mensagens.`]})]}),`
`,n.jsxs(r.h2,{id:`aspas--escape`,children:[`Aspas / Escape`,n.jsx(r.a,{className:`header-link`,href:`#aspas--escape`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O apóstrofo ASCII `,n.jsx(r.code,{children:`'`}),` (U+0027) pode ser usado para escapar caracteres de sintaxe na parte de texto da mensagem, reproduzindo o `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages/#quotingescaping`,children:`comportamento de aspas/escape do ICU`}),`.`]}),`
`,n.jsx(o,{defaultMessage:`This is not an interpolation: '{word}`}),`
`,n.jsx(o,{defaultMessage:`These are not interpolations: '{word1} {word2}'`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>hello</notATag>'`}),`
`,n.jsxs(r.p,{children:[`Dois apóstrofos ASCII consecutivos representam um apóstrofo ASCII, assim como `,n.jsx(r.code,{children:`%%`}),` em `,n.jsx(r.code,{children:`printf`}),` representa um `,n.jsx(r.code,{children:`%`}),`.
No entanto, recomendamos usar o apóstrofo tipográfico `,n.jsx(r.code,{children:`’`}),` (U+2019) para strings legíveis por humanos e usar o apóstrofo ASCII `,n.jsx(r.code,{children:`'`}),`
(U+0027) apenas na sintaxe de mensagens ICU.`]}),`
`,n.jsx(o,{defaultMessage:`This '{isn''t}' obvious.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};