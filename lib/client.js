window.__ModuleLoader__.load({
	id: "dsh-cyberpunk-style",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;

		// ════════════════════════════════════════════════════════════════
		// CYBERPUNK 2077 — NIGHT CITY theme for DeepSeek Harness Web UI.
		// Token layer + full identity layer: chamfered chrome, glitch, CRT,
		// HUD states, shard sessions, typewriter + message SFX, boot intro,
		// relic interference — plus the v2
		// pass: Kiroshi lock-on hover, combat state (stamina bar + NC loading
		// tips), slang chips, NC wall clock, hex data-stream,
		// hazard tape, EXECUTE RGB split, mobile/reduced-motion guards.
		// ════════════════════════════════════════════════════════════════
		// The palette/token layer was removed on purpose: overriding --dsw-*
		// variables fought every other UI plugin for the same slots. Only the
		// literal-color identity rules below remain.
		const THEME_ID = "cyberpunk2077";

		// ════════════════════════════════════════════════════════════════
		// SETTINGS MODEL — one flat key per switchable module.
		//
		// `cp-off-<key>` on <body> is the single contract the CSS layer
		// gates on (`body:not(.cp-off-x)` in front of every rule), and the
		// modules that own DOM nodes, timers, or the theme registration
		// also read the key at their call site. A switch in
		// Settings → 赛博朋克主题 therefore takes effect immediately: no
		// reload, no page reset.
		// ════════════════════════════════════════════════════════════════
		const CFG_KEY = "cp2077-cfg";
		const SECTION_ID = "cp2077";
		// Host-half endpoint (see lib/index.js): the only two settings that
		// live on the OS instead of in localStorage.
		const SYSTEM_ROUTE = "/cyberpunk2077/system";
		const GROUPS = [
			{ id: "base", label: "底座层", en: "BASE LAYER",
				note: "字体、造型与全局交互色。关掉这一组，2077 的底子就没了。" },
			{ id: "overlay", label: "叠层与氛围", en: "OVERLAYS",
				note: "盖在所有内容之上的扫描线、警示条纹与辉光。" },
			{ id: "sidebar", label: "左侧栏", en: "SIDEBAR",
				note: "会话列表的碎片稀有度、金光与 Kiroshi 锁定。" },
			{ id: "chat", label: "对话区", en: "COMPOSER & CHAT",
				note: "输入框、发送键、生成态 HUD、代码块与两条状态栏。" },
			{ id: "notice", label: "通知与弹窗", en: "NOTICES",
				note: "Toast、错误告警、确认弹窗的外观。" },
			{ id: "hud", label: "浮层 HUD", en: "HUD",
				note: "顶部状态标语与会话标题栏 NC 时钟。" },
			{ id: "motion", label: "动效与标签页", en: "MOTION & TAB",
				note: "开机转场、Relic 干扰，以及对浏览器标签页的接管。" },
			{ id: "audio", label: "声音", en: "AUDIO",
				note: "全部由 Web Audio 实时合成，不加载任何音频文件。" },
		];

		const TOGGLES = [
			// base
			{ key: "fonts", group: "base", label: "MiSans 字体", en: "MISANS FONTS", def: true,
			  desc: "从 jsDelivr 拉 4 个 MiSans 字重接管界面字体；代码仍用本地等宽栈。网络慢时会有一跳。" },
			{ key: "forceDark", group: "base", label: "锁定深色模式", en: "FORCE DARK", def: true,
			  desc: "写死 color-scheme: dark 并回写 data-ds-dark-theme。关掉后跟随宿主的明暗设置。" },
			{ key: "chamfer", group: "base", label: "全局切角", en: "CHAMFER", def: true,
			  desc: "全局按钮 7px 切角、通知 8px、代码块 9px——赛博朋克的那一刀。" },
			{ key: "scrollbar", group: "base", label: "滚动条与选区", en: "SCROLLBAR & SELECTION", def: true,
			  desc: "黄色半透明滚动条、黄底文本选区、复选框与单选框的黄强调色。" },
			{ key: "focusRing", group: "base", label: "焦点环", en: "FOCUS RING", def: true,
			  desc: "全局青色 1px 描边加 3px 光环。键盘导航更清楚，但可能与宿主自带的焦点环叠成两层。" },

			// overlay
			{ key: "scan", group: "overlay", label: "CRT 扫描线", en: "CRT SCANLINES", def: true,
			  desc: "全屏 1px 扫描线加 84px 网格与两团霓虹雾。在 125%/150% 缩放下容易出摩尔纹、字发灰。" },
			{ key: "hazard", group: "overlay", label: "警示条纹", en: "HAZARD TAPE", def: true,
			  desc: "应用外框顶部 3px 黄黑 45° 警示条纹。" },
			{ key: "headingGlow", group: "overlay", label: "标题辉光", en: "HEADING GLOW", def: true,
			  desc: "一级与二级标题的青色 12px 加黄色 30px 双层文字辉光。" },
			{ key: "logoGlitch", group: "overlay", label: "Logo 故障抖动", en: "LOGO GLITCH", def: true,
			  desc: "侧栏 Logo 变黄发光，每 5.5 秒做一次红青分离抖动。" },

			// sidebar
			{ key: "sessionRarity", group: "sidebar", label: "会话稀有度配色", en: "RARITY COLORS", def: true,
			  desc: "会话行左侧 2px 竖线按位置循环绿、青、紫、橙。与语义无关，置顶或分组后会跳色。" },
			{ key: "selectedGlow", group: "sidebar", label: "选中会话强化", en: "SELECTED ROW", def: true,
			  desc: "选中会话行：琥珀左边加黄色渐变底，内外两层黄光。" },
			{ key: "kiroshi", group: "sidebar", label: "Kiroshi 悬停", en: "KIROSHI HOVER", def: true,
			  desc: "悬停未选中的会话行时，一条青色扫描线扫过，四角出现瞄准括号。" },
			{ key: "sidebarChrome", group: "sidebar", label: "侧栏细节", en: "SIDEBAR CHROME", def: true,
			  desc: "侧栏青色内阴影、底部黄线、鱼形图标与 SVG 全部染黄。" },

			// chat
			{ key: "composer", group: "chat", label: "输入框", en: "COMPOSER", def: true,
			  desc: "输入框透明底加黄光标；聚焦时黄色 1px 描边与 18px 黄光。" },
			{ key: "executeHint", group: "chat", label: "发送键提示", en: "EXECUTE HINT", def: true,
			  desc: "悬停或聚焦时显示 EXECUTE、STOP 或 RETRY；发送中保留旋转图标并显示 SENDING。" },
			{ key: "primaryPulse", group: "chat", label: "主按钮脉冲", en: "BUTTON PULSE", def: true,
			  desc: "发送、停止、重试与发送中使用各自的提示色；宽窗口且未减弱动态效果时，每 2.8 秒呼吸一次。" },
			{ key: "workingHud", group: "chat", label: "生成态 HUD", en: "WORKING HUD", def: true,
			  desc: "会话运行时在输入框下方显示青黄旋转图与 PROCESSING_ 标签。" },
			{ key: "stamina", group: "chat", label: "体力条", en: "STAMINA BAR", def: true,
			  desc: "生成时在输入框下方加一条 108×2px 的青黄流光。" },
			{ key: "flavorLine", group: "chat", label: "空状态风味文本", en: "FLAVOR LINE", def: true,
			  desc: "空状态下那行 — NIGHT CITY LOCAL // 2077 — 的界面文案。" },
			{ key: "codeStyle", group: "chat", label: "代码块造型", en: "CODE BLOCKS", def: true,
			  desc: "代码块切角加左侧青边、行内代码黄字、引用块黄边。" },
			{ key: "missionDock", group: "chat", label: "目标栏", en: "MISSION DOCK", def: true,
			  desc: "目标栏黄色渐变底、菱形前缀与 0.14em 字距。" },
			{ key: "statsHud", group: "chat", label: "统计条", en: "STATS STRIP", def: true,
			  desc: "统计条改等宽字体、灰蓝色，并在两端加尖括号。" },
			{ key: "pinBottom", group: "chat", label: "消息自动贴底", en: "PIN TO BOTTOM", def: true,
			  desc: "已贴底时，工作步骤收起并稳定后补齐 32px 内的小间隙；历史阅读、流式跟随与折叠动画交由客户端管理。" },

			// notice
			{ key: "notices", group: "notice", label: "通知与 Toast", en: "NOTICES", def: true,
			  desc: "通知与 Toast 换黄框切角、黄到深蓝渐变底，并从左侧滑入。" },
			{ key: "errorAlert", group: "notice", label: "错误告警", en: "ERROR ALERT", def: true,
			  desc: "错误通知改红边红纹，并触发 FLATLINE 标语与错误音效。" },
			{ key: "dialogs", group: "notice", label: "确认弹窗", en: "DIALOGS", def: true,
			  desc: "确认弹窗 8px 切角加 1px 黄边。" },

			// hud
			{ key: "chip", group: "hud", label: "状态标语", en: "SLANG CHIP", def: true,
			  desc: "GIG UP、GIG CHUNK、PREEM.、FLATLINE 与对话区居中；标签行空间不足时在其下方单独显示。" },
			{ key: "tips", group: "hud", label: "夜之城 TIP", en: "NC TIPS", def: true,
			  desc: "生成中每 6 秒轮换一条夜之城风味提示，复用同一个 chip。" },
			{ key: "clock", group: "hud", label: "NC 时钟与数据流", en: "NC CLOCK", def: true,
			  desc: "会话标题栏显示 HH:MM NC-TIME 与 0x 十六进制数据流。" },

			// motion
			{ key: "boot", group: "motion", label: "开机转场", en: "BOOT INTRO", def: true,
			  desc: "2.3 秒的 NIGHT CITY 开机转场，每个标签页会话只播一次。开关在下次加载时生效。" },
			{ key: "relic", group: "motion", label: "Relic 干扰", en: "RELIC GLITCH", def: true,
			  desc: "首次 25 到 45 秒后，每 40 到 70 秒一次 220ms 的全屏色偏与抖动。" },
			{ key: "tabTitle", group: "motion", label: "标签页标题", en: "TAB TITLE", def: true,
			  desc: "标题固定成 DSH // NC-TERMINAL，生成中加运行前缀，每 9 秒错一个字。" },
			{ key: "favicon", group: "motion", label: "标签页图标", en: "FAVICON", def: true,
			  desc: "把浏览器标签页图标换成黄底切角加青色小方块。" },

			// audio
			{ key: "type", group: "audio", label: "打字音效", en: "KEY CLICKS", def: true,
			  desc: "每次按键一声合成的机械声，空格与回车更低。" },
			{ key: "sfx", group: "audio", label: "消息与提示音", en: "MESSAGE SOUNDS", def: true,
			  desc: "发送、完成、通知与错误的音效。" },
			{ key: "johnny", group: "audio", label: "强尼彩蛋", en: "JOHNNY EGG", def: true,
			  desc: "在空输入框里输入 johnny 并发送：全屏去饱和、红青色散与撕线 2.6 秒，配一句台词和低频嗡鸣。" },
			{ key: "wakeEgg", group: "audio", label: "醒来彩蛋", en: "WAKE UP EGG", def: true,
			  desc: "在空输入框里输入 relic 并发送：2 秒黑屏 CRT 开机变形，浮出 WAKE UP, SAMURAI. / WE HAVE A CITY TO BURN. 与故障音。" },
			{ key: "eggConfirm", group: "audio", label: "彩蛋需二次确认", en: "EGG CONFIRM", def: false,
			  desc: "开启后，触发词第一次按 Enter 只播放彩蛋并扣下这条消息，再按一次 Enter 才真正发送。" },

		];

		// ── local zoom (not switches: continuous sliders) ──────────────────
		// Both are applied as CSS `zoom` on the app shell columns. The sidebar
		// additionally widens its grid track by the same factor, so its own
		// layout keeps the design width and never reflows or clips (a 4K
		// sidebar should get bigger, not just denser). The chat column keeps
		// the plain treatment: it has width to spare.
		const ZOOMS = [
			{ key: "zoomSide", cssVar: "--cp-zoom-sidebar", label: "左侧边栏缩放", en: "LEFT SIDEBAR ZOOM", def: 100, min: 80, max: 200, step: 5,
			  desc: "侧栏连同外框一起加宽，内容按同一比例放大，内部排版不会被挤压。4K 屏上侧栏偏小时往上调，100% 为原始大小。" },
			{ key: "zoomRight", cssVar: "--cp-zoom-rightbar", label: "右侧边栏缩放", en: "RIGHT SIDEBAR ZOOM", def: 100, min: 80, max: 200, step: 5,
			  desc: "右侧面板内的所有内容一起放大，外框轨道同步加宽，所以面板不会被压窄、内部也不会换行。面板收起时滑杆仍然保留设置。" },
			{ key: "zoomChat", cssVar: "--cp-zoom-chat", label: "对话区缩放", en: "CHAT ZOOM", def: 100, min: 80, max: 200, step: 5,
			  desc: "消息正文、代码块与输入框一起放大。内容列有最大宽度，放大后左右空白会一起收窄。" },
			{ key: "zoomSettings", cssVar: "--cp-zoom-settings", label: "设置页缩放", en: "SETTINGS ZOOM", def: 100, min: 80, max: 200, step: 5,
			  desc: "把设置面板整体放大，连同左侧导航与这一页的所有控件；面板尺寸会按屏幕高度自动收住，不会顶出窗口。" },
			{ key: "zoomAccount", cssVar: "--cp-zoom-account", label: "账号菜单缩放", en: "ACCOUNT MENU ZOOM", def: 100, min: 80, max: 200, step: 5,
			  desc: "左下角头像弹出的那个小菜单（设置、意见反馈、退出登录）。它浮在窗口最上层，放大后依旧贴着头像，不会跑位。" }
		];

		// One knob for all of them. Dragging it writes every zoom at once; the
		// row then reads the common value, or「混合」once they diverge.
		const ZOOM_ALL = {
			key: "zoomAll",
			label: "全局统一缩放",
			en: "GLOBAL ZOOM",
			def: 100,
			min: 80,
			max: 200,
			step: 5,
			desc: "一次把左侧边栏、右侧边栏、对话区、设置页和账号菜单都调到这个比例。之后单独微调某一块，这里会显示「混合」，再拖一次就重新统一。"
		};

		// Rendered inside the zoom block (it is a positioning preference, not a
		// skin switch), but stored and toggled exactly like one.
		const CENTER_CHAT = {
			key: "centerChat",
			label: "对话区居中",
			en: "CENTER CHAT",
			desc: "让对话内容相对显示器居中，忽略左侧边栏占用的宽度；侧栏越宽，效果越明显。"
		};

		// ── zoom readout badges (the Ctrl+wheel overlay) ───────────────────
		// One badge per zoomable panel, each with an independent look: skin,
		// size, opacity, hold time, content mode and offsets.
		const BADGES = [
			{ key: "hudSide", id: "cp2077-zoomhud-side", zoom: "zoomSide", place: "side",
			  label: "左侧边栏读数牌", en: "LEFT READOUT",
			  desc: "滚轮调节左侧栏缩放时，浮在会话列表中下部的百分比牌。" },
			{ key: "hudRight", id: "cp2077-zoomhud-right", zoom: "zoomRight", place: "side",
			  label: "右侧边栏读数牌", en: "RIGHT READOUT",
			  desc: "滚轮调节右侧栏缩放时，浮在右侧面板中下部的百分比牌。" },
			{ key: "hudChat", id: "cp2077-zoomhud-chat", zoom: "zoomChat", place: "chat",
			  label: "对话区读数牌", en: "CHAT READOUT",
			  desc: "滚轮调节对话区缩放时，浮在输入框正上方的百分比牌。" }
		];
		const SKINS = [
			{ id: "cyber", label: "经典", en: "CYBER", desc: "切角面板、黄边、青色小标题" },
			{ id: "minimal", label: "极简", en: "MINIMAL", desc: "无底板，只有细边框与细体数字" },
			{ id: "holo", label: "全息", en: "HOLO", desc: "青蓝半透明底、扫描线纹理、青色光晕" },
			{ id: "neon", label: "霓虹", en: "NEON", desc: "玫红到紫渐变、强外发光、红青光差" }
		];
		const TEXTS = [
			{ id: "both", label: "双语", en: "BILINGUAL", desc: "面板名小标题 + 百分比" },
			{ id: "num", label: "纯数字", en: "NUMBER", desc: "只留百分比，最干净" },
			{ id: "ratio", label: "数字+倍率", en: "RATIO", desc: "百分比后面再挂一个 1.05× 倍率" }
		];
		const HUD_NUMS = [
			{ name: "Scale", label: "尺寸", en: "SIZE", def: 100, min: 70, max: 160, step: 5, unit: "%" },
			{ name: "Alpha", label: "不透明度", en: "OPACITY", def: 100, min: 30, max: 100, step: 5, unit: "%" },
			{ name: "Hold", label: "停留时长", en: "HOLD", def: 3, min: 1, max: 8, step: 1, unit: "s" },
			{ name: "X", label: "水平偏移", en: "OFFSET X", def: 0, min: -40, max: 40, step: 2, unit: "%" },
			{ name: "Y", label: "垂直偏移", en: "OFFSET Y", def: 0, min: -40, max: 40, step: 2, unit: "%" }
		];
		const hudKey = (badge, name) => badge + name;

		// Three one-click postures for the settings page. `null` means "keep
		// every switch on"; the other two list exactly what survives.
		const PRESET_CALM = [
			"fonts", "forceDark", "chamfer", "scrollbar", "focusRing",
			"selectedGlow", "sidebarChrome",
			"composer", "executeHint", "primaryPulse", "workingHud", "flavorLine",
			"codeStyle", "missionDock", "statsHud",
			"notices", "errorAlert", "dialogs"
		];
		const PRESET_MINIMAL = [
			"fonts", "chamfer", "scrollbar",
			"composer", "codeStyle"
		];
		const CFG_DEFAULTS = {};
		for (const toggle of TOGGLES) CFG_DEFAULTS[toggle.key] = toggle.def !== false;
		for (const zoom of ZOOMS) CFG_DEFAULTS[zoom.key] = zoom.def;
		// Lives inside the local-zoom block rather than in a switch group: it
		// only applies while the chat column is zoomed or the sidebar is wide.
		CFG_DEFAULTS.centerChat = false;
		// First-run guide: shown once on a fresh install and dismissed by its
		// own close button. Stored like any other preference, so a user who
		// dismisses it never sees it again.
		CFG_DEFAULTS.guide = true;
		CFG_DEFAULTS[ZOOM_ALL.key] = ZOOM_ALL.def;
		// Readout badges: one switch + one skin + one content mode each, plus
		// the numeric knobs shared by both (size / opacity / hold / offsets).
		const NUM_SPECS = new Map();
		const ENUM_OPTIONS = new Map();
		for (const zoom of ZOOMS) NUM_SPECS.set(zoom.key, zoom);
		NUM_SPECS.set(ZOOM_ALL.key, ZOOM_ALL);
		for (const badge of BADGES) {
			CFG_DEFAULTS[badge.key + "Show"] = true;
			CFG_DEFAULTS[badge.key + "Skin"] = "cyber";
			CFG_DEFAULTS[badge.key + "Text"] = "both";
			ENUM_OPTIONS.set(badge.key + "Skin", SKINS.map((skin) => skin.id));
			ENUM_OPTIONS.set(badge.key + "Text", TEXTS.map((text) => text.id));
			for (const field of HUD_NUMS) {
				const key = hudKey(badge.key, field.name);
				CFG_DEFAULTS[key] = field.def;
				NUM_SPECS.set(key, field);
			}
		}
		let cfg = { ...CFG_DEFAULTS };
		let cfgRev = 0;
		const cfgListeners = new Set();
		const cfgPainters = [];
		let themeApi = null;
		let origTitle = null;
		let titlePinned = false;
		let origFavicon = null;
		let faviconPinned = false;
		let lastInset = "";
		// The account popover, discovered while it is open (see findAccountMenu).
		let accountMenu = null;
		let accountTriggerNode = null;
		// The node the right-sidebar zoom is currently applied to, so it can be
		// cleared when the panel unmounts or is replaced by another tab.
		let rightZoomNode = null;
		// Result of the "does this DSH build still look like the one we target?"
		// probe. Every selector in this plugin is tied to a build-hashed class
		// prefix, so a DSH upgrade can silently turn whole features into no-ops.
		// The settings page turns this into a warning strip instead of leaving
		// the user guessing.
		const shellState = { checked: false, missing: [] };

		function loadCfg() {
			try {
				const raw = localStorage.getItem(CFG_KEY);
				if (raw === null) return;
				const parsed = JSON.parse(raw);
				if (parsed === null || typeof parsed !== "object") return;
				// Dropped features leave orphan keys behind — the two easter-egg
				// switches and their debug log went away in 0.2.1. Rewrite the
				// stored JSON so it keeps describing what this build can do.
				const known = Object.keys(CFG_DEFAULTS);
				let pruned = false;
				for (const key of Object.keys(parsed)) {
					if (known.indexOf(key) !== -1) continue;
					delete parsed[key];
					pruned = true;
				}
				if (pruned) {
					try { localStorage.setItem(CFG_KEY, JSON.stringify(parsed)); } catch {}
				}
				for (const key of Object.keys(CFG_DEFAULTS)) {
					const def = CFG_DEFAULTS[key];
					const value = parsed[key];
					if (typeof def === "boolean") {
						if (typeof value === "boolean") cfg[key] = value;
						continue;
					}
					if (typeof def === "number") {
						const spec = NUM_SPECS.get(key);
						if (spec !== undefined && typeof value === "number" && isFinite(value)) cfg[key] = clampZoom(spec, value);
						continue;
					}
					const options = ENUM_OPTIONS.get(key) || [];
					if (options.indexOf(value) !== -1) cfg[key] = value;
				}
			} catch {}
		}
		function saveCfg() {
			try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch {}
		}
		function subscribeCfg(listener) {
			cfgListeners.add(listener);
			return () => { cfgListeners.delete(listener); };
		}
		function emitCfg(key) {
			cfgRev++;
			for (const listener of Array.from(cfgListeners)) {
				try { listener(key); } catch (e) { console.error("dsh-cyberpunk-style: settings listener failed", e); }
			}
		}
		// One setter for every kind of value: bool switch, stepped number, enum id.
		function setCfg(key, value) {
			if (!Object.prototype.hasOwnProperty.call(CFG_DEFAULTS, key)) return;
			const def = CFG_DEFAULTS[key];
			let next;
			if (typeof def === "boolean") next = value === true;
			else if (typeof def === "number") {
				const spec = NUM_SPECS.get(key);
				if (spec === undefined) return;
				next = clampZoom(spec, Number(value));
				if (!isFinite(next)) return;
			} else {
				if ((ENUM_OPTIONS.get(key) || []).indexOf(value) === -1) return;
				next = value;
			}
			if (cfg[key] === next) return;
			cfg[key] = next;
			saveCfg();
			syncRuntime();
			emitCfg(key);
			if (next === true && (key === "type" || key === "sfx")) playNotify();
		}
		function applyPatch(patch) {
			const touched = [];
			for (const key of Object.keys(patch)) {
				if (!Object.prototype.hasOwnProperty.call(CFG_DEFAULTS, key)) continue;
				const def = CFG_DEFAULTS[key];
				let next;
				if (typeof def === "boolean") next = patch[key] === true;
				else if (typeof def === "number") {
					const spec = NUM_SPECS.get(key);
					if (spec === undefined) continue;
					next = clampZoom(spec, Number(patch[key]));
					if (!isFinite(next)) continue;
				} else {
					if ((ENUM_OPTIONS.get(key) || []).indexOf(patch[key]) === -1) continue;
					next = patch[key];
				}
				if (cfg[key] === next) continue;
				cfg[key] = next;
				touched.push(key);
			}
			if (touched.length === 0) return;
			saveCfg();
			syncRuntime();
			emitCfg(touched);
		}

		function clampZoom(spec, value) {
			const stepped = Math.round(value / spec.step) * spec.step;
			return Math.max(spec.min, Math.min(spec.max, stepped));
		}
		// Keyed lookup: the rows, the wheel mapping and the readout badges all
		// resolve specs this way, so adding a fourth/fifth zoom needs no index
		// arithmetic anywhere.
		function zoomSpec(key) {
			for (const zoom of ZOOMS) if (zoom.key === key) return zoom;
			return ZOOMS[0];
		}
		function badgeOf(key) {
			for (const badge of BADGES) if (badge.zoom === key) return badge;
			return null;
		}
		function setZoom(key, value) {
			// The global knob is a writer, not a fourth independent value: it
			// stamps every panel so the three stay in step until one is nudged.
			if (key === ZOOM_ALL.key) {
				const next = clampZoom(ZOOM_ALL, Number(value));
				const patch = { [ZOOM_ALL.key]: next };
				for (const zoom of ZOOMS) patch[zoom.key] = next;
				applyPatch(patch);
				return;
			}
			setCfg(key, value);
		}
		// Every zoom is plain CSS `zoom` on the target; the matching CSS rule
		// keeps it filling its grid track (see the note there).
		function applyZoom() {
			const root = document.documentElement;
			if (root === null) return;
			for (const zoom of ZOOMS) {
				const value = clampZoom(zoom, Number(cfg[zoom.key]) || zoom.def);
				root.style.setProperty(zoom.cssVar, String(value / 100));
			}
			syncShellTracks();
			applyCenterChat();
			applyRightZoom();
			applyAccountZoom();
		}

		// The right sidebar is not one flat box: the shell gives it a grid
		// column, the panel itself is an absolutely positioned child of that
		// column, wrapped by a `display: contents` session node (which has no
		// box at all, so zooming it would do nothing). Scale the panel node —
		// the one that actually paints the sidebar — and fall back to the
		// column when the panel has not mounted yet.
		function rightPanelRoot() {
			const col = document.querySelector("[class*='_rightbarCol']");
			if (col === null) return null;
			const box = typeof col.getBoundingClientRect === "function" ? col.getBoundingClientRect() : null;
			if (box !== null && box.width < 2) return null;
			const session = col.querySelector("[data-sidebar-right-session]:not([hidden])");
			if (session !== null && session.firstElementChild !== null) return session.firstElementChild;
			return col;
		}

		function applyRightZoom() {
			const target = rightPanelRoot();
			if (rightZoomNode !== null && rightZoomNode !== target) {
				rightZoomNode.style.removeProperty("zoom");
				rightZoomNode = null;
			}
			if (target === null) return;
			const spec = zoomSpec("zoomRight");
			const value = clampZoom(spec, Number(cfg.zoomRight) || spec.def);
			const factor = value / 100;
			if (Math.abs(factor - 1) < 0.001) {
				target.style.removeProperty("zoom");
				rightZoomNode = null;
				return;
			}
			target.style.zoom = String(factor);
			rightZoomNode = target;
		}


		// The account menu is a portalled popover, so it has no stable class of
		// its own. It is found through the trigger's `aria-expanded` and tagged
		// with `data-cp-account-menu` for as long as it stays open.
		function findAccountMenu() {
			if (accountMenu !== null) {
				if (accountMenu.isConnected !== false) return accountMenu;
				accountMenu = null;
			}
			const tagged = document.querySelector("[data-cp-account-menu]");
			if (tagged !== null) {
				accountMenu = tagged;
				return tagged;
			}
			const trigger = accountTrigger();
			if (trigger === null || trigger.getAttribute("aria-expanded") !== "true") return null;
			const menus = document.querySelectorAll("[role='menu']");
			const last = menus.length === 0 ? null : menus[menus.length - 1];
			if (last === null) return null;
			last.setAttribute("data-cp-account-menu", "");
			accountMenu = last;
			return last;
		}

		function accountTrigger() {
			if (accountTriggerNode !== null) {
				if (accountTriggerNode.isConnected !== false) return accountTriggerNode;
				accountTriggerNode = null;
			}
			const buttons = document.querySelectorAll("button");
			for (const button of buttons) {
				const label = String(button.getAttribute("aria-label") || "");
				if (button.getAttribute("aria-haspopup") === "menu" && (label === "账号菜单" || label === "Account menu" || label === "Account Menu")) {
					accountTriggerNode = button;
					return button;
				}
			}
			return null;
		}

		function applyAccountZoom() {
			const menu = findAccountMenu();
			const spec = zoomSpec("zoomAccount");
			const factor = clampZoom(spec, Number(cfg.zoomAccount) || spec.def) / 100;
			if (menu === null) return;
			if (Math.abs(factor - 1) < 0.001) {
				menu.style.zoom = "";
				return;
			}
			// The popover is bottom-anchored to the trigger, and `zoom` changes
			// the layout box (not just the paint), so it grows upward from that
			// edge and stays glued to the avatar.
			menu.style.zoom = String(factor);
		}

		// A magnified column is widened track-for-track so the column keeps its
		// design width in CSS px. Without this the column would be squeezed to
		// 1/factor of its width and its own layout would reflow — the sidebar
		// footer clipped, the right panel's rows wrapping.
		// The frame's inline template is
		//   `${sidebar}px minmax(min, 1fr) minmax(0px, ${rightbar}px)`
		// so track 1 is a leading px token and track 3 is the last minmax.
		// Whole pixel values stay whole ("325px", not "325.00px") because this
		// string lands in an inline `grid-template-columns`.
		function trackPx(value) {
			const text = value.toFixed(2);
			return (text.endsWith(".00") ? text.slice(0, -3) : text) + "px";
		}

		function syncShellTracks() {
			const root = document.documentElement;
			const body = document.body;
			if (root === null || body === null || body === undefined) return;
			const frame = document.querySelector("[class*='_frame']");
			const inline = frame !== null && frame.style !== undefined && frame.style !== null
				? String(frame.style.gridTemplateColumns || "")
				: "";
			let template = inline;
			const sideFactor = clampZoom(zoomSpec("zoomSide"), Number(cfg.zoomSide) || 100) / 100;
			const rightFactor = clampZoom(zoomSpec("zoomRight"), Number(cfg.zoomRight) || 100) / 100;
			// Track 1 — the left sidebar.
			const head = /^\s*([\d.]+)px\b/.exec(template);
			const baseSide = head === null ? 0 : parseFloat(head[1]);
			let sideTrack = baseSide;
			if (head !== null && Math.abs(sideFactor - 1) > 0.001) {
				sideTrack = baseSide * sideFactor;
				template = trackPx(sideTrack) + template.slice(head[0].length);
			}
			// Track 3 — the right panel. `minmax(0px, 0px)` means it is closed.
			const tail = /minmax\(\s*([\d.]+)px\s*,\s*([\d.]+)px\s*\)\s*$/.exec(template);
			const baseRight = tail === null ? 0 : parseFloat(tail[2]);
			let rightTrack = baseRight;
			const rightWide = tail !== null && baseRight > 0
				&& frame.getAttribute("data-rightbar-collapsed") === null;
			if (tail !== null && rightWide && Math.abs(rightFactor - 1) > 0.001) {
				// The panel can only grow by taking width from the conversation,
				// so the widened track is capped to what is left after the
				// sidebar and the shell's own 400px centre minimum. Without the
				// cap a 4K-sized zoom would crush the chat to its floor.
				const sideNow = /^\s*([\d.]+)px\b/.exec(template);
				const sidePx = sideNow === null ? 0 : parseFloat(sideNow[1]);
				const viewport = Number(root.clientWidth) || 0;
				const room = viewport > 0 ? Math.max(0, viewport - sidePx - 400) : Infinity;
				const wanted = baseRight * rightFactor;
				const capped = Math.min(wanted, room);
				if (capped > baseRight) {
					rightTrack = capped;
					template = template.slice(0, tail.index)
						+ "minmax(" + trackPx(parseFloat(tail[1]) * rightFactor)
						+ ", " + trackPx(capped) + ")";
				}
			}
			// The column drag handles are absolutely positioned at the widths the
			// shell knows about (`left: cols.sidebar` for the left one, `left:
			// viewport - normal.rightbar` for the right one). A widened track
			// leaves them buried inside the panels, so the width drag looks dead
			// after a zoom. Shift each handle by the exact amount its track grew.
			const handleSide = sideTrack - baseSide;
			const handleRight = rightTrack - baseRight;
			if (handleSide > 0.5) root.style.setProperty("--cp-handle-dx", trackPx(handleSide));
			else root.style.removeProperty("--cp-handle-dx");
			if (handleRight > 0.5) root.style.setProperty("--cp-handle-dx-right", trackPx(-handleRight));
			else root.style.removeProperty("--cp-handle-dx-right");
			const changed = template !== inline;
			if (!changed) {
				root.style.removeProperty("--cp-sidebar-track");
				body.classList.remove("cp-zoom-side");
				return;
			}
			root.style.setProperty("--cp-sidebar-track", template);
			body.classList.add("cp-zoom-side");
		}

		// Centering the conversation on the monitor instead of on the area to the
		// right of the sidebar. The content column is centered inside its own
		// box (`margin: 0 auto`), so the box has to lose a slice on its right to
		// move that center onto the monitor's center:
		//   content center = (sidebarRight + columnRight - inset) / 2 = viewport / 2
		//   inset = sidebarRight + columnRight - viewport
		// With no right panel columnRight equals the viewport width and the inset
		// degrades to the sidebar width; with the right panel open it shrinks by
		// exactly that panel's width. Padding (not a transform) keeps the panel
		// background full width and the scrollbar at the pane edge.
		// `--cp-chat-inset` is in the chat column's own CSS px, hence / zoom.
		function applyCenterChat() {
			const root = document.documentElement;
			const body = document.body;
			if (root === null || body === null || body === undefined) return;
			const on = cfg.centerChat === true;
			body.classList.toggle("cp-center-chat", on);
			if (!on) {
				root.style.removeProperty("--cp-chat-inset");
				lastInset = "";
				return;
			}
			const col = document.querySelector("[class*='_sidebarCol']");
			const center = document.querySelector("[class*='_centerCol']");
			// Before the shell exists nothing can be measured: leave the var off
			// so the layout stays untouched until the first real pass.
			if (col === null && center === null) {
				root.style.removeProperty("--cp-chat-inset");
				lastInset = "";
				return;
			}
			const scroll = document.querySelector("[class*='_scrollBody']");
			const viewport = Number(root.clientWidth) || 0;
			const left = col === null ? 0 : col.getBoundingClientRect().right;
			const right = center === null ? viewport : center.getBoundingClientRect().right;
			// The content column is centered inside the scroll body's CONTENT box,
			// which is narrower than the pane by the scrollbar gutter.
			let gutter = 0;
			if (scroll !== null) {
				const rect = scroll.getBoundingClientRect();
				gutter = Math.max(0, rect.width - Number(scroll.clientWidth || 0));
			}
			const zoom = clampZoom(zoomSpec("zoomChat"), Number(cfg.zoomChat) || 100) / 100;
			const inset = Math.max(0, left + right - viewport - gutter);
			const value = (inset / zoom).toFixed(2) + "px";
			if (value !== lastInset) {
				lastInset = value;
				console.info("[cyberpunk2077] 对话区居中 inset=" + value + " (sidebar=" + left.toFixed(0) +
					" column=" + right.toFixed(0) + " viewport=" + viewport + " gutter=" + gutter.toFixed(0) + ")");
			}
			root.style.setProperty("--cp-chat-inset", value);
		}

		// Track width changes on drag/resize/collapse: re-apply the sidebar track
		// and re-measure the centering offset without touching any layout knob.
		// The shell renders AFTER the plugin applies, so nothing here is resolved
		// once at start-up: every pass re-queries the three shell columns and
		// re-binds the observers when they turn out to be new nodes. A slow
		// interval catches late mounts (panels, drawer layout) without watching
		// every message mutation.
		// One-shot probe of the shell selectors this plugin depends on. It runs
		// lazily from the layout watcher because the shell mounts after apply().
		// A DSH release that renames the CSS-module hashes shows up here as a
		// missing anchor, and the settings page can say so out loud.
		function checkShell() {
			if (shellState.checked) return;
			if (document.querySelector("[class*='_frame']") === null) return;
			const probes = [
				["_frame", "应用外框"],
				["_sidebarCol", "左侧栏"],
				["_centerCol", "对话区"]
			];
			const missing = [];
			for (const probe of probes) {
				if (document.querySelector("[class*='" + probe[0] + "']") === null) missing.push(probe[1]);
			}
			shellState.checked = true;
			shellState.missing = missing;
			if (missing.length > 0) emitCfg("shell");
		}

		// Called when the settings page mounts: at that point the app shell is
		// definitely on screen, so a missing anchor is real drift rather than a
		// mount race.
		function checkShellNow() {
			shellState.checked = false;
			checkShell();
			if (!shellState.checked) {
				// The frame itself is gone — that is exactly the drift we warn
				// about, so record it instead of staying silent.
				shellState.checked = true;
				shellState.missing = ["应用外框", "左侧栏", "对话区"];
			}
			emitCfg("shell");
		}

		function startLayoutWatch() {
			let raf = 0;
			let bound = { frame: null, side: null, right: null, center: null };
			let resizeObserver = null;
			let styleObserver = null;
			const relayout = () => {
				syncShellTracks();
				applyCenterChat();
				applyAccountZoom();
				// The right panel is remounted when its tabs change, which drops
				// the inline zoom, so re-apply it on every layout pass.
				applyRightZoom();
				checkShell();
			};
			const schedule = () => {
				if (typeof requestAnimationFrame !== "function") { rebind(); relayout(); return; }
				if (raf !== 0) return;
				raf = requestAnimationFrame(() => { raf = 0; rebind(); relayout(); });
			};
			function rebind() {
				const frame = document.querySelector("[class*='_frame']");
				const side = document.querySelector("[class*='_sidebarCol']");
				const right = document.querySelector("[class*='_rightbarCol']");
				const center = document.querySelector("[class*='_centerCol']");
				if (frame === bound.frame && side === bound.side && right === bound.right && center === bound.center) return;
				if (resizeObserver !== null) { resizeObserver.disconnect(); resizeObserver = null; }
				if (styleObserver !== null) { styleObserver.disconnect(); styleObserver = null; }
				bound = { frame, side, right, center };
				if (typeof ResizeObserver === "function") {
					resizeObserver = new ResizeObserver(schedule);
					if (side !== null) resizeObserver.observe(side);
					if (right !== null) resizeObserver.observe(right);
					if (center !== null) resizeObserver.observe(center);
					if (frame !== null) resizeObserver.observe(frame);
				}
				if (frame !== null) {
					styleObserver = new MutationObserver(schedule);
					styleObserver.observe(frame, { attributes: true, attributeFilter: ["style"] });
				}
			}
			// The account popover is portalled in on click, so the click itself is
			// the signal: re-check on the next frame and once more after the
			// portal has actually mounted.
			let clickTimer = 0;
			const onClick = () => {
				if (typeof requestAnimationFrame === "function") requestAnimationFrame(applyAccountZoom);
				else applyAccountZoom();
				if (clickTimer !== 0) clearTimeout(clickTimer);
				clickTimer = setTimeout(() => { clickTimer = 0; applyAccountZoom(); }, 60);
			};
			document.addEventListener("click", onClick, true);
			window.addEventListener("resize", schedule);
			const burst = [];
			for (const delay of [0, 120, 400, 1000, 2200, 4000]) {
				burst.push(setTimeout(() => { rebind(); relayout(); }, delay));
			}
			const deadline = Date.now() + 60000;
			const sweep = setInterval(() => {
				if (bound.frame !== null && bound.side !== null && bound.center !== null) return;
				if (Date.now() > deadline) { clearInterval(sweep); return; }
				const before = bound;
				rebind();
				if (bound !== before) relayout();
			}, 2000);
			rebind();
			relayout();
			return () => {
				window.removeEventListener("resize", schedule);
				document.removeEventListener("click", onClick, true);
				if (clickTimer !== 0) clearTimeout(clickTimer);
				for (const id of burst) clearTimeout(id);
				clearInterval(sweep);
				if (resizeObserver !== null) resizeObserver.disconnect();
				if (styleObserver !== null) styleObserver.disconnect();
				if (raf !== 0 && typeof cancelAnimationFrame === "function") cancelAnimationFrame(raf);
			};
		}

		// On-screen zoom readout. Two overlays (one over the sidebar, one just
		// above the composer) echo the slider value while Ctrl+wheel is turning;
		// they fade out after the configured hold. Pointer-transparent and above
		// every content layer so they never steal a click. Everything about them
		// — skin, size, opacity, hold, content mode, offset — is per badge and
		// lives in the 局部缩放 block of the settings page.
		const ZOOM_HUD = { timer: 0 };
		const SKIN_CLASSES = SKINS.map((skin) => "is-skin-" + skin.id);
		const TEXT_CLASSES = TEXTS.map((text) => "is-text-" + text.id);

		// Applies the stored look to a node. Cheap and idempotent, so it can run
		// from every settings change without rebuilding the element.
		function paintBadge(node, badge) {
			if (node === null) return;
			const skin = cfg[badge.key + "Skin"] || "cyber";
			const text = cfg[badge.key + "Text"] || "both";
			const scale = clampZoom(NUM_SPECS.get(badge.key + "Scale"), Number(cfg[badge.key + "Scale"]));
			const alpha = clampZoom(NUM_SPECS.get(badge.key + "Alpha"), Number(cfg[badge.key + "Alpha"]));
			node.classList.remove(...SKIN_CLASSES);
			node.classList.add("is-skin-" + skin);
			node.classList.remove(...TEXT_CLASSES);
			node.classList.add("is-text-" + text);
			node.style.setProperty("--cp-hud-scale", String(scale / 100));
			node.style.setProperty("--cp-hud-alpha", String(alpha / 100));
		}

		function ensureZoomHud(badge) {
			let node = document.getElementById(badge.id);
			if (node !== null) {
				paintBadge(node, badge);
				return node;
			}
			if (document.body === null || document.body === undefined) return null;
			node = document.createElement("div");
			node.id = badge.id;
			node.className = "cp2077-zoomhud";
			node.setAttribute("aria-hidden", "true");
			const eyebrow = document.createElement("span");
			eyebrow.className = "cp2077-zoomhud-en";
			eyebrow.textContent = badge.key === "hudSide" ? "SIDEBAR ZOOM" : "CHAT ZOOM";
			const value = document.createElement("span");
			value.className = "cp2077-zoomhud-val";
			const num = document.createElement("span");
			num.className = "cp2077-zoomhud-num";
			num.textContent = "100";
			const unit = document.createElement("span");
			unit.className = "cp2077-zoomhud-unit";
			unit.textContent = "%";
			const ratio = document.createElement("span");
			ratio.className = "cp2077-zoomhud-ratio";
			ratio.textContent = "1.00×";
			value.appendChild(num);
			value.appendChild(unit);
			value.appendChild(ratio);
			node.appendChild(eyebrow);
			node.appendChild(value);
			paintBadge(node, badge);
			document.body.appendChild(node);
			return node;
		}

		function placeZoomHud(badge, node) {
			const panel = badge.place === "chat"
				? document.querySelector("[class*='_centerCol']")
				: (badge.key === "hudRight" ? rightPanelRoot() : document.querySelector("[class*='_sidebarCol']"));
			if (panel === null) return false;
			const rect = panel.getBoundingClientRect();
			if (rect.width < 2 || rect.height < 2) return false;
			const dx = (Number(cfg[badge.key + "X"]) || 0) / 100 * rect.width;
			const dy = (Number(cfg[badge.key + "Y"]) || 0) / 100 * rect.height;
			let left = rect.left + rect.width / 2;
			let top = rect.top + rect.height * 0.68;
			if (badge.place === "chat") {
				// Just above the composer: anchor on the input card itself so the
				// readout follows the card when 对话区居中 shifts it left.
				const field = document.querySelector("[class*='_centerCol'] textarea");
				const card = field !== null && typeof field.closest === "function" ? field.closest("[class*='_card']") : null;
				let box = card === null ? null : card.getBoundingClientRect();
				if (box === null || box.width < 2 || box.height < 2) {
					const seat = document.querySelector("[class*='_composerSeat']");
					box = seat === null ? null : seat.getBoundingClientRect();
				}
				if (box !== null && box.width > 2) left = box.left + box.width / 2;
				top = box !== null && box.height > 2 ? box.top - 10 : rect.bottom - 150;
			}
			node.style.left = (left + dx).toFixed(1) + "px";
			node.style.top = Math.max(40, top + dy).toFixed(1) + "px";
			node.classList.add(badge.place === "chat" ? "is-chat" : "is-side");
			return true;
		}

		function hideZoomHud(badge) {
			const node = document.getElementById(badge.id);
			if (node !== null) node.classList.remove("is-on");
		}

		function flashZoomHud(zoomKey) {
			const badge = badgeOf(zoomKey);
			if (badge === null) return;
			for (const other of BADGES) if (other.key !== badge.key) hideZoomHud(other);
			if (cfg[badge.key + "Show"] !== true) { hideZoomHud(badge); return; }
			const node = ensureZoomHud(badge);
			if (node === null) return;
			const value = clampZoom(zoomSpec(zoomKey), Number(cfg[zoomKey]));
			const num = node.querySelector(".cp2077-zoomhud-num");
			if (num !== null) num.textContent = String(value);
			const ratio = node.querySelector(".cp2077-zoomhud-ratio");
			if (ratio !== null) ratio.textContent = (value / 100).toFixed(2) + "×";
			if (!placeZoomHud(badge, node)) return;
			node.classList.add("is-on");
			if (ZOOM_HUD.timer !== 0) clearTimeout(ZOOM_HUD.timer);
			const hold = clampZoom(NUM_SPECS.get(badge.key + "Hold"), Number(cfg[badge.key + "Hold"]));
			ZOOM_HUD.timer = setTimeout(() => {
				ZOOM_HUD.timer = 0;
				node.classList.remove("is-on");
			}, hold * 1000);
		}

		// Settings changes reach the live nodes without a reload.
		function syncHudBadges() {
			for (const badge of BADGES) {
				const node = document.getElementById(badge.id);
				if (node === null) continue;
				paintBadge(node, badge);
				if (cfg[badge.key + "Show"] !== true) node.classList.remove("is-on");
			}
		}

		function stopZoomHud() {
			if (ZOOM_HUD.timer !== 0) clearTimeout(ZOOM_HUD.timer);
			ZOOM_HUD.timer = 0;
			for (const badge of BADGES) {
				const node = document.getElementById(badge.id);
				if (node !== null) node.remove();
			}
		}

		// Ctrl + wheel over a panel adjusts that panel only. The gesture is
		// accumulated so trackpads (many small deltas) and mice (one 100–120
		// delta per notch) both step at a sane rate.
		function startWheelZoom() {
			const signs = {};
			const onWheel = (event) => {
				if (event === null || event === undefined) return;
				if (event.ctrlKey !== true && event.metaKey !== true) return;
				const target = event.target;
				if (target === null || target === undefined || typeof target.closest !== "function") return;
				let spec = null;
				if (target.closest("[class*='_sidebarCol']") !== null) spec = zoomSpec("zoomSide");
				else if (target.closest("[class*='_rightbarCol']") !== null) spec = zoomSpec("zoomRight");
				else if (target.closest("[class*='_centerCol']") !== null) spec = zoomSpec("zoomChat");
				if (spec === null) return;
				if (event.cancelable !== false) event.preventDefault();
				event.stopPropagation();
				const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
				const delta = event.deltaY * unit;
				if (delta === 0) return;
				const now = typeof event.timeStamp === "number" ? event.timeStamp : Date.now();
				const state = signs[spec.key];
				const fresh = state === undefined || now - state.at > 300 || (state.acc > 0) !== (delta > 0);
				const acc = (fresh ? 0 : state.acc) + delta;
				// One wheel notch in Chromium is deltaY 100: one notch, one step.
				if (Math.abs(acc) < 100) {
					signs[spec.key] = { acc, at: now };
					return;
				}
				signs[spec.key] = { acc: acc > 0 ? acc - 100 : acc + 100, at: now };
				const before = Number(cfg[spec.key]);
				setZoom(spec.key, before + (acc < 0 ? spec.step : -spec.step));
				if (Number(cfg[spec.key]) !== before) flashZoomHud(spec.key);
			};
			window.addEventListener("wheel", onWheel, { passive: false, capture: true });
			return () => window.removeEventListener("wheel", onWheel, { capture: true });
		}

		// Supplement the Host's per-Chat reading policy only after a settled shrink.
		// The Host owns history restoration, fold reservations and stream following.
		function startBottomGuard() {
			const states = new Map();
			let scanFrame = null;
			const attach = (flow) => {
				const list = flow.parentElement;
				const root = list?.parentElement;
				const scroller = flow.closest("[data-conversation-scroll]") || list;
				if (!root || !scroller) return () => {};
				const gap = () => Math.max(0, scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop);
				const follows = () => root.hasAttribute("data-chat-following-tail");
				let height = flow.getBoundingClientRect().height;
				let armed = follows() && gap() <= 2;
				let timer = null;
				const cancel = () => { clearTimeout(timer); timer = null; };
				const interrupt = () => { armed = false; cancel(); };
				const onScroll = () => {
					armed = follows() && gap() <= 2;
					cancel(); // Never correct a viewport that moved after the shrink.
				};
				const onKey = (event) => {
					if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) interrupt();
				};
				const resize = new ResizeObserver(() => {
					const nextHeight = flow.getBoundingClientRect().height;
					const shrankAtTail = armed && nextHeight < height - 1;
					height = nextHeight;
					cancel();
					armed = follows() && gap() <= 2;
					if (!cfg.pinBottom || !shrankAtTail || !follows()) return;
					// Host fold tail lasts 800ms. Any later size change cancels this landing.
					timer = setTimeout(() => {
						timer = null;
						if (!cfg.pinBottom || !flow.isConnected || !follows()) return;
						if (!flow.getClientRects().length || flow.hasAttribute("data-chat-motion")) return;
						if (flow.querySelector('[data-chat-history]:not([data-chat-history="idle"])')) return;
						const distance = gap();
						if (distance > 2 && distance <= 32) scroller.scrollTop += distance;
					}, 1200);
				});
				resize.observe(flow);
				scroller.addEventListener("scroll", onScroll, {passive: true});
				const gestures = ["wheel", "touchstart", "pointerdown", "beforematch"];
				for (const type of gestures) scroller.addEventListener(type, interrupt, {passive: true, capture: true});
				scroller.addEventListener("keydown", onKey, true);
				const unsubscribe = subscribeCfg(() => { cancel(); armed = follows() && gap() <= 2; });
				return () => {
					cancel(); resize.disconnect(); unsubscribe();
					scroller.removeEventListener("scroll", onScroll);
					for (const type of gestures) scroller.removeEventListener(type, interrupt, true);
					scroller.removeEventListener("keydown", onKey, true);
				};
			};
			const scan = () => {
				scanFrame = null;
				for (const [flow, dispose] of states) {
					if (!flow.isConnected) { dispose(); states.delete(flow); }
				}
				for (const flow of document.querySelectorAll("[data-chat-flow]")) {
					// Process groups also use data-chat-flow; only the outer transcript owns a viewport.
					if (!flow.parentElement?.closest('[data-chat-flow]') && !states.has(flow)) states.set(flow, attach(flow));
				}
			};
			if (typeof ResizeObserver === "undefined") return () => {};
			const observer = new MutationObserver(records => {
				if (scanFrame !== null) return;
				for (const rec of records) {
					for (const nodes of [rec.addedNodes, rec.removedNodes]) {
						for (const node of nodes) {
							if (node.nodeType !== 1 || !(node.matches("[data-chat-flow]") || node.querySelector("[data-chat-flow]"))) continue;
							scanFrame = requestAnimationFrame(scan);
							return;
						}
					}
				}
			});
			observer.observe(document.body, {childList: true, subtree: true});
			scan();
			return () => {
				observer.disconnect();
				if (scanFrame !== null) cancelAnimationFrame(scanFrame);
				for (const dispose of states.values()) dispose();
				states.clear();
			};
		}

		// Effects gate on body classes so CSS can switch them off cheaply.
		function applyCfgToBody() {
			const body = document.body;
			if (body === undefined || body === null) return;
			for (const toggle of TOGGLES) body.classList.toggle("cp-off-" + toggle.key, !cfg[toggle.key]);
			body.classList.toggle("cp-silent", !cfg.type && !cfg.sfx && !cfg.johnny && !cfg.wakeEgg);
		}

		// Runtime half: everything a body class cannot reach (a style node
		// carrying @import, the tab identity).
		function syncRuntime() {
			applyCfgToBody();
			applyZoom();
			syncFonts();
			syncDarkLock();
			syncTabIdentity();
			syncHudBadges();
			refreshPainters();
		}

		// MiSans lives in its own style node: @import must lead its sheet and
		// no selector can gate an at-rule.
		function syncFonts() {
			const existing = document.getElementById("cp2077-fonts");
			if (!cfg.fonts) {
				if (existing !== null) existing.remove();
				return;
			}
			if (existing !== null || document.head === null) return;
			const style = document.createElement("style");
			style.id = "cp2077-fonts";
			style.textContent = [
				"@import url('https://cdn.jsdelivr.net/npm/misans@4.1.0/lib/Normal/MiSans-Regular.min.css');",
				"@import url('https://cdn.jsdelivr.net/npm/misans@4.1.0/lib/Normal/MiSans-Medium.min.css');",
				"@import url('https://cdn.jsdelivr.net/npm/misans@4.1.0/lib/Normal/MiSans-Semibold.min.css');",
				"@import url('https://cdn.jsdelivr.net/npm/misans@4.1.0/lib/Normal/MiSans-Bold.min.css');",
				"body {",
				"  --dsw-font-family: 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  --ds-font-family-code: 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei';",
				"}"
			].join("\n");
			document.head.appendChild(style);
		}

		// Migration only. Earlier versions registered a `cyberpunk2077` theme and
		// forced the app onto it, which overrode every other UI plugin's palette.
		// That layer is gone; this just hands the preference back if a previous
		// install left it pointing at the theme we no longer provide.
		function releaseStaleTheme() {
			const api = themeApi;
			if (api === null) return;
			try {
				const snap = api.getTheme();
				if (snap.active === THEME_ID || snap.preference === THEME_ID) api.setTheme("system");
			} catch {}
		}

		function syncDarkLock() {
			const root = document.documentElement;
			if (root === null) return;
			const body = document.body;
			if (cfg.forceDark) {
				root.style.colorScheme = "dark";
				if (body !== undefined && body !== null) body.toggleAttribute("data-ds-dark-theme", true);
				return;
			}
			root.style.colorScheme = "";
			if (body !== undefined && body !== null) body.removeAttribute("data-ds-dark-theme");
		}

		const CP_FAVICON = (() => {
			const svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'>"
				+ "<rect width='32' height='32' fill='#05070d'/>"
				+ "<polygon points='6,3 26,3 29,6 29,26 26,29 3,29 3,6' fill='#fce300'/>"
				+ "<polygon points='10,8 22,8 24,10 24,22 22,24 8,24 8,10' fill='#05070d'/>"
				+ "<rect x='12' y='12' width='8' height='8' fill='#00f0ff'/></svg>";
			return "data:image/svg+xml," + encodeURIComponent(svg);
		})();

		function faviconLink() {
			let link = document.querySelector("link[rel*='icon']");
			if (link === null) {
				link = document.createElement("link");
				link.rel = "icon";
				(document.head || document.documentElement).appendChild(link);
			}
			return link;
		}
		function paintFavicon() {
			try {
				const link = faviconLink();
				if (link === null) return;
				if (origFavicon === null) origFavicon = link.getAttribute("href") || "";
				if (cfg.favicon) {
					link.href = CP_FAVICON;
					faviconPinned = true;
					return;
				}
				if (faviconPinned) {
					link.href = origFavicon;
					faviconPinned = false;
				}
			} catch {}
		}
		function restoreTitle() {
			if (!titlePinned) return;
			titlePinned = false;
			if (origTitle !== null) document.title = origTitle;
		}
		function syncTabIdentity() {
			paintFavicon();
			if (cfg.tabTitle) paintTitle();
			else restoreTitle();
		}

		function refreshPainters() {
			for (const paint of cfgPainters) {
				try { paint(); } catch {}
			}
		}

		// ── sound engine (Web Audio; everything synthesized, no assets) ────
		let audioCtx = null;
		let noiseBuf = null;
		function ensureAudio() {
			const AC = window.AudioContext || window.webkitAudioContext;
			if (AC === undefined) return null;
			if (audioCtx === null) audioCtx = new AC();
			if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
			return audioCtx;
		}
		function noiseBuffer(ctx) {
			if (noiseBuf !== null) return noiseBuf;
			const len = Math.floor(ctx.sampleRate * 0.06);
			const buf = ctx.createBuffer(1, len, ctx.sampleRate);
			const data = buf.getChannelData(0);
			for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
			noiseBuf = buf;
			return buf;
		}
		// One key click: noise transient + pitch-drop body.
		function playKeyClick(key) {
			if (!cfg.type) return;
			const ctx = ensureAudio();
			if (ctx === null || ctx.state !== "running") return;
			const t = ctx.currentTime;
			const src = ctx.createBufferSource();
			src.buffer = noiseBuffer(ctx);
			const bp = ctx.createBiquadFilter();
			bp.type = "bandpass";
			const base = key === " " ? 1300 : key === "Enter" ? 1000 : 1900;
			bp.frequency.value = base + Math.random() * 900;
			bp.Q.value = 1.1;
			const g = ctx.createGain();
			g.gain.setValueAtTime(0.0001, t);
			g.gain.exponentialRampToValueAtTime(0.1 + Math.random() * 0.05, t + 0.002);
			g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
			src.connect(bp); bp.connect(g); g.connect(ctx.destination);
			src.start(t); src.stop(t + 0.07);
			const osc = ctx.createOscillator();
			osc.type = "triangle";
			const f0 = key === "Enter" ? 190 : key === " " ? 130 : 150 + Math.random() * 40;
			osc.frequency.setValueAtTime(f0, t);
			osc.frequency.exponentialRampToValueAtTime(55, t + 0.055);
			const g2 = ctx.createGain();
			g2.gain.setValueAtTime(0.0001, t);
			g2.gain.exponentialRampToValueAtTime(0.07, t + 0.003);
			g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
			osc.connect(g2); g2.connect(ctx.destination);
			osc.start(t); osc.stop(t + 0.07);
		}
		// Generic blip helper: oscillator sweep with envelope.
		function blip(freqA, freqB, dur, vol, type, when) {
			const ctx = ensureAudio();
			if (ctx === null || ctx.state !== "running") return;
			const t = ctx.currentTime + (when ?? 0);
			const osc = ctx.createOscillator();
			osc.type = type ?? "square";
			osc.frequency.setValueAtTime(freqA, t);
			if (freqB !== null && freqB !== freqA) osc.frequency.exponentialRampToValueAtTime(freqB, t + dur);
			const g = ctx.createGain();
			g.gain.setValueAtTime(0.0001, t);
			g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
			g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
			osc.connect(g); g.connect(ctx.destination);
			osc.start(t); osc.stop(t + dur + 0.02);
		}
		// Message lifecycle SFX (all gated on cfg.sfx).
		function playSend() { if (!cfg.sfx) return; blip(680, 1240, 0.09, 0.05, "square"); }
		function playDone() { if (!cfg.sfx) return; blip(880, 880, 0.07, 0.05, "square"); blip(1320, 1320, 0.09, 0.05, "square", 0.1); }
		function playNotify() { if (!cfg.sfx) return; blip(1560, 1560, 0.05, 0.035, "triangle"); blip(2080, 2080, 0.06, 0.03, "triangle", 0.07); }
		function playError() {
			if (!cfg.sfx) return;
			const ctx = ensureAudio();
			if (ctx === null || ctx.state !== "running") return;
			const t = ctx.currentTime;
			const src = ctx.createBufferSource();
			src.buffer = noiseBuffer(ctx);
			const lp = ctx.createBiquadFilter();
			lp.type = "lowpass"; lp.frequency.value = 900;
			const g = ctx.createGain();
			g.gain.setValueAtTime(0.09, t);
			g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
			src.connect(lp); lp.connect(g); g.connect(ctx.destination);
			src.start(t); src.stop(t + 0.3);
			blip(160, 70, 0.28, 0.07, "sawtooth");
		}


		// ── interaction watchers (send / done / error / toast) ────────────
		let lastSfxAt = 0;
		function throttled(fn) {
			return () => {
				const now = Date.now();
				if (now - lastSfxAt < 90) return;
				lastSfxAt = now;
				fn();
			};
		}
		const onSendSound = throttled(playSend);
		const onNotifySound = throttled(playNotify);
		function wakeAudio() {
			if (cfg.type || cfg.sfx || cfg.johnny || cfg.wakeEgg) ensureAudio();
		}
		function onCompositionInput(e) {
			if (e.isComposing && e.data && e.target?.closest?.('[data-composer-input]')) playKeyClick('a');
		}
		function onKeydown(e) {
			const editor = e.target?.closest?.('[data-composer-input], [data-composer-card] textarea');
			if (!editor || e.metaKey || e.ctrlKey || e.altKey) return;
			if (e.isComposing || e.keyCode === 229) return;
			if (e.key.length === 1 || ['Enter', 'Backspace', 'Delete'].includes(e.key)) playKeyClick(e.key);
		}
		// ── easter eggs: type a trigger word in an empty composer and send ──
		// 0.2.1 dropped both because the old rule inspected a textarea the app
		// no longer renders. The trigger here reads the real Lexical draft and
		// only accepts a draft that is EXACTLY the word, so ordinary messages
		// cannot misfire it.
		function playWake() {
			if (!cfg.sfx) return;
			blip(120, 48, 0.6, 0.09, "sawtooth");
			blip(2400, 300, 0.35, 0.04, "square", 0.05);
			blip(90, 40, 0.8, 0.08, "sawtooth", 0.35);
		}
		function playJohnny() {
			if (!cfg.sfx) return;
			blip(58, 52, 0.9, 0.08, "sawtooth");
			blip(61, 55, 0.9, 0.07, "sawtooth");
			blip(1400, 200, 0.12, 0.04, "square", 0.12);
			blip(1400, 180, 0.12, 0.04, "square", 0.5);
		}
		const JOHNNY_LINES = [
			["THIS CITY'S GOT NO ROOM FOR GHOSTS.", "这座城市容不下幽灵。"],
			["NEVER STOP FIGHTING.", "别停下战斗。"],
			["WE HAD A CITY ONCE. WE LET IT BURN.", "我们曾拥有一座城，然后任它烧尽。"],
			["LEGENDS DON'T DIE. THEY JUST GO OFFLINE.", "传奇不死，只是下线。"]
		];
		// Mirrors the editor's own text: Lexical keeps its state on the root
		// element, a fallback textarea carries `value`.
		function composerDraft(el) {
			const root = el.closest?.('[data-composer-input]') ?? el;
			const value = root.value ?? root.querySelector?.('[data-lexical-text]')?.textContent ?? root.textContent ?? "";
			return String(value).replace(/[\u200b-\u200d\ufeff]/g, "").trim();
		}
		function el(tag, className, text) {
			const node = document.createElement(tag);
			if (className !== undefined) node.className = className;
			if (text !== undefined) node.textContent = text;
			return node;
		}
		// Each egg declares its trigger, overlay id, lifetime, sound and body.
		const EGGS = {
			relic: {
				id: "cp2077-wake", hold: 2000, sound: playWake, chip: ["WAKE UP // 山姆莱", "ok"],
				build(ov) {
					ov.append(
						el("div", "cp2077-wake-line1", "WAKE UP, SAMURAI."),
						el("div", "cp2077-wake-line2", "WE HAVE A CITY TO BURN.")
					);
				}
			},
			johnny: {
				id: "cp2077-johnny", hold: 2600, sound: playJohnny, chip: ["JOHNNY // 夺屏中", "err"],
				build(ov) {
					const [en, cn] = JOHNNY_LINES[Math.floor(Math.random() * JOHNNY_LINES.length)];
					const box = el("div", "cp2077-johnny-box");
					box.append(el("div", "cp2077-johnny-quote", en), el("div", "cp2077-johnny-cn", cn),
						el("div", "cp2077-johnny-attr", "— JOHNNY SILVERHAND // ENGRAM"));
					ov.append(el("div", "cp2077-johnny-tint"), el("div", "cp2077-johnny-tear"), box);
				}
			}
		};
		function runEgg(egg) {
			if (document.getElementById(egg.id) !== null) return;
			if (!cfg[egg === EGGS.relic ? "wakeEgg" : "johnny"]) return;
			if (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			const ov = document.createElement("div");
			ov.id = egg.id;
			ov.setAttribute("aria-hidden", "true");
			egg.build(ov);
			(document.body || document.documentElement).appendChild(ov);
			egg.sound();
			flashChip(egg.chip[0], egg.chip[1]);
			setTimeout(() => ov.remove(), egg.hold);
		}
		// The Enter that plays an egg is swallowed once when eggConfirm is on.
		// Lexical's root keydown never consults defaultPrevented, so stopping
		// propagation in the capture phase is the only way to keep the host's
		// KEY_ENTER_COMMAND from submitting.
		let eggArmed = null;
		let eggArmedTimer = null;
		function disarmEgg() {
			if (eggArmedTimer !== null) clearTimeout(eggArmedTimer);
			eggArmedTimer = null;
			eggArmed = null;
		}
		function onComposerInput(e) {
			if (eggArmed === null) return;
			if (!e.target?.closest?.('[data-composer-input], [data-composer-card] textarea')) return;
			const word = composerDraft(e.target).toLowerCase();
			if (EGGS[word] !== eggArmed) disarmEgg();
		}
		function onComposerKeydown(e) {
			if (e.key !== "Enter" || e.isComposing || e.keyCode === 229) return;
			if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
			const field = e.target?.closest?.('[data-composer-input], [data-composer-card] textarea');
			if (!field) return;
			const word = composerDraft(field).toLowerCase();
			const egg = EGGS[word];
			// The second Enter on an armed egg is the confirmation: clear the arm
			// and fall through, so the host sends the text this time.
			if (eggArmed !== null && eggArmed === egg) { disarmEgg(); return; }
			// Any other draft invalidates a pending arm.
			if (eggArmed !== null) disarmEgg();
			if (egg === undefined || document.getElementById(egg.id) !== null) return;
			if (!cfg.eggConfirm) { runEgg(egg); return; }
			eggArmed = egg;
			eggArmedTimer = setTimeout(disarmEgg, 10000);
			e.preventDefault();
			e.stopPropagation();
			runEgg(egg);
			flashChip("INCOMING TRANSMISSION // 再按一次 Enter 发送", "info");
		}
		// ── working state: combat HUD, NC loading tips, slang chips ──────
		let workingNow = false;
		
		const NC_TIPS = [
			"TIP：NCPD 的扫描仪分不清义体人和原装人——但账单分得清。",
			"TIP：在夜之城，“免费”的东西最贵。",
			"TIP：超梦看多了，现实会开始像盗版。",
			"TIP：荒坂的合同用小字杀人。",
			"TIP：接单前先问一句：谁吃亏？",
			"TIP：义体不是装得多就强，是装得对就强。",
			"TIP：中间人永远抽成——包括你以为是朋友的那位。",
			"TIP：别在市中心堵车的时候接急单。"
		];
		const chipListeners = new Set();
		function flashChip(text, tone, sessionId, kind = "status") {
			if (!cfg.chip) return;
			for (const receive of chipListeners) receive(text, tone, sessionId, kind);
		}
		function startTipRotation(sessionId) {
			let i = 0;
			const timer = setInterval(() => {
				if (cfg.tips) flashChip("GIG IN PROGRESS // " + NC_TIPS[i++ % NC_TIPS.length], "info", sessionId, "tip");
			}, 6000);
			return () => clearInterval(timer);
		}
		// Only future durable appends are presentation events. Baselines, paging,
		// assistant stream settlements and reconnect replacement windows stay silent.
		function watchStepEnds(source, notify) {
			let lastSeq = -1;
			const baseline = entries => {
				for (let i = entries.length - 1; i >= 0; i--) {
					const entry = entries[i];
					if (entry.type === "event") { lastSeq = Math.max(lastSeq, entry.event.seq); break; }
				}
			};
			baseline(source.getSnapshot().entries);
			return source.subscribe(() => {
				const {change} = source.getSnapshot();
				if (change.kind === "replace") { baseline(change.entries); return; }
				if (change.kind !== "append") return;
				for (const {type, event} of change.entries) {
					if (type !== "event" || event.seq <= lastSeq) continue;
					lastSeq = event.seq;
					if (event.type === "step/end" && Number.isSafeInteger(event.data?.step)) notify(event.data.step);
				}
			});
		}
		function chipQueue(paint) {
			let active = null, timer = null, scope;
			const waiting = [];
			const reset = () => { clearTimeout(timer); waiting.length = 0; active = null; paint(null); };
			const show = item => {
				clearTimeout(timer); active = item; paint(item);
				timer = setTimeout(() => { if (waiting.length) show(waiting.shift()); else reset(); }, 3400);
			};
			return {reset, accept(item) {
				if (scope !== item.sessionId) { reset(); scope = item.sessionId; }
				if (item.kind === "tip" && active && active.kind !== "tip") return;
				if (item.kind === "chunk") {
					if (active?.kind === "end" || active?.kind === "error") return;
					if (active?.kind === "chunk") { waiting.push(item); return; }
				}
				if (item.kind !== "chunk" && item.kind !== "tip") waiting.length = 0;
				if (item.kind === "end" && active?.kind === "error") return;
				show(item);
			}};
		}
		// No free space at the chat centre? Keep a real, in-flow row below the header.
		// Never shift the banner toward the widest gap or cover a native tab/control.
		function tabLanding(chat, tab, width, height, obstacles) {
			const cx = (chat.left + chat.right) / 2, cy = (tab.top + tab.bottom) / 2;
			const l = cx - width / 2 - 5, r = cx + width / 2 + 5;
			const t = cy - height / 2 - 1, b = cy + height / 2 + 1;
			if (l < chat.left || r > chat.right || b > chat.top || t < tab.top - 3) return null;
			return obstacles.some(o => o.width && o.height && l < o.right && r > o.left && t < o.bottom && b > o.top) ? null : cy;
		}
		function registerChipFrame(ctx, React) {
			function Frame({children}) {
				const anchor = React.useRef(null), badge = React.useRef(null);
				const [message, setMessage] = React.useState(null);
				React.useLayoutEffect(() => {
					const queue = chipQueue(setMessage);
					const receive = (text, tone, sessionId, kind) => {
						const chat = anchor.current?.closest('[data-conversation-region="chat"]');
						if (!chat || !chat.getClientRects().length) return;
						if (sessionId != null ? chat.dataset.conversationSession !== sessionId : !chat.parentElement?.matches('[data-phase]')) return;
						queue.accept({text, tone, kind, sessionId: chat.dataset.conversationSession});
					};
					chipListeners.add(receive);
					const unsubscribe = subscribeCfg(() => { if (!cfg.chip) queue.reset(); });
					return () => { chipListeners.delete(receive); unsubscribe(); queue.reset(); };
				}, []);
				React.useLayoutEffect(() => {
					if (!message) return;
					let frame;
					const layout = () => {
						const row = anchor.current, chip = badge.current, chat = row?.closest('[data-conversation-region="chat"]');
						if (!chat || !chip) return;
						if (message.sessionId !== chat.dataset.conversationSession) { setMessage(null); return; }
						const header = chat.previousElementSibling?.matches('header') ? chat.previousElementSibling : null;
						const tabs = header?.querySelector('[data-conversation-tabs]');
						const tab = tabs?.querySelector('[role="tab"]');
						const cr = chat.getBoundingClientRect(), br = chip.getBoundingClientRect();
						const y = tab ? tabLanding(cr, tab.getBoundingClientRect(), br.width, br.height,
							Array.from(header.querySelectorAll('button, a, [role="button"], [role="tab"], [data-conversation-header-leading], [data-conversation-header-corner]'), el => el.getBoundingClientRect())) : null;
						row.toggleAttribute('data-cp-tab-line', y !== null);
						if (y !== null) {
							const rr = row.getBoundingClientRect(), scale = row.offsetWidth ? rr.width / row.offsetWidth : 1;
							chip.style.top = ((y - rr.top) / (scale || 1)) + 'px';
						}
						frame = requestAnimationFrame(layout);
					};
					layout(); return () => { cancelAnimationFrame(frame); anchor.current?.removeAttribute('data-cp-tab-line'); };
				}, [message]);
				return React.createElement(React.Fragment, null,
					React.createElement('div', {className:'cp2077-chip-row', ref:anchor, hidden:!message}, message &&
						React.createElement('div',{ref:badge, className:'cp2077-chip '+message.tone, role:'status'},message.text)), children);
			}
			const name = 'conversation.hero.frame';
			ctx.slots.inject(name, () => ctx.slots.register({name, id:'cp2077-chip-frame', order:45}, Frame));
		}
		function registerClock(ctx) {
			const React = require("react");
			registerChipFrame(ctx, React);
			const stepSources = new Map();
			function SessionSignals({useSession, sessionId}) {
				const source = ctx.sessions.binding(sessionId)?.eventSource;
				React.useEffect(() => {
					if (!source) return;
					let watch = stepSources.get(source);
					if (!watch) {
						watch = {refs: 0, stop: watchStepEnds(source, step => flashChip(
							"GIG CHUNK // 步骤 " + String(step).padStart(2, "0") + " 已结束", "ok", sessionId, "chunk"))};
						stepSources.set(source, watch);
					}
					watch.refs++;
					return () => { if (--watch.refs === 0) { watch.stop(); stepSources.delete(source); } };
				}, [sessionId, source]);
				const running = useSession(s => !!s.running);
				const pending = useSession(s => s.pendingSubmissions?.length || 0);
				const prev = React.useRef({sessionId, running, pending});
				const sent = React.useRef(false);
				React.useEffect(() => {
					const old = prev.current;
					prev.current = {sessionId, running, pending};
					if (old.sessionId !== sessionId) sent.current = false;
					else {
						if (pending > old.pending || (running && !old.running && !sent.current)) {
							onSendSound(); flashChip("GIG UP // 单子已发", "info", sessionId); sent.current = true;
						}
						if (!running && old.running) { playDone(); flashChip("PREEM. // 任务完成", "ok", sessionId, "end"); }
						if (!running && !pending) sent.current = false;
					}
					workingNow = running;
					document.body.classList.toggle("cp-working", running);
					paintTitle();
				}, [sessionId, running, pending]);
				React.useEffect(() => {
					if (running) return startTipRotation(sessionId);
				}, [sessionId, running]);
				React.useEffect(() => () => {
					workingNow = false; document.body.classList.remove("cp-working"); paintTitle();
				}, []);
				const [effects, setEffects] = React.useState(() => ({hud: cfg.workingHud, stamina: cfg.stamina}));
				React.useEffect(() => subscribeCfg(() => setEffects({hud: cfg.workingHud, stamina: cfg.stamina})), []);
				if (!running || (!effects.hud && !effects.stamina)) return null;
				return React.createElement("div", {className: "cp2077-working", "aria-hidden": true},
					effects.hud && React.createElement("span", {className: "cp2077-working-label"},
						React.createElement("span", {className: "cp2077-working-spinner"}), "PROCESSING_"),
					effects.stamina && React.createElement("span", {className: "cp2077-stamina"}));
			}
			function Clock() {
				const [enabled, setEnabled] = React.useState(cfg.clock);
				const [now, setNow] = React.useState(() => new Date());
				React.useEffect(() => subscribeCfg(() => setEnabled(cfg.clock)), []);
				React.useEffect(() => {
					if (!enabled) return;
					const tick = () => { if (!document.hidden) setNow(new Date()); };
					tick();
					const timer = setInterval(tick, 1000);
					return () => clearInterval(timer);
				}, [enabled]);
				if (!enabled) return null;
				const stamp = now.toTimeString().slice(0, 5) + " NC-TIME";
				const data = (Math.floor(now.getTime() / 1000) % 0x1000000).toString(16).toUpperCase().padStart(6, "0");
				return React.createElement("div", {id: "cp2077-hud", "aria-hidden": true},
					React.createElement("span", {id: "cp2077-hex"}, "0x" + data),
					React.createElement("span", {id: "cp2077-clock"}, stamp));
			}
			const signals = "conversation.composer.dock";
			ctx.slots.inject(signals, () => ctx.slots.register({name: signals, id: "cp2077-session-signals", order: 45}, SessionSignals));
			const name = "conversation.session.header.utilities";
			ctx.slots.inject(name, () => ctx.slots.register({name, id: "cp2077-clock-slot", order: 45}, Clock));
		}
		// Watch for error notices / toasts appearing anywhere.
		function startNoticeObserver() {
			// Toast is portalled to body. Even a success Toast has role="alert";
			// the composer and quota host supply the warning icon for failures.
			const toast = "[role='alert'][class*='_toast_']";
			const errorRow = "[role='status'][class*='_turnErrorRow_']";
			const selector = toast + "," + errorRow + ",[role='status'][class*='_notice_']";
			const seen = new WeakSet();
			const observer = new MutationObserver((records) => {
				let error = false, notice = false;
				const inspect = (el, target) => {
					if (seen.has(el) || !el.isConnected) return;
					seen.add(el);
					if (el.closest("[hidden],[inert],[aria-hidden='true']")) return;
					if (el.matches(errorRow)) {
						// A newly mounted conversation can contain historical failures.
						if (target.closest("[data-chat-flow]")) error = true;
					} else if (el.matches(toast) && el.querySelector("svg[data-icon='dsw-icon-warning-outline-regular']")) {
						error = true;
					} else notice = true;
				};
				for (const rec of records) {
					for (const node of rec.addedNodes) {
						if (node.nodeType !== 1) continue;
						if (node.matches(selector)) inspect(node, rec.target);
						if (node.childElementCount) {
							for (const el of node.querySelectorAll(selector)) inspect(el, rec.target);
						}
					}
				}
				if (error && cfg.errorAlert) {
					playError();
					flashChip("FLATLINE // 操作失败", "err", undefined, "error");
				} else if (notice) onNotifySound();
			});
			observer.observe(document.body, { childList: true, subtree: true });
			return () => observer.disconnect();
		}

		// ── ambient relic interference (random 40–70s, ~200ms) ───────────
		function startRelicLoop() {
			let stopped = false;
			let overlay = null;
			const flick = () => {
				if (stopped) return;
				if (cfg.relic && !document.hidden) {
					if (overlay === null) {
						overlay = document.createElement("div");
						overlay.id = "cp2077-relic";
						overlay.setAttribute("aria-hidden", "true");
					}
					if (!overlay.isConnected) (document.body || document.documentElement).appendChild(overlay);
					setTimeout(() => overlay.remove(), 220);
				}
				setTimeout(flick, 40000 + Math.random() * 30000);
			};
			setTimeout(flick, 25000 + Math.random() * 20000);
			return () => { stopped = true; };
		}


		// ── tab takeover: glitched favicon + terminal title ───────────────
		const TITLE_BASE = "DSH // NC-TERMINAL";
		function paintTitle() {
			if (!cfg.tabTitle) return;
			if (origTitle === null) origTitle = document.title;
			titlePinned = true;
			document.title = (workingNow ? "▶ NC-JOB // " : "") + TITLE_BASE;
		}
		function applyTabIdentity() {
			paintFavicon();
			paintTitle();
			const glitchChars = "▓▒░#%@&$";
			const timer = setInterval(() => {
				if (document.hidden) return;
				if (!cfg.tabTitle) return;
				const b = workingNow ? "▶ NC-JOB // " + TITLE_BASE : TITLE_BASE;
				const i = Math.floor(Math.random() * b.length);
				document.title = b.slice(0, i) + glitchChars[Math.floor(Math.random() * glitchChars.length)] + b.slice(i + 1);
				setTimeout(paintTitle, 160);
			}, 9000);
			return () => clearInterval(timer);
		}

		// ── boot glitch transition (once per tab SESSION: the first load of a
		// tab plays it; reloads/reconnects within that session skip the replay,
		// a fresh tab or a new day sees it again) ─────────────────────────
		const BOOT_SEEN_KEY = "cp2077-boot-seen";
		function playBootTransition() {
			if (!cfg.boot) return null;
			if (document.getElementById("cp2077-boot") !== null) return null;
			if (typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
			try {
				if (sessionStorage.getItem(BOOT_SEEN_KEY) === "1") return null;
				sessionStorage.setItem(BOOT_SEEN_KEY, "1");
			} catch {}
			const ov = document.createElement("div");
			ov.id = "cp2077-boot";
			ov.setAttribute("aria-hidden", "true");
			const mk = (cls, text) => {
				const d = document.createElement("div");
				d.className = cls;
				if (text !== undefined) d.textContent = text;
				return d;
			};
			ov.append(
				mk("cp-line"),
				mk("cp-crt"),
				mk("cp-bars"),
				mk("cp-title", "NIGHT CITY"),
				mk("cp-sub", "DSH TERMINAL // NETRUNNER OS"),
				mk("cp-flash")
			);
			(document.body || document.documentElement).appendChild(ov);
			setTimeout(() => ov.remove(), 2300);
			return ov;
		}

		// ── the identity layer (CSS) ──────────────────────────────────────
		// Every effect rule is prefixed with `body:not(.cp-off-<key>)`, so the
		// settings page can switch any single effect off without a reload and
		// without re-injecting the sheet.
		// A selector that already starts at <body> must be MERGED with the
		// guard, not made a descendant of it ("body:not(.x) body" matches
		// nothing). `startsWith` keeps the "body" word boundary honest so a
		// hypothetical `.bodyCol` class is still treated as a descendant.
		const bodyLead = (selector) =>
			selector === "body" || /^body[\s.:>+~[]/.test(selector);
		const g = (key, selector) => {
			const guard = "body:not(.cp-off-" + key + ")";
			return [].concat(selector).map(item => {
				return bodyLead(item) ? guard + item.slice(4) : guard + " " + item;
			}).join(", ");
		};
		function injectCyberpunkStyles() {
			// Replace only this plugin's stale sheet (pre-macos.2 did not dispose it).
			document.querySelector('style[data-cyberpunk-theme="dsh-cyberpunk-style"]')?.remove();
			const style = document.createElement("style");
			style.dataset.cyberpunkTheme = "dsh-cyberpunk-style";
			// Scope to actual InputBar controls. Stop may be a separate, concurrent button.
			// Labels come from structural facts, not localized strings. Unknown shapes stay native.
			const primary = "[data-composer-card] button[class*='_primary']";
			const buttons = [
				["EXECUTE", primary + "[aria-busy='false']:enabled:has(> svg:not([class]):not([data-icon]) > path:only-child)", "#fce300"],
				["STOP", primary + ":enabled:not([data-sending]):has(> svg > rect:only-child)", "#ff6686"],
				["RETRY", primary + "[aria-busy='false']:enabled:has(> svg[class*='_continueIcon'])", "#63efa8"],
				["SENDING", primary + "[aria-busy='true'][data-sending]", null],
			];
			const enabledActions = buttons.filter(([, , color]) => color !== null);
			const hint = (label, selector) => label === "SENDING" ? selector : selector + ":is(:hover, :focus-visible)";
			style.textContent = [
				// MiSans (Xiaomi) carries the whole UI — CJK-sharded woff2 from jsDelivr;
				// code keeps a local mono stack so no Google Fonts dependency remains.
				// The @import lines + font vars live in the #cp2077-fonts node.
				// (color-scheme itself is applied inline by syncDarkLock, since an
				// inline style is the only thing that reliably beats the host.)

				g("fonts", "body") + " {",
				"  --dsw-font-family: 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  --ds-font-family-code: 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei';",
				"}",

				// ── local zoom: both sidebars + conversation (always on, 1 = neutral) ─
				// `zoom` already divides the containing block by the same factor,
				// so `width/height: 100%` fills the grid track exactly while the
				// content is magnified — the columns and the layout never move.
				// (Do NOT "compensate" with calc(100% / z): that shrinks the box
				// to 1/z of the track and shifts everything out of alignment.)
				// The two sidebars keep their design width because syncShellTracks
				// also widens their frame tracks; the chat column just zooms. The
				// right sidebar is scaled from JS on its panel node (applyRightZoom)
				// because its wrapper is `display: contents`.
				":root { --cp-zoom-sidebar: 1; --cp-zoom-rightbar: 1; --cp-zoom-chat: 1; --cp-zoom-settings: 1; --cp-zoom-account: 1; --cp-chat-inset: 0px; }",
				"[class*='_sidebarCol'] { zoom: var(--cp-zoom-sidebar); width: 100%; height: 100%; }",
				// The right sidebar is zoomed from JS on its panel node instead:
				// the column itself holds an absolutely positioned panel plus a
				// `display: contents` wrapper, and the panel has to be measured
				// before it can be scaled. See applyRightZoom.
				"[class*='_centerCol'] { zoom: var(--cp-zoom-chat); width: 100%; height: 100%; }",
				// The settings dialog is portalled into <body> and carries its own
				// `data-shortcut-modal="settings"`, so it is scaled straight from
				// CSS: it opens already scaled whichever page is shown first, with
				// no wait for this plugin's section to mount. `zoom` multiplies the
				// rendered box, so the max sizes are divided back down to keep the
				// dialog inside the viewport (it sets its own max-width, hence the
				// !important — same job the old inline styles did).
				"[data-shortcut-modal='settings'] { zoom: var(--cp-zoom-settings) !important; max-width: calc((100vw - 48px) / var(--cp-zoom-settings)) !important; max-height: calc((100vh - 48px) / var(--cp-zoom-settings)) !important; }",
				"body.cp-zoom-side [class*='_frame'] { grid-template-columns: var(--cp-sidebar-track) !important; }",
				// The shell parks each drag handle at the column width it knows
				// about, which is the unzoomed one. Without this shift the grab
				// bar sits buried inside a widened panel and the width drag feels
				// broken. syncShellTracks publishes the exact deltas.
				"body.cp-zoom-side [class*='_handle'][data-side='sidebar'] { transform: translateX(var(--cp-handle-dx, 0px)); }",
				"body.cp-zoom-side [class*='_handle'][data-side='rightbar'] { transform: translateX(var(--cp-handle-dx-right, 0px)); }",
				// Centre the conversation on the monitor, not on the pane right of
				// the sidebar: padding shrinks the CONTENT box, so every centred
				// child (message column, hero, composer) recentres inside it while
				// the scrollbar keeps hugging the pane edge and nothing is clipped.
				// The floating composer seat is absolutely positioned — that ignores
				// the parent's padding — so it gets the same offset on its own.
				"body.cp-center-chat [class*='_scrollBody'] { padding-right: var(--cp-chat-inset); }",
				"body.cp-center-chat [class*='_scrollBody']:has([data-conversation-composer-overlay]) > [class*='_composerSeat'] {",
				"  right: calc(var(--dsh-scrollbar-width, 0px) + var(--cp-chat-inset)); }",

				// ── Ctrl+wheel readout (HUD, above every layer) ──────────────
				// Four skins × three content modes × scale/opacity, all driven by
				// inline custom properties so a slider drag repaints without a
				// rebuild: --cp-hud-scale (size), --cp-hud-alpha (fade target).
				".cp2077-zoomhud {",
				"  position: fixed; z-index: 10060; pointer-events: none;",
				"  display: flex; align-items: baseline; gap: 9px;",
				"  padding: 7px 14px 8px;",
				"  background: linear-gradient(135deg, rgba(9,13,22,.95), rgba(13,19,34,.88));",
				"  border: 1px solid rgba(252,227,0,.5); border-left: 3px solid #fce300;",
				"  clip-path: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 9px 100%, 0 calc(100% - 9px));",
				"  box-shadow: 0 0 22px rgba(252,227,0,.22), 0 6px 24px rgba(0,0,0,.45), inset 0 0 16px rgba(0,240,255,.06);",
				"  font-family: 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, monospace;",
				"  opacity: 0; visibility: hidden;",
				"  transition: opacity .55s ease, visibility 0s linear .55s; }",
				".cp2077-zoomhud.is-on {",
				"  opacity: var(--cp-hud-alpha, .85); visibility: visible;",
				"  transition: opacity .16s ease, visibility 0s; }",
				".cp2077-zoomhud.is-side { transform: translate(-50%, -50%) scale(var(--cp-hud-scale, 1)); }",
				".cp2077-zoomhud.is-chat { transform: translate(-50%, -100%) scale(var(--cp-hud-scale, 1)); }",
				".cp2077-zoomhud::after {",
				"  content: ''; position: absolute; left: 0; right: 0; top: 0; height: 1px;",
				"  background: linear-gradient(90deg, transparent, rgba(0,240,255,.65), transparent); }",
				".cp2077-zoomhud-en {",
				"  font-size: 9px; letter-spacing: .24em; color: rgba(0,240,255,.78);",
				"  text-transform: uppercase; white-space: nowrap; }",
				".cp2077-zoomhud-val {",
				"  font-size: 17px; font-weight: 700; letter-spacing: .02em; color: #fce300;",
				"  line-height: 1; text-shadow: 0 0 12px rgba(252,227,0,.6); }",
				".cp2077-zoomhud-unit { font-size: 10px; font-weight: 600; margin-left: 1px; opacity: .75; }",
				".cp2077-zoomhud-ratio { font-size: 10px; font-weight: 600; letter-spacing: .04em;",
				"  color: rgba(0,240,255,.72); margin-left: 4px; }",
				// content modes
				".cp2077-zoomhud-ratio { display: none; }",
				".cp2077-zoomhud.is-text-number .cp2077-zoomhud-en { display: none; }",
				".cp2077-zoomhud.is-text-ratio .cp2077-zoomhud-en { display: none; }",
				".cp2077-zoomhud.is-text-ratio .cp2077-zoomhud-ratio { display: inline; }",
				// skin: minimal — flat plate, no rail, no glow
				".cp2077-zoomhud.is-skin-minimal {",
				"  background: rgba(8,11,18,.88); border: 1px solid rgba(159,178,214,.28);",
				"  border-left: 1px solid rgba(159,178,214,.28); clip-path: none; border-radius: 2px;",
				"  box-shadow: 0 4px 14px rgba(0,0,0,.4); padding: 6px 11px 7px; }",
				".cp2077-zoomhud.is-skin-minimal::after { display: none; }",
				".cp2077-zoomhud.is-skin-minimal .cp2077-zoomhud-en { color: rgba(159,178,214,.6); }",
				".cp2077-zoomhud.is-skin-minimal .cp2077-zoomhud-val { color: #e8f1ff; text-shadow: none; }",
				".cp2077-zoomhud.is-skin-minimal .cp2077-zoomhud-ratio { color: rgba(159,178,214,.7); }",
				// skin: holo — cyan glass with a scanline wash
				".cp2077-zoomhud.is-skin-holo {",
				"  background: linear-gradient(135deg, rgba(0,40,64,.78), rgba(4,16,28,.72));",
				"  border: 1px solid rgba(0,240,255,.55); border-left: 1px solid rgba(0,240,255,.55);",
				"  box-shadow: 0 0 26px rgba(0,240,255,.28), inset 0 0 22px rgba(0,240,255,.10);",
				"  backdrop-filter: blur(3px); }",
				".cp2077-zoomhud.is-skin-holo::before {",
				"  content: ''; position: absolute; inset: 0; pointer-events: none;",
				"  background: repeating-linear-gradient(0deg, rgba(0,240,255,.10) 0 1px, transparent 1px 3px); }",
				".cp2077-zoomhud.is-skin-holo::after {",
				"  background: linear-gradient(90deg, transparent, rgba(0,240,255,.9), transparent); }",
				".cp2077-zoomhud.is-skin-holo .cp2077-zoomhud-en { color: rgba(0,240,255,.9); }",
				".cp2077-zoomhud.is-skin-holo .cp2077-zoomhud-val { color: #d9fbff; text-shadow: 0 0 14px rgba(0,240,255,.85); }",
				".cp2077-zoomhud.is-skin-holo .cp2077-zoomhud-ratio { color: rgba(0,240,255,.85); }",
				// skin: neon — magenta edge, hard RGB bloom
				".cp2077-zoomhud.is-skin-neon {",
				"  background: linear-gradient(135deg, rgba(26,6,26,.92), rgba(10,6,22,.9));",
				"  border: 1px solid rgba(255,0,127,.65); border-left: 3px solid #ff007f;",
				"  box-shadow: 0 0 26px rgba(255,0,127,.38), inset 0 0 18px rgba(255,0,127,.12); }",
				".cp2077-zoomhud.is-skin-neon::after {",
				"  background: linear-gradient(90deg, transparent, rgba(255,0,127,.85), rgba(0,240,255,.6), transparent); }",
				".cp2077-zoomhud.is-skin-neon .cp2077-zoomhud-en { color: rgba(255,0,127,.9); }",
				".cp2077-zoomhud.is-skin-neon .cp2077-zoomhud-val { color: #ff4fa8;",
				"  text-shadow: 0 0 14px rgba(255,0,127,.85), 0 0 26px rgba(255,0,127,.45); }",
				".cp2077-zoomhud.is-skin-neon .cp2077-zoomhud-ratio { color: rgba(0,240,255,.8); }",
				"@media (prefers-reduced-motion: reduce) {",
				"  .cp2077-zoomhud { transition: none; } }",

				// ── CRT: scanlines + city grid + neon haze (toggle: scan) ─────
				g("scan", "#root::after") + " {",
				"  content: \"\";",
				"  position: fixed; inset: 0; z-index: 9999; pointer-events: none;",
				"  background:",
				"    repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0 1px, transparent 1px 3px),",
				"    repeating-linear-gradient(90deg, rgba(0,240,255,0.022) 0 1px, transparent 1px 84px),",
				"    repeating-linear-gradient(0deg, rgba(0,240,255,0.018) 0 1px, transparent 1px 84px),",
				"    radial-gradient(1100px 520px at 92% -6%, rgba(255,0,127,0.075), transparent 62%),",
				"    radial-gradient(950px 480px at -6% 106%, rgba(0,240,255,0.065), transparent 62%);",
				"}",
				"body.cp-off-scan #root::after { display: none; }",

				// ── hazard stripe across the top (toggle: hazard) ────────────
				g("hazard", "[class*='frame']::before") + " {",
				"  content: \"\";",
				"  position: absolute; top: 0; left: 0; right: 0; height: 3px;",
				"  z-index: 60; pointer-events: none; opacity: 0.55;",
				"  background: repeating-linear-gradient(-45deg, rgba(252,227,0,0.85) 0 7px, transparent 7px 14px);",
				"}",

				// ── chamfered chrome: every button gets the NC 45° cut ────────
				// (toggle: chamfer — the type styling on buttons belongs to fonts)
				g("chamfer", "button") + " {",
				"  clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px);",
				"  transition: filter 0.15s var(--ds-ease-in-out), color 0.15s var(--ds-ease-in-out), background-color 0.15s var(--ds-ease-in-out);",
				"}",
				g("chamfer", "button:hover") + " { color: #fce300; filter: drop-shadow(0 0 6px rgba(252,227,0,0.45)); }",
				g("chamfer", "button:active") + " { transform: translateY(1px); }",
				g("chamfer", "button:disabled") + " { filter: none; }",
				g("fonts", "button") + " {",
				"  font-family: 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  font-weight: 600; letter-spacing: 0.06em;",
				"}",

				// Never style a disabled control's fill/opacity/cursor, nor replace the sending spinner.
				...enabledActions.map(([, selector, color]) => g("primaryPulse", selector) + ` { --cp-action-glow: ${color}; background: ${color}; color: #07090d; }`),
				"@keyframes cpPulse {",
				"  0%, 100% { filter: drop-shadow(0 0 3px color-mix(in srgb, var(--cp-action-glow, #fce300) 25%, transparent)); }",
				"  50% { filter: drop-shadow(0 0 12px color-mix(in srgb, var(--cp-action-glow, #fce300) 55%, transparent)); }",
				"}",
				"@media (min-width: 769px) and (prefers-reduced-motion: no-preference) {",
				g("primaryPulse", [...buttons.map(([, selector]) => selector), "button[class*='_newSession']:enabled"]) + " { animation: cpPulse 2.8s ease-in-out infinite; }",
				g("primaryPulse", primary + "[aria-busy='true'][data-sending]") + " { --cp-action-glow: #00f0ff; }",
				"}",

				// Scope Lexical and fallback textarea rules to the actual composer.
				g("composer", "[data-composer-card] [data-composer-input]") + ", " + g("composer", "[data-composer-card] textarea") + " {",
				"  background: transparent !important; caret-color: #fce300 !important;",
				"}",
				g("composer", "[data-composer-card]:has([data-composer-input]:focus)") + ", " + g("composer", "[data-composer-card]:has(textarea:focus)") + " {",
				"  box-shadow: 0 0 0 1px rgba(252,227,0,.35), 0 0 18px rgba(252,227,0,.12) !important;",
				"}",

				// Keep the original click target and accessible name. Busy labels stay visible
				// while disabled; individual translate preserves native rotate and retry scale.
				...buttons.flatMap(([label, selector]) => {
					const active = hint(label, selector);
					return [
						g("executeHint", active) + " { position: relative; }",
						g("executeHint", active + " > svg") + " { translate: 0 -4px;" + (label === "SENDING" ? "" : " filter: drop-shadow(-1px 0 #ff356b) drop-shadow(1px 0 #00bccc);") + " }",
						g("executeHint", active + "::after") + ` { content: '${label}'; content: '${label}' / ''; position: absolute; inset-inline: 0; bottom: 5px; font: 700 7px/1 monospace; letter-spacing: 0; text-align: center; white-space: nowrap; color: inherit; pointer-events: none; }`,
					];
				}),

				// Session-scoped dock entries render the working indicators.
				"[data-composer-dock]:has(.cp2077-working) { flex-wrap: wrap; row-gap: 2px; }",
				".cp2077-working { display: flex; flex-direction: column; align-items: center; gap: 3px; pointer-events: none; }",
				".cp2077-working-label { display: flex; align-items: center; gap: 6px; color: #00f0ff; font: 600 10px monospace; letter-spacing: .12em; animation: cpBlink 1.2s steps(2) infinite; }",
				".cp2077-working-spinner { display: inline-block; width: 12px; height: 12px; border-radius: 50%; background: conic-gradient(#00f0ff 0 25%, transparent 25% 50%, #fce300 50% 62%, transparent 62% 87%, #00f0ff 87% 100%); animation: cpSpin 1.1s steps(8) infinite; }",
				".cp2077-stamina { display: block; width: 108px; height: 2px; background: linear-gradient(90deg, transparent, #00f0ff 30%, #fce300 50%, #00f0ff 70%, transparent); background-size: 200% 100%; animation: cpStamina 1.6s linear infinite; }",
				"@keyframes cpSpin { to { transform: rotate(360deg); } }",
				"@keyframes cpBlink { 50% { opacity: 0.45; } }",
				"@keyframes cpStamina { 0% { background-position: 100% 0; } 100% { background-position: -100% 0; } }",
				"@media (prefers-reduced-motion: reduce) { .cp2077-working-label, .cp2077-working-spinner, .cp2077-stamina { animation: none !important; } }",

				// ── sessions as shards: rarity cycling + legendary active ────
				g("sessionRarity", "[class*='_sessionRow']") + " {",
				"  position: relative; border-radius: 2px !important;",
				"  border-left: 2px solid rgba(159,178,214,0.25);",
				"  transition: border-color .15s, filter .15s;",
				"}",
				g("sessionRarity", "[class*='_sessionRow']:nth-child(5n+2)") + " { border-left-color: rgba(61,255,190,0.4); }",
				g("sessionRarity", "[class*='_sessionRow']:nth-child(5n+3)") + " { border-left-color: rgba(0,240,255,0.4); }",
				g("sessionRarity", "[class*='_sessionRow']:nth-child(5n+4)") + " { border-left-color: rgba(190,80,255,0.4); }",
				g("sessionRarity", "[class*='_sessionRow']:nth-child(5n+5)") + " { border-left-color: rgba(255,140,0,0.45); }",
				g("sessionRarity", "[class*='_sessionRow']:hover") + " { filter: drop-shadow(0 0 4px rgba(0,240,255,0.25)); }",
				g("selectedGlow", "[class*='_sessionRow'][class*='_selected']") + " {",
				"  border-left: 2px solid #ffb300 !important;",
				"  background: linear-gradient(90deg, rgba(252,227,0,0.10), rgba(252,227,0,0.02)) !important;",
				"  box-shadow: inset 0 0 12px rgba(252,227,0,0.06), 0 0 10px rgba(252,227,0,0.18);",
				"  filter: drop-shadow(0 0 6px rgba(255,179,0,0.35));",
				"}",

				// ── Kiroshi optics: hover = target lock (sweep + brackets) ───
				g("kiroshi", "[class*='_sessionRow']::before") + " {",
				"  content: \"\"; position: absolute; left: 0; right: 0; top: 0; height: 1px; z-index: 6;",
				"  pointer-events: none; opacity: 0;",
				"  background: linear-gradient(90deg, transparent, rgba(0,240,255,0.85), transparent);",
				"}",
				g("kiroshi", "[class*='_sessionRow']:hover::before") + " { animation: cpKiroshi 1.5s linear infinite; }",
				"@keyframes cpKiroshi { 0% { top: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }",
				g("kiroshi", "[class*='_sessionRow']:not([class*='_selected']):hover") + " {",
				"  background-image:",
				"    linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)), linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)),",
				"    linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)), linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)),",
				"    linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)), linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)),",
				"    linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)), linear-gradient(rgba(0,240,255,0.75), rgba(0,240,255,0.75)) !important;",
				"  background-repeat: no-repeat;",
				"  background-size: 12px 2px, 2px 12px, 12px 2px, 2px 12px, 12px 2px, 2px 12px, 12px 2px, 2px 12px;",
				"  background-position: 0 0, 0 0, 100% 0, 100% 0, 0 100%, 0 100%, 100% 100%, 100% 100%;",
				"}",

				// ── goal bar → mission tracker ────────────────────────────────
				g("missionDock", "[data-goal-bar]") + " {",
				"  border-left: 2px solid rgba(252,227,0,0.5) !important;",
				"  background: linear-gradient(90deg, rgba(252,227,0,0.05), transparent 65%) !important;",
				"}",
				g("missionDock", "[data-goal-bar] [class*='_label']") + " {",
				"  font-family: 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif !important;",
				"  letter-spacing: 0.14em; color: #fce300 !important;",
				"}",
				g("missionDock", "[data-goal-bar] [class*='_label']::before") + " { content: '◈ '; color: #ffb300; }",

				// ── stats strip → HUD readout ────────────────────────────────
				g("statsHud", "[data-composer-stat] [class*='_label']") + " {",
				"  font-family: 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei' !important;",
				"  letter-spacing: 0.08em; color: #8fa3c8 !important;",
				"}",
				g("statsHud", "[data-composer-stat] [class*='_label']::before") + " { content: '⟨ '; color: rgba(252,227,0,0.5); }",
				g("statsHud", "[data-composer-stat] [class*='_label']::after") + " { content: ' ⟩'; color: rgba(252,227,0,0.5); }",


				// ── notices / toasts → CP notification chrome ──────────────────────
				g("notices", ["[class*='_notice']", "[class*='_toast']"]) + " {",
				"  position: relative;",
				"  border: 1px solid rgba(252,227,0,0.35) !important; border-left: 3px solid #fce300 !important;",
				"  background: linear-gradient(90deg, rgba(252,227,0,0.08), rgba(13,19,34,0.95)) !important;",
				"  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);",
				"  animation: cpToastIn .28s cubic-bezier(0.2, 0.9, 0.3, 1.2);",
				"}",
				"@keyframes cpToastIn {",
				"  0% { opacity: 0; transform: translateX(-14px); filter: drop-shadow(0 0 0 rgba(252,227,0,0)); }",
				"  35% { opacity: 1; filter: drop-shadow(0 0 10px rgba(252,227,0,0.5)); }",
				"  100% { opacity: 1; transform: translateX(0); }",
				"}",
				g("errorAlert", "[class*='_noticeError']") + " {",
				"  border-color: rgba(255,0,60,0.5) !important; border-left: 3px solid #ff003c !important;",
				"  background: linear-gradient(90deg, rgba(255,0,60,0.10), rgba(13,19,34,0.95)) !important;",
				"}",
				// hazard tape across the top of every error notice
				g("errorAlert", "[class*='_noticeError']::after") + " {",
				"  content: \"\"; position: absolute; top: 0; left: 0; right: 0; height: 3px; pointer-events: none;",
				"  background: repeating-linear-gradient(-45deg, rgba(255,0,60,0.85) 0 6px, transparent 6px 12px);",
				"}",
				g("errorAlert", "[class*='_turnErrorTitle']") + " { color: #ff3b69 !important; font-family: 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif !important; letter-spacing: 0.08em; }",

				// ── empty-state flavor line ──────────────────────────────────
				g("flavorLine", "[class*='_composerHero']::after") + " {",
				"  content: '— NIGHT CITY LOCAL // 2077 —';",
				"  display: block; margin-top: 10px;",
				"  font: 400 11px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei'; letter-spacing: 0.3em;",
				"  color: rgba(0,240,255,0.55);",
				"}",

				// ── glitching logo ────────────────────────────────────────────
				"@keyframes cpLogoGlitch {",
				"  0%, 86%, 100% { text-shadow: none; transform: none; }",
				"  88% { text-shadow: -2px 0 #ff003c, 2px 0 #00f0ff; transform: translateX(1px); }",
				"  90% { text-shadow: 2px 0 #ff003c, -2px 0 #00f0ff; transform: translateX(-1px); }",
				"  92% { text-shadow: none; transform: none; }",
				"  94% { text-shadow: -1px 0 #ff003c, 1px 0 #00f0ff; }",
				"  96% { text-shadow: none; }",
				"}",
				g("logoGlitch", "[class*='logoRow']") + " {",
				"  font-family: 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  color: #fce300 !important;",
				"  letter-spacing: 0.04em;",
				"  text-shadow: 0 0 14px rgba(252, 227, 0, 0.35);",
				"  animation: cpLogoGlitch 5.5s infinite steps(1);",
				"}",
				g("sidebarChrome", ["[class*='logoRow'] svg", "[class*='logoRow'] path"]) + " { color: #fce300; }",

				// headings
				g("fonts", ["h1", "h2", "h3", "h4"]) + " {",
				"  font-family: 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  letter-spacing: 0.03em;",
				"}",
				g("headingGlow", ["h1", "h2"]) + " { text-shadow: 0 0 12px rgba(0, 240, 255, 0.3), 0 0 30px rgba(252, 227, 0, 0.15); }",

				// sidebar chrome
				g("sidebarChrome", "[class*='sidebarCol']") + " { box-shadow: inset -1px 0 0 rgba(0, 240, 255, 0.10); }",
				g("sidebarChrome", "[class*='sidebarCol'] [class*='footArea']") + " { border-top: 1px solid rgba(252, 227, 0, 0.25); }",
				g("sidebarChrome", ["[class*='sidebarCol'] [class*='railFish']", "[class*='sidebarCol'] svg"]) + " { color: #fce300; }",

				// details panel → HUD corner brackets
				g("hazard", "[class*='detailsCol']") + " { position: relative; }",
				g("hazard", "[class*='detailsCol']::after") + " {",
				"  content: \"\"; position: absolute; top: 10px; right: 10px;",
				"  width: 16px; height: 16px; pointer-events: none;",
				"  border-top: 2px solid rgba(252, 227, 0, 0.6);",
				"  border-right: 2px solid rgba(252, 227, 0, 0.6);",
				"}",
				g("hazard", "[class*='detailsCol']::before") + " {",
				"  content: \"\"; position: absolute; bottom: 10px; left: 10px;",
				"  width: 16px; height: 16px; pointer-events: none;",
				"  border-bottom: 2px solid rgba(0, 240, 255, 0.45);",
				"  border-left: 2px solid rgba(0, 240, 255, 0.45);",
				"}",

				// markdown
				g("codeStyle", "[data-chat-flow-kind='assistant-step'] pre") + " {",
				"  clip-path: polygon(9px 0, 100% 0, 100% calc(100% - 9px), calc(100% - 9px) 100%, 0 100%, 0 9px);",
				"  border-left: 2px solid rgba(0, 240, 255, 0.5);",
				"  background: #060a12 !important;",
				"  font-family: 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei' !important;",
				"}",
				g("codeStyle", "[data-chat-flow-kind='assistant-step'] code") + " { font-family: 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei'; }",
				g("codeStyle", "[data-chat-flow-kind='assistant-step'] :not(pre) > code") + " { color: #fcee0a; background: rgba(252, 227, 0, 0.08); padding: 1px 5px; }",
				g("codeStyle", "[data-chat-flow-kind='assistant-step'] blockquote") + " { border-left: 2px solid rgba(252, 227, 0, 0.45); }",

				// selection / focus / forms
				"::selection { background: rgba(252, 227, 0, 0.30); color: #ffffff; }",
				g("focusRing", ":focus-visible") + " { outline: 1px solid #00f0ff; outline-offset: 1px; box-shadow: 0 0 0 3px rgba(0, 240, 255, 0.22); }",

				// dialogs → hazard edge for confirmations
				g("dialogs", ["[role='dialog']", "[role='alertdialog']"]) + " {",
				"  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);",
				"  border: 1px solid rgba(252, 227, 0, 0.22);",
				"}",

				// scrollbars
				g("scrollbar", "*::-webkit-scrollbar") + " { width: 8px; height: 8px; }",
				g("scrollbar", "*::-webkit-scrollbar-track") + " { background: transparent; }",
				g("scrollbar", "*::-webkit-scrollbar-thumb") + " { background: rgba(252, 227, 0, 0.28) !important; border-radius: 0; }",
				g("scrollbar", "*::-webkit-scrollbar-thumb:hover") + " { background: rgba(252, 227, 0, 0.5) !important; }",

				// ── slang status chips: GIG UP / PREEM. / FLATLINE / tips ─────
				".cp2077-chip-row { position: relative; flex: none; display: flex; justify-content: center; width: 100%; min-width: 0; pointer-events: none; }",
				".cp2077-chip-row[hidden] { display: none; } .cp2077-chip-row[data-cp-tab-line] { height: 0; z-index: 2; }",
				".cp2077-chip-row[data-cp-tab-line] > .cp2077-chip { position: absolute; left: 50%; transform: translate(-50%, -50%); }",
				".cp2077-chip { box-sizing: border-box; width: max-content; overflow-wrap: anywhere;",
				"  max-width: min(calc(100% - 12px), 560px); padding: 4px 12px; pointer-events: none; text-align: center;",
				"  font: 600 11px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei'; letter-spacing: 0.16em;",
				"  background: rgba(6,10,18,0.92);",
				"  clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);",
				"  animation: cpChipIn .22s cubic-bezier(0.2, 0.9, 0.3, 1.2); }",
				".cp2077-chip.info { color: #00f0ff; box-shadow: inset 0 0 0 1px rgba(0,240,255,0.45), 0 0 12px rgba(0,240,255,0.18); }",
				".cp2077-chip.ok { color: #00f5a0; box-shadow: inset 0 0 0 1px rgba(0,245,160,0.45), 0 0 12px rgba(0,245,160,0.18); }",
				".cp2077-chip.err { color: #ff3b69; box-shadow: inset 0 0 0 1px rgba(255,0,60,0.5), 0 0 12px rgba(255,0,60,0.2); }",
				"@keyframes cpChipIn { from { opacity: 0; } to { opacity: 1; } }",

				// ── Night City clock in the conversation header ─────────────
				"#cp2077-hud { position: static; pointer-events: none; user-select: none;",
				"  display: flex; align-items: center; gap: 10px; white-space: nowrap;",
				"  flex: none;",
				"  font: 600 10px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei'; }",
				"#cp2077-hud #cp2077-clock { color: rgba(0,240,255,0.6); letter-spacing: 0.2em; text-shadow: 0 0 8px rgba(0,240,255,0.35); }",
				"#cp2077-hud #cp2077-hex { color: rgba(0,240,255,0.3); letter-spacing: 0.18em; }",

				// ── relic interference flicker (ambient, toggle: relic) ──────
				"#cp2077-relic { position: fixed; inset: 0; z-index: 2147483640; pointer-events: none;",
				"  background: linear-gradient(0deg, rgba(255,0,60,0.05), transparent 30%, transparent 70%, rgba(0,240,255,0.05)),",
				"    repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 9px);",
				"  mix-blend-mode: screen; animation: cpRelic .22s steps(3); }",
				"@keyframes cpRelic {",
				"  0% { transform: translateX(-3px) skewX(-0.4deg); filter: hue-rotate(25deg); }",
				"  50% { transform: translateX(3px) skewX(0.4deg); filter: hue-rotate(-30deg) saturate(1.6); }",
				"  100% { transform: none; filter: none; } }",
				"body.cp-off-relic #cp2077-relic { display: none; }",
				"@media (prefers-reduced-motion: reduce) { #cp2077-relic { display: none; } }",

				// ── easter egg: WAKE UP, SAMURAI (toggle: wakeEgg) ───────────
				"body.cp-off-wakeEgg #cp2077-wake { display: none !important; }",
				"#cp2077-wake { position: fixed; inset: 0; z-index: 2147483645; background: #05070d;",
				"  pointer-events: none; display: grid; place-content: center; gap: 8px;",
				"  animation: cpWakeIn 2s forwards; }",
				"#cp2077-wake .cp2077-wake-line1 { font: 700 clamp(30px, 5vw, 64px) 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  letter-spacing: 0.14em; color: #fce300; text-shadow: -3px 0 #ff003c, 3px 0 #00f0ff; }",
				"#cp2077-wake .cp2077-wake-line2 { font: 400 clamp(12px, 1.6vw, 18px) 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei';",
				"  letter-spacing: 0.3em; color: #00f0ff; }",
				"@keyframes cpWakeIn {",
				"  0% { opacity: 0; transform: scaleY(0.02); }",
				"  8% { opacity: 1; transform: scaleY(1); }",
				"  12% { transform: translateX(-6px) skewX(-2deg); }",
				"  14% { transform: translateX(6px) skewX(2deg); }",
				"  16% { transform: none; }",
				"  30% { opacity: 1; } 88% { opacity: 1; }",
				"  100% { opacity: 0; visibility: hidden; } }",
				"@media (prefers-reduced-motion: reduce) { #cp2077-wake { display: none !important; } }",

				// ── easter egg: JOHNNY SILVERHAND seizes the screen ──────────
				"body.cp-off-johnny #cp2077-johnny { display: none !important; }",
				"#cp2077-johnny { position: fixed; inset: 0; z-index: 2147483644; pointer-events: none;",
				"  background: rgba(4,6,11,0.55);",
				"  animation: cpJohnnyOut 2.6s forwards; }",
				"#cp2077-johnny .cp2077-johnny-tint { position: absolute; inset: 0; backdrop-filter: saturate(0.2) contrast(1.3) brightness(0.82);",
				"  background:",
				"    radial-gradient(120% 90% at 50% 50%, transparent 38%, rgba(0,0,0,0.34) 100%),",
				"    linear-gradient(90deg, rgba(255,0,60,0.3), transparent 26%, transparent 74%, rgba(0,240,255,0.3)),",
				"    linear-gradient(0deg, rgba(0,0,0,0.25), transparent 30%, transparent 70%, rgba(0,0,0,0.25)); }",
				"#cp2077-johnny .cp2077-johnny-tear { position: absolute; inset: -10%; mix-blend-mode: screen;",
				"  background: repeating-linear-gradient(0deg, rgba(255,255,255,0.09) 0 2px, transparent 2px 16px, rgba(255,0,60,0.12) 16px 19px, transparent 19px 42px);",
				"  animation: cpJohnnyTear 0.4s steps(4) infinite; }",
				"@keyframes cpJohnnyTear { 0% { transform: translateX(-8px); } 50% { transform: translateX(8px); } 100% { transform: translateX(-8px); } }",
				"#cp2077-johnny .cp2077-johnny-box { position: absolute; inset: 0; display: grid; place-content: center; gap: 8px; text-align: center; }",
				"#cp2077-johnny .cp2077-johnny-quote { font: 700 clamp(26px, 4.4vw, 54px) 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  letter-spacing: 0.12em; color: #e8f1ff; text-shadow: -3px 0 rgba(255,0,60,0.9), 3px 0 rgba(0,240,255,0.9), 0 0 24px rgba(0,0,0,0.9);",
				"  animation: cpJohnnyQuote 2.6s steps(1) forwards; }",
				"#cp2077-johnny .cp2077-johnny-cn { font: 400 clamp(11px, 1.4vw, 15px) 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif;",
				"  letter-spacing: 0.3em; color: rgba(159,178,214,0.85); }",
				"#cp2077-johnny .cp2077-johnny-attr { font: 600 10px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei';",
				"  letter-spacing: 0.26em; color: rgba(255,59,105,0.8); margin-top: 6px; }",
				"@keyframes cpJohnnyQuote {",
				"  0% { opacity: 0; } 6% { opacity: 1; transform: translateX(-5px) skewX(-2deg); }",
				"  10% { transform: translateX(5px) skewX(2deg); } 14% { transform: none; }",
				"  40% { transform: none; } 46% { transform: translateX(3px); } 50% { transform: none; }",
				"  84% { opacity: 1; } 100% { opacity: 0; } }",
				"@keyframes cpJohnnyOut { 0% { opacity: 0; } 6% { opacity: 1; } 86% { opacity: 1; } 100% { opacity: 0; visibility: hidden; } }",
				"@media (prefers-reduced-motion: reduce) { #cp2077-johnny { display: none !important; } }",

				// ── boot transition ──────────────────────────────────────────
				"#cp2077-boot { position: fixed; inset: 0; z-index: 2147483646; background: #05070d;",
				"  pointer-events: none; animation: cpBootFade 2s forwards; }",
				"#cp2077-boot .cp-line { position: absolute; top: 50%; left: 0; right: 0; height: 2px; transform: translateY(-50%);",
				"  background: linear-gradient(90deg, transparent, #00f0ff 18%, #fff 50%, #00f0ff 82%, transparent);",
				"  box-shadow: 0 0 26px 3px rgba(0, 240, 255, 0.75); animation: cpBootLine 0.7s cubic-bezier(0.2, 0.75, 0.3, 1) forwards; }",
				"#cp2077-boot .cp-crt { position: absolute; inset: 0;",
				"  background: radial-gradient(58% 78% at 50% 50%, rgba(0, 240, 255, 0.14), transparent 72%);",
				"  clip-path: inset(49.9% 0 49.9% 0); animation: cpBootCrt 0.8s cubic-bezier(0.2, 0.8, 0.25, 1) forwards; }",
				"#cp2077-boot .cp-bars { position: absolute; inset: -15%; mix-blend-mode: screen; animation: cpBootBars 1s steps(7) forwards;",
				"  background: repeating-linear-gradient(0deg, rgba(0, 240, 255, 0.10) 0 2px, transparent 2px 26px, rgba(255, 0, 60, 0.09) 26px 27px, transparent 27px 53px); }",
				"#cp2077-boot .cp-title { position: absolute; left: 50%; top: 44%; transform: translate(-50%, -50%); white-space: nowrap;",
				"  font: 700 clamp(34px, 6vw, 72px) 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif; letter-spacing: 0.16em; color: #fce300;",
				"  animation: cpBootTitle 1.5s steps(1) forwards; }",
				"#cp2077-boot .cp-sub { position: absolute; left: 50%; top: 56%; transform: translate(-50%, -50%);",
				"  font: 400 clamp(10px, 1.3vw, 14px) 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo, 'PingFang SC', 'Microsoft YaHei'; letter-spacing: 0.34em; color: #00f0ff;",
				"  opacity: 0; animation: cpBootSub 1.5s ease-out forwards; }",
				"#cp2077-boot .cp-flash { position: absolute; inset: 0; background: #fff; opacity: 0; mix-blend-mode: screen; animation: cpBootFlash 2s forwards; }",
				"@keyframes cpBootFade { 0% { opacity: 0; } 3% { opacity: 1; } 80% { opacity: 1; } 100% { opacity: 0; visibility: hidden; } }",
				"@keyframes cpBootLine { 0% { transform: translateY(-50%) scaleX(0.02); opacity: 1; } 45% { transform: translateY(-50%) scaleX(1); opacity: 1; } 100% { transform: translateY(-50%) scaleX(1); opacity: 0; } }",
				"@keyframes cpBootCrt { 0% { clip-path: inset(49.9% 0 49.9% 0); opacity: 1; } 70% { opacity: 0.8; } 100% { clip-path: inset(0 0 0 0); opacity: 0; } }",
				"@keyframes cpBootBars { 0% { transform: translateY(-5%); opacity: 1; } 70% { opacity: 0.7; } 100% { transform: translateY(5%); opacity: 0; } }",
				"@keyframes cpBootTitle { 0% { opacity: 0; } 10% { opacity: 1; transform: translate(-50%, -50%) skewX(0); }",
				"  14% { opacity: 1; transform: translate(-49%, -50%) skewX(-6deg); text-shadow: -3px 0 #ff003c, 3px 0 #00f0ff; }",
				"  18% { transform: translate(-51%, -50%) skewX(4deg); text-shadow: 3px 0 #ff003c, -3px 0 #00f0ff; }",
				"  22% { transform: translate(-50%, -50%) skewX(0); text-shadow: 0 0 18px rgba(252, 227, 0, 0.45); }",
				"  55% { opacity: 1; } 88% { opacity: 1; } 100% { opacity: 0; letter-spacing: 0.34em; } }",
				"@keyframes cpBootSub { 0% { opacity: 0; letter-spacing: 0.1em; } 25% { opacity: 1; } 90% { opacity: 1; } 100% { opacity: 0; letter-spacing: 0.4em; } }",
				"@keyframes cpBootFlash { 0%, 68% { opacity: 0; } 73% { opacity: 0.85; } 77% { opacity: 0.1; } 80% { opacity: 0.5; } 84%, 100% { opacity: 0; } }",
				"@media (prefers-reduced-motion: reduce) { #cp2077-boot { display: none; } }",

				// ── settings page: Settings → 赛博朋克主题 ──────────────────
				// Same night-city language as the rest of the theme: chamfered
				// cards, yellow hairline accents, cyan mono labels, no rounded
				// corners anywhere. Scoped to .cp2077-set so nothing leaks.
				".cp2077-set {",
				"  --cp-yellow: #fce300; --cp-cyan: #00f0ff; --cp-line: rgba(252,227,0,0.22);",
				"  --cp-panel: rgba(10,14,24,0.72); --cp-panel-2: rgba(13,19,34,0.86);",
				"  display: flex; flex-direction: column; gap: 18px;",
				"  padding: 4px 4px 28px; color: #e8f1ff;",
				"}",
				".cp2077-set * { box-sizing: border-box; }",
				// header block
				".cp2077-set-head { position: relative; padding: 18px 20px 16px;",
				"  background: linear-gradient(135deg, rgba(252,227,0,0.10), transparent 42%), var(--cp-panel);",
				"  border: 1px solid var(--cp-line);",
				"  clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));",
				"}",
				".cp2077-set-head::before { content: \"\"; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;",
				"  background: linear-gradient(180deg, var(--cp-yellow), rgba(252,227,0,0.05)); }",
				".cp2077-set-eyebrow { font: 600 10px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.34em; color: rgba(0,240,255,0.75); margin-bottom: 10px;",
				"  text-shadow: 0 0 10px rgba(0,240,255,0.35); }",
				".cp2077-set-headrow { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; flex-wrap: wrap; }",
				".cp2077-set-title { margin: 0; font-size: 21px; font-weight: 700; letter-spacing: 0.04em;",
				"  color: var(--cp-yellow); text-shadow: 0 0 14px rgba(252,227,0,0.35), 0 0 34px rgba(252,227,0,0.12); }",
				".cp2077-set-sub { margin: 6px 0 0; font-size: 12px; line-height: 1.72; color: #9fb2d6; max-width: 54ch; }",
				".cp2077-set-meter { flex: 0 0 auto; display: flex; align-items: baseline; gap: 6px;",
				"  padding: 6px 12px; border: 1px solid var(--cp-line); background: rgba(0,240,255,0.06);",
				"  clip-path: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 9px 100%, 0 calc(100% - 9px)); }",
				".cp2077-set-meternum { font: 700 20px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  color: var(--cp-cyan); text-shadow: 0 0 12px rgba(0,240,255,0.45); }",
				".cp2077-set-meterden { font: 500 10px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.16em; color: #6e80a6; }",
				// presets
				".cp2077-set-presets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 16px;",
				"  padding-top: 14px; border-top: 1px solid rgba(252,227,0,0.12); }",
				".cp2077-set-preset { appearance: none; cursor: pointer; padding: 6px 14px;",
				"  font: 600 11px 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif; letter-spacing: 0.1em;",
				"  color: var(--cp-yellow); background: rgba(252,227,0,0.07); border: 1px solid rgba(252,227,0,0.32);",
				"  clip-path: polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px));",
				"  transition: background-color .15s, box-shadow .15s, color .15s; }",
				".cp2077-set-preset:hover { background: rgba(252,227,0,0.16); box-shadow: 0 0 14px rgba(252,227,0,0.25); }",
				".cp2077-set-preset:active { transform: translateY(1px); }",
				".cp2077-set-presethint { flex: 1 1 220px; min-width: 160px; font-size: 11px; line-height: 1.6; color: #6e80a6; }",
				// search + factory reset
				".cp2077-set-tools { display: flex; align-items: center; gap: 10px; margin-top: 12px; }",
				".cp2077-set-search { flex: 1 1 auto; min-width: 0; appearance: none; padding: 7px 12px;",
				"  font: 400 12px 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif; letter-spacing: 0.02em;",
				"  color: #e8f1ff; background: rgba(232,241,255,0.04); border: 1px solid rgba(232,241,255,0.12);",
				"  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));",
				"  transition: border-color .15s, box-shadow .15s, background-color .15s; }",
				".cp2077-set-search::placeholder { color: #586a8c; }",
				".cp2077-set-search:hover { border-color: rgba(0,240,255,0.36); }",
				".cp2077-set-search:focus { outline: none; border-color: rgba(0,240,255,0.72);",
				"  box-shadow: 0 0 0 2px rgba(0,240,255,0.18); background: rgba(0,240,255,0.05); }",
				".cp2077-set-search::-webkit-search-cancel-button { filter: invert(0.8) sepia(1) saturate(4) hue-rotate(150deg); cursor: pointer; }",
				".cp2077-set button.cp2077-set-reset { appearance: none; cursor: pointer; flex: none; padding: 7px 14px;",
				"  font: 600 11px 'MiSans', 'PingFang SC', 'Microsoft YaHei', -apple-system, 'Segoe UI', sans-serif; letter-spacing: 0.1em;",
				"  color: #9fb2d6; background: rgba(232,241,255,0.04); border: 1px solid rgba(232,241,255,0.14);",
				"  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));",
				"  transition: color .15s, background-color .15s, border-color .15s; }",
				".cp2077-set button.cp2077-set-reset:hover { color: var(--cp-yellow); border-color: rgba(252,227,0,0.45);",
				"  background: rgba(252,227,0,0.08); }",
				".cp2077-set-empty { margin: 0 14px 16px; padding: 18px 16px; text-align: center;",
				"  font-size: 12px; line-height: 1.7; color: #6e80a6;",
				"  background: rgba(10,14,24,0.6); border: 1px dashed rgba(252,227,0,0.2);",
				"  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px)); }",
				// first-run guide
				".cp2077-set-guide { display: flex; align-items: flex-start; gap: 12px; margin: 0 14px 14px; padding: 12px 14px;",
				"  background: linear-gradient(120deg, rgba(0,240,255,0.10), rgba(252,227,0,0.06));",
				"  border: 1px solid rgba(0,240,255,0.26); border-left: 3px solid var(--cp-cyan);",
				"  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px)); }",
				".cp2077-set-guidebody { flex: 1 1 auto; min-width: 0; font-size: 11.5px; line-height: 1.8; color: #9fb2d6; }",
				".cp2077-set-guidetitle { margin-right: 6px; color: var(--cp-cyan); font-weight: 600; letter-spacing: 0.06em; }",
				".cp2077-set button.cp2077-set-guideclose { appearance: none; cursor: pointer; flex: none; width: 22px; height: 22px;",
				"  display: flex; align-items: center; justify-content: center; padding: 0; font-size: 11px; line-height: 1;",
				"  color: #6e80a6; background: transparent; border: 1px solid rgba(232,241,255,0.16);",
				"  clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px));",
				"  transition: color .15s, border-color .15s, background-color .15s; }",
				".cp2077-set button.cp2077-set-guideclose:hover { color: var(--cp-cyan); border-color: rgba(0,240,255,0.6);",
				"  background: rgba(0,240,255,0.10); }",
				// build-drift warning
				".cp2077-set-warn { display: block; margin: 0 14px 14px; padding: 12px 14px;",
				"  font-size: 11.5px; line-height: 1.8; color: rgba(255,223,150,0.92);",
				"  background: linear-gradient(120deg, rgba(255,179,0,0.12), rgba(255,0,60,0.06));",
				"  border: 1px solid rgba(255,179,0,0.32); border-left: 3px solid #ffb300;",
				"  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px)); }",
				".cp2077-set-warntitle { display: block; margin-bottom: 2px; color: #ffb300; font-weight: 600;",
				"  letter-spacing: 0.08em; }",
				// local zoom (two sliders)
				".cp2077-set-zoom { border: 1px solid var(--cp-line); background: var(--cp-panel-2);",
				"  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px)); }",
				".cp2077-set-zoomhead { display: flex; align-items: baseline; gap: 10px; padding: 11px 14px;",
				"  background: linear-gradient(90deg, rgba(252,227,0,0.10), transparent 72%);",
				"  border-bottom: 1px solid rgba(252,227,0,0.14); }",
				".cp2077-set-zoomtitle { font-size: 13px; font-weight: 600; letter-spacing: 0.14em; color: #fce300; }",
				".cp2077-set-zoomen { font: 500 9px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.22em; color: rgba(252,227,0,0.55); }",
				".cp2077-set-zoomhint { margin-left: auto; font-size: 11px; color: #6e80a6; }",
				".cp2077-set-zoomrows { display: flex; flex-direction: column; }",
				".cp2077-set-zoomrow { padding: 12px 14px 13px; }",
				".cp2077-set-zoomrow + .cp2077-set-zoomrow { border-top: 1px solid rgba(0,240,255,0.10); }",
				// the folded per-panel sliders reuse the readout-badge chrome
				".cp2077-set-zoomfold { margin: 0 14px 12px; }",
				".cp2077-set-zoomfold .cp2077-set-zoomrow { padding: 11px 12px 12px; }",
				".cp2077-set-zoomfold .cp2077-set-zoomrow + .cp2077-set-zoomrow { border-top: 1px solid rgba(0,240,255,0.08); }",
				".cp2077-set-zoomtop { display: flex; align-items: center; gap: 10px; }",
				".cp2077-set-zoomval { margin-left: auto; font: 600 13px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.06em; color: #fce300; text-shadow: 0 0 8px rgba(252,227,0,0.4); }",
				".cp2077-set-zoomval.is-custom { color: #00f0ff; text-shadow: 0 0 8px rgba(0,240,255,0.35); }",
				".cp2077-set button.cp2077-set-zoomreset { appearance: none; padding: 2px 9px; cursor: pointer;",
				"  font: 600 10px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo; letter-spacing: 0.12em;",
				"  color: #9fb2d6; background: rgba(159,178,214,0.08); border: 1px solid rgba(159,178,214,0.2);",
				"  clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px); }",
				".cp2077-set button.cp2077-set-zoomreset:hover { color: #fce300; border-color: rgba(252,227,0,0.45); background: rgba(252,227,0,0.10); filter: none; }",
				".cp2077-set button.cp2077-set-zoomreset:disabled { opacity: 0.32; cursor: default; }",
				".cp2077-set button.cp2077-set-zoomreset:disabled:hover { color: #9fb2d6; border-color: rgba(159,178,214,0.2); background: rgba(159,178,214,0.08); }",
				".cp2077-set-range { appearance: none; -webkit-appearance: none; display: block; width: 100%; height: 4px;",
				"  margin: 12px 0 9px; cursor: pointer; outline: none;",
				"  background: linear-gradient(90deg, #fce300 0%, #fce300 var(--cp-fill, 50%),",
				"    rgba(252,227,0,0.16) var(--cp-fill, 50%), rgba(252,227,0,0.16) 100%); }",
				".cp2077-set-range::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border: 0;",
				"  background: #fce300; cursor: pointer; box-shadow: 0 0 10px rgba(252,227,0,0.65);",
				"  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }",
				".cp2077-set-range::-moz-range-thumb { width: 12px; height: 12px; border: 0; background: #fce300;",
				"  cursor: pointer; box-shadow: 0 0 10px rgba(252,227,0,0.65); }",
				".cp2077-set-range:focus-visible { outline: 1px solid #00f0ff; outline-offset: 5px; }",
				".cp2077-set-zoomrow .cp2077-set-rowdesc { margin-top: 0; }",
				".cp2077-set-zoomsep { height: 1px; margin: 2px 14px 0;",
				"  background: linear-gradient(90deg, rgba(0,240,255,0.28), rgba(0,240,255,0.04)); }",
				".cp2077-set-zoomkeys { margin: 10px 14px 14px; padding: 8px 10px;",
				"  border-left: 2px solid rgba(0,240,255,0.45); background: rgba(0,240,255,0.05);",
				"  font: 500 11px/1.85 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.03em; color: #9fb2d6; }",
				".cp2077-set-zoomkeys .cp2077-set-key { color: #fce300; padding: 1px 5px; margin: 0 1px;",
				"  border: 1px solid rgba(252,227,0,0.32); background: rgba(252,227,0,0.09);",
				"  clip-path: polygon(3px 0, 100% 0, 100% calc(100% - 3px), calc(100% - 3px) 100%, 0 100%, 0 3px); }",
				// ── readout badges (per-badge knobs inside 局部缩放) ──────────
				".cp2077-set-readout { margin: 14px 14px 0; }",
				".cp2077-set-readouthead { display: flex; align-items: baseline; gap: 9px;",
				"  padding-bottom: 8px; border-bottom: 1px dashed rgba(0,240,255,0.18); }",
				".cp2077-set-readouttitle { font-size: 12px; font-weight: 600; letter-spacing: 0.14em; color: #00f0ff; }",
				".cp2077-set-readouten { font: 500 9px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.22em; color: rgba(0,240,255,0.5); }",
				".cp2077-set-readoutnote { margin-left: auto; font-size: 11px; color: #6e80a6; }",
				// Host-side system block: a peer of 局部缩放, not a themed layer.
				".cp2077-set-system { margin: 0 14px 14px; padding: 10px 12px 6px;",
				"  border: 1px solid rgba(0,240,255,0.16); background: rgba(10,14,24,0.72);",
				"  clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); }",
				".cp2077-set-system.is-idle { opacity: 0.72; }",
				".cp2077-set-systemnote { margin: 8px 0 2px; font-size: 11px; line-height: 1.68; color: #6e80a6; }",
				".cp2077-set-systemnote:empty { display: none; }",
				".cp2077-set-system .cp2077-set-rows { padding: 0; }",
				".cp2077-set-sysactions { display: flex; align-items: center; gap: 10px; margin: 2px 0 4px; flex-wrap: wrap; }",
				".cp2077-set button.cp2077-set-sysbtn { flex: none; padding: 3px 10px;",
				"  font: 600 11px/1.5 ui-monospace, SFMono-Regular, Consolas, monospace;",
				"  letter-spacing: 0.08em; color: #05070d; background: #fce300; border: 0; border-radius: 0;",
				"  clip-path: polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px);",
				"  cursor: pointer; transition: filter 0.14s ease; }",
				".cp2077-set button.cp2077-set-sysbtn:hover:not(:disabled) { filter: brightness(1.08); }",
				".cp2077-set button.cp2077-set-sysbtn:disabled { opacity: 0.45; cursor: not-allowed; }",
				".cp2077-set-syslog { flex: 1 1 200px; min-width: 0; font: 10px/1.62 ui-monospace, SFMono-Regular, Consolas, monospace;",
				"  color: #6e80a6; word-break: break-all; }",
				".cp2077-set-syslog:empty { display: none; }",
				".cp2077-set-badge { margin-top: 10px; border: 1px solid rgba(0,240,255,0.13);",
				"  background: rgba(8,12,20,0.55);",
				"  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px)); }",
				".cp2077-set-badgehead { display: flex; align-items: baseline; gap: 8px; padding: 8px 11px;",
				"  background: linear-gradient(90deg, rgba(0,240,255,0.09), transparent 66%);",
				"  border-bottom: 1px solid rgba(0,240,255,0.10); }",
				".cp2077-set-badgelabel { font-size: 12px; font-weight: 600; letter-spacing: 0.08em; color: #e8f1ff; }",
				".cp2077-set-badgeen { font: 500 9px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.2em; color: rgba(0,240,255,0.5); }",
				".cp2077-set-badge.is-off .cp2077-set-badgectl { opacity: 0.42; }",
				".cp2077-set-badgectl { transition: opacity .18s; }",
				".cp2077-set-badge.is-collapsed .cp2077-set-badgectl { display: none; }",
				".cp2077-set button.cp2077-set-badgehead { appearance: none; width: 100%; cursor: pointer;",
				"  font: inherit; color: inherit; text-align: left; border: 0; border-bottom: 1px solid rgba(0,240,255,0.10); }",
				".cp2077-set button.cp2077-set-badgehead:hover { background: linear-gradient(90deg, rgba(0,240,255,0.15), transparent 70%); filter: none; }",
				".cp2077-set-badge.is-collapsed button.cp2077-set-badgehead { border-bottom: 0; }",
				".cp2077-set-badge .cp2077-set-chev { transition: transform .18s; }",
				".cp2077-set-badge.is-collapsed .cp2077-set-chev { transform: rotate(-90deg); }",
				".cp2077-set-badgesum { margin-left: auto; font: 600 9px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.12em; color: rgba(0,240,255,0.62); }",
				".cp2077-set-row.is-nested { padding: 10px 11px; }",
				".cp2077-set-seg { display: flex; flex-wrap: wrap; gap: 6px; padding: 2px 11px 11px; }",
				".cp2077-set button.cp2077-set-segbtn { appearance: none; cursor: pointer; padding: 5px 10px;",
				"  font: 600 10px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.1em; color: #9fb2d6; background: rgba(159,178,214,0.07);",
				"  border: 1px solid rgba(159,178,214,0.22);",
				"  clip-path: polygon(4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%, 0 4px);",
				"  transition: color .15s, border-color .15s, background-color .15s; }",
				".cp2077-set button.cp2077-set-segbtn:hover { color: #e8f1ff; border-color: rgba(0,240,255,0.45);",
				"  background: rgba(0,240,255,0.10); filter: none; }",
				".cp2077-set button.cp2077-set-segbtn.is-on { color: #05070d; border-color: #fce300;",
				"  background: #fce300; box-shadow: 0 0 12px rgba(252,227,0,0.32); }",
				".cp2077-set button.cp2077-set-segbtn.is-on:hover { color: #05070d; background: #ffe63a; }",
				".cp2077-set-slider { padding: 10px 11px 11px; }",
				".cp2077-set-slider + .cp2077-set-slider, .cp2077-set-slider + .cp2077-set-row.is-nested {",
				"  border-top: 1px solid rgba(0,240,255,0.08); }",
				".cp2077-set-slider .cp2077-set-zoomtop { gap: 8px; }",
				".cp2077-set-slider .cp2077-set-zoomval { font-size: 12px; }",
				".cp2077-set-slider .cp2077-set-range { margin: 9px 0 0; }",
				".cp2077-set-slider .cp2077-set-rowlabel { font-size: 12px; }",
				// groups
				".cp2077-set-groups { display: flex; flex-direction: column; gap: 10px; }",
				".cp2077-set-group { border: 1px solid rgba(0,240,255,0.14); background: var(--cp-panel);",
				"  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));",
				"}",
				".cp2077-set-groupbar { display: flex; align-items: stretch; gap: 0;",
				"  background: linear-gradient(90deg, rgba(0,240,255,0.08), transparent 62%);",
				"  border-bottom: 1px solid rgba(0,240,255,0.12); }",
				".cp2077-set-grouphead { appearance: none; flex: 1 1 auto; min-width: 0; cursor: pointer; display: flex; align-items: center; gap: 10px;",
				"  padding: 11px 14px; background: transparent;",
				"  border: 0; text-align: left; color: inherit; }",
				".cp2077-set-grouphead:hover { background: linear-gradient(90deg, rgba(0,240,255,0.15), transparent 70%); }",
				".cp2077-set button.cp2077-set-groupall { appearance: none; cursor: pointer; flex: 0 0 auto; align-self: center;",
				"  margin: 0 8px 0 0; padding: 3px 9px;",
				"  font: 600 9.5px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo; letter-spacing: 0.12em;",
				"  color: #9fb2d6; background: rgba(159,178,214,0.10); border: 1px solid rgba(159,178,214,0.20);",
				"  clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px));",
				"  transition: color .15s, background-color .15s, border-color .15s; }",
				".cp2077-set button.cp2077-set-groupall:hover { color: var(--cp-yellow); border-color: rgba(252,227,0,0.5);",
				"  background: rgba(252,227,0,0.10); }",
				".cp2077-set button.cp2077-set-groupall.is-on { color: rgba(232,241,255,0.62); border-color: rgba(0,240,255,0.30);",
				"  background: rgba(0,240,255,0.08); }",
				".cp2077-set-chev { flex: 0 0 auto; font-size: 11px; color: var(--cp-cyan); transition: transform .18s; }",
				".cp2077-set-group.is-collapsed .cp2077-set-chev { transform: rotate(-90deg); }",
				".cp2077-set-grouptitle { font-size: 13px; font-weight: 600; letter-spacing: 0.14em; color: #e8f1ff; }",
				".cp2077-set-groupen { font: 500 9px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.22em; color: rgba(0,240,255,0.5); }",
				".cp2077-set-groupcount { margin-left: auto; flex: 0 0 auto; padding: 2px 8px;",
				"  font: 600 10px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo; letter-spacing: 0.1em;",
				"  color: #9fb2d6; background: rgba(159,178,214,0.10); border: 1px solid rgba(159,178,214,0.18); }",
				".cp2077-set-groupcount.is-full { color: #0a0a05; background: var(--cp-yellow); border-color: transparent; }",
				".cp2077-set-groupcount.is-off { color: #6e80a6; border-color: rgba(110,128,166,0.22); }",
				".cp2077-set-note { margin: 0; padding: 10px 14px 0; font-size: 11px; line-height: 1.68; color: #6e80a6; }",
				".cp2077-set-group.is-collapsed .cp2077-set-note,",
				".cp2077-set-group.is-collapsed .cp2077-set-rows { display: none; }",
				".cp2077-set-rows { display: flex; flex-direction: column; padding: 8px 6px 10px; }",
				// a row = label + description + switch
				".cp2077-set-row { display: flex; align-items: center; gap: 16px; padding: 10px 10px; position: relative;",
				"  border-left: 2px solid transparent; transition: background-color .14s, border-color .14s; }",
				".cp2077-set-row:hover { background: rgba(0,240,255,0.045); }",
				".cp2077-set-row.is-on { border-left-color: rgba(252,227,0,0.5); }",
				".cp2077-set-row + .cp2077-set-row { box-shadow: inset 0 1px 0 rgba(159,178,214,0.07); }",
				".cp2077-set-rowmain { flex: 1 1 auto; min-width: 0; }",
				".cp2077-set-rowtitle { display: flex; align-items: baseline; gap: 9px; flex-wrap: wrap; }",
				".cp2077-set-rowlabel { font-size: 12.5px; font-weight: 600; letter-spacing: 0.025em; color: #e8f1ff; }",
				".cp2077-set-row.is-on .cp2077-set-rowlabel { color: #fff; }",
				".cp2077-set-rowen { font: 500 9px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.2em; color: rgba(0,240,255,0.42); }",
				".cp2077-set-rowdesc { margin-top: 4px; font-size: 11px; line-height: 1.66; color: #6e80a6; }",
				// the switch itself: a chamfered NC toggle, not a pill
				".cp2077-sw { appearance: none; flex: 0 0 auto; cursor: pointer; display: inline-flex; align-items: center; gap: 7px;",
				"  padding: 3px 8px 3px 4px; background: rgba(5,7,13,0.9);",
				"  border: 1px solid rgba(159,178,214,0.26);",
				"  clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px));",
				"  transition: background-color .16s, border-color .16s, box-shadow .16s; }",
				".cp2077-sw:hover { border-color: rgba(252,227,0,0.5); }",
				".cp2077-sw.is-on { background: rgba(252,227,0,0.14); border-color: rgba(252,227,0,0.62);",
				"  box-shadow: 0 0 12px rgba(252,227,0,0.18), inset 0 0 8px rgba(252,227,0,0.10); }",
				".cp2077-sw-track { position: relative; width: 26px; height: 13px; flex: 0 0 auto;",
				"  background: rgba(110,128,166,0.28); transition: background-color .16s; }",
				".cp2077-sw.is-on .cp2077-sw-track { background: rgba(0,240,255,0.35); }",
				".cp2077-sw-dot { position: absolute; top: 2px; left: 2px; width: 9px; height: 9px;",
				"  background: #6e80a6; transition: transform .16s, background-color .16s; }",
				".cp2077-sw.is-on .cp2077-sw-dot { transform: translateX(13px); background: var(--cp-yellow);",
				"  box-shadow: 0 0 8px rgba(252,227,0,0.8); }",
				".cp2077-sw-text { font: 700 8px 'SF Mono', 'JetBrains Mono', Consolas, 'Liberation Mono', Menlo;",
				"  letter-spacing: 0.16em; color: #6e80a6; min-width: 21px; text-align: left; }",
				".cp2077-sw.is-on .cp2077-sw-text { color: var(--cp-yellow); }",
				".cp2077-sw:focus-visible { outline: 1px solid var(--cp-cyan); outline-offset: 2px; }",
				".cp2077-set-foot { margin: 0; padding: 2px 4px 0; font-size: 10.5px; line-height: 1.7; color: #586a8c;",
				"  border-top: 1px dashed rgba(110,128,166,0.22); padding-top: 12px; }",
				// The theme chamfers every <button> with a 7px cut; inside this
				// page a couple of controls need their own shape, so win the
				// specificity fight explicitly (these rules come later too).
				".cp2077-set button.cp2077-sw { clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px)); }",
				".cp2077-set button.cp2077-set-grouphead { clip-path: none; }",
				".cp2077-set button.cp2077-set-grouphead:hover { filter: none; }",
				"@media (max-width: 640px) {",
				"  .cp2077-set-row { align-items: flex-start; gap: 10px; }",
				"  .cp2077-set-headrow { gap: 10px; }",
				"}",

				// ── perf guards: small screens go lean, reduced motion goes still ──
				"@media (max-width: 768px) {",
				"  #root::after, #cp2077-hex { display: none; }",
				"  [class*='_sessionRow']:hover::before { animation: none; }",
				"}",
				"@media (prefers-reduced-motion: reduce) {",
				"  [class*='logoRow'] { animation: none !important; }",
				"  [class*='_sessionRow']:hover::before { animation: none !important; }",
				"  #cp2077-hud #cp2077-hex { display: none !important; } .cp2077-chip { animation: none !important; }",
				"}"
			].join("\n");
			(document.head || document.documentElement).appendChild(style);
			return () => style.remove();
		}

		// ════════════════════════════════════════════════════════════════
		// SETTINGS PAGE — Settings → 赛博朋克主题
		//
		// One switch per module, grouped into the ten GROUPS above. The
		// component is a plain function component rendered into the
		// `settings.section` slot; it reads the live config, writes through
		// setCfg() (which round-trips localStorage + body classes + runtime),
		// and re-renders from subscribeCfg so every row reflects the live state.
		// ════════════════════════════════════════════════════════════════
		function buildSettingsSection(React, subscribe) {
			const h = React.createElement;

			function Switch(props) {
				const { on, label } = props;
				return h("button", {
					type: "button",
					role: "switch",
					"aria-checked": on ? "true" : "false",
					"aria-label": label,
					className: "cp2077-sw" + (on ? " is-on" : ""),
					onClick: () => props.onChange(!on)
				},
					h("span", { className: "cp2077-sw-track", "aria-hidden": "true" },
						h("span", { className: "cp2077-sw-dot" })
					),
					h("span", { className: "cp2077-sw-text", "aria-hidden": "true" }, on ? "ON" : "OFF")
				);
			}

			function Row(props) {
				const { toggle } = props;
				return h("div", { className: "cp2077-set-row" + (props.on ? " is-on" : "") + (props.nested ? " is-nested" : "") },
					h("div", { className: "cp2077-set-rowmain" },
						h("div", { className: "cp2077-set-rowtitle" },
							h("span", { className: "cp2077-set-rowlabel" }, toggle.label),
							h("span", { className: "cp2077-set-rowen" }, toggle.en)
						),
						h("div", { className: "cp2077-set-rowdesc" }, toggle.desc)
					),
					h(Switch, { on: props.on, label: toggle.label, onChange: (next) => props.onChange(toggle.key, next) })
				);
			}

			// A slider row: label + value readout, the range itself, and a short
			// explanation. `--cp-fill` drives the yellow/grey track split.
			function ZoomRow(props) {
				const { zoom, value } = props;
				const fill = Math.round(((value - zoom.min) / (zoom.max - zoom.min)) * 100) + "%";
				const text = props.display === undefined ? value + "%" : props.display;
				const active = props.custom === undefined ? value !== zoom.def : props.custom;
				return h("div", { className: "cp2077-set-zoomrow" },
					h("div", { className: "cp2077-set-zoomtop" },
						h("span", { className: "cp2077-set-rowlabel" }, zoom.label),
						h("span", { className: "cp2077-set-rowen" }, zoom.en),
						h("span", { className: "cp2077-set-zoomval" + (active ? " is-custom" : "") }, text),
						h("button", {
							type: "button",
							className: "cp2077-set-zoomreset",
							disabled: !active,
							onClick: () => props.onReset()
						}, "重置")
					),
					h("input", {
						type: "range",
						className: "cp2077-set-range",
						min: zoom.min,
						max: zoom.max,
						step: zoom.step,
						value: value,
						"aria-label": zoom.label,
						style: { "--cp-fill": fill },
						onChange: (event) => props.onChange(Number(event.target.value))
					}),
					h("div", { className: "cp2077-set-rowdesc" }, zoom.desc)
				);
			}

			// A segmented chooser (skin / content mode): the options are short
			// enough that chips beat a <select>, and they stay keyboard-reachable
			// as a radiogroup.
			function SegRow(props) {
				const current = props.options.filter((opt) => opt.id === props.value)[0];
				return h("div", { className: "cp2077-set-slider" },
					h("div", { className: "cp2077-set-zoomtop" },
						h("span", { className: "cp2077-set-rowlabel" }, props.label),
						h("span", { className: "cp2077-set-rowen" }, props.en),
						h("span", { className: "cp2077-set-zoomval" }, current === undefined ? "—" : current.label)
					),
					h("div", { className: "cp2077-set-seg", role: "radiogroup", "aria-label": props.label },
						props.options.map((opt) => h("button", {
							key: opt.id,
							type: "button",
							role: "radio",
							"aria-checked": opt.id === props.value ? "true" : "false",
							className: "cp2077-set-segbtn" + (opt.id === props.value ? " is-on" : ""),
							onClick: () => props.onChange(opt.id)
						}, opt.label))
					)
				);
			}

			// A numeric knob shaped exactly like the zoom sliders, minus the prose.
			function NumRow(props) {
				const { spec, value } = props;
				const fill = Math.round(((value - spec.min) / (spec.max - spec.min)) * 100) + "%";
				return h("div", { className: "cp2077-set-slider" },
					h("div", { className: "cp2077-set-zoomtop" },
						h("span", { className: "cp2077-set-rowlabel" }, spec.label),
						h("span", { className: "cp2077-set-rowen" }, spec.en),
						h("span", { className: "cp2077-set-zoomval" + (value === spec.def ? "" : " is-custom") }, props.format(value))
					),
					h("input", {
						type: "range",
						className: "cp2077-set-range",
						min: spec.min,
						max: spec.max,
						step: spec.step,
						value: value,
						"aria-label": props.scope + " " + spec.label,
						style: { "--cp-fill": fill },
						onChange: (event) => props.onChange(Number(event.target.value))
					})
				);
			}

			function formatNum(name, value) {
				if (name === "Hold") return value + " s";
				if (name === "X" || name === "Y") return (value > 0 ? "+" : "") + value + "%";
				return value + "%";
			}

			// ── host-side system integration ────────────────────────────────
			// Two Windows behaviours the browser half cannot perform (logon
			// auto-start, maximising the window after launch). The host half
			// owns both and exposes them on the plugin's loopback route; this
			// block is only the remote control. Values live on the host, not in
			// localStorage — the OS is the source of truth.
			function SystemBlock() {
				const [state, setState] = React.useState(null);
				const [busy, setBusy] = React.useState(false);
				const [error, setError] = React.useState("");

				// Shared reader: also used after the manual maximise test, where the
				// helper writes its log a second or two later.
				const reload = (apply) => {
					fetch(SYSTEM_ROUTE, { headers: { Accept: "application/json" } })
						.then((response) => response.json())
						.then((data) => { apply(data); setError(""); })
						.catch(() => setError("宿主端点未就绪，重启 DSH 后才有这条路由。"));
				};

				React.useEffect(() => {
					let alive = true;
					reload((data) => { if (alive) setState(data); });
					return () => { alive = false; };
				}, []);

				const send = (patch) => {
					setBusy(true);
					fetch(SYSTEM_ROUTE, {
						method: "PUT",
						headers: { "Content-Type": "application/json", Accept: "application/json" },
						body: JSON.stringify(patch)
					})
						.then((response) => response.json())
						.then((data) => { setState(data); setError(data.error || ""); })
						.catch(() => setError("写入宿主设置失败。"))
						.then(() => { setBusy(false); });
				};

				const ready = state !== null && state.ok === true && state.supported === true;
				let note;
				if (error) note = error;
				else if (state === null) note = "正在读取宿主状态…";
				else if (state.ok !== true) note = "宿主端点不可用。";
				else if (state.supported !== true) note = state.note || "当前平台不支持这两个功能。";
				else if (state.maximizeError) note = state.maximizeError;
				else if (state.exeKnown === false) note = "找不到 DSH 桌面程序，开机自启不可用（仅桌面版支持）。";
				else note = "由宿主端写入 Windows 设置：自启放在启动文件夹，最大化由一次 helper 调用完成。";

				const rows = [
					{ key: "autoStart", label: "开机自动启动 DSH", en: "START WITH WINDOWS",
					  desc: "在启动文件夹放一个指向 DSH 的快捷方式，登录 Windows 后自动拉起。" },
					{ key: "autoMaximize", label: "启动后窗口最大化", en: "MAXIMIZE ON START",
					  desc: "每次 DSH 启动后调用一次 helper，把主窗口最大化到整个屏幕。" }
				];

				return h("section", { className: "cp2077-set-system" + (ready ? "" : " is-idle") },
					h("div", { className: "cp2077-set-readouthead" },
						h("span", { className: "cp2077-set-readouttitle" }, "系统集成"),
						h("span", { className: "cp2077-set-readouten" }, "SYSTEM"),
						h("span", { className: "cp2077-set-readoutnote" }, busy ? "正在应用…" : "由宿主端执行")
					),
					h("p", { className: "cp2077-set-systemnote" }, note),
					h("div", { className: "cp2077-set-rows" },
						rows.map((row) => h(Row, {
							key: row.key,
							toggle: row,
							on: ready && state[row.key] === true,
							onChange: (key, next) => {
								if (ready && !busy) send({ [key]: next });
							}
						}))
					),
					// A visible "did it work" control: the helper below only proves
					// itself on the next launch otherwise. The log tail is written by
					// the PowerShell helper and read back by the host.
					h("div", { className: "cp2077-set-sysactions" },
						h("button", {
							type: "button",
							className: "cp2077-set-sysbtn",
							disabled: !ready || busy,
							onClick: () => {
								if (!ready || busy) return;
								send({ action: "maximize" });
								window.setTimeout(() => reload(setState), 2600);
							}
						}, "立即最大化窗口"),
						h("span", { className: "cp2077-set-syslog" }, ready && state.maximizeLog ? state.maximizeLog : "")
					)
				);
			}

			// One readout badge's full control set: visibility, skin, content
			// mode, then the five numeric knobs. Nothing here writes config
			// directly — every control funnels through setCfg.
			function BadgeBlock(props) {
				const badge = props.badge;
				const show = cfg[badge.key + "Show"] === true;
				const open = props.open === true;
				const skin = SKINS.filter((s) => s.id === cfg[badge.key + "Skin"])[0];
				const summary = (skin === undefined ? "—" : skin.label)
					+ " · " + cfg[badge.key + "Scale"] + "% · " + cfg[badge.key + "Hold"] + "s"
					+ (show ? "" : " · 已关闭");
				const showToggle = {
					key: badge.key + "Show",
					label: "显示读数牌",
					en: "SHOW READOUT",
					desc: "关掉后 Ctrl+滚轮照常缩放，只是不弹出这块读数牌。"
				};
				return h("div", { className: "cp2077-set-badge" + (show ? "" : " is-off") + (open ? "" : " is-collapsed"), key: badge.key },
					h("button", {
						type: "button",
						className: "cp2077-set-badgehead",
						"aria-expanded": open ? "true" : "false",
						onClick: () => props.onToggle(badge.key)
					},
						h("span", { className: "cp2077-set-chev", "aria-hidden": "true" }, "▾"),
						h("span", { className: "cp2077-set-badgelabel" }, badge.label),
						h("span", { className: "cp2077-set-badgeen" }, badge.en),
						h("span", { className: "cp2077-set-badgesum" }, summary)
					),
					h("div", { className: "cp2077-set-badgectl" },
						h(Row, {
							toggle: showToggle,
							on: show,
							nested: true,
							onChange: (key, next) => props.onChange(key, next)
						}),
						h(SegRow, {
							label: "风格皮肤",
							en: "SKIN",
							options: SKINS,
							value: cfg[badge.key + "Skin"],
							onChange: (value) => props.onChange(badge.key + "Skin", value)
						}),
						h(SegRow, {
							label: "显示内容",
							en: "CONTENT",
							options: TEXTS,
							value: cfg[badge.key + "Text"],
							onChange: (value) => props.onChange(badge.key + "Text", value)
						}),
						HUD_NUMS.map((spec) => h(NumRow, {
							key: spec.name,
							spec,
							scope: badge.label,
							value: clampZoom(spec, Number(cfg[hudKey(badge.key, spec.name)])),
							format: (value) => formatNum(spec.name, value),
							onChange: (value) => props.onChange(hudKey(badge.key, spec.name), value)
						}))
					)
				);
			}

			return function SettingsSection() {
				const [rev, setRev] = React.useState(0);
				const [collapsed, setCollapsed] = React.useState({});
				// Readout badges start folded: the page stays one screen tall and
				// the summary line already says everything a glance needs.
				const [badgeOpen, setBadgeOpen] = React.useState({});
				// The five per-panel sliders start folded too (see the markup).
				const [zoomOpen, setZoomOpen] = React.useState(false);
				// Filters the switch list in place: 37 rows are a lot to scan
				// when all you want is 「打字音」.
				const [query, setQuery] = React.useState("");
				React.useEffect(() => {
					// The settings dialog only exists inside a mounted app shell,
					// so this is the reliable moment to check for build drift.
					checkShellNow();
					const off = subscribe(() => setRev((n) => n + 1));
					return () => { off(); };
				}, []);
				void rev;
				// The settings dialog is scaled by CSS alone, keyed on its own
				// `data-shortcut-modal="settings"` attribute, so it is already at
				// the right size whichever page the user opens first.

				let total = 0;
				let enabled = 0;
				for (const toggle of TOGGLES) {
					total++;
					if (cfg[toggle.key]) enabled++;
				}

				const applyPreset = (keys) => {
					const patch = {};
					for (const toggle of TOGGLES) patch[toggle.key] = keys === null ? true : keys.indexOf(toggle.key) !== -1;
					applyPatch(patch);
				};

				// Factory reset: every switch, slider and readout knob goes back
				// to the value it ships with. The two OS toggles are deliberately
				// left alone — they are not part of the look.
				const resetAll = () => {
					const patch = {};
					for (const key of Object.keys(CFG_DEFAULTS)) patch[key] = CFG_DEFAULTS[key];
					applyPatch(patch);
					setQuery("");
					setCollapsed({});
					setBadgeOpen({});
				};

				const needle = query.trim().toLowerCase();
				const matches = (toggle) => needle === ""
					|| (toggle.label + " " + toggle.en + " " + toggle.key + " " + (toggle.desc || "")).toLowerCase().indexOf(needle) !== -1;

				// The global row shows the shared value while all three match and
				// falls back to「混合」the moment one of them is nudged apart.
				const zoomValues = ZOOMS.map((zoom) => clampZoom(zoom, Number(cfg[zoom.key])));
				const zoomUnified = zoomValues.every((value) => value === zoomValues[0]);
				const zoomMean = clampZoom(ZOOM_ALL, zoomValues.reduce((sum, value) => sum + value, 0) / zoomValues.length);
				const zoomAll = {
					value: zoomUnified ? zoomValues[0] : zoomMean,
					display: zoomUnified ? zoomValues[0] + "%" : "混合",
					custom: !zoomUnified || zoomValues[0] !== ZOOM_ALL.def
				};
				const zoomTuned = ZOOMS.filter((zoom) => clampZoom(zoom, Number(cfg[zoom.key])) !== zoom.def).length;
				const zoomSummary = zoomTuned === 0 ? "全部 " + ZOOM_ALL.def + "%" : "已调整 " + zoomTuned + " 项";

				const groups = GROUPS.map((group) => {
					const all = TOGGLES.filter((toggle) => toggle.group === group.id);
					const rows = needle === "" ? all : all.filter(matches);
					if (rows.length === 0) return null;
					// A search always shows its hits, even inside a folded group.
					const isCollapsed = needle === "" && collapsed[group.id] === true;
					const onCount = rows.filter((toggle) => cfg[toggle.key]).length;
					const allOn = onCount === rows.length;
					return h("section", { className: "cp2077-set-group" + (isCollapsed ? " is-collapsed" : ""), key: group.id },
						h("div", { className: "cp2077-set-groupbar" },
							h("button", {
								type: "button",
								className: "cp2077-set-grouphead",
								"aria-expanded": isCollapsed ? "false" : "true",
								onClick: () => setCollapsed((prev) => Object.assign({}, prev, { [group.id]: !prev[group.id] }))
							},
								h("span", { className: "cp2077-set-chev", "aria-hidden": "true" }, "▾"),
								h("span", { className: "cp2077-set-grouptitle" }, group.label),
								h("span", { className: "cp2077-set-groupen" }, group.en),
								h("span", { className: "cp2077-set-groupcount" + (onCount === 0 ? " is-off" : allOn ? " is-full" : "") },
									onCount + "/" + rows.length
								)
							),
							// One click for the whole group instead of four or nine.
							h("button", {
								type: "button",
								className: "cp2077-set-groupall" + (allOn ? " is-on" : ""),
								title: allOn ? "把这一组全部关掉" : "把这一组全部打开",
								"aria-label": (allOn ? "关闭" : "打开") + group.label + "整组开关",
								onClick: () => {
									const patch = {};
									for (const toggle of rows) patch[toggle.key] = !allOn;
									applyPatch(patch);
								}
							}, allOn ? "全关" : "全开")
						),
						h("p", { className: "cp2077-set-note" }, group.note),
						h("div", { className: "cp2077-set-rows" },
							rows.map((toggle) => h(Row, {
								key: toggle.key,
								toggle,
								on: cfg[toggle.key],
								onChange: (key, next) => setCfg(key, next)
							}))
						)
					);
				});

				return h("div", { className: "cp2077-set" },
					// ── header ─────────────────────────────────────────────
					h("header", { className: "cp2077-set-head" },
						h("div", { className: "cp2077-set-eyebrow" }, "ARK // THEME CONFIG"),
						h("div", { className: "cp2077-set-headrow" },
							h("div", null,
								h("h2", { className: "cp2077-set-title" }, "赛博朋克主题"),
								h("p", { className: "cp2077-set-sub" },
									"逐个模块控制这套 Night City 皮肤。开关立即生效，无需刷新页面。"
								)
							),
							h("div", { className: "cp2077-set-meter" },
								h("span", { className: "cp2077-set-meternum" }, String(enabled)),
								h("span", { className: "cp2077-set-meterden" }, "/ " + total + " 开启")
							)
						),
						h("div", { className: "cp2077-set-presets" },
							h("button", { type: "button", className: "cp2077-set-preset", onClick: () => applyPreset(null) }, "全部开启"),
							h("button", { type: "button", className: "cp2077-set-preset", onClick: () => applyPreset(PRESET_CALM) }, "沉稳模式"),
							h("button", { type: "button", className: "cp2077-set-preset", onClick: () => applyPreset(PRESET_MINIMAL) }, "极简模式"),
							h("span", { className: "cp2077-set-presethint" },
								"沉稳：保留字体与排版，关掉扫描线、故障、音效与 HUD。极简：只留字体和切角。"
							)
						),
						h("div", { className: "cp2077-set-tools" },
							h("input", {
								type: "search",
								className: "cp2077-set-search",
								value: query,
								placeholder: "搜索开关：音效 / 扫描线 / 缩放 …",
								"aria-label": "搜索开关",
								onChange: (event) => setQuery(event.target.value)
							}),
							h("button", {
								type: "button",
								className: "cp2077-set-reset",
								onClick: resetAll,
								title: "所有开关、缩放和读数牌回到初始状态"
							}, "恢复默认")
						)
					),
					// ── first-run guide (dismissed for good) ───────────────
					cfg.guide === true
						? h("section", { className: "cp2077-set-guide" },
							h("div", { className: "cp2077-set-guidebody" },
								h("strong", { className: "cp2077-set-guidetitle" }, "第一次用？"),
								h("span", null, "想省事就先点「沉稳模式」，之后随时能改回来；想关掉某个效果，在下面的分组里找，或者用上面的搜索框；缩放用 Ctrl + 滚轮。")
							),
							h("button", {
								type: "button",
								className: "cp2077-set-guideclose",
								"aria-label": "关闭提示",
								onClick: () => setCfg("guide", false)
							}, "✕")
						)
						: null,
					// ── build-drift warning ────────────────────────────────
					shellState.checked && shellState.missing.length > 0
						? h("section", { className: "cp2077-set-warn", role: "status" },
							h("strong", { className: "cp2077-set-warntitle" }, "界面结构对不上"),
							h("span", null,
								"这一版 DSH 里找不到 " + shellState.missing.join(" / ")
								+ "。局部缩放和部分外观设置会失效——插件依赖的是 DSH 构建时的内部类名，升级后需要等适配。其余效果不受影响。"
							)
						)
						: null,
					// ── local zoom (not switches: two continuous sliders) ──
					h("section", { className: "cp2077-set-zoom" },
						h("div", { className: "cp2077-set-zoomhead" },
							h("span", { className: "cp2077-set-zoomtitle" }, "局部缩放"),
							h("span", { className: "cp2077-set-zoomen" }, "LOCAL ZOOM"),
							h("span", { className: "cp2077-set-zoomhint" }, "Ctrl + 滚轮可直接调节")
						),
						h("div", { className: "cp2077-set-zoomrows" },
							h(ZoomRow, {
								key: ZOOM_ALL.key,
								zoom: ZOOM_ALL,
								value: zoomAll.value,
								display: zoomAll.display,
								custom: zoomAll.custom,
								onChange: (value) => setZoom(ZOOM_ALL.key, value),
								onReset: () => setZoom(ZOOM_ALL.key, ZOOM_ALL.def)
							})
						),
						// The five per-panel sliders live in one collapsible
						// block (same chrome as a readout badge) so the page keeps
						// its one-screen height until someone actually tunes one.
						h("div", { className: "cp2077-set-badge cp2077-set-zoomfold" + (zoomOpen ? "" : " is-collapsed") },
							h("button", {
								type: "button",
								className: "cp2077-set-badgehead",
								"aria-expanded": zoomOpen ? "true" : "false",
								onClick: () => setZoomOpen(!zoomOpen)
							},
								h("span", { className: "cp2077-set-chev", "aria-hidden": "true" }, "▾"),
								h("span", { className: "cp2077-set-badgelabel" }, "分栏缩放"),
								h("span", { className: "cp2077-set-badgeen" }, "PANEL ZOOMS"),
								h("span", { className: "cp2077-set-badgesum" }, zoomSummary)
							),
							h("div", { className: "cp2077-set-badgectl" },
								ZOOMS.map((zoom) => h(ZoomRow, {
									key: zoom.key,
									zoom,
									value: cfg[zoom.key],
									onChange: (value) => setZoom(zoom.key, value),
									onReset: () => setZoom(zoom.key, zoom.def)
								}))
							)
						),
						h("div", { className: "cp2077-set-zoomsep" }),
						h(Row, {
							toggle: CENTER_CHAT,
							on: cfg.centerChat === true,
							onChange: (key, next) => setCfg(key, next)
						}),
						// ── readout badges (per-badge look and feel) ────────
						h("div", { className: "cp2077-set-readout" },
							h("div", { className: "cp2077-set-readouthead" },
								h("span", { className: "cp2077-set-readouttitle" }, "缩放读数牌"),
								h("span", { className: "cp2077-set-readouten" }, "READOUT BADGES"),
								h("span", { className: "cp2077-set-readoutnote" }, "每块分别设置")
							),
							BADGES.map((badge) => h(BadgeBlock, {
								key: badge.key,
								badge,
								open: badgeOpen[badge.key] === true,
								onToggle: (key) => setBadgeOpen((prev) => Object.assign({}, prev, { [key]: !prev[key] })),
								onChange: (key, next) => setCfg(key, next)
							}))
						),
						h("p", { className: "cp2077-set-zoomkeys" },
							h("span", { className: "cp2077-set-key" }, "Ctrl"),
							" + ",
							h("span", { className: "cp2077-set-key" }, "滚轮 ↑"),
							" 放大 · ",
							h("span", { className: "cp2077-set-key" }, "Ctrl"),
							" + ",
							h("span", { className: "cp2077-set-key" }, "滚轮 ↓"),
							" 缩小 —— 鼠标停在左侧栏、右侧栏或对话区内滚动，只调节对应面板；100% 为原始大小。"
						)
					),
					// ── host-side system integration ───────────────────────
					h(SystemBlock),
					// ── grouped switches ───────────────────────────────────
					needle !== "" && groups.every((group) => group === null)
						? h("p", { className: "cp2077-set-empty" },
							"没有匹配「" + query.trim() + "」的开关，换个词试试，比如「音效」「扫描」「缩放」。"
						)
						: h("div", { className: "cp2077-set-groups" }, groups),
					h("p", { className: "cp2077-set-foot" },
						"配置写入 localStorage → cp2077-cfg，刷新页面后保留。"
					)
				);
			};
		}

		// Register the page (+ its nav icon) on the settings sidebar.
		function registerSettingsSection(ctx) {
			const slots = ctx.slots;
			if (slots === undefined || slots === null) return;
			let React = null;
			try { React = require("react"); } catch (e) { React = null; }
			if (React === null) {
				console.error("dsh-cyberpunk-style: react unavailable, settings page skipped");
				return;
			}
			const Section = buildSettingsSection(React, subscribeCfg);
			const Icon = function CyberpunkSettingsIcon(props) {
				const size = props !== null && props !== undefined && typeof props.size === "number" ? props.size : 16;
				return React.createElement("svg", {
					width: size, height: size, viewBox: "0 0 24 24", fill: "none",
					stroke: "currentColor", strokeWidth: 1.7,
					strokeLinecap: "square", strokeLinejoin: "miter",
					"aria-hidden": "true"
				},
					React.createElement("path", { d: "M4 6h9l3 3v9H7l-3-3z" }),
					React.createElement("path", { d: "M15 6h5v5" }),
					React.createElement("rect", { x: 9, y: 11, width: 4, height: 4 })
				);
			};
			ctx.slots.inject("settings.section", () => ctx.slots.register({
				name: "settings.section",
				id: SECTION_ID,
				order: 45,
				label: () => "赛博朋克主题"
			}, Section));
			ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
				name: "settings.section.icon",
				id: SECTION_ID,
				order: 45,
				label: () => "赛博朋克主题"
			}, Icon));
		}

		// Browser plugin: force dark chroma and wire every subsystem (SFX,
		// watchers, relic, tab identity, boot). The palette/theme
		// registration layer is intentionally absent — see releaseStaleTheme.
		function apply(ctx) {
			ctx.effect(() => {
				themeApi = ctx.theme;
				loadCfg();
				releaseStaleTheme();
				const disposeStyles = injectCyberpunkStyles();
				syncRuntime();
				playBootTransition();
				document.addEventListener("beforeinput", onCompositionInput, true);
				document.addEventListener("keydown", onKeydown, true);
				document.addEventListener("keydown", onComposerKeydown, true);
				// Editing the draft or switching sessions must cancel a pending arm,
				// otherwise a later Enter would be swallowed for a stale egg.
				document.addEventListener("input", onComposerInput, true);
				const stopNotices = startNoticeObserver();
				const stopRelic = startRelicLoop();
				const stopTitle = applyTabIdentity();
				registerClock(ctx);
				document.addEventListener("pointerdown", wakeAudio, true);
				const stopLayout = startLayoutWatch();
				const stopWheel = startWheelZoom();
				const stopBottom = startBottomGuard();
				// Keep dark chroma even if the theme service later resolves the
				// preference to a light scheme and flips the attribute off.
				const observer = new MutationObserver(() => {
					if (!cfg.forceDark) return;
					document.documentElement.style.colorScheme = "dark";
					document.body.toggleAttribute("data-ds-dark-theme", true);
				});
				observer.observe(document.body, { attributes: true, attributeFilter: ["data-ds-dark-theme"] });
				const unsubscribe = subscribeCfg((key) => {
					// emitCfg carries either one key (setCfg) or an array (applyPatch).
					// The relic loop is NOT restarted here: one long-lived loop reads
					// cfg.relic on every tick, so re-enabling needs no new timer.
					const keys = Array.isArray(key) ? key : [key];
					if (keys.indexOf("boot") !== -1 && cfg.boot) playBootTransition();
				});
				registerSettingsSection(ctx, subscribeCfg);
				return () => {
					unsubscribe();
					observer.disconnect();
					document.removeEventListener("beforeinput", onCompositionInput, true);
					document.removeEventListener("keydown", onKeydown, true);
					document.removeEventListener("keydown", onComposerKeydown, true);
					document.removeEventListener("input", onComposerInput, true);
					disarmEgg();
					document.getElementById("cp2077-johnny")?.remove();
					document.getElementById("cp2077-wake")?.remove();
					disposeStyles();
					stopNotices();
					stopRelic();
					stopTitle();
					document.removeEventListener("pointerdown", wakeAudio, true);
					if (audioCtx) audioCtx.close().catch(() => {});
					audioCtx = noiseBuf = null;
					workingNow = false;
					document.body.classList.remove("cp-working");
					stopLayout();
					stopWheel();
					stopBottom();
					stopZoomHud();
					const root = document.documentElement;
					if (root !== null) {
						root.style.removeProperty("--cp-zoom-sidebar");
						root.style.removeProperty("--cp-zoom-rightbar");
						root.style.removeProperty("--cp-zoom-chat");
						root.style.removeProperty("--cp-zoom-settings");
						root.style.removeProperty("--cp-zoom-account");
						root.style.removeProperty("--cp-sidebar-track");
						root.style.removeProperty("--cp-chat-inset");
						root.style.removeProperty("--cp-handle-dx");
						root.style.removeProperty("--cp-handle-dx-right");
					}
					if (accountMenu !== null) {
						accountMenu.style.zoom = "";
						accountMenu.removeAttribute("data-cp-account-menu");
						accountMenu = null;
					}
					accountTriggerNode = null;
					if (rightZoomNode !== null) {
						rightZoomNode.style.removeProperty("zoom");
						rightZoomNode = null;
					}
					document.body.classList.remove("cp-zoom-side", "cp-center-chat");
					restoreTitle();
					const fonts = document.getElementById("cp2077-fonts");
					if (fonts !== null) fonts.remove();
				};
			}, "dsh-cyberpunk-style: register");
		}

		exports.isPlugin = true;
		exports.inject = ["theme", "slots", "sessions"];
		exports.apply = apply;
		return module.exports;
	}
});
