# dsh-cyberpunk-style · macOS 客户端修复维护手册

> 适用环境：DeepSeek Harness **macOS 桌面客户端**（本次核对/修复时为 DSH `0.2.2-rc.5`，Electron 44.7.0）
> 插件安装位置：`~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style`（**整个客户端生效，不分工作区**）
> 本文档对应的工作区副本：`dsh-cyberpunk-style-macos/`（版本号 `0.2.1-macos.5`）
> 最后核对：2026-12-09

---

## 0. 先读这一段：当前状态

**全局安装的插件已被重装回上游原版 `0.2.1`。** 一次插件更新/重装（profile 里记录的是 `github:ArstraOBY/dsh-cyberpunk-style#a250daa…`）把此前累计的修复全部覆盖了：原版 `lib/client.js` 的 SHA-256 是 `4dbbd8a3…ce7d6b`，与最早备份 `dsh-cyberpunk-backup-20261208-193007` 完全一致。

因此现在的实际情况是：

| 位置 | 状态 |
|---|---|
| `~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style` | 上游原版 `0.2.1`，**所有修复都不在** |
| `./dsh-cyberpunk-style-macos/`（工作区） | 修复完整版 `0.2.1-macos.5`，可重新部署 |

**重新应用的方法见第 7 节。** 在此之前，插件表现为本文第 2 节列出的那些“失效项”。

### 为什么会被覆盖

`profiles/desktop/package.json` 把该插件登记成 GitHub 依赖。任何 `dsh plugin add/update`、插件市场升级、或 profile 重装都会重新拉取该 commit 并覆盖 `node_modules`。**修复只能放在本地副本里，并准备随时重放**；要长期免疫，需改成 `link:` 本地目录依赖（见 7.3）。

---

## 1. 插件业务理解

### 1.1 它是什么

一个 **纯浏览器端皮肤插件**：把 DSH Web UI 换成赛博朋克 2077（夜之城）风格。没有音频资源，所有音效由 Web Audio 实时合成；配色不以覆盖 `--dsw-*` 设计令牌的方式实现（避免和其他 UI 插件抢位置），而是用“字面色 + 独立类名”的方式画在宿主元素上。

### 1.2 两半结构

| 半边 | 文件 | 职责 |
|---|---|---|
| Host（宿主） | `lib/index.js` | 只做浏览器做不到的两件事：Windows 开机自启（写 Startup 快捷方式）、启动后最大化（调 `assets/maximize-window.ps1`）。用插件自己的回环路由 `/cyberpunk2077/system` 与前端通信。**macOS 上这两个开关是禁用态**，与本手册的修复无关。 |
| Client（浏览器） | `lib/client.js` | 全部视觉效果与交互。`window.__ModuleLoader__.load({ id, factory })` 注册为客户端插件，`exports.apply(ctx)` 里挂载所有子系统。 |

### 1.3 客户端工厂内部的三层

1. **配置层**：`TOGGLES`（35 个开关）/ `ZOOMS`（5 个缩放滑杆）/ `BADGES`（缩放读数牌）。默认值汇总成 `CFG_DEFAULTS`，存 `localStorage["cp2077-cfg"]`。
2. **样式层**：`injectCyberpunkStyles()` 生成一个 `<style data-cyberpunk-theme="dsh-cyberpunk-style">`，内容是上千条 CSS 字符串。
3. **运行时层**：音效、布局观察、自动贴底、缩放、通知监听、标语/时钟等，全部在 `apply(ctx)` 的 `ctx.effect(() => { … return cleanup; })` 里挂载与清理。

### 1.4 开关是怎么生效的（**最关键的机制**）

```
setCfg(key, value)
  → saveCfg()           写 localStorage
  → syncRuntime()       applyCfgToBody() 给 body 加/去 `cp-off-<key>`
  → emitCfg(key)        通知订阅者
```

- **CSS 侧**：每条规则都经过 `g(key, selector)` 包一层 `body:not(.cp-off-<key>)` 前缀。所以关开关 = 给 body 加类，规则立刻不匹配，**不需要重新注入样式表**。
- **JS 侧**：拥有 DOM 节点 / 定时器 / 监听器的模块（标语、TIP、时钟、生成态、音效）在调用点自己读 `cfg[key]`。
- `PRESET_CALM` / `PRESET_MINIMAL` 是两档一键预设，只列“保留”的 key。

