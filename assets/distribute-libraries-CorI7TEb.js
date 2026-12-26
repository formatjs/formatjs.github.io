import{n as e,t}from"./index-BdsAH8Df.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`在大规模应用或 monorepo 中，并非所有组件/库都位于同一个仓库/项目里，它们的分发方式也可能各不相同。虽然解决这个问题的方法有很多，但本指南旨在提供一种我们观察到在大型工程组织中效果相当不错的做法。`}),`
`,n.jsxs(r.h2,{id:`总体思路`,children:[`总体思路`,n.jsx(r.a,{className:`header-link`,href:`#总体思路`,children:`#`})]}),`
`,n.jsx(r.p,{children:`翻译字符串本质上是一种资源，就像 CSS、静态配置或图片一样。总体结构通常包含以下几层：`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`带有翻译字符串的可复用组件/库，它们之间可以相互嵌套。`}),`
`,n.jsx(r.li,{children:`使用这些组件/库的上层应用。`}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/distribute-libs.svg`,alt:`分发层级结构`})}),`
`,n.jsx(r.p,{children:`每个功能模块/库负责：`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-declaration`,children:`声明自己的消息`}),`。`]}),`
`,n.jsxs(r.li,{children:[`接入`,n.jsx(r.a,{href:`/docs/getting-started/application-workflow`,children:`翻译流水线`}),`。`]}),`
`,n.jsxs(r.li,{children:[`通过`,n.jsx(r.a,{href:`https://docs.npmjs.com/files/package.json`,children:`类似 package.json 的清单文件`}),`、约定（始终输出到特定位置），或两者结合的方式，声明其已翻译并汇总的字符串。`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`在-packagejson-中声明`,children:[`在 package.json 中声明`,n.jsx(r.a,{className:`header-link`,href:`#在-packagejson-中声明`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`这类似于使用 `,n.jsx(r.code,{children:`style`}),` 属性来声明 CSS。你可以这样声明：`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"name"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"my-library"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"version"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"1.0.0"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"lang"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"my-strings"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"supportedLocales"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"en"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`"en-GB"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`"ja"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`其中 `,n.jsx(r.code,{children:`my-strings`}),` 是存放 `,n.jsx(r.code,{children:`supportedLocales`}),` 中各区域设置翻译字符串的文件夹：`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`my-strings
`}),n.jsx(r.span,{className:`code-line`,children:`|- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`|- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`|- ja.json
`})]})}),`
`,n.jsxs(r.p,{children:[`使用方应用可以遍历 `,n.jsx(r.code,{children:`node_modules`}),`，查找带有这些字段的 `,n.jsx(r.code,{children:`package.json`}),` 文件，将字符串汇总到一个（或多个）包中，并以任意方式提供这些 JSON。`]}),`
`,n.jsxs(r.p,{children:[`这种方式很灵活，只要在 `,n.jsx(r.code,{children:`package.json`}),` 中声明好，就可以将翻译输出到任意位置。但它也会在应用层面带来额外的处理开销，并且容易导致输出位置不一致。`]}),`
`,n.jsxs(r.h2,{id:`通过约定声明`,children:[`通过约定声明`,n.jsx(r.a,{className:`header-link`,href:`#通过约定声明`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`这与`,n.jsx(r.a,{href:`#%E5%9C%A8-packagejson-%E4%B8%AD%E5%A3%B0%E6%98%8E`,children:`在 package.json 中声明`}),`类似，区别在于翻译始终输出到 `,n.jsx(r.code,{children:`lang/{locale}.json`}),`。上游应用可以执行`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs compile `,n.jsx(r.span,{className:`token string`,children:`"node_modules/**/lang/en.json"`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`--ast`}),` --out-file lang/en.json
`]})})}),`
`,n.jsx(r.p,{children:`来汇总其所有库中预先翻译好的字符串。`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`my-lib
`}),n.jsx(r.span,{className:`code-line`,children:`|- src
`}),n.jsx(r.span,{className:`code-line`,children:`|- lang
`}),n.jsx(r.span,{className:`code-line`,children:`    |- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`    |- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`    |- ja.json
`}),n.jsx(r.span,{className:`code-line`,children:`|- node_modules
`}),n.jsx(r.span,{className:`code-line`,children:`    |- library1
`}),n.jsx(r.span,{className:`code-line`,children:`        |- lang
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- ja.json
`}),n.jsx(r.span,{className:`code-line`,children:`    |- library2
`}),n.jsx(r.span,{className:`code-line`,children:`        |- lang
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- ja.json
`})]})}),`
`,n.jsx(r.p,{children:`这种方式保证了一致性，并能最大限度地减少处理各种清单文件的开销，但灵活性较差。`}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[`我们观察到，由于能够强制执行约定和结构，`,n.jsx(r.code,{children:`convention`}),` 方式在大型工程组织中
效果更好；而 `,n.jsx(r.code,{children:`manifest`}),` 方式则适用于更开放的环境。`]})}),`
`,n.jsxs(r.h2,{id:`向下传递-intl-对象`,children:[`向下传递 `,n.jsx(r.code,{children:`intl`}),` 对象`,n.jsx(r.a,{className:`header-link`,href:`#向下传递-intl-对象`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`i18n 应用的核心是 `,n.jsx(r.code,{children:`intl`}),` 对象，它包含预编译的消息、区域设置配置、格式配置和缓存。因此，它只应在应用的顶层初始化。`]}),`
`,n.jsxs(r.p,{children:[`组件库可以将 `,n.jsx(r.code,{children:`intl: IntlShape`}),` 声明为一个 prop，然后像下面这样直接向下传递：`]}),`
`,n.jsxs(s,{groupId:`engine`,defaultValue:`react`,values:[{label:`React`,value:`react`},{label:`Vue3`,value:`vue`}],children:[n.jsxs(o,{value:`react`,children:[n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Props`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  intl`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlShape`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`MyFeature`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Props`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyButton`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`intl`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`props`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`intl`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyForm`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`intl`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`props`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`intl`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),n.jsxs(r.p,{children:[`或者使用 `,n.jsx(r.code,{children:`RawIntlProvider`}),` 通过 `,n.jsx(r.code,{children:`context`}),` 向下传递：`]}),n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Props`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  intl`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlShape`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`MyFeature`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Props`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`props`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`intl`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyButton`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyForm`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})})]}),n.jsxs(o,{value:`vue`,children:[n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` MyFeature `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setup`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`useIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token function`,children:`h`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'p'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'foo'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),n.jsxs(r.p,{children:[`或者通过 `,n.jsx(r.code,{children:`provideIntl`}),` 向下传递`]}),n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` Ancestor `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setup`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function`,children:`provideIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          foo`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Composed'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token function`,children:`h`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`MyFeature`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})})]})]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};