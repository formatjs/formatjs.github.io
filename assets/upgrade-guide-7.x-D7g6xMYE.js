import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`api-の破壊的変更`,children:[`API の破壊的変更`,n.jsx(r.a,{className:`header-link`,href:`#api-の破壊的変更`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`ポリフィルパッケージを依存関係から削除`,children:[`ポリフィルパッケージを依存関係から削除`,n.jsx(r.a,{className:`header-link`,href:`#ポリフィルパッケージを依存関係から削除`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/intl-displaynames`}),` と `,n.jsx(r.code,{children:`@formatjs/intl-listformat`}),` を `,n.jsx(r.code,{children:`react-intl`}),` の依存関係から削除しました。これによりパッケージサイズが小さくなりますが、対象環境が `,n.jsx(r.code,{children:`Intl.DisplayNames`}),` や `,n.jsx(r.code,{children:`Intl.ListFormat`}),` にネイティブで対応していない場合は、これらのポリフィルを別途インストールする必要があります。`]}),`
`,n.jsxs(r.h3,{id:`typescript-5-が必須に`,children:[`TypeScript 5 が必須に`,n.jsx(r.a,{className:`header-link`,href:`#typescript-5-が必須に`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ポリフィルパッケージの削除に伴い、`,n.jsx(r.code,{children:`react-intl`}),` は `,n.jsx(r.code,{children:`Intl.DisplayNames`}),` と `,n.jsx(r.code,{children:`Intl.ListFormat`}),` のネイティブ TypeScript 型定義に依存するようになりました。これらの型定義は TypeScript 5 以降でのみ利用できます。`]}),`
`,n.jsx(r.p,{children:`変更前:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"devDependencies"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"typescript"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"^4.7"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`変更後:`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"devDependencies"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"typescript"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"^5.0"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`formatjsecma402-abstract-を直接の依存関係から削除`,children:[n.jsx(r.code,{children:`@formatjs/ecma402-abstract`}),` を直接の依存関係から削除`,n.jsx(r.a,{className:`header-link`,href:`#formatjsecma402-abstract-を直接の依存関係から削除`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),` は `,n.jsx(r.code,{children:`@formatjs/ecma402-abstract`}),` に直接依存しなくなりました。代わりに TypeScript 標準の `,n.jsx(r.code,{children:`Intl`}),` 型定義を使います。`,n.jsx(r.code,{children:`@formatjs/ecma402-abstract`}),` の型を `,n.jsx(r.code,{children:`react-intl`}),` 経由でインポートしていた場合は、直接インポートしてください。`]}),`
`,n.jsxs(r.h2,{id:`新機能`,children:[`新機能`,n.jsx(r.a,{className:`header-link`,href:`#新機能`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`react-19-のサポート`,children:[`React 19 のサポート`,n.jsx(r.a,{className:`header-link`,href:`#react-19-のサポート`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`7.0.2 以降、`,n.jsx(r.code,{children:`react-intl`}),` は React 19 をピア依存関係としてサポートしています。7.1.4 で React のピア依存関係の制約を緩和し、React 19 を含めました。`]}),`
`,n.jsxs(r.h3,{id:`フォーマットキー-datetimerange`,children:[`フォーマットキー `,n.jsx(r.code,{children:`dateTimeRange`}),n.jsx(r.a,{className:`header-link`,href:`#フォーマットキー-datetimerange`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`7.1.0 以降、新しいフォーマットキー `,n.jsx(r.code,{children:`dateTimeRange`}),` が `,n.jsx(r.code,{children:`FormattedDateTimeRange`}),` で使えるようになりました。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};