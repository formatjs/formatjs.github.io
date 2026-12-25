import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`o-que-é-internacionalização-e-por-que-ela-importa`,children:[`O que é internacionalização e por que ela importa?`,n.jsx(r.a,{className:`header-link`,href:`#o-que-é-internacionalização-e-por-que-ela-importa`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Softwares internacionalizados dão suporte aos idiomas e costumes culturais de pessoas em todo o mundo. A Web alcança todas as partes do mundo. Aplicações web internacionalizadas oferecem uma ótima experiência de usuário para pessoas em qualquer lugar.`}),`
`,n.jsx(r.p,{children:`Softwares localizados se adaptam a um idioma e a uma cultura específicos traduzindo o texto para o idioma do usuário e formatando os dados de acordo com as expectativas dele. Uma aplicação normalmente é localizada para um pequeno conjunto de localidades.`}),`
`,n.jsxs(r.p,{children:[`A `,n.jsx(r.a,{href:`https://github.com/tc39/ecma402`,children:`especificação ECMA-402 de internacionalização em JavaScript`}),` apresenta uma excelente visão geral.`]}),`
`,n.jsxs(r.h2,{id:`localidades-idioma-e-região`,children:[`Localidades: idioma e região`,n.jsx(r.a,{className:`header-link`,href:`#localidades-idioma-e-região`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Uma "localidade" refere-se às expectativas linguísticas e culturais de uma região. Ela é representada por um "código de localidade" definido no `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),`.`]}),`
`,n.jsx(r.p,{children:`Esse código é composto por várias partes separadas por hífens (-). A primeira parte é uma string curta que representa o idioma. A segunda parte, opcional, é uma string curta que representa a região. Além disso, diversas extensões e variantes podem ser especificadas.`}),`
`,n.jsxs(r.p,{children:[`Para orientações sobre como escolher os componentes de localidade adequados, consulte o `,n.jsx(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`artigo do W3C sobre escolha de tags de idioma`}),`.`]}),`
`,n.jsx(r.p,{children:`Normalmente, aplicações web são localizadas apenas para o idioma ou para a combinação idioma-região. Exemplos desses códigos de localidade incluem:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en`}),` para inglês`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-US`}),` para inglês falado nos Estados Unidos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-GB`}),` para inglês falado no Reino Unido`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`es-AR`}),` para espanhol falado na Argentina`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-001`}),` para árabe falado no mundo todo`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-AE`}),` para árabe falado nos Emirados Árabes Unidos`]}),`
`]}),`
`,n.jsx(r.p,{children:`A maioria das aplicações internacionalizadas oferece suporte apenas a uma pequena lista de localidades.`}),`
`,n.jsxs(r.h2,{id:`traduzindo-strings`,children:[`Traduzindo strings`,n.jsx(r.a,{className:`header-link`,href:`#traduzindo-strings`,children:`#`})]}),`
`,n.jsx(r.p,{children:`É provável que sua aplicação contenha textos em um idioma natural, como inglês ou japonês. Para oferecer suporte a outras localidades, você precisará traduzir essas strings.`}),`
`,n.jsx(r.p,{children:`O FormatJS fornece um mecanismo que permite escrever o núcleo do "software" da sua aplicação sem código especial para diferentes traduções. As particularidades de cada localidade ficam encapsuladas nas suas strings traduzidas e nas nossas bibliotecas.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` messages `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  en`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  fr`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Bonjour {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Usamos a `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxe ICU Message`}),`, que também é utilizada em `,n.jsx(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`, C, PHP e diversas outras plataformas.`]}),`
`,n.jsxs(r.h2,{id:`agrupando-strings-traduzidas-em-bundles`,children:[`Agrupando strings traduzidas em bundles`,n.jsx(r.a,{className:`header-link`,href:`#agrupando-strings-traduzidas-em-bundles`,children:`#`})]}),`
`,n.jsx(r.p,{children:`É comum organizar suas traduções principalmente por localidade, pois você só precisa das traduções para a localidade atual do usuário. Nossas integrações com bibliotecas de templates e componentes foram projetadas para trabalhar com as traduções de uma única localidade. Se sua aplicação for complexa, você pode subdividir ainda mais suas traduções, por exemplo por página ou seção do site.`}),`
`,n.jsxs(r.h2,{id:`estrutura-do-código`,children:[`Estrutura do código`,n.jsx(r.a,{className:`header-link`,href:`#estrutura-do-código`,children:`#`})]}),`
`,n.jsx(r.p,{children:`A formatação e a apresentação efetivas dos dados e das strings traduzidas normalmente seguem estas etapas:`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`Determinar a localidade do usuário, conforme descrito no guia de Ambientes de execução.`}),`
`,n.jsxs(r.li,{children:[`Configurar uma das integrações do FormatJS com os seguintes dados:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`a localidade atual do usuário`}),`
`,n.jsx(r.li,{children:`strings traduzidas para essa localidade`}),`
`,n.jsx(r.li,{children:`opcionalmente, quaisquer formatos personalizados`}),`
`]}),`
`]}),`
`,n.jsx(r.li,{children:`Chamar o motor de templates, passando os dados que precisam ser formatados.`}),`
`]}),`
`,n.jsxs(r.p,{children:[`Para orientações práticas sobre como escrever mensagens fáceis de traduzir, consulte `,n.jsx(r.a,{href:`/docs/guides/best-practices`,children:`Boas práticas de internacionalização`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};