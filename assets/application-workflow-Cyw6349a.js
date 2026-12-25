import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/getting-started/installation`,children:`インストール`}),`ガイドは使い始めるのに役立ちますが、このガイドでは日々の翻訳ワークフローがどのような流れになるかの概要を説明します。`]}),`
`,n.jsx(r.p,{children:`翻訳ツールやサービスには 2 種類あります。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`IDE のように、お使いのコンピューター上でローカルに動作するツール。`}),`
`,n.jsx(r.li,{children:`翻訳ファイルのアップロードを必要とするクラウド翻訳サービス。これらは複雑なワークフローを伴う翻訳パイプラインを必要とします。`}),`
`]}),`
`,n.jsx(r.p,{children:`このガイドでは、どちらのタイプのツールを扱う場合のイメージもつかめるように説明します。`}),`
`,n.jsxs(r.h2,{id:`ローカル翻訳ツールを使ったシンプルなアプリケーションワークフロー`,children:[`ローカル翻訳ツールを使ったシンプルなアプリケーションワークフロー`,n.jsx(r.a,{className:`header-link`,href:`#ローカル翻訳ツールを使ったシンプルなアプリケーションワークフロー`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- extracted
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- de.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`抽出された翻訳ファイルは内部構造が異なるため（たとえばコメントなどの追加情報が含まれます）、`,n.jsx(r.code,{children:`extracted`}),` フォルダーに配置します。翻訳プロセスで生成された翻訳ファイルは `,n.jsx(r.code,{children:`lang`}),` フォルダーに保存します。`]}),`
`,n.jsxs(r.h3,{id:`ワークフロー`,children:[`ワークフロー`,n.jsx(r.a,{className:`header-link`,href:`#ワークフロー`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ワークフローは次のようになります。`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/simple-workflow.svg`,alt:`パイプライン`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`抽出`}),`: このステップでは、アプリケーション内のすべての `,n.jsx(r.code,{children:`defaultMessage`}),` を `,n.jsx(r.code,{children:`description`}),` とともに単一の JSON ファイルに集約し、翻訳できる状態にします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`編集`}),`: 翻訳を編集し、完了したら保存します。`]}),`
`,n.jsx(r.li,{children:`変更はビルドに即座に反映されます。`}),`
`]}),`
`,n.jsxs(r.h2,{id:`クラウドベースの翻訳サービスを使った複雑なアプリケーションワークフロー`,children:[`クラウドベースの翻訳サービスを使った複雑なアプリケーションワークフロー`,n.jsx(r.a,{className:`header-link`,href:`#クラウドベースの翻訳サービスを使った複雑なアプリケーションワークフロー`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`プロジェクト構造`,children:[`プロジェクト構造`,n.jsx(r.a,{className:`header-link`,href:`#プロジェクト構造`,children:`#`})]}),`
`,n.jsx(r.p,{children:`最小限の i18n 対応プロジェクトは、次のような構造になります。`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`projectRoot
`}),n.jsx(r.span,{className:`code-line`,children:`|-- src
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- App.js
`}),n.jsx(r.span,{className:`code-line`,children:`|-- lang
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),n.jsx(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- package.json
`}),n.jsx(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,n.jsxs(r.p,{children:[`ここで `,n.jsx(r.code,{children:`lang`}),` フォルダーには、アプリケーションから集約された文字列ファイルが配置されます。サードパーティの翻訳ベンダーとの連携により、`,n.jsx(r.code,{children:`en-US.json`}),` ファイルを読み込み、それに応じて `,n.jsx(r.code,{children:`fr.json`}),` やその他のロケールファイルを生成できます。`]}),`
`,n.jsxs(r.h3,{id:`パイプライン`,children:[`パイプライン`,n.jsx(r.a,{className:`header-link`,href:`#パイプライン`,children:`#`})]}),`
`,n.jsx(r.p,{children:`一般的な翻訳パイプラインは次のようになります。`}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/workflow.svg`,alt:`パイプライン`})}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`抽出`}),`: このステップでは、アプリケーション内のすべての `,n.jsx(r.code,{children:`defaultMessage`}),` を `,n.jsx(r.code,{children:`description`}),` とともに単一の JSON ファイルに集約し、翻訳できる状態にします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`メッセージのアップロード`}),`: このステップでは、JSON ファイルを翻訳ベンダーにアップロードします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`翻訳のダウンロード`}),`: このステップでは、翻訳ベンダーをポーリングするか、ベンダーのフックと連携して、設定した各ロケールの翻訳済みメッセージをダウンロードします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`コミット`}),`: 翻訳済みメッセージをコードベースにコミットして反映します。`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`formatjs-が担う役割`,children:[`formatjs が担う役割`,n.jsx(r.a,{className:`header-link`,href:`#formatjs-が担う役割`,children:`#`})]}),`
`,n.jsx(r.p,{children:`このプロジェクトの目的はパイプライン全体のソリューションを提供することではなく、開発者が i18n を意識できるようにツールとベストプラクティスを通じて開発者体験（Developer Experience）を高めることにあります。これには次が含まれます。`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`i18n に適したメッセージの宣言`}),`
`,n.jsx(r.li,{children:`そのようなメッセージを強制するリンター`}),`
`,n.jsx(r.li,{children:`抽出およびコンパイル用の CLI`}),`
`,n.jsx(r.li,{children:`安定した i18n ランタイム環境のためのポリフィル`}),`
`,n.jsx(r.li,{children:`TypeScript/JavaScript をコンパイルするためのバンドラープラグイン`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};