### 1.5 宿主耦合：为什么它会静默失效

插件大量依赖 DSH 前端 **CSS Module 编译后的类名子串**（如 `[class*='_sessionRow']`、`[class*='_pending']`、`[class*='_strip']`）。这些类名带构建哈希前缀（`JZLxKW_primary`、`kiGsTW_scrollBody`），**DSH 每次构建都可能变**。

类名一变，选择器就匹配不到任何元素。**浏览器不会报错，插件也不会报错**——只是“看起来没效果”。这就是本文档所有问题的共同根源。

插件自带一个结构自检 `checkShell()`，但它**只检查三个大容器**（`_frame`、`_sidebarCol`、`_centerCol`），不检查具体控件，所以对话区细节全坏时自检仍然通过。

### 1.6 本次修复采用的三条原则

1. **优先用语义标记，而不是哈希类名**：`data-composer-card`、`data-composer-input`、`data-composer-dock`、`data-composer-stat`、`data-goal-bar`、`data-conversation-region="chat"`、`data-conversation-tabs`、`data-chat-flow`、`data-sending`、`aria-busy` 等。
2. **优先用客户端服务/插槽，而不是 DOM 探测**：会话运行态用 `useSession`，步骤完成用会话事件源，标语和时钟用 `ctx.slots` 注册。
3. **不跟宿主抢行为**：宿主已经做好的（滚动跟随、历史分页、折叠留白、等待动画）就交还宿主，插件只补宿主不覆盖的小缺口。

---

## 2. 修了什么（问题 → 原因 → 结果）

### 2.1 打字音效 / 消息与提示音

| 项 | 内容 |
|---|---|
| 症状 | 输入框打字没有音效；发送/完成/通知/错误音效不响 |
| 原因 | ① 键盘监听只认 `e.target.tagName === "TEXTAREA"`，而当前输入框是 Lexical 的 `div[contenteditable][data-composer-input]`；② `AudioContext` 在无用户手势时创建会停在 `suspended`，而播放函数里有 `ctx.state !== "running"` 就 return 的硬门槛，于是永远静音 |
| 修复 | ① `onKeydown` 改为 `e.target.closest('[data-composer-input], [data-composer-card] textarea')`；② 新增 `wakeAudio()`，在 `pointerdown`（捕获阶段）里 `ensureAudio()`，把上下文提前唤醒；③ 新增 `onCompositionInput()` 监听 `beforeinput`，中文拼音输入（`isComposing`）也出键声；④ `Enter` 不再直接弹 `GIG UP`（改由会话状态判断），避免误报“已发送” |
| 位置 | `onKeydown` / `onCompositionInput` / `wakeAudio` ~`1248–1259`；`apply` 内注册 ~`2939–2945` |

要点：**音效的“静音”往往不是选择器问题，而是 AudioContext 自动播放策略**。改选择器只解决“监听到按键”，改 `wakeAudio` 才解决“听得到声音”。

### 2.2 浮层 HUD 时钟

| 项 | 内容 |
|---|---|
| 症状 | 右下角 `HH:MM NC-TIME` 不显示 |
| 原因 | 原实现用 `document.querySelectorAll("button")` 找 label 为「设置/設定/Settings」的按钮当锚点，再测宽高定位。当前标题栏结构变化后找不到该按钮（或宽度 <170px），`dock()` 直接 `display:none` |
| 修复 | 删掉整段 `startHudFooter()`（绝对定位 + 每秒轮询 + resize/click 重排），改成 **React 组件注册到会话标题栏插槽** `conversation.session.header.utilities`（`kind:list`，可与原生按钮共存；注意 `conversation.session.header.corner` 是 `single`，已被右侧栏展开按钮占用，**不要抢**）。组件内部 1 秒 setState 刷新，`document.hidden` 时停跳 |
| 位置 | `Clock` ~`1431`；注册 ~`1449–1452`；样式 `#cp2077-hud` ~`1984` |
| 已知边界 | 空白首页（`hideChrome`）不显示——这是可接受的取舍 |

要点：**能用 slot 就别用 DOM 测量**。DOM 测量会随布局变化而失效，slot 由宿主负责生命周期。

