import{n as e,t}from"./index-DHzijE29.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`公式の ECMAScript 適合性テストスイート`}),`でテストされている Intl.DateTimeFormat のポリフィルです。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-datetimeformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-datetimeformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-datetimeformat`,alt:`size`})]}),`
`,n.jsx(i,{type:`caution`,children:n.jsx(r.p,{children:`グレゴリオ暦と ISO 8601
は組み込まれています。その他のカレンダーには、オプションのモジュールと
ロケールのパターンが必要です。読み込まれていないカレンダーを要求した場合は、読み込み済みの
カレンダーにフォールバックします。`})}),`
`,n.jsxs(r.p,{children:[`オフセット形式の `,n.jsx(r.code,{children:`timeZone`}),` 文字列には、`,n.jsx(r.code,{children:`+05:30`}),` のような時/分の形式を使用します。`]}),`
`,n.jsx(r.p,{children:`タイムゾーンパックは、IANA の TZif ファイルに含まれる過去の遷移と、将来にわたって繰り返されるルールを保持しています。夏時間（DST）は、固定されたリリースのルールを使って 2100 年以降も継続されます。そのリリース後に法律が変更された場合は、タイムゾーンデータの更新が必要です。`}),`
`,n.jsxs(r.h2,{id:`ecma-402-仕様への準拠`,children:[`ECMA-402 仕様への準拠`,n.jsx(r.a,{className:`header-link`,href:`#ecma-402-仕様への準拠`,children:`#`})]}),`
`,n.jsx(r.p,{children:`プライベートスロット、ロケール、パターンのキャッシュは、モジュールの読み込み時に
WeakMap のメソッドを取得して保持します。`}),`
`,n.jsxs(r.p,{children:[`このパッケージは `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` を実装しています。テスト済みのカバレッジと既知の制限事項については、`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`適合性レポート`}),`をご覧ください。`]}),`
`,n.jsxs(r.p,{children:[`パターンのレンダリングでは、認識されないフィールドは `,n.jsx(r.code,{children:`unknown`}),` パートとして保持されます。2 桁のフィールドは、補助文字の数字を含め、末尾の 2 つの Unicode コードポイントを保持します。`]}),`
`,n.jsxs(r.p,{children:[`0 以下のカレンダー表示年は
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-formatdatetimepattern`,children:`ECMA-402 §11.5.4 step 15.f.iv`}),` に従います。つまり、表示される年は `,n.jsx(r.code,{children:`1 - year`}),` です。たとえば、仏暦 0 年は 1 と表示されますが、ネイティブの ICU は現在 0 と表示します。カレンダーの演算では元の年が維持されます。グレゴリオ暦/ISO のローカル時刻レコードは、
`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-datetimeformat-tolocaltime-records`,children:`§11.5.12 Table 17`}),` に従って符号付きの天文年を保持します。フォーマット時には、0 年は紀元前 1 年に、−1 年は紀元前 2 年に変換されます。`]}),`
`,n.jsxs(r.p,{children:[`内部でのロケールパターンのパースは、取得済みの文字列操作を使用して `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-partitionpattern`,children:`ECMA-402 §9.2.15`}),`
に従います。フォーマッター全体の適合性については、引き続き上記のレポートで追跡しています。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatToParts`}),` の結果の割り当ては
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-arraycreate`,children:`ECMA-262 §10.4.2.2 ArrayCreate`}),` に従います。返される各パートは、書き込み可能・列挙可能・設定可能な独自の `,n.jsx(r.code,{children:`type`}),` と
`,n.jsx(r.code,{children:`value`}),` データプロパティを持ちます。`]}),`
`,n.jsxs(r.p,{children:[`TypeScript と Rust では、Bazel CI で ICU4J 79.1 のスナップショットとの独立した比較も実行しています。17 のロケール、カレンダー、記数法、夏時間、スタイル、秒の小数部、範囲のパートを対象とした 12,808 ケースです。スナップショットには、ECMA-402 で求められる差異を含め、ICU4J と ICU4C の生の結果がそのまま保持されています。これは ICU との完全な同等性を意味するものではありません。`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/crates/intl_datetimeformat/tests`,children:`スナップショットのカバレッジ`}),`をご覧ください。
ICU4C 79 では、12/24 時間制と明示的なフレキシブルな時間帯（day period）を含む、時間帯の境界にまたがる範囲文字列 145 件を
ICU4J に対して独立にチェックしています。完全な監査では、5,678 件の範囲について ICU4C の文字列とパートも取得しています。分類されていない差異があると監査は失敗し、エンドポイントのフィールドの結果によって仕様に基づく修正が確認されます。生成された範囲テンプレートはマッチングの前に展開され、パッケージサイズのテストによってロケールデータの肥大化を防いでいます。`]}),`
`,n.jsxs(r.h3,{id:`実装済みの機能`,children:[`実装済みの機能`,n.jsx(r.a,{className:`header-link`,href:`#実装済みの機能`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`-コアメソッド`,children:[`✅ コアメソッド`,n.jsx(r.a,{className:`header-link`,href:`#-コアメソッド`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(date)`})}),` - 単一の日付/時刻をフォーマットする`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(date)`})}),` - 日付/時刻をフォーマットし、パートの配列を返す`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(startDate, endDate)`})}),` - 日付の範囲をフォーマットする（`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`提案`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(startDate, endDate)`})}),` - 日付の範囲をフォーマットし、各パートの由来を示す情報を付けてパートの配列を返す`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - 解決されたフォーマットオプションを返す`]}),`
`]}),`
`,n.jsx(r.p,{children:`範囲のパターンでは、単一の日付のパターンとは異なるフィールド幅を使用できます。範囲が折りたたまれる場合は、単一の日付の出力が再利用されます。共有されるフィールドには開始側のエンドポイントが使われます。`}),`
`,n.jsxs(r.h4,{id:`temporal-の入力`,children:[`Temporal の入力`,n.jsx(r.a,{className:`header-link`,href:`#temporal-の入力`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このポリフィルをインポートする前に `,n.jsx(r.code,{children:`globalThis.Temporal`}),` が利用可能な場合、4 つのフォーマットメソッドはすべて `,n.jsx(r.code,{children:`Temporal.PlainDate`}),`、`,n.jsx(r.code,{children:`PlainDateTime`}),`、`,n.jsx(r.code,{children:`PlainTime`}),`、
`,n.jsx(r.code,{children:`PlainYearMonth`}),`、`,n.jsx(r.code,{children:`PlainMonthDay`}),`、`,n.jsx(r.code,{children:`Instant`}),` の値を受け付けます。Plain 系の値はウォールクロックのフィールドを使用し、`,n.jsx(r.code,{children:`Instant`}),` はフォーマッターのタイムゾーンを使用します。範囲のエンドポイントは同じ Temporal の型である必要があります。`,n.jsx(r.code,{children:`ZonedDateTime`}),` は、
`,n.jsx(r.a,{href:`https://tc39.es/proposal-temporal/#sec-temporal-handledatetimevalue`,children:`Temporal の Intl 統合`}),`で求められているとおり拒否されます。フォーマット処理は取得済みの Temporal の組み込みオブジェクトを読み取ってインスタンスでのオーバーライドを無視し、従来の `,n.jsx(r.code,{children:`RegExp`}),` の状態を変更することなく入力フィールドを変換します。`]}),`
`,n.jsxs(r.p,{children:[`ネイティブの Temporal がないランタイムでは、
`,n.jsx(r.a,{href:`/docs/polyfills/temporal`,children:n.jsx(r.code,{children:`@formatjs/temporal`})}),` をインストールして最初に読み込みます。`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`オプションは、入力の型に関係するフィールドのみを選択します。指定したフィールドのうち入力の型に該当するものが 1 つもない場合は
`,n.jsx(r.code,{children:`TypeError`}),` がスローされ、互換性のないカレンダーは `,n.jsx(r.code,{children:`RangeError`}),` をスローします。サポートされているカレンダーは `,n.jsx(r.code,{children:`gregory`}),`、`,n.jsx(r.code,{children:`iso8601`}),`、`,n.jsx(r.code,{children:`buddhist`}),`、`,n.jsx(r.code,{children:`coptic`}),`、
`,n.jsx(r.code,{children:`ethiopic`}),`、`,n.jsx(r.code,{children:`ethioaa`}),`、`,n.jsx(r.code,{children:`roc`}),`、`,n.jsx(r.code,{children:`indian`}),`、`,n.jsx(r.code,{children:`islamic-civil`}),`、`,n.jsx(r.code,{children:`islamic-tbla`}),`、`,n.jsx(r.code,{children:`islamic-umalqura`}),`、`,n.jsx(r.code,{children:`persian`}),`、
`,n.jsx(r.code,{children:`japanese`}),`、`,n.jsx(r.code,{children:`hebrew`}),`、`,n.jsx(r.code,{children:`chinese`}),`、`,n.jsx(r.code,{children:`dangi`}),` です。`,n.jsx(r.code,{children:`PlainYearMonth`}),` と `,n.jsx(r.code,{children:`PlainMonthDay`}),` では、
`,n.jsx(r.code,{children:`iso8601`}),` を含め、フォーマッターのカレンダーが完全に一致している必要があります。カレンダーのエイリアスは正規化されます。`,n.jsx(r.code,{children:`calendar: 'islamicc'`}),` を指定すると `,n.jsx(r.code,{children:`islamic-civil`}),` が選択されます。`]}),`
`,n.jsxs(r.h4,{id:`-datestyle-と-timestyle-のオプション`,children:[`✅ dateStyle と timeStyle のオプション`,n.jsx(r.a,{className:`header-link`,href:`#-datestyle-と-timestyle-のオプション`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`提案`}),`: `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`Intl.DateTimeFormat dateStyle & timeStyle`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`値`}),`: `,n.jsx(r.code,{children:`'full'`}),`、`,n.jsx(r.code,{children:`'long'`}),`、`,n.jsx(r.code,{children:`'medium'`}),`、`,n.jsx(r.code,{children:`'short'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`使い方`}),`: 個別に、または組み合わせて使用し、日付/時刻を手早くフォーマットできます`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`例`}),`:`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`グローバルインポート`,children:[`グローバルインポート`,n.jsx(r.a,{className:`header-link`,href:`#グローバルインポート`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`グローバルインポートには TypeScript の型宣言が含まれていません。
TypeScript プロジェクトでは、代わりに ES モジュールのインポートを使用することをおすすめします。`}),n.jsx(r.p,{children:`グローバルインポートを使用する場合は、型エラーを防ぐために、対応する型宣言ファイル（.d.ts）を手動でプロジェクトに含める必要があります。`})]}),`
`,n.jsxs(r.h4,{id:`es-モジュール`,children:[`ES モジュール`,n.jsx(r.a,{className:`header-link`,href:`#es-モジュール`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`dateStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`timeStyle`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "January 1, 2024 at 12:00 PM"`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`-拡張された-timezonename-のオプション`,children:[`✅ 拡張された timeZoneName のオプション`,n.jsx(r.a,{className:`header-link`,href:`#-拡張された-timezonename-のオプション`,children:`#`})]}),`
`,n.jsx(r.p,{children:`過去のタイムゾーンのフォーマットでは、1970 年より前については CLDR の名前をそのまま保持し、ローカライズされた GMT 名にフォールバックする場合はオフセットの秒も含めます。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`timeZoneName`}),` の 6 つの値すべてがサポートされています。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` - 短い標準形式（例: "EST"、"PST"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` - 長い標準形式（例: "Eastern Standard Time"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortOffset'`})}),` - UTC オフセット付きの短い形式（例: "GMT-5"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longOffset'`})}),` - UTC オフセット付きの長い形式（例: "GMT-05:00"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'shortGeneric'`})}),` - 地域を含まない短い汎用形式（例: "ET"、"PT"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'longGeneric'`})}),` - 地域を含まない長い汎用形式（例: "Eastern Time"）`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`-その他の機能`,children:[`✅ その他の機能`,n.jsx(r.a,{className:`header-link`,href:`#-その他の機能`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`dayPeriod`}),` - 時間帯をフォーマット（`,n.jsx(r.code,{children:`'narrow'`}),`、`,n.jsx(r.code,{children:`'short'`}),`、`,n.jsx(r.code,{children:`'long'`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`fractionalSecondDigits`}),` - 秒の小数部の精度を制御（1〜3 桁）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`era`}),` - 紀元の情報をフォーマット（`,n.jsx(r.code,{children:`'narrow'`}),`、`,n.jsx(r.code,{children:`'short'`}),`、`,n.jsx(r.code,{children:`'long'`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`hour12`}),` と `,n.jsx(r.strong,{children:`hourCycle`}),` - 12/24 時間制の制御`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`IANA タイムゾーンの完全なサポート`}),` - 正確な夏時間の遷移を備えた 600 以上のタイムゾーン`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`UTC オフセットのタイムゾーン`}),` - オフセットの直接指定をサポート（例: `,n.jsx(r.code,{children:`'+01:00'`}),`、`,n.jsx(r.code,{children:`'-05:30'`}),`）`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`未実装stage-27-の提案---まだ確定していないもの`,children:[`未実装（Stage 2.7 の提案 - まだ確定していないもの）`,n.jsx(r.a,{className:`header-link`,href:`#未実装stage-27-の提案---まだ確定していないもの`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`eraDisplay オプション`}),` - 紀元の表示を制御（`,n.jsx(r.code,{children:`'always'`}),`、`,n.jsx(r.code,{children:`'never'`}),`、`,n.jsx(r.code,{children:`'auto'`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`monthCode のサポート`}),` - グレゴリオ暦以外のカレンダー向けの ISO 8601 の月コード`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`機能`,children:[`機能`,n.jsx(r.a,{className:`header-link`,href:`#機能`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-datetime-style`,children:`dateStyle/timeStyle`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`formatRange`})}),`
`]}),`
`,n.jsxs(r.h2,{id:`インストール`,children:[`インストール`,n.jsx(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-datetimeformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`要件`,children:[`要件`,n.jsx(r.a,{className:`header-link`,href:`#要件`,children:`#`})]}),`
`,n.jsx(r.p,{children:`このパッケージには次の機能が必要です。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` または`,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`ポリフィル`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` または`,n.jsx(r.a,{href:`intl-locale`,children:`ポリフィル`}),`。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`formatToParts`}),` を備え、選択した記数法をサポートする `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),`、または `,n.jsx(r.a,{href:`intl-numberformat`,children:`NumberFormat ポリフィル`}),`。`]}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`numberingSystem`}),` オプションとロケールの `,n.jsx(r.code,{children:`nu`}),` 拡張は、アドラム数字のような補助文字の数字を含む、CLDR の数値記数法をサポートしています。2 桁のフィールドは、完全な 2 桁の数字を保持します。要求された記数法をホストがサポートしていない場合は、NumberFormat ポリフィルを読み込んでください。`]}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`polyfill-fastlyio-経由`,children:[`polyfill-fastly.io 経由`,n.jsx(r.a,{className:`header-link`,href:`#polyfill-fastlyio-経由`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io の URL ビルダー`}),`を使って、`,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` 用のポリフィルの script タグを作成できます。デフォルトでは、作成された URL にはロケールデータが含まれません。ロケールデータを追加するには、機能のリストに `,n.jsx(r.code,{children:`Intl.DateTimeFormat.~locale.<locale>`}),` と、必要なポリフィルのロケールデータを追加します。例を示します。`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.DateTimeFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.DateTimeFormat,Intl.DateTimeFormat.~locale.en,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`シンプルな使い方`,children:[`シンプルな使い方`,n.jsx(r.a,{className:`header-link`,href:`#シンプルな使い方`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// Add ALL tz data`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`このポリフィルは、`,n.jsx(r.code,{children:`Date.prototype.toLocaleString`}),`、
`,n.jsx(r.code,{children:`toLocaleDateString`}),`、`,n.jsx(r.code,{children:`toLocaleTimeString`}),` も ECMA-402 の動作に置き換えます。これには、`,n.jsx(r.code,{children:`timeZone`}),` だけが指定された場合の標準の日付と時刻のデフォルトも含まれます。無効な日付は
`,n.jsx(r.code,{children:`"Invalid Date"`}),` を返します。有効な日付に対して無効なロケールやオプションを指定すると例外がスローされます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Object.prototype.isPrototypeOf`}),` を置き換えても、フォーマッターの構築には影響しません。`]}),`
`,n.jsxs(r.h3,{id:`temporal-の名前空間`,children:[`Temporal の名前空間`,n.jsx(r.a,{className:`header-link`,href:`#temporal-の名前空間`,children:`#`})]}),`
`,n.jsx(r.p,{children:`DateTimeFormat は、別々にバンドルされた名前空間も含め、Temporal の組み込みブランドを認識します。分離された名前空間を読み込む場合は、フォーマットする前に一度登録してください。`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsx(r.code,{className:`language-js code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Temporal`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,n.jsx(r.p,{children:`FormatJS の Temporal インストーラーは、この登録を自動的に行います。読み取り関数は登録時に取得されるため、インスタンスのフィールドをシャドウイングしてもフォーマットされる値は変わりません。Temporal のロケールメソッドは、フォーマッターで読み込まれたロケール、カレンダー、タイムゾーンのデータを再利用します。`}),`
`,n.jsxs(r.h3,{id:`オプションのカレンダー`,children:[`オプションのカレンダー`,n.jsx(r.a,{className:`header-link`,href:`#オプションのカレンダー`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ベースのポリフィルと `,n.jsx(r.code,{children:`locale-data/<locale>.js`}),` には、グレゴリオ暦と ISO 8601 が含まれています。
ISO 8601 は独自の CLDR パターンを使用し、`,n.jsx(r.code,{children:`2024-01-15`}),` のように年が先頭に来る数値の日付も含まれます。グレゴリオ暦のフォーマットはロケールの日付順に従います。
ISO のパターンを持たない従来のパックでは、グレゴリオ暦のパターンが使われます。その他のカレンダーには、演算モジュールと、ローカライズされた名前およびパターンの両方が必要です。フォーマッターを構築する前に読み込んでください。`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword control-flow`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword module`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew/locale-data/en.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`calendar`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'hebrew'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`カレンダーモジュールは自動的に登録され、ポリフィルのインストール前にキューに入れることもできます。演算とロケールのパターンはどちらの順序で読み込まれてもかまいません。両方が読み込まれたカレンダーのみがカレンダーのネゴシエーションに参加します。読み込まれていないカレンダーを要求した場合は、読み込み済みのカレンダーにフォールバックします。既存のフォーマッターは、構築時に選択されたカレンダーを保持します。`}),`
`,n.jsxs(r.p,{children:[`必要なカレンダーごとに `,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),` をインストールしてください。上記のように、パッケージとその `,n.jsx(r.code,{children:`locale-data/<locale>.js`}),` エントリーをインポートします。
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat`}),` 7.7.0 以降が必要です。`]}),`
`,n.jsx(r.p,{children:`7.7.x からアップグレードする場合は、次のインポートを置き換えてください。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>.js`}),` を
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>`}),` に置き換えます。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`@formatjs/intl-datetimeformat/calendar-data/<calendar>/<locale>.js`}),` を
`,n.jsx(r.code,{children:`@formatjs/intl-datetimeformat-calendar-<calendar>/locale-data/<locale>.js`}),` に置き換えます。`]}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`add-all-calendars.js`}),` は削除されました。必要なカレンダーパッケージをそれぞれインポートしてください。これらのパッケージは `,n.jsx(r.code,{children:`globalThis.Temporal`}),` をインストールしません。`]}),`
`,n.jsxs(r.p,{children:[`カスタムのプロバイダーも同じ登録 API を使用できます。`,n.jsx(r.code,{children:`__addCalendarData`}),` は
`,n.jsx(r.code,{children:`{calendar, dateFromTime}`}),` を受け取ります。コールバックはタイムゾーンで調整されたミリ秒を受け取り、
`,n.jsx(r.code,{children:`{era, year, month, day}`}),`（月は 0 始まり、日は 1 始まり、年は紀元内の年）を返します。
`,n.jsx(r.code,{children:`__addCalendarLocaleData`}),` は、そのカレンダーの CLDR 形式の名前とパターンを含む
`,n.jsx(r.code,{children:`{locale, calendar, data, formats}`}),` を受け取ります。カレンダーを選択できるようにするには、両方のレコードを読み込む必要があります。このプロバイダー API は FormatJS 独自の拡張です。`]}),`
`,n.jsx(r.p,{children:`演算モジュールは、ポニーフィルとして使用するための登録レコードもエクスポートしています。`}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token imports`,children:`hebrew`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat-calendar-hebrew'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__addCalendarData`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`hebrew`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Register base locale data with __addLocaleData and calendar-specific`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// locale records with __addCalendarLocaleData when using the ponyfill directly.`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`動的インポートと機能検出`,children:[`動的インポートと機能検出`,n.jsx(r.a,{className:`header-link`,href:`#動的インポートと機能検出`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Parallelize CLDR data loading`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` dataPolyfills `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-datetimeformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Promise`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`all`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`dataPolyfills`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`iana-タイムゾーンデータベースの追加`,children:[`IANA タイムゾーンデータベースの追加`,n.jsx(r.a,{className:`header-link`,href:`#iana-タイムゾーンデータベースの追加`,children:`#`})]}),`
`,n.jsx(r.p,{children:`タイムゾーンデータには IANA tzdb 2026f を使用しています。キューバは 2027 年 11 月 7 日まで UTC-04 のままです。このリリースでは、ブラジルの 1965 年と 1966 年の遷移も修正されています。`}),`
`,n.jsx(r.p,{children:`前処理済みの IANA タイムゾーンを 2 種類提供しています。`}),`
`,n.jsxs(r.h4,{id:`full-iana-データベースのすべてのタイムゾーンを含む`,children:[`Full: IANA データベースのすべてのタイムゾーンを含む`,n.jsx(r.a,{className:`header-link`,href:`#full-iana-データベースのすべてのタイムゾーンを含む`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`golden-iana-データベースからよく使われるタイムゾーンを抜粋したもの`,children:[`Golden: IANA データベースからよく使われるタイムゾーンを抜粋したもの`,n.jsx(r.a,{className:`header-link`,href:`#golden-iana-データベースからよく使われるタイムゾーンを抜粋したもの`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-golden-tz.js'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Jan 15, 2026, EST`}),` のようなラベルを得るには、日付のフィールドと `,n.jsx(r.code,{children:`timeZoneName`}),` を組み合わせて使用します。遷移を持つ名前付きゾーンを明示的に指定する場合は、対応するデータパックが必要です。利用できない名前やエイリアスを指定すると `,n.jsx(r.code,{children:`RangeError`}),` がスローされます。`]}),`
`,n.jsxs(r.h3,{id:`utc-オフセットのタイムゾーン`,children:[`UTC オフセットのタイムゾーン`,n.jsx(r.a,{className:`header-link`,href:`#utc-オフセットのタイムゾーン`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`timeZone`}),` オプションは、IANA の名前と分単位の精度の UTC オフセットを受け付けます。`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-createdatetimeformat`,children:`ECMA-402 §11.1.2`})]}),`
`,n.jsxs(r.h4,{id:`サポートされている形式`,children:[`サポートされている形式`,n.jsx(r.a,{className:`header-link`,href:`#サポートされている形式`,children:`#`})]}),`
`,n.jsx(r.p,{children:`次の UTC オフセットの形式がサポートされています。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH:MM`}),` - 例: `,n.jsx(r.code,{children:`"+01:00"`}),`、`,n.jsx(r.code,{children:`"-05:00"`}),`（推奨される形式）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HHMM`}),` - 例: `,n.jsx(r.code,{children:`"+0100"`}),`、`,n.jsx(r.code,{children:`"-0500"`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`±HH`}),` - 例: `,n.jsx(r.code,{children:`"+01"`}),`、`,n.jsx(r.code,{children:`"-05"`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions().timeZone`}),` はオフセットを `,n.jsx(r.code,{children:`±HH:MM`}),` に正規化します。秒を含むオフセットは `,n.jsx(r.code,{children:`RangeError`}),` をスローします。`]}),`
`,n.jsxs(r.h4,{id:`使用例`,children:[`使用例`,n.jsx(r.a,{className:`header-link`,href:`#使用例`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Using UTC offset timezone`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  year`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  month`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  day`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token console class-name`,children:`console`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`log`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2024-01-01T00:00:00Z'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Output: "01/01/2024, 01:00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Works with @date-fns/tz and other libraries`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` dtf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-GB'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'+01:00'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZoneName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'longOffset'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h4,{id:`互換性`,children:[`互換性`,n.jsx(r.a,{className:`header-link`,href:`#互換性`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`UTC オフセットと IANA の `,n.jsx(r.code,{children:`Etc/GMT±N`}),` ゾーンは、タイムゾーンデータを読み込まなくても機能します。`]}),`
`,n.jsxs(r.li,{children:[`React Native/Hermes 環境で `,n.jsx(r.code,{children:`@date-fns/tz`}),` などのライブラリと互換性があります`]}),`
`,n.jsx(r.li,{children:`Chrome および Node.js 22 以降のネイティブ実装と同じ動作に従います`}),`
`]}),`
`,n.jsxs(r.h3,{id:`デフォルトのタイムゾーン`,children:[`デフォルトのタイムゾーン`,n.jsx(r.a,{className:`header-link`,href:`#デフォルトのタイムゾーン`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ポリフィルは、ホストの Intl のタイムゾーンのプライマリ名を優先します。パックにホストのエイリアスしかない場合は、そのエイリアスを使用します。どちらも利用できない場合は
`,n.jsx(r.code,{children:`UTC`}),` を使用します。`]}),`
`,n.jsxs(r.p,{children:[`フォーマッターごとにゾーンを選択するには `,n.jsx(r.code,{children:`timeZone`}),` を渡します。オーバーライドを設定するには
`,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` を呼び出します。置き換え後のパックにオーバーライドで指定したゾーンが含まれていない場合、新しいフォーマッターは、そのゾーンが再び利用可能になるまでホストのゾーンまたは UTC を使用します。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`__setDefaultTimeZone`}),` は仕様に含まれていないため、呼び出す前、かつタイムゾーンデータを読み込んだ後に、その存在を確認するようにしてください。例を示します。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-datetimeformat/add-all-tz.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'__setDefaultTimeZone'`}),` `,n.jsx(r.span,{className:`token keyword`,children:`in`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`__setDefaultTimeZone`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'America/Los_Angeles'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`テスト`,children:[`テスト`,n.jsx(r.a,{className:`header-link`,href:`#テスト`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Bazel の `,n.jsx(r.code,{children:`:test262`}),` ターゲットは、上流のスイートをレビュー済みの失敗ベースラインに照らして実行します。ベースラインチェックが成功しても、すべてのテストに合格したことを意味するわけではありません。`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`適合性レポート`}),`をご覧ください。失敗ゼロを必須とするには `,n.jsx(r.code,{children:`bazel test //packages/intl-datetimeformat:test262-strict`}),` を実行します。`]}),`
`,n.jsxs(r.h2,{id:`オフセット形式のタイムゾーン`,children:[`オフセット形式のタイムゾーン`,n.jsx(r.a,{className:`header-link`,href:`#オフセット形式のタイムゾーン`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`timeZone`}),` オプションは、`,n.jsx(r.code,{children:`±HH`}),`、`,n.jsx(r.code,{children:`±HHMM`}),`、`,n.jsx(r.code,{children:`±HH:MM`}),` 形式のオフセットを受け付けます。秒や小数部の成分を含むオフセットは、明示的にゼロ秒を指定した場合も含め、
`,n.jsx(r.code,{children:`RangeError`}),` をスローします。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`und`}),` のロケールデータを読み込んでも、既存の英語のデータは保持されます。ルートのパターンは、登録の順序にかかわらず、言語固有のパターンとは別に保持されます。`]}),`
`,n.jsxs(r.h2,{id:`小数部を持つタイムスタンプ`,children:[`小数部を持つタイムスタンプ`,n.jsx(r.a,{className:`header-link`,href:`#小数部を持つタイムスタンプ`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`フォーマット時には、ミリ秒の小数部を持つタイムスタンプを、カレンダーへの変換の前に 0 方向へ切り捨てます。たとえば、`,n.jsx(r.code,{children:`-0.9`}),` は `,n.jsx(r.code,{children:`0`}),` と同じく Unix エポックとしてフォーマットされます。同じルールが範囲の両方のエンドポイントに適用されます。数値の引数には、標準の
`,n.jsx(r.code,{children:`ToNumber`}),` 変換が 1 回だけ適用されます。BigInt と Symbol の値は `,n.jsx(r.code,{children:`TypeError`}),` をスローします。
`,n.jsx(r.code,{children:`format()`}),` や `,n.jsx(r.code,{children:`formatToParts()`}),` で日付を省略した場合は、現在の時刻が使用されます。`]}),`
`,n.jsxs(r.p,{children:[`Temporal の Instant のフォーマットでは、初期化後にグローバルの `,n.jsx(r.code,{children:`Number`}),` や
`,n.jsx(r.code,{children:`Number.isSafeInteger`}),` が置き換えられた場合でも、ナノ秒の切り捨てが保持されます。`]}),`
`,n.jsxs(r.h2,{id:`組み込みメソッド`,children:[`組み込みメソッド`,n.jsx(r.a,{className:`header-link`,href:`#組み込みメソッド`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`DateTimeFormat のメソッドは `,n.jsx(r.code,{children:`new`}),` で構築できず、独自の
`,n.jsx(r.code,{children:`prototype`}),` プロパティを持ちません。コンストラクターの `,n.jsx(r.code,{children:`length`}),` は `,n.jsx(r.code,{children:`0`}),`、`,n.jsx(r.code,{children:`supportedLocalesOf.length`}),`
は `,n.jsx(r.code,{children:`1`}),` で、それぞれ必須の引数の数と一致します。`]}),`
`,n.jsxs(r.p,{children:[`厳密な ±8,640,000,000,000,000 ミリ秒の TimeClip の範囲外の日付は、どちらかの端点を 1 ミリ秒超える値も含めて `,n.jsx(r.code,{children:`RangeError`}),` をスローします。年の計算にはグレゴリオ暦の演算を使用するため、ローカルのタイムゾーンのオフセットによってネイティブの Date の範囲を超える場合でも、有効な端点はフォーマットされます。`]}),`
`,n.jsx(r.p,{children:`DateTimeFormat のメソッドは、日付の引数を型変換する前に、初期化されたレシーバーを必要とします。そのプロトタイプを継承しても、DateTimeFormat のインスタンスにはなりません。`}),`
`,n.jsxs(r.p,{children:[`解決されたオプションは、仕様で定められたプロパティの順序に従います。`,n.jsx(r.code,{children:`hour12`}),` は
`,n.jsx(r.code,{children:`hourCycle`}),` の後に、スタイルのプロパティはコンポーネントのプロパティの後に続きます。`]}),`
`,n.jsx(r.p,{children:`グレゴリオ暦の天文年の 0 年は、紀元前 1 年としてフォーマットされます。1 年から紀元後（AD）が始まります。`}),`
`,n.jsxs(r.p,{children:[`ゼロの UTC オフセットは `,n.jsx(r.code,{children:`+00:00`}),` に正規化されます。名前付きのタイムゾーンのマッチングでは、ASCII の大文字と小文字の違いのみが無視されます。ASCII 以外の紛らわしい文字は拒否されます。`]}),`
`,n.jsxs(r.p,{children:[`Stage 4 の Temporal のタイムゾーンの動作に従い、`,n.jsx(r.code,{children:`resolvedOptions().timeZone`}),` は名前付きの識別子を IANA の大文字小文字の表記で保持します。`,n.jsx(r.code,{children:`asia/calcutta`}),` は
`,n.jsx(r.code,{children:`Asia/Calcutta`}),` になり、`,n.jsx(r.code,{children:`Etc/GMT`}),` は `,n.jsx(r.code,{children:`Etc/GMT`}),` のままです。フォーマットには、リンク先のゾーンの遷移データとローカライズされた名前が使用されます。`,n.jsx(r.code,{children:`__setDefaultTimeZone`}),` も名前を保持します。
`,n.jsx(r.code,{children:`shouldPolyfill()`}),` は、`,n.jsx(r.code,{children:`Etc/UTC`}),` から `,n.jsx(r.code,{children:`UTC`}),` への正規化を含め、ネイティブのエイリアスの正規化を受け入れます。数値のオフセットと、呼び出し可能なロケール、範囲、パートのメソッドをチェックします。機能の検査で例外がスローされた場合も、ポリフィルが選択されます。この検出機能は、Temporal の入力や識別子の保持を含む、Temporal との統合の適合性を保証するものではありません。`]}),`
`,n.jsx(r.p,{children:`コンストラクターのオプションは、仕様で定められた順序で 1 回だけ読み取られます。デフォルトの日付フィールドは、呼び出し側のオプションに書き込むことなく内部レコードに適用されます。`}),`
`,n.jsx(r.p,{children:`「at time」の接続語を持たない従来のロケールパックでは、標準の日付/時刻の接続語が使用されます。`}),`
`,n.jsxs(r.p,{children:[`すべてのロケールで、オプションと Unicode 拡張を通じて、`,n.jsx(r.code,{children:`h11`}),`、`,n.jsx(r.code,{children:`h12`}),`、`,n.jsx(r.code,{children:`h23`}),`、`,n.jsx(r.code,{children:`h24`}),` の時間サイクルを明示的に指定できます。デフォルトは引き続きロケールの設定によって選択されます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`hour12`}),` オプションは、ロケールごとに別々に定められた 12 時間制または 24 時間制の設定を選択します。たとえば、英語では `,n.jsx(r.code,{children:`h12`}),` または `,n.jsx(r.code,{children:`h23`}),` を、日本語では `,n.jsx(r.code,{children:`h11`}),` または `,n.jsx(r.code,{children:`h23`}),` を使用します。`]}),`
`,n.jsx(r.p,{children:`DateTimeFormat は、ロケールの登録時にパースされたパターンのフィールドを再利用し、コンストラクターでのフォーマットのマッチング中も従来の RegExp の静的プロパティを保持します。`}),`
`,n.jsx(r.p,{children:`時間サイクルの設定は、時が要求された場合にのみマッチングに影響します。分/秒のみのフォーマットでは、要求されたフィールドが維持されます。`}),`
`,n.jsx(r.p,{children:`範囲のフォーマットでは、表示される精度でエンドポイントを比較し、共有されるロケールのフォールバックパターンをフォーマッターのインスタンス間で変更せずに保持します。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`dayPeriod`}),` オプションは、正午や「夕方に」のような可変の時間帯を含む、ローカライズされた CLDR の時間帯を使用します。名前は要求された幅に従います。`]}),`
`,n.jsx(r.p,{children:`AM/PM の前後の空白はロケールのデフォルトの CLDR パターンに従い、指定されている場合は狭いノーブレークスペースも含まれます。`}),`
`,n.jsxs(r.p,{children:[`ロケールデータは、英語に対する `,n.jsx(r.code,{children:`en-US`}),` のような、CLDR のデフォルトコンテンツのバリアントを登録します。地域のデータを読み込んでも、明示的に読み込まれた言語のデータは保持されます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatRangeToParts`}),` は、各パートに `,n.jsx(r.code,{children:`startRange`}),`、`,n.jsx(r.code,{children:`endRange`}),`、`,n.jsx(r.code,{children:`shared`}),` のいずれかのラベルを付けます。インターバルのパターンが利用できない場合、各エンドポイントはそれぞれのリテラルを保持し、区切り文字は共有されます。`]}),`
`,n.jsxs(r.p,{children:[`明示的に `,n.jsx(r.code,{children:`hourCycle: "h24"`}),` を指定すると、単一の日付と範囲のどちらでも、深夜 0 時は `,n.jsx(r.code,{children:`24`}),` としてフォーマットされます。深夜 0 時を `,n.jsx(r.code,{children:`00`}),` にするには `,n.jsx(r.code,{children:`h23`}),` を使用してください。`,n.jsx(r.code,{children:`hour12: false`}),` を指定すると `,n.jsx(r.code,{children:`h23`}),` が選択されます。`]}),`
`,n.jsx(r.p,{children:`範囲のフォーマットでは、表示されない AM/PM やフレキシブルな時間帯の境界は無視されます。表示されない夕方/夜の変化によって、同日内の 24 時間制の範囲で日付が繰り返されることはなくなりました。`}),`
`,n.jsxs(r.p,{children:[`範囲のフィールド幅は、選択されたロケールのインターバルパターンに従います。たとえば、
12 時間制のインターバルではゼロ埋めされていない時が使われることがありますが、`,n.jsx(r.code,{children:`format()`}),` と `,n.jsx(r.code,{children:`resolvedOptions()`}),`
では `,n.jsx(r.code,{children:`hour: '2-digit'`}),` が維持されます。日付と時刻のスタイルを組み合わせた場合、ロケールデータに一致するパターンがあれば、同日内の時刻のインターバルでは日付が共有されます。`]}),`
`,n.jsxs(r.h2,{id:`ベンチマーク`,children:[`ベンチマーク`,n.jsx(r.a,{className:`header-link`,href:`#ベンチマーク`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`リポジトリで `,n.jsx(r.code,{children:`bazel run //packages/intl-datetimeformat:benchmark`}),` を実行します。このベンチマークでは、固定の UTC の入力を使用し、`,n.jsx(r.code,{children:`format`}),`、
`,n.jsx(r.code,{children:`formatRange`}),`、`,n.jsx(r.code,{children:`formatRangeToParts`}),` についてネイティブの実装と比較します。範囲には、同日、日付をまたぐもの、折りたたまれるものが含まれます。計測対象の各タスクでは 16 回の呼び出しをまとめて行います。構築とロケールデータの登録は計測から除外されています。`]}),`
`,n.jsxs(r.h2,{id:`計測されたパフォーマンス`,children:[`計測されたパフォーマンス`,n.jsx(r.a,{className:`header-link`,href:`#計測されたパフォーマンス`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-とネイティブ-javascript`,children:[`TypeScript とネイティブ JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-とネイティブ-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`2026-10-31 に Apple M4 Max、macOS arm64、Node 24.14.0 / ICU 78.2 で計測。ソースは `,n.jsx(r.code,{children:`56d15e997`}),`。ウォームアップ済みの 7 ラウンドの中央値です。`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS フルヘルパー ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ネイティブ JS ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（日付）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`849,803`}),n.jsx(r.td,{style:{textAlign:`right`},children:`772,347`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,578,151`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`822,550`}),n.jsx(r.td,{style:{textAlign:`right`},children:`727,054`}),n.jsx(r.td,{style:{textAlign:`right`},children:`996,306`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`306,935`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,979`}),n.jsx(r.td,{style:{textAlign:`right`},children:`90,907`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`296,790`}),n.jsx(r.td,{style:{textAlign:`right`},children:`286,306`}),n.jsx(r.td,{style:{textAlign:`right`},children:`81,258`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（日付と時刻）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`600,028`}),n.jsx(r.td,{style:{textAlign:`right`},children:`507,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,761,259`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（秒の小数部）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`673,757`}),n.jsx(r.td,{style:{textAlign:`right`},children:`586,938`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,965,520`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（タイムゾーン名）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`448,480`}),n.jsx(r.td,{style:{textAlign:`right`},children:`394,450`}),n.jsx(r.td,{style:{textAlign:`right`},children:`990,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,837`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,085`}),n.jsx(r.td,{style:{textAlign:`right`},children:`43,700`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS はホストの Intl ヘルパーを使用し、TS フルヘルパーは FormatJS のすべての Intl API をインストールします。モジュールの読み込みとデータの登録は除外されています。構築の行には
`,n.jsx(r.code,{children:`resolvedOptions()`}),` が含まれます。これらはデスクトップでのマイクロベンチマークであり、ネイティブのロケールデータは異なる場合があります。† はノイズの大きい行（ラウンドの最大/最小 > 1.5）を示します。`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`ワークロード、コマンド、生の結果`}),`をご覧ください。`]}),`
`,n.jsxs(r.h3,{id:`rust-コア`,children:[`Rust コア`,n.jsx(r.a,{className:`header-link`,href:`#rust-コア`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Rust コアの操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/call`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust コア ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（日付）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.151`}),n.jsx(r.td,{style:{textAlign:`right`},children:`868,526`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.153`}),n.jsx(r.td,{style:{textAlign:`right`},children:`867,064`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.349`}),n.jsx(r.td,{style:{textAlign:`right`},children:`298,607`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.245`}),n.jsx(r.td,{style:{textAlign:`right`},children:`308,131`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（日付と時刻）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.283`}),n.jsx(r.td,{style:{textAlign:`right`},children:`438,087`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（秒の小数部）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.978`}),n.jsx(r.td,{style:{textAlign:`right`},children:`505,553`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（タイムゾーン名）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2.599`}),n.jsx(r.td,{style:{textAlign:`right`},children:`384,765`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`44.814`}),n.jsx(r.td,{style:{textAlign:`right`},children:`22,314`})]})]})]}),`
`,n.jsxs(r.p,{children:[`同じマシンとソースリビジョン、最適化された Rust ビルド、ウォームアップ済みの 7 ラウンドで計測。
Rust コアの計測値には Hermes/JSI と JS の境界での処理は含まれず、入力は事前に用意した
Rust の文字列/UTF-16 です。データや API 境界の違いがあるため、TS/ネイティブ JS に対して直接的な高速化を主張することはできません。† はラウンドの最大/最小 > 1.5 を示します。
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`ワークロードの詳細と生の結果`}),`。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};