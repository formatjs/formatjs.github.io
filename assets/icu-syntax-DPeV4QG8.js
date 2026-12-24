import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,IcuEditor:o}=r;return i||a(`Admonition`,!0),o||a(`IcuEditor`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Al traducir textos, necesitas que quienes los traduzcan puedan expresar los matices ortográficos, gramaticales y de conjugación propios de cada idioma. Usamos la `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`sintaxis de mensajes ICU`}),`, que también se utiliza en Java y PHP.`]}),`
`,n.jsxs(r.p,{children:[`La biblioteca `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` toma el mensaje y los datos de entrada y crea una cadena con el formato adecuado. Todas nuestras integraciones incluyen esta funcionalidad.`]}),`
`,n.jsx(r.p,{children:`Las siguientes secciones describen la sintaxis de mensajes ICU y muestran cómo usar estas funciones de las bibliotecas de FormatJS:`}),`
`,n.jsxs(r.h2,{id:`principios-básicos`,children:[`Principios básicos`,n.jsx(r.a,{className:`header-link`,href:`#principios-básicos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`La transformación más sencilla de un mensaje es una cadena literal.`}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello everyone
`})})}),`
`,n.jsxs(r.p,{children:[`Todas las demás transformaciones se realizan mediante sustituciones llamadas «argumentos». Se encierran entre llaves (`,n.jsx(r.code,{children:`{`}),` y `,n.jsx(r.code,{children:`}`}),`) y hacen referencia a un valor de los datos de entrada.`]}),`
`,n.jsxs(r.h2,{id:`argumento-simple`,children:[`Argumento simple`,n.jsx(r.a,{className:`header-link`,href:`#argumento-simple`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Puedes usar un argumento `,n.jsx(r.code,{children:`{key}`}),` para insertar un valor en el mensaje. Se busca la clave en los datos de entrada y se interpola su valor en la cadena.`]}),`
`,n.jsx(o,{defaultMessage:`Hello {who}`,defaultValues:`{"who": "Minh"}`}),`
`,n.jsxs(r.h2,{id:`argumento-con-formato`,children:[`Argumento con formato`,n.jsx(r.a,{className:`header-link`,href:`#argumento-con-formato`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`También puedes dar formato a los valores según su tipo. Para ello, usa un argumento `,n.jsx(r.code,{children:`{key, type, format}`}),`.`]}),`
`,n.jsx(r.p,{children:`Los elementos del argumento son:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`key`}),` indica dónde buscar el valor en los datos de entrada`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`type`}),` es opcional e indica cómo interpretar el valor (ver más abajo)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`format`}),` es opcional y permite precisar aún más cómo se muestra ese tipo de dato`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsxs(r.h3,{id:`tipo-number`,children:[`Tipo `,n.jsx(r.code,{children:`number`}),n.jsx(r.a,{className:`header-link`,href:`#tipo-number`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este tipo permite dar formato a los números según la configuración regional. Admite los siguientes valores para el elemento opcional `,n.jsx(r.code,{children:`format`}),` del argumento:`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsx(o,{defaultMessage:`Almost {pctBlack, number, ::percent} of them are black.`,defaultValues:`{"pctBlack": 0.33}`}),`
`,n.jsxs(r.p,{children:[`Internamente usa la API Intl.NumberFormat. Puedes definir valores personalizados para el elemento `,n.jsx(r.code,{children:`format`}),`, que se pasan al constructor de Intl.NumberFormat.`]}),`
`,n.jsx(r.p,{children:`A veces, incluir el formato del número en el mensaje aporta un contexto muy útil a quienes lo traducen. También admitimos los esqueletos numéricos de ICU con la misma sintaxis:`}),`
`,n.jsxs(r.p,{children:[`En el caso de las unidades, `,n.jsx(r.code,{children:`unit/fluid-ounce`}),` y `,n.jsx(r.code,{children:`unit/kilometer-per-hour`}),` conservan el identificador completo de la unidad. En cambio, la notación anterior `,n.jsx(r.code,{children:`measure-unit/volume-fluid-ounce`}),` incluye un prefijo de tipo.`]}),`
`,n.jsx(o,{defaultMessage:`The price of this bagel is {num, number, ::sign-always compact-short currency/GBP}`,defaultValues:`{"num": 10}`}),`
`,n.jsxs(r.p,{children:[`Puedes obtener más información `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`aquí`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Para controlar con exactitud la precisión decimal, puedes usar los símbolos de precisión fraccionaria `,n.jsx(r.code,{children:`#`}),` y `,n.jsx(r.code,{children:`0`}),`, que especifican la cantidad de decimales que se muestran:`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123.456789}`}),`
`,n.jsxs(r.p,{children:[`Ten en cuenta que el símbolo `,n.jsx(r.code,{children:`#`}),` no muestra los ceros finales, como se ve en este ejemplo:`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123}`}),`
`,n.jsxs(r.p,{children:[`Para mostrar los ceros finales, usa el símbolo `,n.jsx(r.code,{children:`0`}),`:`]}),`
`,n.jsx(o,{defaultMessage:`The very precise number is {num, number, ::.00}`,defaultValues:`{"num": 123.4}`}),`
`,n.jsxs(r.p,{children:[`Para obtener más detalles, consulta `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#fraction-precision`,children:`Precisión fraccionaria`}),`.`]}),`
`,n.jsxs(r.h3,{id:`tipo-date`,children:[`Tipo `,n.jsx(r.code,{children:`date`}),n.jsx(r.a,{className:`header-link`,href:`#tipo-date`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Este tipo permite dar formato a las fechas según la configuración regional. Admite los siguientes valores para el elemento de formato opcional del argumento:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` muestra las fechas de la forma más breve posible`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` muestra las fechas con el nombre abreviado del mes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` muestra las fechas con el nombre completo del mes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` muestra las fechas con el máximo nivel de detalle`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Sale begins {start, date, medium}`,defaultValues:`{"start": 1705024329653}`}),`
`,n.jsxs(r.p,{children:[`Internamente usa la API `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. Puedes definir valores personalizados para el elemento de formato, que se pasan al constructor de `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`.`]}),`
`,n.jsxs(r.h3,{id:`tipo-time`,children:[`Tipo `,n.jsx(r.code,{children:`time`}),n.jsx(r.a,{className:`header-link`,href:`#tipo-time`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Este tipo permite dar formato a las horas según la configuración regional. Admite los siguientes valores para el elemento de formato opcional del argumento:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` muestra horas y minutos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` muestra horas, minutos y segundos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` muestra horas, minutos, segundos y zona horaria`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` equivale a long`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Coupon expires at {expire, time, short}`,defaultValues:`{"expire": 1662684029921}`}),`
`,n.jsxs(r.p,{children:[`Internamente usa la API `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`. Puedes definir valores personalizados para el elemento de formato, que se pasan al constructor de `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),`.`]}),`
`,n.jsxs(r.h3,{id:`esqueletos-de-fecha-y-hora-admitidos`,children:[`Esqueletos de fecha y hora admitidos`,n.jsx(r.a,{className:`header-link`,href:`#esqueletos-de-fecha-y-hora-admitidos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Al igual que para el tipo `,n.jsx(r.code,{children:`number`}),`, también admitimos los esqueletos de fecha y hora de ICU. ICU ofrece una `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table`,children:`gran variedad de patrones`}),` para personalizar el formato de fecha y hora. Sin embargo, no todos están disponibles a través de la API Intl de ECMA402. Por eso, solo admitimos los siguientes patrones:`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Símbolo`}),n.jsx(r.th,{children:`Significado`}),n.jsx(r.th,{children:`Notas`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`Indicador de era`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`Año`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`Mes del año`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`Mes del año en forma independiente`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`Día del mes`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`Día de la semana`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`Día de la semana local`}),n.jsxs(r.td,{children:[`No se admite `,n.jsx(r.code,{children:`e..eee`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`Día de la semana local en forma independiente`}),n.jsxs(r.td,{children:[`No se admite `,n.jsx(r.code,{children:`c..ccc`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`Indicador AM/PM`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`Hora [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`Hora [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`Hora [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`Hora [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`Minuto`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`Segundo`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`Zona horaria`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.h3,{id:`formato-select`,children:[`Formato `,n.jsx(r.code,{children:`{select}`}),n.jsx(r.a,{className:`header-link`,href:`#formato-select`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, select, matches}`}),` permite elegir el resultado al comparar un valor con varias opciones. (Es similar a la instrucción `,n.jsx(r.code,{children:`switch`}),` de algunos lenguajes de programación). Se busca `,n.jsx(r.code,{children:`key`}),` en los datos de entrada. Se compara el valor correspondiente con las opciones de `,n.jsx(r.code,{children:`matches`}),` y se devuelve el `,n.jsx(r.code,{children:`output`}),` correspondiente. El argumento `,n.jsx(r.code,{children:`key`}),` debe ajustarse a `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr31/#Pattern_Syntax`,children:`Unicode Pattern_Syntax`}),`.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`matches`}),` es una lista de casos separados por espacios, cada uno con el formato `,n.jsx(r.code,{children:`match {output}`}),`. (Cada caso es similar a la instrucción `,n.jsx(r.code,{children:`case`}),` de un switch en algunos lenguajes de programación). `,n.jsx(r.code,{children:`match`}),` es un valor literal. Si coincide con el valor de `,n.jsx(r.code,{children:`key`}),`, se usa el `,n.jsx(r.code,{children:`output`}),` correspondiente.`]}),`
`,n.jsxs(r.p,{children:[`El propio `,n.jsx(r.code,{children:`output`}),` es un mensaje, por lo que puede ser una cadena literal o contener otros argumentos anidados.`]}),`
`,n.jsxs(r.p,{children:[`El caso `,n.jsx(r.code,{children:`other`}),` es especial y se usa si no hay ninguna otra coincidencia. (Es similar al caso `,n.jsx(r.code,{children:`default`}),` de un switch en algunos lenguajes de programación). Ten en cuenta que `,n.jsx(r.code,{children:`other`}),` se trata como una palabra reservada en el patrón de comparación, no como una variable que haya que buscar. Por eso, siempre actúa como caso alternativo, aunque los datos de entrada contengan un campo llamado `,n.jsx(r.code,{children:`other`}),`.`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` es obligatorio según la implementación de `,n.jsx(r.code,{children:`icu4j`}),`. Se genera un error
si usas `,n.jsx(r.code,{children:`select`}),` sin `,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsx(o,{defaultMessage:`{gender, select,
  male {He will respond shortly.}
  female {She will respond shortly.}
  other {They will respond shortly.}
}`,defaultValues:`{"gender": "male"}`}),`
`,n.jsx(r.p,{children:`Este es un ejemplo de argumentos anidados.`}),`
`,n.jsx(o,{defaultMessage:`{isTaxed, select,
  yes {An additional {tax, number, percent} tax will be collected.}
  other {No taxes apply.}
}`,defaultValues:`{"isTaxed": "yes", "tax": 0.4}`}),`
`,n.jsxs(r.h3,{id:`formato-plural`,children:[`Formato `,n.jsx(r.code,{children:`{plural}`}),n.jsx(r.a,{className:`header-link`,href:`#formato-plural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, plural, matches}`}),` permite elegir el resultado según las reglas de plural de la configuración regional actual. Es muy similar al formato `,n.jsx(r.code,{children:`{select}`}),` anterior, salvo que se espera que el valor sea un número y se le asigna una categoría de plural.`]}),`
`,n.jsx(r.p,{children:`El valor de comparación es un literal que se coteja con una de estas categorías de plural. No todos los idiomas usan todas las categorías.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para cero elementos. (Por ejemplo, el árabe y el letón).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para un solo elemento (singular). Muchos idiomas usan esta categoría de plural, pero no todos. (Muchos idiomas asiáticos de uso extendido, como el chino y el japonés, no la usan).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para dos elementos (dual). (Por ejemplo, el árabe y el galés).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para un número reducido de elementos (paucal). En algunos idiomas se usa para 2-4 elementos, en otros para 3-10 y en otros las reglas son aún más complejas.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para una cantidad mayor de elementos. (Por ejemplo, el árabe, el polaco y el ruso).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: Esta categoría se usa si el valor no coincide con ninguna de las demás categorías de plural. Ten en cuenta que corresponde al «plural» en idiomas (como el inglés) que solo distinguen entre «singular» y «plural».`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: Se usa para detectar un valor específico independientemente de las categorías de plural de la configuración regional actual.`]}),`
`]}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[`No uses `,n.jsx(r.code,{children:`=1`}),` en lugar de `,n.jsx(r.code,{children:`one`}),`. `,n.jsx(r.code,{children:`one`}),` no siempre significa `,n.jsx(r.code,{children:`1`}),`, sino
`,n.jsx(r.code,{children:`singular`}),`, que en ciertas configuraciones regionales puede corresponder a
otros números además de `,n.jsx(r.code,{children:`1`}),`. Algunas configuraciones regionales consideran que
todos los números que terminan en `,n.jsx(r.code,{children:`1`}),` (como 1, 11, 111) son de número
gramatical `,n.jsx(r.code,{children:`singular`}),`.`]})}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` es obligatorio según la implementación de `,n.jsx(r.code,{children:`icu4j`}),`. Se genera un error
si usas `,n.jsx(r.code,{children:`plural`}),` sin `,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  one {Cart: {itemCount, number} item}
  other {Cart: {itemCount, number} items}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have {itemCount, number} item.}
  other {You have {itemCount, number} items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.p,{children:[`En el `,n.jsx(r.code,{children:`output`}),` del caso que coincida, puedes usar el símbolo especial `,n.jsx(r.code,{children:`#`}),` como marcador de posición del valor numérico. Se le dará formato como si fuera `,n.jsx(r.code,{children:`{key, number}`}),`. Este es el estilo que preferimos.`]}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have # item.}
  other {You have # items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.h3,{id:`formato-selectordinal`,children:[`Formato `,n.jsx(r.code,{children:`{selectordinal}`}),n.jsx(r.a,{className:`header-link`,href:`#formato-selectordinal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, selectordinal, matches}`}),` permite elegir el resultado según las reglas de plural de los ordinales (1.º, 2.º, 3.º, etc.) de la configuración regional actual. Es muy similar al formato {plural} anterior, salvo que al valor se le asigna una categoría de plural ordinal.`]}),`
`,n.jsx(r.p,{children:`El valor de comparación es un literal que se coteja con una de estas categorías de plural. No todos los idiomas usan todas las categorías.`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para cero elementos. (Por ejemplo, el árabe y el letón).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para un solo elemento. Muchos idiomas usan esta categoría de plural, pero no todos. (Muchos idiomas asiáticos de uso extendido, como el chino y el japonés, no la usan).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para dos elementos. (Por ejemplo, el árabe y el galés).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para un número reducido de elementos. En algunos idiomas se usa para 2-4 elementos, en otros para 3-10 y en otros las reglas son aún más complejas.`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: Esta categoría se usa en idiomas con formas gramaticales específicas para una cantidad mayor de elementos. (Por ejemplo, el árabe, el polaco y el ruso).`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: Esta categoría se usa si el valor no coincide con ninguna de las demás categorías de plural. Ten en cuenta que corresponde al «plural» en idiomas (como el inglés) que solo distinguen entre «singular» y «plural».`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: Se usa para detectar un valor específico independientemente de las categorías de plural de la configuración regional actual.`]}),`
`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` es obligatorio según la implementación de `,n.jsx(r.code,{children:`icu4j`}),`. Se genera un error
si usas `,n.jsx(r.code,{children:`selectordinal`}),` sin `,n.jsx(r.code,{children:`other`}),`.`]})}),`
`,n.jsxs(r.p,{children:[`En el `,n.jsx(r.code,{children:`output`}),` del caso que coincida, se puede usar el símbolo especial `,n.jsx(r.code,{children:`#`}),` como marcador de posición del valor numérico. Se le dará formato como si fuera `,n.jsx(r.code,{children:`{key, number}`}),`.`]}),`
`,n.jsx(o,{defaultMessage:`It's my cat's {year, selectordinal,
  one {#st}
  two {#nd}
  few {#rd}
  other {#th}
} birthday!`,defaultValues:`{"year": 2}`}),`
`,n.jsxs(r.h2,{id:`formato-de-texto-enriquecido`,children:[`Formato de texto enriquecido`,n.jsx(r.a,{className:`header-link`,href:`#formato-de-texto-enriquecido`,children:`#`})]}),`
`,n.jsx(r.p,{children:`También admitimos el formato de texto enriquecido mediante etiquetas dentro del mensaje. Esto permite a los desarrolladores incluir tanto texto como sea posible para no tener que dividir las oraciones en fragmentos.`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`NOTA: No se trata de etiquetas XML/HTML`})}),`
`,n.jsxs(r.h3,{id:`formato-del-mensaje`,children:[`Formato del mensaje`,n.jsx(r.a,{className:`header-link`,href:`#formato-del-mensaje`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis>
`}),n.jsx(r.span,{className:`code-line`,children:`with <link>{pct, number, ::percent} discount</link>
`})]})}),`
`,n.jsxs(r.h3,{id:`uso-en-javascript`,children:[`Uso en JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#uso-en-javascript`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Debes proporcionar una función que procese cada etiqueta y especifique cómo renderizarla:`}),`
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
`,n.jsxs(r.h3,{id:`ejemplo-en-react`,children:[`Ejemplo en React`,n.jsx(r.a,{className:`header-link`,href:`#ejemplo-en-react`,children:`#`})]}),`
`,n.jsx(r.p,{children:`En las aplicaciones de React, las funciones que procesan las etiquetas pueden devolver elementos de React:`}),`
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
`,n.jsxs(i,{type:`info`,title:`Comportamiento personalizado`,children:[n.jsxs(r.p,{children:[`El formato de texto enriquecido requiere funciones que procesen las etiquetas. Los nombres
de las etiquetas (como `,n.jsx(r.code,{children:`boldThis`}),` y `,n.jsx(r.code,{children:`link`}),`) son arbitrarios: los defines en el
mensaje y proporcionas las funciones correspondientes en el objeto `,n.jsx(r.code,{children:`values`}),`.`]}),n.jsxs(r.p,{children:[`También puedes configurar funciones predeterminadas de forma global mediante la opción
`,n.jsx(r.a,{href:`/docs/intl#defaultrichtextelements`,children:`defaultRichTextElements`}),`
de `,n.jsx(r.code,{children:`IntlProvider`}),` para no tener que pasarlas en cada mensaje.`]})]}),`
`,n.jsxs(r.h2,{id:`comillas-y-secuencias-de-escape`,children:[`Comillas y secuencias de escape`,n.jsx(r.a,{className:`header-link`,href:`#comillas-y-secuencias-de-escape`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Puedes usar el apóstrofo ASCII `,n.jsx(r.code,{children:`'`}),` (U+0027) para escapar los caracteres de sintaxis en el texto del mensaje, lo que reproduce el `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages/#quotingescaping`,children:`comportamiento de las comillas y los escapes de ICU`}),`.`]}),`
`,n.jsx(o,{defaultMessage:`This is not an interpolation: '{word}`}),`
`,n.jsx(o,{defaultMessage:`These are not interpolations: '{word1} {word2}'`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>hello</notATag>'`}),`
`,n.jsxs(r.p,{children:[`Dos apóstrofos ASCII consecutivos representan un solo apóstrofo ASCII, al igual que `,n.jsx(r.code,{children:`%%`}),` en `,n.jsx(r.code,{children:`printf`}),` representa un solo `,n.jsx(r.code,{children:`%`}),`.
Sin embargo, recomendamos usar el apóstrofo tipográfico `,n.jsx(r.code,{children:`’`}),` (U+2019) en las cadenas destinadas a la lectura y reservar el apóstrofo ASCII `,n.jsx(r.code,{children:`'`}),`
(U+0027) para la sintaxis de mensajes ICU.`]}),`
`,n.jsx(o,{defaultMessage:`This '{isn''t}' obvious.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};