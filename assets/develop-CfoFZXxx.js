import{n as e,t}from"./index-BoEWNEmj.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs`}),` は、i18n の本番パイプラインを支援することに重点を置いているだけでなく、`,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` によって i18n の開発者体験（DevEx）を向上させることも目指しています。`]}),`
`,n.jsxs(r.h2,{id:`リンターのインストール`,children:[`リンターのインストール`,n.jsx(r.a,{className:`header-link`,href:`#リンターのインストール`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,n.jsx(r.p,{children:`次に、ESLint の設定に以下を追加します。`}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"plugins"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"formatjs"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"rules"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"error"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`ルールの詳細については `,n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` をご覧ください。`]}),`
`,n.jsxs(r.h2,{id:`ソースマップ`,children:[`ソースマップ`,n.jsx(r.a,{className:`header-link`,href:`#ソースマップ`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`公開されている JavaScript バンドルには、ソースコンテンツが埋め込まれたソースマップが含まれています。
`,n.jsx(r.code,{children:`sources/`}),` 以下のパスは元のワークスペースファイルや依存関係のファイルを示しており、個別の
TypeScript ソースファイルは必要ありません。バンドラーは、インストールされたパッケージの外にあるパスを解決することなく、これらのソースマップを連結できます。`]}),`
`,n.jsxs(r.h2,{id:`エラーコード`,children:[`エラーコード`,n.jsx(r.a,{className:`header-link`,href:`#エラーコード`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),` は、設定に問題がある場合にはすぐに失敗し、翻訳に問題がある場合には `,n.jsx(r.code,{children:`defaultLocale`}),` にフォールバックするように設計されています。以下は、テスト中に捕捉できるエラーの一覧です。`]}),`
`,n.jsxs(r.h3,{id:`format_error`,children:[n.jsx(r.code,{children:`FORMAT_ERROR`}),n.jsx(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`文をフォーマットしようとした際に、一部のプレースホルダーの値が不正な場合（`,n.jsx(r.code,{children:`Date`}),` に `,n.jsx(r.code,{children:`string`}),` を渡した場合など）に発生します。`]}),`
`,n.jsxs(r.h3,{id:`unsupported_formatter`,children:[n.jsx(r.code,{children:`UNSUPPORTED_FORMATTER`}),n.jsx(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,n.jsx(r.p,{children:`カスタムフォーマットが宣言されているにもかかわらず、それに対応するフォーマッターが存在しない場合にこのエラーが発生します。たとえば、次のようなコードで、`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`customCurrency`}),` のフォーマッターが存在しない場合です。`]}),`
`,n.jsxs(r.h3,{id:`invalid_config`,children:[n.jsx(r.code,{children:`INVALID_CONFIG`}),n.jsx(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`locale`}),` が指定されていないなど、一部の設定値が誤っている場合に発生します。`]}),`
`,n.jsxs(r.h3,{id:`missing_data`,children:[n.jsx(r.code,{children:`MISSING_DATA`}),n.jsx(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`一部のネイティブ Intl API が特定のロケールをサポートしていない場合や、ポリフィルを設定しているのに `,n.jsx(r.code,{children:`locale-data`}),` が不足している場合に発生します。これは通常、古いブラウザーや Node で実行している場合や、新しい API をまだサポートしていないブラウザーでその API を使おうとした場合に起こります。`]}),`
`,n.jsxs(r.h3,{id:`missing_translation`,children:[n.jsx(r.code,{children:`MISSING_TRANSLATION`}),n.jsx(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`指定された `,n.jsx(r.code,{children:`id`}),` の翻訳済みメッセージを `,n.jsx(r.code,{children:`messages`}),` から検索しようとしたときに、それが見つからず、かつその `,n.jsx(r.code,{children:`id`}),` に対するフォールバック用の `,n.jsx(r.code,{children:`defaultMessage`}),` もない場合に発生します。`]}),`
`,n.jsx(i,{type:`caution`,title:`ログの量`,children:n.jsx(r.p,{children:`このエラーは翻訳のないメッセージごとに発生するため、非常に頻繁にトリガーされます。
そのため、リモートにログを送信する場合は送信頻度を制限してください。`})}),`
`,n.jsxs(r.h3,{id:`missing_other_clause`,children:[n.jsx(r.code,{children:`MISSING_OTHER_CLAUSE`}),n.jsx(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このエラーは、メッセージのコンパイル時に、`,n.jsx(r.code,{children:`plural`}),` または `,n.jsx(r.code,{children:`select`}),` 引数に必須の `,n.jsx(r.code,{children:`other`}),` 節がない場合に発生します。ICU MessageFormat の仕様では、plural 引数と select 引数には、フォールバックとして常に `,n.jsx(r.code,{children:`other`}),` オプションを含める必要があります。`]}),`
`,n.jsx(r.p,{children:`たとえば、次のメッセージではこのエラーが発生します。`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`修正するには、`,n.jsx(r.code,{children:`other`}),` 節を追加します。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`test262-によるポリフィルのカバレッジ`,children:[`Test262 によるポリフィルのカバレッジ`,n.jsx(r.a,{className:`header-link`,href:`#test262-によるポリフィルのカバレッジ`,children:`#`})]}),`
`,n.jsx(r.p,{children:`各 Intl ポリフィルには 3 つの Bazel ターゲットがあります。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262`}),` は、固定されたスイート全体を、レビュー済みの失敗ベースラインに照らして実行します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-strict`}),` は、すべての実行が成功することを要求します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`:test262-native`}),` は、同じスイートをポリフィルなしで、固定された Node ランタイムに対して実行します。`]}),`
`]}),`
`,n.jsx(r.p,{children:`ベースラインチェックは失敗を個別に報告し、新たな失敗、診断内容の変化、実行の欠落、想定外の成功を拒否します。ベースラインチェックが成功しても、完全に準拠していることを意味するわけではありません。子レルムにもポリフィルが適用されます。すべてのハーネスモードでは、安定版の Temporal をサポートする Node 26.8.1 に固定して使用します。ビルドツールは引き続き Node 24.14.0 を使用します。複数のポリフィルを組み合わせたインストールのカバレッジは、別途扱います。`}),`
`,n.jsxs(r.p,{children:[`Test262 の strict/native ターゲットは、rules_js が生成するハーネステストルールを使用します。ベースラインテストは生成されたハーネスバイナリを呼び出し、同じテストの中でその JSON と終了コードを検証します。レポートはテストの出力です。ハーネスを再実行するには
`,n.jsx(r.code,{children:`--nocache_test_results`}),` を使用してください。レルムのプレリュードは引き続き生成された入力として扱われます。`]}),`
`,n.jsxs(r.h2,{id:`npm-リリースのリカバリー`,children:[`npm リリースのリカバリー`,n.jsx(r.a,{className:`header-link`,href:`#npm-リリースのリカバリー`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Release Please は実行後に、現在公開されているすべてのパッケージのバージョンを npm と照合します。以前に失敗したリリースで欠落しているバージョンは、最新のコミットで変更されていなくても対象に含まれます。リカバリー時にはレジストリのメタデータを再検証し、存在しないバージョンは再試行されますが、レジストリのエラーが発生した場合はリカバリーが停止します。`}),`
`,n.jsxs(r.p,{children:[`リリースワークフローは選択されたパッケージのアーティファクトのみをビルドし、ワークスペースの依存関係を先に公開して、依存する側のパッケージを公開する前にそれらのバージョンが npm 上にあることを確認します。既存のバージョンはスキップされるため、メンテナーは公開の失敗を解決したあと、該当する `,n.jsx(r.code,{children:`npm_paths`}),` を指定して `,n.jsx(r.code,{children:`release.yml`}),` を再試行できます。`]}),`
`,n.jsxs(r.h2,{id:`rust-リリースのリカバリー`,children:[`Rust リリースのリカバリー`,n.jsx(r.a,{className:`header-link`,href:`#rust-リリースのリカバリー`,children:`#`})]}),`
`,n.jsx(r.p,{children:`クレートのリリースイベントでは、欠落しているローカル依存関係を、それに依存するクレートより先に公開します。公開済みのバージョンはスキップされます。各アップロードは、公開を続行する前に crates.io のインデックスに表示される必要があります。レジストリのエラーが発生すると実行は停止します。`}),`
`,n.jsxs(r.p,{children:[`失敗したリリースは、該当するクレートを選択して `,n.jsx(r.code,{children:`crates-release.yml`}),` から再試行してください。アップロードせずに欠落しているクレートを検証するには `,n.jsx(r.code,{children:`dry_run`}),` を有効にしたままにし、公開する場合は無効にします。生成されるデータは引き続き Bazel のパッケージアセンブリから取得されます。`]}),`
`,n.jsxs(r.h2,{id:`rust-の-build-のメンテナンス`,children:[`Rust の BUILD のメンテナンス`,n.jsx(r.a,{className:`header-link`,href:`#rust-の-build-のメンテナンス`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Rust のモジュールやインポートを変更したら、次のコマンドで BUILD ファイルを再生成します。`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,n.jsx(r.span,{className:`token parameter variable`,children:`-strict`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`-mode`}),n.jsx(r.span,{className:`token operator`,children:`=`}),`diff
`]}),n.jsxs(r.span,{className:`code-line`,children:[`bazel `,n.jsx(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,n.jsx(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,n.jsxs(r.p,{children:[`Rust のクレートルート（`,n.jsx(r.code,{children:`lib.rs`}),`、`,n.jsx(r.code,{children:`main.rs`}),`）は BUILD ファイルと同じ場所に置いてください。テストは独立した `,n.jsx(r.code,{children:`*.test.rs`}),` ファイルに記述し、公開ライブラリ API をインポートします。Gazelle はそれらのファイルを検出し、テストマクロはターゲットごとに 1 つの集約された main を生成します。テストのヘルパーは隣接するテストモジュールに置き、テスト専用の公開 API は追加しないでください。`]}),`
`,n.jsx(r.p,{children:`内部のインポートはクレート名で解決されます。ルートの Cargo の依存関係宣言とロックファイルによって、外部の短縮エイリアスが選択されます。フィーチャーフラグ、ネイティブリンカーの設定、リリースターゲット、テストデータは BUILD ファイルに記述してください。Cargo マニフェストは引き続き公開されるクレートを記述しますが、リポジトリのビルドとテストは Bazel が担います。`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};