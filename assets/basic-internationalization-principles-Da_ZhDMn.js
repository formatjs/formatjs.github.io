import{n as e,t}from"./index-PKzl0Nci.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`o-que-é-internacionalização-e-por-que-ela-importa`,children:[`O que é internacionalização e por que ela importa?`,(0,n.jsx)(r.a,{className:`header-link`,href:`#o-que-é-internacionalização-e-por-que-ela-importa`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Softwares internacionalizados dão suporte aos idiomas e costumes culturais de pessoas em todo o mundo. A Web alcança todas as partes do mundo. Aplicações web internacionalizadas oferecem uma ótima experiência de usuário para pessoas em qualquer lugar.`}),`
`,(0,n.jsx)(r.p,{children:`Softwares localizados se adaptam a um idioma e a uma cultura específicos traduzindo o texto para o idioma do usuário e formatando os dados de acordo com as expectativas dele. Uma aplicação normalmente é localizada para um pequeno conjunto de localidades.`}),`
`,(0,n.jsxs)(r.p,{children:[`A `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402`,children:`especificação ECMA-402 de internacionalização em JavaScript`}),` apresenta uma excelente visão geral.`]}),`
`,(0,n.jsxs)(r.h2,{id:`localidades-idioma-e-região`,children:[`Localidades: idioma e região`,(0,n.jsx)(r.a,{className:`header-link`,href:`#localidades-idioma-e-região`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Uma "localidade" refere-se às expectativas linguísticas e culturais de uma região. Ela é representada por um "código de localidade" definido no `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Esse código é composto por várias partes separadas por hífens (-). A primeira parte é uma string curta que representa o idioma. A segunda parte, opcional, é uma string curta que representa a região. Além disso, diversas extensões e variantes podem ser especificadas.`}),`
`,(0,n.jsxs)(r.p,{children:[`Para orientações sobre como escolher os componentes de localidade adequados, consulte o `,(0,n.jsx)(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`artigo do W3C sobre escolha de tags de idioma`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Normalmente, aplicações web são localizadas apenas para o idioma ou para a combinação idioma-região. Exemplos desses códigos de localidade incluem:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en`}),` para inglês`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-US`}),` para inglês falado nos Estados Unidos`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-GB`}),` para inglês falado no Reino Unido`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`es-AR`}),` para espanhol falado na Argentina`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-001`}),` para árabe falado no mundo todo`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-AE`}),` para árabe falado nos Emirados Árabes Unidos`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`A maioria das aplicações internacionalizadas oferece suporte apenas a uma pequena lista de localidades.`}),`
`,(0,n.jsxs)(r.h2,{id:`traduzindo-strings`,children:[`Traduzindo strings`,(0,n.jsx)(r.a,{className:`header-link`,href:`#traduzindo-strings`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`É provável que sua aplicação contenha textos em um idioma natural, como inglês ou japonês. Para oferecer suporte a outras localidades, você precisará traduzir essas strings.`}),`
`,(0,n.jsx)(r.p,{children:`O FormatJS fornece um mecanismo que permite escrever o núcleo do "software" da sua aplicação sem código especial para diferentes traduções. As particularidades de cada localidade ficam encapsuladas nas suas strings traduzidas e nas nossas bibliotecas.`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` messages `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  en`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  fr`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Bonjour {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Usamos a `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxe ICU Message`}),`, que também é utilizada em `,(0,n.jsx)(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`, C, PHP e diversas outras plataformas.`]}),`
`,(0,n.jsxs)(r.h2,{id:`agrupando-strings-traduzidas-em-bundles`,children:[`Agrupando strings traduzidas em bundles`,(0,n.jsx)(r.a,{className:`header-link`,href:`#agrupando-strings-traduzidas-em-bundles`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`É comum organizar suas traduções principalmente por localidade, pois você só precisa das traduções para a localidade atual do usuário. Nossas integrações com bibliotecas de templates e componentes foram projetadas para trabalhar com as traduções de uma única localidade. Se sua aplicação for complexa, você pode subdividir ainda mais suas traduções, por exemplo por página ou seção do site.`}),`
`,(0,n.jsxs)(r.h2,{id:`estrutura-do-código`,children:[`Estrutura do código`,(0,n.jsx)(r.a,{className:`header-link`,href:`#estrutura-do-código`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`A formatação e a apresentação efetivas dos dados e das strings traduzidas normalmente seguem estas etapas:`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`Determinar a localidade do usuário, conforme descrito no guia de Ambientes de execução.`}),`
`,(0,n.jsxs)(r.li,{children:[`Configurar uma das integrações do FormatJS com os seguintes dados:`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`a localidade atual do usuário`}),`
`,(0,n.jsx)(r.li,{children:`strings traduzidas para essa localidade`}),`
`,(0,n.jsx)(r.li,{children:`opcionalmente, quaisquer formatos personalizados`}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.li,{children:`Chamar o motor de templates, passando os dados que precisam ser formatados.`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Para orientações práticas sobre como escrever mensagens fáceis de traduzir, consulte `,(0,n.jsx)(r.a,{href:`/docs/guides/best-practices`,children:`Boas práticas de internacionalização`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};