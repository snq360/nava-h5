# 测试与交付记录 — NAVA 对话助手

## 1. 新构建记录（本次从零重做）

| 字段 | 值 |
| --- | --- |
| Builda 草稿 gameId | `GD:46855180:3` |
| 版本 versionId | `2ded8cc5-61a1-56fa-9b7a-01dff128b948` |
| bundleVersion | `33ee2d87d60d4dbd5950bdb3c8e0ffef` |
| bundleMd5 | `b233178342ed755a89f599942f9d9ffe` |
| bundleSize（压缩） | 19264 字节 |
| 解包后大小 | 50537 字节 |
| 引擎 / 方向 | h5 / portrait |
| 最低浏览器 | Chrome 81 / iOS 15 |
| 语言 | zh, en |
| 发布阶段 | `pending-app-publish`（草稿已同步；审核状态 unknown，需在 Builda App 内提交测试发布或正式发布后玩家才可访问） |
| bundle-check | ok；bundle-compat ok |
| 包体条目 | 11 个运行时文件，根相对路径，无 `dist/` 前缀、无绝对路径、无 `..` |

### 包体文件清单

```
index.html
css/styles.css
js/agents.js
js/app.js
js/brain.js
js/config.js
js/providers.js
js/queue.js
js/rules.js
js/sdk-bridge.js
js/worker.js
```

## 2. 旧对象回执（内部记录；新交付物不沿用旧源码）

| 对象 | 旧值 |
| --- | --- |
| 旧草稿 gameId | `GD:46855180:2` |
| 旧 bundleVersion | `409c50feb198ee3d0d92b5811910a660` |
| 旧版本 id | `dd65213c-7080-52f3-b77e-c69afcbdde7a` |
| 旧 GitHub 仓库 | `https://github.com/snq360/dshgo-h5` |

## 3. 删除状态（三方分别说明，未删除不谎称已删）

### 3.1 本地工程 — 已清空

- 旧工程目录（旧源码、旧 `dist`、旧 zip、旧 `.git` 历史、临时日志）已整体移除。
- 删除前扫描源码树：未命中 `sk-` / `ghp_` / `github_pat_` / `AKIA` / 私钥 / 邮箱 / 真实姓名 / 私人路径。
- 共享授权凭据（`~/.builda-agent/token`、`~/.builda-agent/refresh-token`）保留未删：新草稿发布仍依赖该宿主授权；本地密钥本就不应入库。

### 3.2 Builda 草稿 — 平台不支持删除

- 可用 CLI（0.4.212）命令集仅包含 `publish`（create-draft / update-draft）、`upload-build`、`diagnostics`、评论删除等；探测 `draft delete`、`delete`、`games` 子命令均为 Unknown command。
- 结论：当前授权工具链**没有草稿 / 游戏删除接口**。旧草稿 `GD:46855180:2` 保留在平台侧，由新草稿 `GD:46855180:3` 替代；本报告不声称旧草稿已被删除。

### 3.3 GitHub 旧仓库 — 可用能力不支持删库 / 归档

- 已授权 GitHub 能力仅覆盖文件读写、仓库创建、分支、提交列表、密钥扫描；**无删除仓库、归档仓库或修改可见性的端点**。
- 结论：旧仓库 `https://github.com/snq360/dshgo-h5` 保持原样；如需删除或归档，需账号所有者在 GitHub 账号设置中手动处理。新仓库不保留旧提交历史。

## 4. 已验证项

### 4.1 Node 冒烟测试

- 结果：**57 passed, 0 failed**（`node test/smoke.js`，无外部依赖）。
- 覆盖区域：
  - 离线规则引擎：意图识别、记忆捕获、建议条目、可中止分块。
  - 额度 / G 币规则：额度消耗、剩余计算、广告奖励、兑换扣币、自然日重置。
  - Agent 注册表：列表、默认回退、本地格式化器。
  - 适配层：模型列表解析、成功响应、401、网络错误、跨域拦截分类。
  - 队列：并发上限、任务去重、错误隔离、排队取消、运行中取消、完成清理、上下文隔离。
  - 广告桥接：supported、earned、skipped、busy、failed、timeout 六种结果。
- 全部 JS 文件通过 `node --check` 语法检查。

### 4.2 无头浏览器检查

- 静态服务：`http://127.0.0.1:8142/`（`dist/` 目录）。
- 视图与导航标记（25 个）全部存在：`view-chat / view-agents / view-tasks / view-wallet`、`nav-chat / nav-agents / nav-tasks / nav-wallet`、`message-list / message-input / send-btn / status-line`、`agent-list / agent-detail / service-status`、`task-list / task-runtime / task-clear / run-task-btn`、`quota-chip / wallet-coins / ad-btn / exchange-btn`、`check-list / system-info`。
- Agent 卡片渲染数量：6。
- `input[type=password]` 数量：0。
- 应用级 JS 错误（Uncaught / TypeError / ReferenceError / SyntaxError）：无。日志中的 dbus 条目为环境噪音，与应用无关。

### 4.3 包体与凭据扫描

- `builda bundle-check`：`bundle=ok`，`bundle-engine=h5`，`sdk-injected=ok`。
- zip 解包后与源码目录分别扫描：未命中长期密钥模式、邮箱、真实姓名、私人路径。
- `.gitignore` 排除：`.builda-agent/`、`builda.publish.json`、`dist/`、`*.zip`、`node_modules/`、`.env*`、本地配置、日志、OS 文件、`AGENTS.md`、`.claude/`。

### 4.4 上游服务探测（服务端 curl 观察，非浏览器结果）

交付时复测：

| 请求 | 状态码 |
| --- | --- |
| GET `/v1/models` | 503 |
| GET `/v1/chat/completions` | 503 |
| OPTIONS `/v1/chat/completions` | 503 |

响应未返回 `Access-Control-Allow-Origin` / `-Methods` / `-Headers`。以上为服务端探测结论；浏览器侧可达性与跨域行为见第 5 节未复核清单。

## 5. 未复核项（环境限制，如实保留）

以下项目未在真机或真实宿主环境复核，交付时不视为已验证：

1. **真机布局与安全区**：手机端视口、刘海 / 底部安全区、横竖屏切换、长列表滚动。
2. **宿主内广告与存储**：真实激励广告弹窗、发奖回执、`privateKV` 持久化与跨会话保留；浏览器降级 localStorage 行为仅在静态环境下推断。
3. **浏览器侧远程连通性**：跨域响应头、模型列表 JSON 结构、`choices[0].message` 形态、SSE 分块、首 token 延迟、401 / 429 / 5xx 回退路径。
4. **Agent 交互**：卡片点击切换、远程提示词注入、多轮上下文在远程会话中的携带。
5. **Worker 真机行为**：后台任务调度、页面切后台后的任务生命周期、Worker 不可用时主线程回退的真机表现。
6. **压测**：长文本输入、多会话并发、队列长时间运行后的内存与状态清理。

## 6. 安全与合规说明

- 界面不提供服务地址输入、不提供 API Key 输入；前端不内置硬编码 Key。
- 不开放 shell、命令拼接、目录读写、凭据读取或外联下载执行。
- 公开署名仅使用 `snq360`；源码、文档与包体不包含真实姓名或个人邮箱。
- 无内购商品；`payPoints` 未写入 manifest，不构造订单、不调用支付面板。
