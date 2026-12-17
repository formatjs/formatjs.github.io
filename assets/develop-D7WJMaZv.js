import{n as e,t}from"./index-BbIVQ1w1.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`除了专注助力 i18n 生产流水线之外，`,(0,n.jsx)(r.code,{children:`formatjs`}),` 还致力于通过 `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` 提升 i18n 的开发者体验。`]}),`
`,(0,n.jsxs)(r.h2,{id:`安装-linter`,children:[`安装 Linter`,(0,n.jsx)(r.a,{className:`header-link`,href:`#安装-linter`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-D`}),` eslint-plugin-formatjs eslint
`]})})})})]}),`
`,(0,n.jsx)(r.p,{children:`然后在你的 eslint 配置中添加：`}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"plugins"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token string`,children:`"formatjs"`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"rules"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token property`,children:`"formatjs/no-offset"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"error"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`前往 `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),` 了解关于各项规则的更多详情。`]}),`
`,(0,n.jsxs)(r.h2,{id:`source-map`,children:[`Source map`,(0,n.jsx)(r.a,{className:`header-link`,href:`#source-map`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`发布的 JavaScript 打包产物包含带有内嵌源码内容的 source map。`,(0,n.jsx)(r.code,{children:`sources/`}),` 下的路径用于标识原始工作区文件和依赖文件，无需单独提供 TypeScript 源文件。打包工具可以直接链接这些 map，而无需解析已安装包外部的路径。`]}),`
`,(0,n.jsxs)(r.h2,{id:`错误码`,children:[`错误码`,(0,n.jsx)(r.a,{className:`header-link`,href:`#错误码`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`react-intl`}),` 的设计原则是：遇到配置问题时快速失败，遇到翻译问题时回退到 `,(0,n.jsx)(r.code,{children:`defaultLocale`}),`。以下列表展示了我们在运行过程中发出的错误，你可以在测试期间捕获它们：`]}),`
`,(0,n.jsxs)(r.h3,{id:`format_error`,children:[(0,n.jsx)(r.code,{children:`FORMAT_ERROR`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#format_error`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`在尝试格式化句子时，某些占位符的值格式不正确，例如向期望 `,(0,n.jsx)(r.code,{children:`Date`}),` 的占位符传入了 `,(0,n.jsx)(r.code,{children:`string`}),`。`]}),`
`,(0,n.jsxs)(r.h3,{id:`unsupported_formatter`,children:[(0,n.jsx)(r.code,{children:`UNSUPPORTED_FORMATTER`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#unsupported_formatter`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`当声明了自定义格式但没有对应的格式化器时，会触发此错误。例如：`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'the price is {p, number, customCurrency}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`但并不存在名为 `,(0,n.jsx)(r.code,{children:`customCurrency`}),` 的格式化器。`]}),`
`,(0,n.jsxs)(r.h3,{id:`invalid_config`,children:[(0,n.jsx)(r.code,{children:`INVALID_CONFIG`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#invalid_config`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`某些配置值存在错误，例如缺少 `,(0,n.jsx)(r.code,{children:`locale`}),`。`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_data`,children:[(0,n.jsx)(r.code,{children:`MISSING_DATA`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_data`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`某些原生 Intl API 不支持特定区域设置，或在配置 Polyfill 时缺少 `,(0,n.jsx)(r.code,{children:`locale-data`}),`。这通常发生在较旧版本的浏览器或 Node 环境中，或尝试在尚未支持新 API 的浏览器中使用这些 API 时。`]}),`
`,(0,n.jsxs)(r.h3,{id:`missing_translation`,children:[(0,n.jsx)(r.code,{children:`MISSING_TRANSLATION`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_translation`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`当我们尝试在 `,(0,n.jsx)(r.code,{children:`messages`}),` 中根据给定 `,(0,n.jsx)(r.code,{children:`id`}),` 查找翻译消息但未找到，且该 `,(0,n.jsx)(r.code,{children:`id`}),` 也没有作为回退的 `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` 时，会触发此错误。`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`日志量`,children:(0,n.jsx)(r.p,{children:`由于每条缺少翻译的消息都会触发此错误，因此触发频率会非常高。如果你将其上报至远程日志系统，务必做好限流处理。`})}),`
`,(0,n.jsxs)(r.h3,{id:`missing_other_clause`,children:[(0,n.jsx)(r.code,{children:`MISSING_OTHER_CLAUSE`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#missing_other_clause`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`在消息编译期间，如果 `,(0,n.jsx)(r.code,{children:`plural`}),` 或 `,(0,n.jsx)(r.code,{children:`select`}),` 参数缺少必需的 `,(0,n.jsx)(r.code,{children:`other`}),` 子句，就会触发此错误。根据 ICU MessageFormat 规范，复数和选择参数必须始终包含 `,(0,n.jsx)(r.code,{children:`other`}),` 选项作为回退。`]}),`
`,(0,n.jsx)(r.p,{children:`例如，以下消息会触发该错误：`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`要修复该问题，请添加 `,(0,n.jsx)(r.code,{children:`other`}),` 子句：`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} few {# items} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`test262-polyfill-覆盖情况`,children:[`Test262 Polyfill 覆盖情况`,(0,n.jsx)(r.a,{className:`header-link`,href:`#test262-polyfill-覆盖情况`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`每个 Intl Polyfill 都有三个 Bazel 目标：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262`}),` 会对照经过评审的失败基线执行完整的固定版本测试套件。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-strict`}),` 要求每一次执行都必须通过。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`:test262-native`}),` 在不启用 Polyfill 的情况下，使用固定版本的 Node 运行时运行同一套测试。`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`基线检查会单独报告失败项，并拒绝新增失败、诊断信息变更、缺失执行以及意外通过。基线检查通过并不代表完全符合规范。子 realm 同样会应用 Polyfill；所有测试框架模式均使用带稳定 Temporal 支持的固定版本 Node 26.8.1。构建工具继续使用 Node 24.14.0。组合安装多个 Polyfill 的覆盖率仍作为单独工作推进。`}),`
`,(0,n.jsxs)(r.p,{children:[`Test262 的 strict 和 native 目标使用 rules_js 生成的 harness 测试规则。基线测试会调用生成的 harness 二进制文件，并在同一个测试中校验其输出的 JSON 和退出码。报告作为测试产物输出；使用 `,(0,n.jsx)(r.code,{children:`--nocache_test_results`}),` 可重新执行 harness。Realm prelude 仍作为生成输入保留。`]}),`
`,(0,n.jsxs)(r.h2,{id:`npm-发布恢复`,children:[`npm 发布恢复`,(0,n.jsx)(r.a,{className:`header-link`,href:`#npm-发布恢复`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Release Please 在运行后会对每个当前公开包的版本与 npm 进行对账。即使最新提交未修改某些包，之前发布失败而缺失的版本也会被纳入处理。恢复流程会重新校验注册表元数据；缺失的版本会被重试，而注册表错误会中止恢复流程。`}),`
`,(0,n.jsxs)(r.p,{children:[`发布工作流仅构建选定包的产物，先发布工作区依赖包，并在发布依赖方之前验证其版本已出现在 npm 上。已存在的版本会被跳过，因此维护者在解决发布失败原因后，可以使用受影响的 `,(0,n.jsx)(r.code,{children:`npm_paths`}),` 重试 `,(0,n.jsx)(r.code,{children:`release.yml`}),`。`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-发布恢复`,children:[`Rust 发布恢复`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-发布恢复`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Crate 发布事件会先发布缺失的本地依赖，再发布其依赖方。已发布的版本会被跳过；每次上传都必须先出现在 crates.io 索引中，发布才会继续。注册表错误会中止本次运行。`}),`
`,(0,n.jsxs)(r.p,{children:[`通过 `,(0,n.jsx)(r.code,{children:`crates-release.yml`}),` 选择受影响的 crate 即可重试失败的发布。保持 `,(0,n.jsx)(r.code,{children:`dry_run`}),` 启用可在不上传的情况下校验缺失的 crate；关闭该选项即可正式发布。生成的数据依然来自 Bazel 包组装流程。`]}),`
`,(0,n.jsxs)(r.h2,{id:`rust-build-文件维护`,children:[`Rust BUILD 文件维护`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rust-build-文件维护`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`修改 Rust 模块或导入后，使用以下命令重新生成 BUILD 文件：`}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsxs)(r.code,{className:`language-sh code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel run //:gazelle -- `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-strict`}),` `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-mode`}),(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),`diff
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`bazel `,(0,n.jsx)(r.span,{className:`token builtin class-name`,children:`test`}),` //crates/`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`..`}),`. //packages/icu-messageformat-parser/integration-tests:integration_tests
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`保持 Rust crate 根目录文件（`,(0,n.jsx)(r.code,{children:`lib.rs`}),`、`,(0,n.jsx)(r.code,{children:`main.rs`}),`）与 BUILD 文件位于同一目录。将测试放在独立的 `,(0,n.jsx)(r.code,{children:`*.test.rs`}),` 文件中，并导入公开的库 API。Gazelle 会自动发现这些文件；测试宏会为每个目标生成一个聚合的 main。将测试辅助代码放在同级测试模块中，不要新增仅供测试使用的公开 API。`]}),`
`,(0,n.jsx)(r.p,{children:`内部导入按 crate 名称解析。根级 Cargo 依赖声明和 lockfile 用于选择外部简写别名。将特性开关、原生链接器设置、发布目标和测试数据保留在 BUILD 文件中。Cargo 清单仍用于描述发布的 crate，而仓库的构建与测试由 Bazel 负责管理。`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};