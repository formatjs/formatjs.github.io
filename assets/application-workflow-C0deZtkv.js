import{n as e,t}from"./index-CsPPTqLJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/getting-started/installation`,children:`インストール`}),`ガイドは使い始めるのに役立ちますが、このガイドでは日々の翻訳ワークフローがどのような流れになるかの概要を説明します。`]}),`
`,(0,n.jsx)(r.p,{children:`翻訳ツールやサービスには 2 種類あります。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`IDE のように、お使いのコンピューター上でローカルに動作するツール。`}),`
`,(0,n.jsx)(r.li,{children:`翻訳ファイルのアップロードを必要とするクラウド翻訳サービス。これらは複雑なワークフローを伴う翻訳パイプラインを必要とします。`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`このガイドでは、どちらのタイプのツールを扱う場合のイメージもつかめるように説明します。`}),`
`,(0,n.jsxs)(r.h2,{id:`ローカル翻訳ツールを使ったシンプルなアプリケーションワークフロー`,children:[`ローカル翻訳ツールを使ったシンプルなアプリケーションワークフロー`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ローカル翻訳ツールを使ったシンプルなアプリケーションワークフロー`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- extracted
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- de.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`抽出された翻訳ファイルは内部構造が異なるため（たとえばコメントなどの追加情報が含まれます）、`,(0,n.jsx)(r.code,{children:`extracted`}),` フォルダーに配置します。翻訳プロセスで生成された翻訳ファイルは `,(0,n.jsx)(r.code,{children:`lang`}),` フォルダーに保存します。`]}),`
`,(0,n.jsxs)(r.h3,{id:`ワークフロー`,children:[`ワークフロー`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ワークフロー`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`ワークフローは次のようになります。`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/simple-workflow.svg`,alt:`パイプライン`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`抽出`}),`: このステップでは、アプリケーション内のすべての `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` を `,(0,n.jsx)(r.code,{children:`description`}),` とともに単一の JSON ファイルに集約し、翻訳できる状態にします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`編集`}),`: 翻訳を編集し、完了したら保存します。`]}),`
`,(0,n.jsx)(r.li,{children:`変更はビルドに即座に反映されます。`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`クラウドベースの翻訳サービスを使った複雑なアプリケーションワークフロー`,children:[`クラウドベースの翻訳サービスを使った複雑なアプリケーションワークフロー`,(0,n.jsx)(r.a,{className:`header-link`,href:`#クラウドベースの翻訳サービスを使った複雑なアプリケーションワークフロー`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`プロジェクト構造`,children:[`プロジェクト構造`,(0,n.jsx)(r.a,{className:`header-link`,href:`#プロジェクト構造`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`最小限の i18n 対応プロジェクトは、次のような構造になります。`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`ここで `,(0,n.jsx)(r.code,{children:`lang`}),` フォルダーには、アプリケーションから集約された文字列ファイルが配置されます。サードパーティの翻訳ベンダーとの連携により、`,(0,n.jsx)(r.code,{children:`en-US.json`}),` ファイルを読み込み、それに応じて `,(0,n.jsx)(r.code,{children:`fr.json`}),` やその他のロケールファイルを生成できます。`]}),`
`,(0,n.jsxs)(r.h3,{id:`パイプライン`,children:[`パイプライン`,(0,n.jsx)(r.a,{className:`header-link`,href:`#パイプライン`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`一般的な翻訳パイプラインは次のようになります。`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/workflow.svg`,alt:`パイプライン`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`抽出`}),`: このステップでは、アプリケーション内のすべての `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` を `,(0,n.jsx)(r.code,{children:`description`}),` とともに単一の JSON ファイルに集約し、翻訳できる状態にします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`メッセージのアップロード`}),`: このステップでは、JSON ファイルを翻訳ベンダーにアップロードします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`翻訳のダウンロード`}),`: このステップでは、翻訳ベンダーをポーリングするか、ベンダーのフックと連携して、設定した各ロケールの翻訳済みメッセージをダウンロードします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`コミット`}),`: 翻訳済みメッセージをコードベースにコミットして反映します。`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatjs-が担う役割`,children:[`formatjs が担う役割`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs-が担う役割`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`このプロジェクトの目的はパイプライン全体のソリューションを提供することではなく、開発者が i18n を意識できるようにツールとベストプラクティスを通じて開発者体験（Developer Experience）を高めることにあります。これには次が含まれます。`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`i18n に適したメッセージの宣言`}),`
`,(0,n.jsx)(r.li,{children:`そのようなメッセージを強制するリンター`}),`
`,(0,n.jsx)(r.li,{children:`抽出およびコンパイル用の CLI`}),`
`,(0,n.jsx)(r.li,{children:`安定した i18n ランタイム環境のためのポリフィル`}),`
`,(0,n.jsx)(r.li,{children:`TypeScript/JavaScript をコンパイルするためのバンドラープラグイン`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};