import{n as e,t}from"./index-B_1AdvS_.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,IcuEditor:o}=r;return i||a(`Admonition`,!0),o||a(`IcuEditor`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`如果你要翻译文本，就需要一种方式，让译者能够表达每种语言在拼写、语法和词形变化方面固有的细微差别。我们使用 `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 消息语法`}),`，Java 和 PHP 也使用这种语法。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/intl-messageformat`,children:(0,n.jsx)(r.code,{children:`intl-messageformat`})}),` 库接收消息和输入数据，并生成格式恰当的字符串。我们提供的所有集成都包含此功能。`]}),`
`,(0,n.jsx)(r.p,{children:`以下各节介绍 ICU 消息语法，并展示如何使用 FormatJS 库提供的这些功能：`}),`
`,(0,n.jsxs)(r.h2,{id:`基本原则`,children:[`基本原则`,(0,n.jsx)(r.a,{className:`header-link`,href:`#基本原则`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`最简单的消息转换就是字面量字符串。`}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`Hello everyone
`})})}),`
`,(0,n.jsxs)(r.p,{children:[`其他所有转换都通过称为“参数”（argument）的替换来完成。参数用花括号（`,(0,n.jsx)(r.code,{children:`{`}),` 和 `,(0,n.jsx)(r.code,{children:`}`}),`）括起来，引用输入数据中的某个值。`]}),`
`,(0,n.jsxs)(r.h2,{id:`简单参数`,children:[`简单参数`,(0,n.jsx)(r.a,{className:`header-link`,href:`#简单参数`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`你可以使用 `,(0,n.jsx)(r.code,{children:`{key}`}),` 参数将某个值放入消息中。系统会在输入数据中查找该 key，并将其值插入到字符串中。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`Hello {who}`,defaultValues:`{"who": "Minh"}`}),`
`,(0,n.jsxs)(r.h2,{id:`格式化参数`,children:[`格式化参数`,(0,n.jsx)(r.a,{className:`header-link`,href:`#格式化参数`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`值也可以根据其类型进行格式化。为此，你可以使用 `,(0,n.jsx)(r.code,{children:`{key, type, format}`}),` 参数。`]}),`
`,(0,n.jsx)(r.p,{children:`该参数的各个元素为：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`key`}),` 指定在输入数据中的哪个位置查找数据`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`type`}),` 是可选的，表示如何解释该值（见下文）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`format`}),` 是可选的，用于进一步细化该类型数据的显示方式`]}),`
`]}),`
`,(0,n.jsx)(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,(0,n.jsxs)(r.h3,{id:`number-类型`,children:[(0,n.jsx)(r.code,{children:`number`}),` 类型`,(0,n.jsx)(r.a,{className:`header-link`,href:`#number-类型`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`此类型用于以对区域设置敏感的方式格式化数字。对于参数中可选的 `,(0,n.jsx)(r.code,{children:`format`}),` 元素，它支持以下值：`]}),`
`,(0,n.jsx)(o,{defaultMessage:`I have {numCats, number} cats.`,defaultValues:`{"numCats": 3}`}),`
`,(0,n.jsx)(o,{defaultMessage:`Almost {pctBlack, number, ::percent} of them are black.`,defaultValues:`{"pctBlack": 0.33}`}),`
`,(0,n.jsxs)(r.p,{children:[`它在内部使用 Intl.NumberFormat API。你可以为 `,(0,n.jsx)(r.code,{children:`format`}),` 元素定义自定义值，这些值会传给 Intl.NumberFormat 构造函数。`]}),`
`,(0,n.jsx)(r.p,{children:`有时，将数字的格式化方式直接写在消息中，能为译者提供很好的上下文。我们也使用同样的语法支持 ICU 数字骨架：`}),`
`,(0,n.jsxs)(r.p,{children:[`对于单位，`,(0,n.jsx)(r.code,{children:`unit/fluid-ounce`}),` 和 `,(0,n.jsx)(r.code,{children:`unit/kilometer-per-hour`}),` 保留完整的单位标识符。旧式的 `,(0,n.jsx)(r.code,{children:`measure-unit/volume-fluid-ounce`}),` 写法则包含类型前缀。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The price of this bagel is {num, number, ::sign-always compact-short currency/GBP}`,defaultValues:`{"num": 10}`}),`
`,(0,n.jsxs)(r.p,{children:[`你可以在`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`这里`}),`了解更多相关信息。`]}),`
`,(0,n.jsxs)(r.p,{children:[`如需精细控制小数精度，可以使用小数精度（Fraction Precision）符号 `,(0,n.jsx)(r.code,{children:`#`}),` 和 `,(0,n.jsx)(r.code,{children:`0`}),`，它们用于指定要显示的小数位数：`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123.456789}`}),`
`,(0,n.jsxs)(r.p,{children:[`请注意，`,(0,n.jsx)(r.code,{children:`#`}),` 符号不会显示末尾的零，如下例所示：`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The duration is {num, number, ::.##} seconds`,defaultValues:`{"num": 123}`}),`
`,(0,n.jsxs)(r.p,{children:[`如需显示末尾的零，请使用 `,(0,n.jsx)(r.code,{children:`0`}),` 符号：`]}),`
`,(0,n.jsx)(o,{defaultMessage:`The very precise number is {num, number, ::.00}`,defaultValues:`{"num": 123.4}`}),`
`,(0,n.jsxs)(r.p,{children:[`更多详情请参阅`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#fraction-precision`,children:`小数精度`}),`。`]}),`
`,(0,n.jsxs)(r.h3,{id:`date-类型`,children:[(0,n.jsx)(r.code,{children:`date`}),` 类型`,(0,n.jsx)(r.a,{className:`header-link`,href:`#date-类型`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`此类型用于以对区域设置敏感的方式格式化日期。对于参数中可选的 format 元素，它支持以下值：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`short`}),` 用于以最简短的方式格式化日期`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`medium`}),` 用于格式化日期，月份使用简短的文本表示`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`long`}),` 用于格式化日期，月份使用完整的文本表示`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`full`}),` 用于以最详细的方式格式化日期`]}),`
`]}),`
`,(0,n.jsx)(o,{defaultMessage:`Sale begins {start, date, medium}`,defaultValues:`{"start": 1705024329653}`}),`
`,(0,n.jsxs)(r.p,{children:[`它在内部使用 `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` API。你可以为 format 元素定义自定义值，这些值会传给 `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` 构造函数。`]}),`
`,(0,n.jsxs)(r.h3,{id:`time-类型`,children:[(0,n.jsx)(r.code,{children:`time`}),` 类型`,(0,n.jsx)(r.a,{className:`header-link`,href:`#time-类型`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`此类型用于以对区域设置敏感的方式格式化时间。对于参数中可选的 format 元素，它支持以下值：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`short`}),` 用于格式化包含小时和分钟的时间`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`medium`}),` 用于格式化包含小时、分钟和秒的时间`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`long`}),` 用于格式化包含小时、分钟、秒和时区的时间`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`full`}),` 与 long 相同`]}),`
`]}),`
`,(0,n.jsx)(o,{defaultMessage:`Coupon expires at {expire, time, short}`,defaultValues:`{"expire": 1662684029921}`}),`
`,(0,n.jsxs)(r.p,{children:[`它在内部使用 `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` API。你可以为 format 元素定义自定义值，这些值会传给 `,(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` 构造函数。`]}),`
`,(0,n.jsxs)(r.h3,{id:`支持的日期时间骨架`,children:[`支持的日期时间骨架`,(0,n.jsx)(r.a,{className:`header-link`,href:`#支持的日期时间骨架`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`与 `,(0,n.jsx)(r.code,{children:`number`}),` 类型类似，我们也支持 ICU 日期时间骨架。ICU 提供了`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/datetime/#date-field-symbol-table`,children:`大量模式`}),`用于自定义日期时间格式。但是，并非所有模式都能通过 ECMA402 的 Intl API 使用。因此，我们只支持以下模式`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`符号`}),(0,n.jsx)(r.th,{children:`含义`}),(0,n.jsx)(r.th,{children:`备注`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`纪元标识`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`年`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`年中的月份`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`年中的独立月份`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`月中的日`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`星期几`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`本地星期几`}),(0,n.jsxs)(r.td,{children:[`不支持 `,(0,n.jsx)(r.code,{children:`e..eee`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`独立的本地星期几`}),(0,n.jsxs)(r.td,{children:[`不支持 `,(0,n.jsx)(r.code,{children:`c..ccc`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`上午/下午标记`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`小时 [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`小时 [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`小时 [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`小时 [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`分钟`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`秒`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`时区`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsxs)(r.h3,{id:`select-格式`,children:[(0,n.jsx)(r.code,{children:`{select}`}),` 格式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#select-格式`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{key, select, matches}`}),` 用于将某个值与多个选项之一进行匹配，从而选择输出内容。（它类似于某些编程语言中的 `,(0,n.jsx)(r.code,{children:`switch`}),` 语句。）系统会在输入数据中查找 `,(0,n.jsx)(r.code,{children:`key`}),`，将对应的值与 `,(0,n.jsx)(r.code,{children:`matches`}),` 中的某一项进行匹配，并返回对应的 `,(0,n.jsx)(r.code,{children:`output`}),`。`,(0,n.jsx)(r.code,{children:`key`}),` 参数必须遵循 `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr31/#Pattern_Syntax`,children:`Unicode Pattern_Syntax`}),`。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`matches`}),` 是由空格分隔的各个匹配分支组成的列表，每个匹配分支的格式为 `,(0,n.jsx)(r.code,{children:`match {output}`}),`。（匹配分支类似于某些编程语言中 switch 的 `,(0,n.jsx)(r.code,{children:`case`}),` 语句。）`,(0,n.jsx)(r.code,{children:`match`}),` 是一个字面量值。如果它与 `,(0,n.jsx)(r.code,{children:`key`}),` 的值相同，就会使用对应的 `,(0,n.jsx)(r.code,{children:`output`}),`。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`output`}),` 本身也是一条消息，因此它可以是字面量字符串，也可以在其中嵌套更多参数。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`other`}),` 匹配分支比较特殊，会在没有其他分支匹配时使用。（这类似于某些编程语言中 switch 的 `,(0,n.jsx)(r.code,{children:`default`}),` 分支。）请注意，`,(0,n.jsx)(r.code,{children:`other`}),` 在匹配模式中被视为保留关键字，而不是变量查找，因此即使你的输入数据中包含名为 `,(0,n.jsx)(r.code,{children:`other`}),` 的字段，它也始终会作为回退分支。`]}),`
`,(0,n.jsx)(i,{type:`danger`,children:(0,n.jsxs)(r.p,{children:[`根据 `,(0,n.jsx)(r.code,{children:`icu4j`}),` 的实现，`,(0,n.jsx)(r.code,{children:`other`}),` 是必需的。如果使用 `,(0,n.jsx)(r.code,{children:`select`}),` 时没有
`,(0,n.jsx)(r.code,{children:`other`}),`，我们会抛出错误。`]})}),`
`,(0,n.jsx)(o,{defaultMessage:`{gender, select,
  male {He will respond shortly.}
  female {She will respond shortly.}
  other {They will respond shortly.}
}`,defaultValues:`{"gender": "male"}`}),`
`,(0,n.jsx)(r.p,{children:`下面是一个嵌套参数的示例。`}),`
`,(0,n.jsx)(o,{defaultMessage:`{isTaxed, select,
  yes {An additional {tax, number, percent} tax will be collected.}
  other {No taxes apply.}
}`,defaultValues:`{"isTaxed": "yes", "tax": 0.4}`}),`
`,(0,n.jsxs)(r.h3,{id:`plural-格式`,children:[(0,n.jsx)(r.code,{children:`{plural}`}),` 格式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#plural-格式`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{key, plural, matches}`}),` 用于根据当前区域设置的复数规则选择输出内容。它与上面的 `,(0,n.jsx)(r.code,{children:`{select}`}),` 格式非常相似，不同之处在于其值应为数字，并会被映射到某个复数类别。`]}),`
`,(0,n.jsx)(r.p,{children:`match 是一个字面量值，会与以下复数类别之一进行匹配。并非所有语言都会用到所有复数类别。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`zero`}),`：此类别用于对零个项目有专门语法的语言。（例如阿拉伯语和拉脱维亚语。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`one`}),`：此类别用于对一个（单数）项目有专门语法的语言。许多语言（但并非全部）会使用此复数类别。（许多常见的亚洲语言，例如中文和日语，不使用此类别。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`two`}),`：此类别用于对两个（双数）项目有专门语法的语言。（例如阿拉伯语和威尔士语。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`few`}),`：此类别用于对少量（少数）项目有专门语法的语言。在某些语言中，它用于 2-4 个项目，在另一些语言中用于 3-10 个项目，还有一些语言的规则更加复杂。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`many`}),`：此类别用于对较多项目有专门语法的语言。（例如阿拉伯语、波兰语和俄语。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`other`}),`：如果值与其他任何复数类别都不匹配，就会使用此类别。请注意，对于只有简单的“单数”与“复数”二分法的语言（例如英语），此类别用于表示“复数”。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`=value`}),`：用于匹配某个特定值，而不考虑当前区域设置的复数类别。`]}),`
`]}),`
`,(0,n.jsx)(i,{type:`info`,children:(0,n.jsxs)(r.p,{children:[`不要用 `,(0,n.jsx)(r.code,{children:`=1`}),` 代替 `,(0,n.jsx)(r.code,{children:`one`}),`。`,(0,n.jsx)(r.code,{children:`one`}),` 并不总是表示 `,(0,n.jsx)(r.code,{children:`1`}),`，而是表示
`,(0,n.jsx)(r.code,{children:`singular`}),`（单数），在某些区域设置中，它能匹配的不只是数字 `,(0,n.jsx)(r.code,{children:`1`}),`。
有些区域设置会将所有以 `,(0,n.jsx)(r.code,{children:`1`}),` 结尾的数字（例如 1、11、111）都视为 `,(0,n.jsx)(r.code,{children:`singular`}),`。`]})}),`
`,(0,n.jsx)(i,{type:`danger`,children:(0,n.jsxs)(r.p,{children:[`根据 `,(0,n.jsx)(r.code,{children:`icu4j`}),` 的实现，`,(0,n.jsx)(r.code,{children:`other`}),` 是必需的。如果使用 `,(0,n.jsx)(r.code,{children:`plural`}),` 时没有
`,(0,n.jsx)(r.code,{children:`other`}),`，我们会抛出错误。`]})}),`
`,(0,n.jsx)(o,{defaultMessage:`{itemCount, plural,
  one {Cart: {itemCount, number} item}
  other {Cart: {itemCount, number} items}
}`,defaultValues:`{"itemCount": 123}`}),`
`,(0,n.jsx)(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have {itemCount, number} item.}
  other {You have {itemCount, number} items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,(0,n.jsxs)(r.p,{children:[`在匹配分支的 `,(0,n.jsx)(r.code,{children:`output`}),` 中，你可以使用特殊标记 `,(0,n.jsx)(r.code,{children:`#`}),` 作为数值的占位符，它会像 `,(0,n.jsx)(r.code,{children:`{key, number}`}),` 一样被格式化。这是我们推荐使用的写法。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`{itemCount, plural,
  =0 {You have no items.}
  one {You have # item.}
  other {You have # items.}
}`,defaultValues:`{"itemCount": 123}`}),`
`,(0,n.jsxs)(r.h3,{id:`selectordinal-格式`,children:[(0,n.jsx)(r.code,{children:`{selectordinal}`}),` 格式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#selectordinal-格式`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{key, selectordinal, matches}`}),` 用于根据当前区域设置的序数复数规则（1st、2nd、3rd 等）选择输出内容。它与上面的 {plural} 格式非常相似，不同之处在于其值会被映射到某个序数复数类别。`]}),`
`,(0,n.jsx)(r.p,{children:`match 是一个字面量值，会与以下复数类别之一进行匹配。并非所有语言都会用到所有复数类别。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`zero`}),`：此类别用于对零个项目有专门语法的语言。（例如阿拉伯语和拉脱维亚语。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`one`}),`：此类别用于对一个项目有专门语法的语言。许多语言（但并非全部）会使用此复数类别。（许多常见的亚洲语言，例如中文和日语，不使用此类别。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`two`}),`：此类别用于对两个项目有专门语法的语言。（例如阿拉伯语和威尔士语。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`few`}),`：此类别用于对少量项目有专门语法的语言。在某些语言中，它用于 2-4 个项目，在另一些语言中用于 3-10 个项目，还有一些语言的规则更加复杂。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`many`}),`：此类别用于对较多项目有专门语法的语言。（例如阿拉伯语、波兰语和俄语。）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`other`}),`：如果值与其他任何复数类别都不匹配，就会使用此类别。请注意，对于只有简单的“单数”与“复数”二分法的语言（例如英语），此类别用于表示“复数”。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`=value`}),`：用于匹配某个特定值，而不考虑当前区域设置的复数类别。`]}),`
`]}),`
`,(0,n.jsx)(i,{type:`danger`,children:(0,n.jsxs)(r.p,{children:[`根据 `,(0,n.jsx)(r.code,{children:`icu4j`}),` 的实现，`,(0,n.jsx)(r.code,{children:`other`}),` 是必需的。如果使用 `,(0,n.jsx)(r.code,{children:`selectordinal`}),` 时没有
`,(0,n.jsx)(r.code,{children:`other`}),`，我们会抛出错误。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`在匹配分支的 `,(0,n.jsx)(r.code,{children:`output`}),` 中，可以使用特殊标记 `,(0,n.jsx)(r.code,{children:`#`}),` 作为数值的占位符，它会像 `,(0,n.jsx)(r.code,{children:`{key, number}`}),` 一样被格式化。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`It's my cat's {year, selectordinal,
  one {#st}
  two {#nd}
  few {#rd}
  other {#th}
} birthday!`,defaultValues:`{"year": 2}`}),`
`,(0,n.jsxs)(r.h2,{id:`富文本格式化`,children:[`富文本格式化`,(0,n.jsx)(r.a,{className:`header-link`,href:`#富文本格式化`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`我们还支持在消息中使用标签嵌入富文本格式。这样开发者就能尽可能多地嵌入文本，而不必将句子拆分成多个片段。`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`注意：这不是 XML/HTML 标签`})}),`
`,(0,n.jsxs)(r.h3,{id:`消息格式`,children:[`消息格式`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息格式`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`with <link>{pct, number, ::percent} discount</link>
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`javascript-用法`,children:[`JavaScript 用法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#javascript-用法`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`你需要为每个标签提供处理函数，以指定它们的渲染方式：`}),`
`,(0,n.jsx)(r.pre,{className:`language-javascript`,children:(0,n.jsxs)(r.code,{className:`language-javascript code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`price`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`pct`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`0.2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token comment`,children:`// Handler functions for rich text tags`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`boldThis`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token parameter`,children:`chunks`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`<b>`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`join`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`''`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`</b>`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`link`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token parameter`,children:`chunks`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token template-string`,children:[(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"}),(0,n.jsx)(r.span,{className:`token string`,children:`<a href="https://example.com">`}),(0,n.jsxs)(r.span,{className:`token interpolation`,children:[(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`join`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`''`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token string`,children:`</a>`}),(0,n.jsx)(r.span,{className:`token template-punctuation string`,children:"`"})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`output`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "<b>$2</b> with <a href="https://example.com">20% discount</a>"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`react-示例`,children:[`React 示例`,(0,n.jsx)(r.a,{className:`header-link`,href:`#react-示例`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`在 React 应用中，你可以从处理函数中返回 React 元素：`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`PriceDisplay`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`id`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`price.message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`defaultMessage`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`Our price is <boldThis>{price, number, ::currency/USD precision-integer}</boldThis> with <link>{pct, number, ::percent} discount</link>`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`values`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]})]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        price`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        pct`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`0.2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`boldThis`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`b`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`b`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token tag`,children:(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`        `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`link`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`a`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`href`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`https://example.com`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`a`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Renders: Our price is <b>$2</b> with <a href="https://example.com">20% discount</a>`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,title:`自定义行为`,children:[(0,n.jsxs)(r.p,{children:[`富文本格式化需要处理函数来处理这些标签。标签
名称（例如 `,(0,n.jsx)(r.code,{children:`boldThis`}),` 和 `,(0,n.jsx)(r.code,{children:`link`}),`）可以任意取——你在
消息中定义它们，并在 `,(0,n.jsx)(r.code,{children:`values`}),` 对象中提供对应的处理函数。`]}),(0,n.jsxs)(r.p,{children:[`你还可以通过 `,(0,n.jsx)(r.code,{children:`IntlProvider`}),` 中的
`,(0,n.jsx)(r.a,{href:`/docs/intl#defaultrichtextelements`,children:`defaultRichTextElements`}),` 配置全局设置默认处理函数，这样就不必为每条消息都传入它们。`]})]}),`
`,(0,n.jsxs)(r.h2,{id:`引号--转义`,children:[`引号 / 转义`,(0,n.jsx)(r.a,{className:`header-link`,href:`#引号--转义`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ASCII 单引号 `,(0,n.jsx)(r.code,{children:`'`}),`（U+0027）可用于转义消息文本部分中的语法字符，这模仿了 `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages/#quotingescaping`,children:`ICU 的引号/转义行为`}),`。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`This is not an interpolation: '{word}`}),`
`,(0,n.jsx)(o,{defaultMessage:`These are not interpolations: '{word1} {word2}'`}),`
`,(0,n.jsx)(o,{defaultMessage:`'<notATag>`}),`
`,(0,n.jsx)(o,{defaultMessage:`'<notATag>hello</notATag>'`}),`
`,(0,n.jsxs)(r.p,{children:[`两个连续的 ASCII 单引号表示一个 ASCII 单引号，类似于 `,(0,n.jsx)(r.code,{children:`printf`}),` 中用 `,(0,n.jsx)(r.code,{children:`%%`}),` 表示一个 `,(0,n.jsx)(r.code,{children:`%`}),`。不过，我们建议在面向人类阅读的字符串中使用弯单引号 `,(0,n.jsx)(r.code,{children:`’`}),`（U+2019），只在 ICU 消息语法中使用 ASCII 单引号 `,(0,n.jsx)(r.code,{children:`'`}),`
（U+0027）。`]}),`
`,(0,n.jsx)(o,{defaultMessage:`This '{isn''t}' obvious.`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};