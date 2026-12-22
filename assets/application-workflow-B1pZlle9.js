import{n as e,t}from"./index-DU-aKt0e.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`虽然我们的`,(0,n.jsx)(r.a,{href:`/docs/getting-started/installation`,children:`安装`}),`指南可以帮助你快速上手，但本指南将概述你的日常翻译工作流程大致会是什么样子。`]}),`
`,(0,n.jsx)(r.p,{children:`翻译工具和服务分为 2 种类型：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`在你的计算机本地运行的工具，就像你的 IDE 一样。`}),`
`,(0,n.jsx)(r.li,{children:`需要上传翻译文件的云端翻译服务。这类服务需要一条包含复杂工作流的翻译流水线。`}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`本指南将让你了解如何配合这两类工具开展工作。`}),`
`,(0,n.jsxs)(r.h2,{id:`使用本地翻译工具的简单应用工作流`,children:[`使用本地翻译工具的简单应用工作流`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使用本地翻译工具的简单应用工作流`,children:`#`})]}),`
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
`,(0,n.jsxs)(r.p,{children:[`提取出来的翻译文件存放在 `,(0,n.jsx)(r.code,{children:`extracted`}),` 文件夹中，因为它们的内部结构不同（例如包含注释等额外信息）。翻译过程中生成的翻译文件则存放在 `,(0,n.jsx)(r.code,{children:`lang`}),` 文件夹中。`]}),`
`,(0,n.jsxs)(r.h3,{id:`工作流程`,children:[`工作流程`,(0,n.jsx)(r.a,{className:`header-link`,href:`#工作流程`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`该工作流程如下所示：`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/simple-workflow.svg`,alt:`流水线`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`提取`}),`：此步骤将应用中的所有 `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` 连同 `,(0,n.jsx)(r.code,{children:`description`}),` 汇总到单个 JSON 文件中，以便进行翻译。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`编辑`}),`：编辑翻译内容，完成后保存。`]}),`
`,(0,n.jsx)(r.li,{children:`更改会立即反映在你的构建结果中。`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`使用云端翻译服务的复杂应用工作流`,children:[`使用云端翻译服务的复杂应用工作流`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使用云端翻译服务的复杂应用工作流`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`项目结构`,children:[`项目结构`,(0,n.jsx)(r.a,{className:`header-link`,href:`#项目结构`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`一个最小化的 i18n 友好型项目可以采用如下结构：`}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`projectRoot
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- src
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- App.js
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- lang
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- en-US.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|   |-- fr.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- package.json
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`|-- .eslintrc.js
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[`其中 `,(0,n.jsx)(r.code,{children:`lang`}),` 文件夹用于存放应用中汇总出来的文案文件。与第三方翻译服务商的集成可以读取 `,(0,n.jsx)(r.code,{children:`en-US.json`}),` 文件，并据此生成 `,(0,n.jsx)(r.code,{children:`fr.json`}),` 或其他语言区域文件。`]}),`
`,(0,n.jsxs)(r.h3,{id:`流水线`,children:[`流水线`,(0,n.jsx)(r.a,{className:`header-link`,href:`#流水线`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`一条通用的翻译流水线大致如下所示：`}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/workflow.svg`,alt:`流水线`})}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`提取`}),`：此步骤将应用中的所有 `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` 连同 `,(0,n.jsx)(r.code,{children:`description`}),` 汇总到单个 JSON 文件中，以便进行翻译。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`上传消息`}),`：此步骤将 JSON 文件上传到你的翻译服务商。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`下载翻译`}),`：此步骤通过轮询或接入翻译服务商的回调钩子，下载你所配置的各个语言区域的已翻译消息。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`提交`}),`：此步骤将翻译后的消息提交回代码库。`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatjs-的定位`,children:[`formatjs 的定位`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatjs-的定位`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`本项目的目标并非为整条流水线提供一体化方案，而是通过工具链和最佳实践聚焦开发者体验，让开发者在开发中具备 i18n 意识。这包括：`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`声明对 i18n 友好的消息`}),`
`,(0,n.jsx)(r.li,{children:`强制执行消息规范的 Linter`}),`
`,(0,n.jsx)(r.li,{children:`用于提取和编译的 CLI`}),`
`,(0,n.jsx)(r.li,{children:`确保稳定 i18n 运行时环境的 Polyfill`}),`
`,(0,n.jsx)(r.li,{children:`用于编译 TypeScript/JavaScript 的打包器插件`}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};