### 2.3 状态标语（GIG UP / PREEM. / FLATLINE）

| 项 | 内容 |
|---|---|
| 症状 | 状态标语似乎从未出现，只有 TIP 在动 |
| 原因 | ① 原实现只在 `Enter` 键时弹 `GIG UP`（Lexical 下连按键都收不到）；② `PREEM.` 依赖 `startPendingPoll()` 每 450ms 轮询 `[class*='_pending']` 判断“生成中”，而当前输入栏根本不渲染 `_pending` 节点；③ 标语固定在视口 `top:12px`，会被客户端标题栏内容遮挡 |
| 修复 | ① 改为监听会话状态：`useSession(s => !!s.running)` 与 `s.pendingSubmissions.length`，用 `prev` ref 比较前后值触发（发送 → `GIG UP`，运行结束 → `PREEM.`）；② 删除 `startPendingPoll()`；③ 标语改为 `conversation.hero.frame` 这个 **hoc 插槽**里的独立组件，挂在对话内容区内，**不再固定视口**；④ 定位：水平对齐 `[data-conversation-region="chat"]` 中线，垂直对齐 `[data-conversation-tabs]` 的标签行中线；若该位置会压住原生按钮/标签，则 `tabLanding()` 返回 `null`，退化为标题栏下方**独立一行**（占位，不覆盖）；⑤ 通过 `requestAnimationFrame` 持续跟随布局变化；⑥ 按 `chat.dataset.conversationSession` 限定只显示在所属会话 |
| 位置 | `startTipRotation`~`1278`、`tabLanding`~`1329`、`registerChipFrame`~`1336`、`SessionSignals`~`1385`；样式 `.cp2077-chip*` ~`1970–1982` |

要点：**“只有 TIP 在显示”不是开关问题**——TIP 和标语走同一个 `flashChip()`、同一个 `cfg.chip` 门。能看到 TIP 就说明总开关是开的，问题在**触发条件**和**是否被遮挡**。

### 2.4 GIG CHUNK：每个执行步骤完成

| 项 | 内容 |
|---|---|
| 需求 | 每个小步骤完成时显示一条 `GIG CHUNK // 步骤 NN 已结束` |
| 信号 | 会话事件源 `sessions.binding(sessionId).eventSource` 上的 `step/end` 事件（字段 `data.step`）。DSH 每个进入的步骤在 `finally` 里恰好写一条，成功/失败/取消/超长都算 |
| 关键实现 | `watchStepEnds(source, notify)`：先对当前窗口取基线 `lastSeq`，之后**只处理 `change.kind === "append"` 且 `event.seq > lastSeq`** 的条目。这样可以排除：打开会话的首屏、向上翻页（`prepend`）、流式结算（`settle-assistant`）、断线重连（`replace`） |
| 注册方式 | 在 `SessionSignals` 里按 `eventSource` 引用计数共享订阅（`stepSources` Map），避免同一会话重复订阅 |
| 样式复用 | `flashChip(..., "ok", sessionId, "chunk")` → **使用状态标语的 `ok` 完成态样式**（青绿 `#00f5a0` + 描边 + 辉光），与 `PREEM. // 任务完成` 同一套 `.cp2077-chip.ok` 规则，而非 TIP 的 `info` 青色 |
| 语义边界 | 表示“该步骤已结束”，**不表示成功**。步骤失败也会弹 |
| 依赖声明 | `package.json` 的 `dsh.client.inject` 增加 `@deepseek-ai/dsh-api-session-controller`；`exports.inject` 增加 `"sessions"` |

### 2.5 标语抢占规则（`chipQueue`）

同一时刻只有一个标语位，必须定优先级，否则 TIP 会把步骤提示顶掉。

| 规则 | 行为 |
|---|---|
| 会话切换 | `sessionId` 变了立即 `reset()`，清空队列，防止跨会话串台 |
| TIP 遇到非 TIP | 直接丢弃（`GIG CHUNK` / `GIG UP` / `PREEM.` / `FLATLINE` 显示期间不插 TIP） |
| 多个 `chunk` 连发 | 排队（FIFO），不互相顶掉 |
| 完成/错误 | 立即抢占当前显示，并**清空**排队中的 chunk（避免延后播报已过期的进度） |
| 错误优先于完成 | 正在显示 `FLATLINE` 时，`PREEM.` 不覆盖 |
| 显示时长 | 每条 3.4 秒，结束后播下一条 |

