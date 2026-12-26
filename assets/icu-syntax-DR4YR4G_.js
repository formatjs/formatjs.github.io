import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,IcuEditor:o}=r;return i||a(`Admonition`,!0),o||a(`IcuEditor`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`テキストを翻訳するには、各言語に固有の綴りや文法、活用の微妙な違いを翻訳者が表現できる仕組みが必要です。FormatJS では、Java や PHP でも使われている `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message 構文`}),`を採用しています。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` ライブラリは、メッセージと入力データを受け取り、適切にフォーマットされた文字列を生成します。この機能は、FormatJS が提供するすべての連携機能に含まれています。`]}),`
`,n.jsx(r.p,{children:`以下では ICU Message 構文を説明し、FormatJS ライブラリが提供する機能の使い方を紹介します。`}),`
`,n.jsxs(r.h2,{id:`基本原則`,children:[`基本原則`,n.jsx(r.a,{className:`header-link`,href:`#基本原則`,children:`#`})]}),`
`,n.jsx(r.p,{children:`メッセージの最も単純な変換は、文字列リテラルをそのまま使うことです。`}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello everyone
`})})}),`
`,n.jsxs(r.p,{children:[`それ以外の変換はすべて「引数」と呼ばれる置換要素を使って行います。引数は波括弧（`,n.jsx(r.code,{children:`{`}),` と `,n.jsx(r.code,{children:`}`}),`）で囲み、入力データ内の値を参照します。`]}),`
`,n.jsxs(r.h2,{id:`単純な引数`,children:[`単純な引数`,n.jsx(r.a,{className:`header-link`,href:`#単純な引数`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key}`}),` という引数を使うと、メッセージに値を挿入できます。入力データからキーを検索し、対応する値を文字列に埋め込みます。`]}),`
`,n.jsx(o,{defaultMessage:`Hello {who}`,defaultValues:`{"who": "Minh"}`}),`
`,n.jsxs(r.h2,{id:`フォーマット付きの引数`,children:[`フォーマット付きの引数`,n.jsx(r.a,{className:`header-link`,href:`#フォーマット付きの引数`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`値の型に応じてフォーマットすることもできます。その場合は `,n.jsx(r.code,{children:`{key, type, format}`}),` という引数を使います。`]}),`
`,n.jsx(r.p,{children:`引数は次の要素で構成されます。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`key`}),` は入力データ内のどこからデータを取得するかを指定します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`type`}),` は省略可能で、値の解釈方法を指定します（後述）。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`format`}),` は省略可能で、その型のデータの表示方法をさらに詳しく指定します。`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsxs(r.h3,{id:`number-型`,children:[n.jsx(r.code,{children:`number`}),` 型`,n.jsx(r.a,{className:`header-link`,href:`#number-型`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ロケールに応じて数値をフォーマットする型です。引数の省略可能な `,n.jsx(r.code,{children:`format`}),` 要素には次の値を指定できます。`]}),`
`,n.jsx(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,n.jsx(o,{defaultMessage:`Almost {pctBlack, number, ::percent} of them are black.`,defaultValues:`{"pctBlack": 0.33}`}),`
`,n.jsxs(r.p,{children:[`内部では Intl.NumberFormat API を使います。`,n.jsx(r.code,{children:`format`}),` 要素にはカスタム値を定義でき、その値は Intl.NumberFormat コンストラクターに渡されます。`]}),`
`,n.jsx(r.p,{children:`数値のフォーマット方法をメッセージに埋め込むと、翻訳者が文脈をつかみやすくなることがあります。同じ構文で ICU 数値スケルトンも使えます。`}),`
`,n.jsxs(r.p,{children:[`単位の場合、`,n.jsx(r.code,{children:`unit/fluid-ounce`}),` と `,n.jsx(r.code,{children:`unit/kilometer-per-hour`}),` では単位識別子を省略せずに使います。一方、従来の `,n.jsx(r.code,{children:`measure-unit/volume-fluid-ounce`}),` という表記には種類を示す接頭辞が付きます。`]}),`
`,n.jsx(o,{defaultMessage:`The price of this bagel is {num, number, ::sign-always compact-short currency/GBP}`,defaultValues:`{"num": 10}`}),`
`,n.jsxs(r.p,{children:[`詳しくは`,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`こちら`}),`をご覧ください。`]}),`
`,n.jsxs(r.p,{children:[`小数部の精度を細かく制御するには、表示する小数点以下の桁数を指定する記号 `,n.jsx(r.code,{children:`#`}),` と `,n.jsx(r.code,{children:`0`}),` を使います。`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123.456789}`}),`
`,n.jsxs(r.p,{children:[`次の例のように、`,n.jsx(r.code,{children:`#`}),` 記号では小数部の末尾のゼロは表示されません。`]}),`
`,n.jsx(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123}`}),`
`,n.jsxs(r.p,{children:[`末尾のゼロを表示するには `,n.jsx(r.code,{children:`0`}),` 記号を使います。`]}),`
`,n.jsx(o,{defaultMessage:`The very precise number is {num, number, ::.00}`,defaultValues:`{"num": 123.4}`}),`
`,n.jsxs(r.p,{children:[`詳しくは`,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#fraction-precision`,children:`小数部の精度`}),`を参照してください。`]}),`
`,n.jsxs(r.h3,{id:`date-型`,children:[n.jsx(r.code,{children:`date`}),` 型`,n.jsx(r.a,{className:`header-link`,href:`#date-型`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ロケールに応じて日付をフォーマットする型です。引数の省略可能なフォーマット要素には次の値を指定できます。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` は日付をできるだけ短く表示します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` は月名を略称で表示します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` は月名を省略せずに表示します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` は日付を最も詳しく表示します。`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Sale begins {start, date, medium}`,defaultValues:`{"start": 1705024329653}`}),`
`,n.jsxs(r.p,{children:[`内部では `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` API を使います。フォーマット要素にはカスタム値を定義でき、その値は `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` コンストラクターに渡されます。`]}),`
`,n.jsxs(r.h3,{id:`time-型`,children:[n.jsx(r.code,{children:`time`}),` 型`,n.jsx(r.a,{className:`header-link`,href:`#time-型`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ロケールに応じて時刻をフォーマットする型です。引数の省略可能なフォーマット要素には次の値を指定できます。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`short`}),` は時と分を表示します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`medium`}),` は時、分、秒を表示します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`long`}),` は時、分、秒、タイムゾーンを表示します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`full`}),` は long と同じです。`]}),`
`]}),`
`,n.jsx(o,{defaultMessage:`Coupon expires at {expire, time, short}`,defaultValues:`{"expire": 1662684029921}`}),`
`,n.jsxs(r.p,{children:[`内部では `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` API を使います。フォーマット要素にはカスタム値を定義でき、その値は `,n.jsx(r.code,{children:`Intl.DateTimeFormat`}),` コンストラクターに渡されます。`]}),`
`,n.jsxs(r.h3,{id:`対応する日時スケルトン`,children:[`対応する日時スケルトン`,n.jsx(r.a,{className:`header-link`,href:`#対応する日時スケルトン`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`number`}),` 型と同様に、ICU 日時スケルトンにも対応しています。ICU は日時のフォーマットをカスタマイズするための`,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table`,children:`多彩なパターン`}),`を提供しています。ただし、ECMA402 の Intl API ですべてのパターンが使えるわけではありません。そのため、対応しているのは次のパターンのみです。`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`記号`}),n.jsx(r.th,{children:`意味`}),n.jsx(r.th,{children:`注記`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`紀元の表記`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`年`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`月`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`月の単独形`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`日`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`曜日`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`ローカルの曜日`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` には未対応`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`ローカルの曜日の単独形`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` には未対応`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`午前・午後の表記`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`時 [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`時 [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`時 [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`時 [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`分`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`秒`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`タイムゾーン`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.h3,{id:`select-形式`,children:[n.jsx(r.code,{children:`{select}`}),` 形式`,n.jsx(r.a,{className:`header-link`,href:`#select-形式`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, select, matches}`}),` は、値を複数の選択肢と照合して出力を選ぶために使います（一部のプログラミング言語の `,n.jsx(r.code,{children:`switch`}),` 文に似ています）。入力データから `,n.jsx(r.code,{children:`key`}),` を検索し、対応する値を `,n.jsx(r.code,{children:`matches`}),` の各選択肢と照合して、一致した選択肢の `,n.jsx(r.code,{children:`output`}),` を返します。引数 `,n.jsx(r.code,{children:`key`}),` は `,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr31/#Pattern_Syntax`,children:`Unicode Pattern_Syntax`}),` に従う必要があります。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`matches`}),` は、`,n.jsx(r.code,{children:`match {output}`}),` という形式のケースをスペースで区切って並べたリストです（各ケースは一部のプログラミング言語の switch 文にある `,n.jsx(r.code,{children:`case`}),` 文に似ています）。`,n.jsx(r.code,{children:`match`}),` はリテラル値です。`,n.jsx(r.code,{children:`key`}),` の値と一致すると、対応する `,n.jsx(r.code,{children:`output`}),` が使われます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`output`}),` 自体がメッセージなので、文字列リテラルにすることも、さらに引数をネストすることもできます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` は他のどのケースにも一致しない場合に使う特別なケースです（一部のプログラミング言語の switch 文にある `,n.jsx(r.code,{children:`default`}),` ケースに似ています）。照合パターンでは `,n.jsx(r.code,{children:`other`}),` は変数参照ではなく予約語として扱われます。そのため、入力データに `,n.jsx(r.code,{children:`other`}),` というフィールドがあっても、常にフォールバックとして機能します。`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` は `,n.jsx(r.code,{children:`icu4j`}),` の実装に合わせて必須としています。`,n.jsx(r.code,{children:`select`}),` を `,n.jsx(r.code,{children:`other`}),`
なしで使うとエラーが発生します。`]})}),`
`,n.jsx(o,{defaultMessage:`{gender, select,
  male {He will respond shortly.}
  female {She will respond shortly.}
  other {They will respond shortly.}
}`,defaultValues:`{"gender": "male"}`}),`
`,n.jsx(r.p,{children:`引数をネストした例を示します。`}),`
`,n.jsx(o,{defaultMessage:`{isTaxed, select,
  yes {An additional {tax, number, percent} tax will be collected.}
  other {No taxes apply.}
}`,defaultValues:`{"isTaxed": "yes", "tax": 0.4}`}),`
`,n.jsxs(r.h3,{id:`plural-形式`,children:[n.jsx(r.code,{children:`{plural}`}),` 形式`,n.jsx(r.a,{className:`header-link`,href:`#plural-形式`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, plural, matches}`}),` は、現在のロケールの複数形ルールに基づいて出力を選ぶために使います。値が数値であることを前提とし、その値を複数形カテゴリに対応付ける点を除けば、前述の `,n.jsx(r.code,{children:`{select}`}),` 形式とよく似ています。`]}),`
`,n.jsx(r.p,{children:`照合に使うのはリテラル値で、次の複数形カテゴリのいずれかと照合します。すべての言語がすべての複数形カテゴリを使うわけではありません。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: アラビア語やラトビア語など、個数がゼロの場合に専用の文法形式を持つ言語で使います。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: 個数が 1 つ（単数）の場合に専用の文法形式を持つ言語で使います。多くの言語で使われる複数形カテゴリですが、すべての言語で使われるわけではありません（中国語や日本語など、アジアで広く使われている言語の多くでは使いません）。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: アラビア語やウェールズ語など、個数が 2 つ（双数）の場合に専用の文法形式を持つ言語で使います。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: 個数が少ない場合（少数）に専用の文法形式を持つ言語で使います。2～4 個の場合に使う言語も、3～10 個の場合に使う言語もあれば、さらに複雑なルールを持つ言語もあります。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: アラビア語、ポーランド語、ロシア語など、個数が多い場合に専用の文法形式を持つ言語で使います。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: 値が他のどの複数形カテゴリにも一致しない場合に使います。英語のように「単数」と「複数」の 2 つだけを区別する言語では、これが「複数」に当たります。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: 現在のロケールの複数形カテゴリにかかわらず、特定の値と照合するために使います。`]}),`
`]}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`=1`}),` を `,n.jsx(r.code,{children:`one`}),` の代わりに使わないでください。`,n.jsx(r.code,{children:`one`}),` は必ずしも `,n.jsx(r.code,{children:`1`}),`
を意味するわけではなく、`,n.jsx(r.code,{children:`singular`}),` を表すため、ロケールによっては数値の `,n.jsx(r.code,{children:`1`}),`
以外にも一致します。末尾が `,n.jsx(r.code,{children:`1`}),` の数（1、11、111 など）をすべて `,n.jsx(r.code,{children:`singular`}),`
と見なすロケールもあります。`]})}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` は `,n.jsx(r.code,{children:`icu4j`}),` の実装に合わせて必須としています。`,n.jsx(r.code,{children:`plural`}),` を `,n.jsx(r.code,{children:`other`}),`
なしで使うとエラーが発生します。`]})}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  one {Cart: {itemCount, number} item}
  other {Cart: {itemCount, number} items}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have {itemCount, number} item.}
  other {You have {itemCount, number} items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.p,{children:[`一致したケースの `,n.jsx(r.code,{children:`output`}),` では、特殊トークン `,n.jsx(r.code,{children:`#`}),` を数値のプレースホルダーとして使えます。数値は `,n.jsx(r.code,{children:`{key, number}`}),` と同じようにフォーマットされます。この書き方を推奨します。`]}),`
`,n.jsx(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have # item.}
  other {You have # items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,n.jsxs(r.h3,{id:`selectordinal-形式`,children:[n.jsx(r.code,{children:`{selectordinal}`}),` 形式`,n.jsx(r.a,{className:`header-link`,href:`#selectordinal-形式`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{key, selectordinal, matches}`}),` は、現在のロケールの序数の複数形ルール（1st、2nd、3rd など）に基づいて出力を選ぶために使います。値を序数の複数形カテゴリに対応付ける点を除けば、前述の {plural} 形式とよく似ています。`]}),`
`,n.jsx(r.p,{children:`照合に使うのはリテラル値で、次の複数形カテゴリのいずれかと照合します。すべての言語がすべての複数形カテゴリを使うわけではありません。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`zero`}),`: アラビア語やラトビア語など、個数がゼロの場合に専用の文法形式を持つ言語で使います。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`one`}),`: 個数が 1 つの場合に専用の文法形式を持つ言語で使います。多くの言語で使われる複数形カテゴリですが、すべての言語で使われるわけではありません（中国語や日本語など、アジアで広く使われている言語の多くでは使いません）。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`two`}),`: アラビア語やウェールズ語など、個数が 2 つの場合に専用の文法形式を持つ言語で使います。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`few`}),`: 個数が少ない場合に専用の文法形式を持つ言語で使います。2～4 個の場合に使う言語も、3～10 個の場合に使う言語もあれば、さらに複雑なルールを持つ言語もあります。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`many`}),`: アラビア語、ポーランド語、ロシア語など、個数が多い場合に専用の文法形式を持つ言語で使います。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`other`}),`: 値が他のどの複数形カテゴリにも一致しない場合に使います。英語のように「単数」と「複数」の 2 つだけを区別する言語では、これが「複数」に当たります。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`=value`}),`: 現在のロケールの複数形カテゴリにかかわらず、特定の値と照合するために使います。`]}),`
`]}),`
`,n.jsx(i,{type:`danger`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`other`}),` は `,n.jsx(r.code,{children:`icu4j`}),` の実装に合わせて必須としています。`,n.jsx(r.code,{children:`selectordinal`}),` を
`,n.jsx(r.code,{children:`other`}),` なしで使うとエラーが発生します。`]})}),`
`,n.jsxs(r.p,{children:[`一致したケースの `,n.jsx(r.code,{children:`output`}),` では、特殊トークン `,n.jsx(r.code,{children:`#`}),` を数値のプレースホルダーとして使えます。数値は `,n.jsx(r.code,{children:`{key, number}`}),` と同じようにフォーマットされます。`]}),`
`,n.jsx(o,{defaultMessage:`It's my cat's {year, selectordinal,
  one {#st}
  two {#nd}
  few {#rd}
  other {#th}
} birthday!`,defaultValues:`{"year": 2}`}),`
`,n.jsxs(r.h2,{id:`リッチテキストのフォーマット`,children:[`リッチテキストのフォーマット`,n.jsx(r.a,{className:`header-link`,href:`#リッチテキストのフォーマット`,children:`#`})]}),`
`,n.jsx(r.p,{children:`タグを使ってメッセージにリッチテキストの書式を埋め込むこともできます。開発者は文を細切れにせず、できるだけ多くのテキストをまとめて埋め込めます。`}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`注意: これは XML/HTML タグではありません`})}),`
`,n.jsxs(r.h3,{id:`メッセージの形式`,children:[`メッセージの形式`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの形式`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis>
`}),n.jsx(r.span,{className:`code-line`,children:`with <link>{pct, number, ::percent} discount</link>
`})]})}),`
`,n.jsxs(r.h3,{id:`javascript-での使い方`,children:[`JavaScript での使い方`,n.jsx(r.a,{className:`header-link`,href:`#javascript-での使い方`,children:`#`})]}),`
`,n.jsx(r.p,{children:`各タグのレンダリング方法を指定するハンドラー関数を用意する必要があります。`}),`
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
`,n.jsxs(r.h3,{id:`react-の例`,children:[`React の例`,n.jsx(r.a,{className:`header-link`,href:`#react-の例`,children:`#`})]}),`
`,n.jsx(r.p,{children:`React アプリケーションでは、ハンドラー関数から React 要素を返せます。`}),`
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
`,n.jsxs(i,{type:`info`,title:`動作のカスタマイズ`,children:[n.jsxs(r.p,{children:[`リッチテキストのフォーマットには、タグを処理するハンドラー関数が必要です。タグ名（`,n.jsx(r.code,{children:`boldThis`}),` や `,n.jsx(r.code,{children:`link`}),` など）は自由に決められます。メッセージ内でタグを定義し、対応するハンドラー関数を `,n.jsx(r.code,{children:`values`}),` オブジェクトに指定します。`]}),n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/intl#defaultrichtextelements`,children:`defaultRichTextElements`}),` を `,n.jsx(r.code,{children:`IntlProvider`}),` で設定すると、デフォルトのハンドラーをグローバルに指定でき、メッセージごとに渡す必要がなくなります。`]})]}),`
`,n.jsxs(r.h2,{id:`引用とエスケープ`,children:[`引用とエスケープ`,n.jsx(r.a,{className:`header-link`,href:`#引用とエスケープ`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages/#quotingescaping`,children:`ICU の引用とエスケープの動作`}),`にならい、メッセージのテキスト部分で ASCII アポストロフィ `,n.jsx(r.code,{children:`'`}),`（U+0027）を使って構文上特別な意味を持つ文字をエスケープできます。`]}),`
`,n.jsx(o,{defaultMessage:`This is not an interpolation: '{word}`}),`
`,n.jsx(o,{defaultMessage:`These are not interpolations: '{word1} {word2}'`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>`}),`
`,n.jsx(o,{defaultMessage:`'<notATag>hello</notATag>'`}),`
`,n.jsxs(r.p,{children:[`ASCII アポストロフィを 2 つ続けると、ASCII アポストロフィ 1 つを表します。これは `,n.jsx(r.code,{children:`%%`}),` が `,n.jsx(r.code,{children:`printf`}),` で 1 つの `,n.jsx(r.code,{children:`%`}),` を表すのと同様です。ただし、人が読む文字列には曲線形のアポストロフィ `,n.jsx(r.code,{children:`’`}),`（U+2019）を使い、ASCII アポストロフィ `,n.jsx(r.code,{children:`'`}),`（U+0027）は ICU メッセージ構文でのみ使うことを推奨します。`]}),`
`,n.jsx(o,{defaultMessage:`This '{isn''t}' obvious.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};