位置：`chipQueue` ~`1307`。

### 2.6 对话区（chat）六项样式失效

| 功能 | 原选择器 | 现状 | 修复后 |
|---|---|---|---|
| 输入框 | `textarea`、`[class*='_card']:has(textarea:focus)` | Lexical 是 `div[contenteditable]`，全部不命中 | `[data-composer-card] [data-composer-input]` + `textarea` 兜底；聚焦态用 `[data-composer-card]:has([data-composer-input]:focus)` |
| 发送键提示 | `[class*='_row'] button[class*='_primary']::after`（`bottom:calc(100% + 8px)`） | 选择器命中，但**被全局切角 `clip-path` 裁掉**；`text-shadow` 对 SVG 也不生效 | 提示移到按钮**内部**，四种状态分别显示；用 `translate: 0 -4px` 上移图标（不动 `transform`，保留宿主旋转/缩放） |
| 主按钮脉冲 | `button[class*='primary'], button[class*='newSession']` | `g()` 只给逗号前第一段加开关门控，第二段逃逸；且只做投影，没实现描述的“黄底黑字” | 四种发送态各自配色 + 真底色；门控对每个分支生效；`@media (min-width:769px) and (prefers-reduced-motion: no-preference)` 限定 |
| 生成态 HUD | `[class*='_pending']` 及其 `_accessory` 父级 | 当前输入栏不渲染 `_pending`；反而会误中队列行的 `pendingRow` | 改为会话态驱动的 `SessionSignals` 渲染 `.cp2077-working`；关闭时返回 `null` 不占位 |
| 体力条 | `body.cp-working [class*='_accessory']:has([class*='_pending'])::before` | 同上，缺宿主结构 | 与 HUD 同组件内的 `.cp2077-stamina` |
| 统计条 | `[class*='_strip']` | 统计已改为 `StatsPills`，无 `_strip` 类 | `[data-composer-stat] [class*='_label']` |

### 2.7 目标栏误伤统计区

| 项 | 内容 |
|---|---|
| 症状 | 输入框底部的统计标签变黄、莫名多出 `◈` 前缀 |
| 原因 | 规则写成 `[class*='_dock']`，既匹配目标栏也匹配输入栏底栏 `data-composer-dock` |
| 修复 | 收窄到 `[data-goal-bar]`，标签规则改为 `[data-goal-bar] [class*='_label']` |
| 位置 | ~`1846–1854` |

### 2.8 代码块样式范围

| 项 | 内容 |
|---|---|
| 问题 | 原规则用裸 `pre`/`code`/`blockquote`，会波及工具输出等所有同名标签 |
| 修复 | 全部限定到 `[data-chat-flow-kind='assistant-step']`；行内代码才上黄字，块内代码保留语法高亮色 |
| 位置 | ~`1943–1951` |

### 2.9 消息自动贴底

| 项 | 内容 |
|---|---|
| 问题 | 原实现每秒轮询、强制 `scrollTop = 底`、并给滚动体加 `padding-bottom: calc(var(--dsh-composer-height) + 16px) !important`，会与宿主的跟随/历史/折叠逻辑互相抢 |
| 现状 | 宿主自己维护 `data-chat-following-tail`、`data-chat-motion`、`data-chat-history`，已完整覆盖滚动跟随 |
| 修复 | 改为**逐 `[data-chat-flow]` 保守补齐**：只在“之前已贴底 + 内容收缩 + 稳定 1200ms + 残留间隙 2–32px”时才补；任何滚动/滚轮/触摸/按键都取消；宿主在动画或加载历史时放弃。**去掉旧 overlay padding**，不再改宿主布局 |
| 注意 | 进程分组也用 `data-chat-flow`，因此只绑定**最外层**那个（`!flow.parentElement?.closest('[data-chat-flow]')`） |
| 位置 | `startBottomGuard` ~`942`；说明文案 ~`107` |

### 2.10 通知与错误音效

| 项 | 内容 |
|---|---|
| 问题 | 原实现靠类名 `_noticeError` / `_turnError` / `_notice` / `_toast` 猜 |
| 修复 | 用 ARIA + 结构：Toast 是 `[role='alert'][class*='_toast_']`；**成功 Toast 也是 `role=alert`**，不能靠 role 判错，改用内部警告图标 `svg[data-icon='dsw-icon-warning-outline-regular']`；会话错误行是 `[role='status'][class*='_turnErrorRow_']`；普通 info 是 `[role='status'][class*='_notice_']`。并排除 `hidden/inert/aria-hidden` 与历史回放 |
| 位置 | `startNoticeObserver` ~`1455` |

### 2.11 开关门控修正（`g`）

原实现：

```js
const g = (key, selector) => guard + (bodyLead(selector) ? selector.slice(4) : " " + selector)
```

问题：传 `"a, b"` 时只有 `a` 被门控。修复后接受**字符串或数组**，逐个分支加前缀：

```js
const g = (key, selector) => {
  const guard = "body:not(.cp-off-" + key + ")";
  return [].concat(selector).map(item =>
    bodyLead(item) ? guard + item.slice(4) : guard + " " + item
  ).join(", ");
};
```

位置 ~`1582`。**调用方可继续传逗号字符串**（兼容旧代码），但含嵌套逗号的选择器（`:is(...)`）必须传数组。

### 2.12 样式表生命周期

| 项 | 内容 |
|---|---|
| 问题 | `injectCyberpunkStyles()` 见到同名 `<style>` 就 return；但卸载时不删，热卸载/重载会残留旧 CSS |
| 修复 | 注入前先移除本插件的旧表；函数返回 `disposeStyles`，在 `apply` 的 cleanup 里调用 |
| 位置 | ~`1588`、~`2936`、~`2970` |

---

## 3. 改动清单（相对上游 `0.2.1`）

| 文件 | 改动 |
|---|---|
| `package.json` | `version: 0.2.1-macos.5`；`dsh.client.inject` 增加 `@deepseek-ai/dsh-api-session-controller` |
| `lib/client.js` | 约 +384 / −317 行，涉及：开关说明文案 6 处、`startBottomGuard` 重写、音效监听与会话唤醒、`flashChip`/`chipQueue`/`watchStepEnds`/`tabLanding`/`registerChipFrame` 新增、`startHudFooter`→`Clock` slot、`startPendingPoll` 删除、`startNoticeObserver` 重写、`g()` 重写、对话区样式重写、`injectCyberpunkStyles` 返回 dispose、`apply` 清理补充、`exports.inject` 增加 `sessions` |

原版基线 SHA-256：`4dbbd8a364b186d1b439386d441a68567126a571779255038af0a57b16ce7d6b`
修复版 SHA-256：`a78fa52ab1d699a8be079f4a1c3aaec2579bdfd074b20195585362f3e90f9a6e`

备份目录（均为“改动前”的快照，可回退）：

- `dsh-cyberpunk-backup-20261208-193007`（上游原版）
- `dsh-cyberpunk-backup-20261208-195239`、`…201433`、`…202812`、`…203513`（各阶段）

---

## 4. 验证方法（无浏览器控制时）

已登录客户端无法用脚本访问，所以用“源码锚点 + 静态断言”替代：

### 4.1 客户端源码锚点是否还在

```sh
ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" - <<'JS'
const f=require('fs'),p=require('path').dirname(process.env.DSH_INSTALL_DIR);
const probes={
 'dsh-client-ui-conversation/src/client/input/editor/ComposerContentEditable.tsx':['data-composer-input'],
 'dsh-client-ui-conversation/src/client/skeleton/InputBar.tsx':['data-composer-card','data-composer-dock','aria-busy'],
 'dsh-client-ui-conversation/src/client/skeleton/ConversationContent.tsx':['data-conversation-region="chat"','conversation.hero.frame'],
 'dsh-client-ui-conversation/src/client/skeleton/ConversationSession.tsx':['data-conversation-tabs','conversation.session.header.utilities','data-conversation-header-corner'],
 'dsh-client-ui-goal/src/client/GoalBar.tsx':['data-goal-bar'],
 'dsh-client-ui-chat/src/client/chat/StatsPills.tsx':['data-composer-stat'],
 'dsh-client-ui-chat/src/client/chat/ChatView.tsx':['data-chat-flow','data-chat-following-tail'],
 'dsh-api-session-controller/src/client/sessions/service.ts':['eventSource'],
 'dsh-api-session-controller/src/client/contract/events.ts':['SessionEventChange'],
};
for(const [rel,keys] of Object.entries(probes)){
  const abs=p+'/'+rel; const ok=f.existsSync(abs);
  const s=ok?f.readFileSync(abs,'utf8'):'';
  console.log(ok?'OK  ':'MISS', rel, keys.map(k=>s.includes(k)?'✓':'✗'+k).join(' '));
}
JS
```

任何 `✗` 或 `MISS` 都意味着该功能需要重新适配。

### 4.2 生成样式是否按期门控

把 `injectCyberpunkStyles` 抽出来在 vm 里跑，检查生成的 CSS 同时含：

- `body:not(.cp-off-composer) [data-composer-card] [data-composer-input]`
- `body:not(.cp-off-missionDock) [data-goal-bar]`
- `body:not(.cp-off-statsHud) [data-composer-stat]`
- 四种按钮标签 `EXECUTE` / `STOP` / `RETRY` / `SENDING`
- **不含** `[class*='_pending']`、`[class*='_strip']`、`body:not(.cp-off-missionDock) [class*='_dock']`

### 4.3 标语优先级回归

用可控时钟替身跑 `chipQueue`：

- TIP 不顶掉 chunk/end/error
- 两个 chunk 排队（FIFO）
- end/error 清空排队
- error 不被 end 覆盖
- 换 session 立即清空

用假事件源跑 `watchStepEnds`：

- `replace` / `prepend` / `settle-assistant` 不触发
- `append` 里 `seq <= lastSeq` 去重
- `transient` 条目忽略
- 只看 `step/end`

### 4.4 HUD 与生成态组合

`SessionSignals` 在 `running × workingHud × stamina` 的 8 种组合下：不运行时返回 `null`；运行时按开关渲染对应子节点。

### 4.5 语法与一致性

```sh
ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" --check <插件>/lib/client.js
diff -qr ./dsh-cyberpunk-style-macos ~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style
```

### 4.6 布局/视觉仍需实机确认

静态断言**不能**证明：提示是否真的居中、是否真的避开原生按钮、`EXECUTE` 文字在 34px 按钮里是否清晰、语音播报是否自然。这些必须重启客户端后目视/试听。

---

## 5. 插件更新后重新检查的步骤

1. **对比版本与哈希**
   `cat ~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style/package.json` → 若回到 `0.2.1` 且 `lib/client.js` 哈希为 `4dbbd8a3…`，说明修复被覆盖。
2. **跑第 4.1 节锚点检查**，记录哪些标记消失了。
3. **逐个功能快速判定**（各 30 秒）：
   - 输入框打字有声？有黄光标？
   - 发送后标题栏下方/标签行是否出现 `GIG UP`？
   - 一轮结束后出现 `PREEM.`？执行中途出现 `GIG CHUNK // 步骤 NN`？
   - 生成中能看到 `PROCESSING_` 和体力条？
   - 输入框底部统计是等宽灰色、带 `⟨ ⟩`？
   - 有目标时目标栏是黄底 + `◈`，而统计区**没有**变黄？
   - 通知有黄框切角？错误通知是红边 + `FLATLINE`？
4. **按第 2 节的“原因”列逐条改**，不要只改表面选择器。
5. **改完先在工作区副本上做第 4 节验证，再部署**。

---

## 6. 常见陷阱（踩过的坑，勿重蹈）

1. **不要用 `conversation.session.header.corner`**：它是 `single` 槽，已被右侧栏展开按钮占用；抢了会让原生按钮消失。时钟用 `utilities`（`list`）。
2. **不要用 `[class*='_pending']` / `_strip` / `_dock` / `_accessory`** 这类宽泛哈希选择器：要么已不存在，要么会误伤其他区域。
3. **不要在 `apply` 外创建副作用**（定时器、全局监听）：必须放进 `ctx.effect` 并返回清理函数，否则热重载会叠加。
4. **不要改宿主的滚动行为**：宿主的 `useChatScroll` 已管理跟随/历史/折叠，插件只补“收缩后的小间隙”。
5. **不要用来路不明的 `Enter` 判“已发送”**：中文输入法确认候选词也会触发 Enter，且 Lexical 下事件目标不是 textarea。
6. **不要让 `chipQueue` 无上限排队**：当前实现会在完成/错误时清空，避免旧进度积压。
7. **不要给 `g()` 传含内嵌逗号的选择器字符串**（如 `:is(a, b)`），要用数组。
8. **注意成功 Toast 也是 `role="alert"`**，判错要看警告图标。
9. **不要把 `transform` 用在宿主按钮图标上**：宿主用 `transform` 做旋转/缩放，用 `translate` 属性才不冲突。
10. **`--dsh-composer-height` 不是通用预留量**，别再造 `padding-bottom: calc(...) !important`。

---

## 7. 如何重新应用（部署）

### 7.1 标准流程

```sh
# 1) 工作区副本自检
ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" --check ./dsh-cyberpunk-style-macos/lib/client.js

# 2) 备份当前全局插件（改动前快照）
cp -R ~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style \
      ./dsh-cyberpunk-backup-$(date +%Y%m%d-%H%M%S)

# 3) 覆盖两个文件（只需这两个）
cp ./dsh-cyberpunk-style-macos/lib/client.js \
   ~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style/lib/client.js
cp ./dsh-cyberpunk-style-macos/package.json \
   ~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style/package.json

# 4) 核对
diff -qr ./dsh-cyberpunk-style-macos ~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style
ELECTRON_RUN_AS_NODE=1 "$DSH_NODE_EXECUTABLE" --check \
  ~/.dsh/profiles/desktop/node_modules/dsh-cyberpunk-style/lib/client.js
```

> 为什么不 `plugin_manager install_bundle`：目标已安装，会返回 `already-installed`，必须先 `remove_bundle` 再装，反而会重拉远端覆盖修复。直接替换文件更稳。
>
> 写工作区外目录需要一次 `danger-full-access` 批准。**把两个文件放在同一次批准里操作**，不要逐个申请。

### 7.2 生效方式

**完全退出（⌘Q）并重开 DeepSeek Harness**。客户端插件在启动时加载，仅刷新页面不一定足够。

### 7.3 想彻底免疫覆盖（可选）

把 profile 依赖从 GitHub 改为本地链接，使更新不再拉远端：

```sh
# 建议先把副本移出工作区，放到稳定目录，例如 ~/.dsh/plugins/dsh-cyberpunk-style
dsh plugin --profile desktop remove dsh-cyberpunk-style
dsh plugin --profile desktop add ~/.dsh/plugins/dsh-cyberpunk-style
```

之后该插件只跟踪本地目录。**注意**：这会让插件不再随上游更新，需要手动合并上游改动。

---

## 8. 快速索引

| 功能 | 关键函数/样式 | 大致行号（macos.5） |
|---|---|---|
| 开关门控 | `g()` | 1582 |
| 样式注入/销毁 | `injectCyberpunkStyles()` | 1588 |
| 打字音效 | `onKeydown` / `onCompositionInput` / `wakeAudio` | 1248–1259 |
| 音效合成 | `ensureAudio` / `playKeyClick` / `playSend` / `playDone` / `playNotify` / `playError` | 1151–1225 |
| 标语发送 | `flashChip` | 1274 |
| TIP 轮播 | `startTipRotation` | 1278 |
| 步骤监听 | `watchStepEnds` | 1287 |
| 标语优先级 | `chipQueue` | 1307 |
| 标签行避让 | `tabLanding` | 1329 |
| 标语组件 | `registerChipFrame` | 1336 |
| 会话态/步骤注册 | `SessionSignals` | 1385 |
| 时钟 | `Clock` | 1431 |
| 通知监听 | `startNoticeObserver` | 1455 |
| 贴底补齐 | `startBottomGuard` | 942 |
| 对话区样式 | 按钮/输入框/生成态/统计/目标栏 | 1766–1862 |
| 代码块样式 | `[data-chat-flow-kind='assistant-step']` | 1943–1951 |
| 标语样式 | `.cp2077-chip*` | 1970–1982 |
| 挂载/清理 | `apply(ctx)` | 2931–3011 |
| 模块注入声明 | `exports.inject` | 3014 |

行号会随上游变化，**请以函数名为准检索**。
