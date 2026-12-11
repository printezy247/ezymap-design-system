/* @ds-bundle: {"format":4,"namespace":"EzyMap","components":[{"name":"Button"},{"name":"Card"},{"name":"HeroPill"},{"name":"SignalFlag"},{"name":"EzyMapLogo"},{"name":"HudFrame"},{"name":"StatTile"},{"name":"GridFloor"},{"name":"PriceTicker"},{"name":"Tilt"},{"name":"Reveal"},{"name":"ProductIcon"},{"name":"LiveBadge"},{"name":"Marquee"},{"name":"Skeleton"},{"name":"GlowCard"},{"name":"CardStack"},{"name":"CursorSpotlight"},{"name":"Carousel3D"},{"name":"Coin3D"},{"name":"Parallax3D"},{"name":"Sparkline"},{"name":"DeltaBadge"},{"name":"PriceFlash"},{"name":"OrderBook"},{"name":"RiskMeter"},{"name":"TradeCard"},{"name":"CandleStrip"},{"name":"SessionClock"},{"name":"HeatGrid"},{"name":"FeedStatus"},{"name":"Badge"},{"name":"Input"},{"name":"Dialog"},{"name":"Tabs"},{"name":"SegmentedControl"},{"name":"EmptyState"},{"name":"ErrorState"},{"name":"DataTable"},{"name":"Callout"},{"name":"NumberedSteps"},{"name":"ChecklistRow"},{"name":"Cube3D"},{"name":"Orbit3D"},{"name":"FlipCard"},{"name":"Book3D"},{"name":"ExtrudeText"},{"name":"TextReveal"},{"name":"CountUp"},{"name":"Rotator"},{"name":"StudioScene"},{"name":"DepthHero"},{"name":"MaterialFace"},{"name":"CornerBracket"}]} */
(function () {
  var React = window.React, h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }
  function omit(o, keys) { var r = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k]; return r; }

  var Button = React.forwardRef(function Button(props, ref) {
    var variant = props.variant || "primary", size = props.size || "md";
    var rest = omit(props, ["variant", "size", "className", "href", "children"]);
    rest.ref = ref;
    rest.className = cx("ezm-btn", "ezm-btn--" + variant, "ezm-btn--" + size, props.className);
    if (props.href) { rest.href = props.href; return h("a", rest, props.children); }
    if (!rest.type) rest.type = "button";
    return h("button", rest, props.children);
  });
  Button.displayName = "Button";

  function Card(props) {
    var rest = omit(props, ["lift", "holo", "eyebrow", "title", "className", "children"]);
    rest.className = cx("ezm-card", props.lift && "ezm-card--lift", props.holo && "ezm-card--holo", props.className);
    return h("div", rest,
      props.eyebrow ? h("p", { className: "ezm-card__eyebrow" }, props.eyebrow) : null,
      props.title ? h("h3", { className: "ezm-card__title" }, props.title) : null,
      props.children);
  }

  function HeroPill(props) {
    return h("span", { className: cx("ezm-pill", props.className) },
      props.icon || null,
      props.value != null ? h("span", { className: "ezm-pill__value" }, props.value) : null,
      props.children);
  }

  var STATUS_COLOR = { pending: "var(--accent)", running: "var(--market-up)", tp: "var(--market-up)", be: "var(--status-neutral)", sl: "var(--status-stop)", cancelled: "var(--status-neutral)" };
  var STATUS_LABEL = { pending: "Waiting", running: "Running", tp: "Target", be: "Break-even", sl: "Stopped", cancelled: "Cancelled" };
  function SignalFlag(props) {
    var s = props.status || "pending";
    return h("span", {
      className: cx("ezm-flag", props.className),
      style: { "--flag": STATUS_COLOR[s] || STATUS_COLOR.pending },
      "data-pulse": s === "running" || s === "pending" ? s : undefined
    }, props.children || STATUS_LABEL[s] || s);
  }

  var uidN = 0;
  function EzyMapLogo(props) {
    var ref = React.useRef(null);
    if (ref.current === null) ref.current = "ezymap" + (++uidN);
    var uid = ref.current, title = props.title, ww = !!props.withWordmark, anim = !!props.animated;
    var u = function (n) { return "url(#" + uid + "-" + n + ")"; };
    var gem = [
      h("path", { key: "o1", d: "M50 262 A206 58 0 0 1 462 262", fill: "none", stroke: u("medge"), strokeWidth: 5, opacity: ".55" }),
      h("polygon", { key: "f1", points: "256,44 92,250 256,316", fill: u("mgl") }),
      h("polygon", { key: "f2", points: "256,44 256,316 420,250", fill: u("mgd") }),
      h("polygon", { key: "f3", points: "92,250 256,470 256,316", fill: u("mol") }),
      h("polygon", { key: "f4", points: "256,316 256,470 420,250", fill: u("mod") }),
      h("polygon", { key: "f5", points: "256,44 174,147 256,180", fill: u("mspec") }),
      h("polygon", { key: "f6", points: "92,250 174,360 256,316", fill: "#fff6d6", opacity: ".18" }),
      h("polyline", { key: "e1", points: "140,242 184,220 216,234 256,182 292,202 326,164", fill: "none", stroke: "#0a2a18", strokeWidth: 16, strokeLinejoin: "round", strokeLinecap: "round", opacity: ".35" }),
      h("polyline", { key: "e2", points: "140,236 184,214 216,228 256,176 292,196 326,158", fill: "none", stroke: u("medge"), strokeWidth: 10, strokeLinejoin: "round", strokeLinecap: "round" }),
      h("circle", { key: "c1", cx: 326, cy: 158, r: 13, fill: "#0a2a18", stroke: u("medge"), strokeWidth: 6 }),
      h("circle", { key: "c2", cx: 140, cy: 236, r: 7, fill: u("medge") }),
      h("polygon", { key: "o2", points: "256,44 420,250 256,470 92,250", fill: "none", stroke: u("medge"), strokeWidth: 8, strokeLinejoin: "round" }),
      h("polyline", { key: "o3", points: "92,250 256,316 420,250", fill: "none", stroke: u("medge"), strokeWidth: 6, strokeLinejoin: "round" }),
      h("line", { key: "l1", x1: 256, y1: 316, x2: 256, y2: 470, stroke: "#fff3c4", strokeWidth: 2, opacity: ".5" }),
      h("line", { key: "l2", x1: 256, y1: 44, x2: 256, y2: 316, stroke: "#9af0c0", strokeWidth: 2, opacity: ".45" }),
      h("path", { key: "o4", d: "M50 262 A206 58 0 0 0 462 262", fill: "none", stroke: u("medge"), strokeWidth: 7 }),
      h("circle", { key: "c3", cx: 420, cy: 296, r: 9, fill: "#f4dc93" }),
      h("circle", { key: "c4", cx: 420, cy: 296, r: 18, fill: "#f4dc93", opacity: ".2" })
    ];
    if (anim) gem.push(h("circle", { key: "comet", className: "ezm-logo-comet", r: 9, fill: "#f4dc93" },
      h("animateMotion", { dur: "3.2s", repeatCount: "indefinite", path: "M50 262 A206 58 0 0 1 462 262 A206 58 0 0 1 50 262" })));
    return h("svg", { viewBox: "0 0 512 512", className: cx(anim && "ezm-logo-anim", props.className), style: props.style, role: title ? "img" : "presentation", "aria-label": title, "aria-hidden": title ? undefined : true },
      title ? h("title", null, title) : null,
      h("defs", null,
        h("linearGradient", { id: uid + "-mgl", x1: "0", y1: "0", x2: "1", y2: "1" },
          h("stop", { offset: "0", stopColor: "#5be39a" }), h("stop", { offset: ".45", stopColor: "#2fbf71" }), h("stop", { offset: "1", stopColor: "#13804d" })),
        h("linearGradient", { id: uid + "-mgd", x1: "1", y1: "0", x2: "0", y2: "1" },
          h("stop", { offset: "0", stopColor: "#14935a" }), h("stop", { offset: ".55", stopColor: "#0f7a4a" }), h("stop", { offset: "1", stopColor: "#073d25" })),
        h("linearGradient", { id: uid + "-mol", x1: "0", y1: "0", x2: "1", y2: "1" },
          h("stop", { offset: "0", stopColor: "#f7e3a0" }), h("stop", { offset: ".4", stopColor: "#e0bc63" }), h("stop", { offset: "1", stopColor: "#b38e2f" })),
        h("linearGradient", { id: uid + "-mod", x1: "1", y1: "0", x2: "0", y2: "1" },
          h("stop", { offset: "0", stopColor: "#c9a13a" }), h("stop", { offset: ".6", stopColor: "#8f7024" }), h("stop", { offset: "1", stopColor: "#5a4615" })),
        h("linearGradient", { id: uid + "-medge", x1: "0", y1: "0", x2: "1", y2: "1" },
          h("stop", { offset: "0", stopColor: "#f4dc93" }), h("stop", { offset: ".35", stopColor: "#e0bc63" }), h("stop", { offset: ".7", stopColor: "#c9a13a" }), h("stop", { offset: "1", stopColor: "#a3802a" })),
        h("radialGradient", { id: uid + "-mspec", cx: ".35", cy: ".25", r: ".6" },
          h("stop", { offset: "0", stopColor: "#ffffff", stopOpacity: ".55" }), h("stop", { offset: "1", stopColor: "#ffffff", stopOpacity: "0" }))),
      h("g", { className: anim ? "ezm-logo-float" : undefined }, gem),
      ww ? h("text", { x: 256, y: 505, textAnchor: "middle", fontSize: 58, fontWeight: 700, letterSpacing: -1, style: { fontFamily: "var(--font-display)" } },
        h("tspan", { fill: "var(--wordmark-ink, #f7faf8)" }, "Ezy"), h("tspan", { fill: "var(--wordmark-accent, #e3bd5e)" }, "Map")) : null);
  }

  function PriceTicker(props) {
    var items = props.items || [];
    function row(prefix) {
      return items.map(function (item, i) {
        return h("span", { key: prefix + i, className: "ezm-ticker__item" },
          h("span", { className: "ezm-ticker__symbol" }, item.symbol),
          h("span", { className: "ezm-ticker__value" }, item.value),
          item.delta != null ? h("span", { className: "ezm-ticker__delta", "data-tone": item.tone || undefined }, item.delta) : null);
      });
    }
    return h("div", { className: cx("ezm-ticker", props.className), "aria-label": props.label || "Prices" },
      h("div", { className: "ezm-marquee" },
        h("div", { className: "ezm-marquee__track" }, row("a"), row("b"))));
  }


  function HudFrame(props) {
    var rest = omit(props, ["label", "meta", "className", "children"]);
    rest.className = cx("ezm-hud", props.className);
    return h("div", rest,
      props.label ? h("span", { className: "ezm-hud__label" }, props.label) : null,
      props.children,
      props.meta ? h("span", { className: "ezm-hud__meta" }, props.meta) : null);
  }

  function StatTile(props) {
    return h("div", { className: cx("ezm-stat", props.className) },
      h("div", { className: "ezm-stat__label" }, props.label),
      h("div", { className: "ezm-stat__value", "data-tone": props.tone || undefined }, props.value),
      props.delta != null ? h("div", { className: "ezm-stat__delta" }, props.delta) : null);
  }

  function GridFloor(props) {
    var lines = [], W = 800, H = 300, vx = W / 2, i, y = 0, st = 6;
    for (i = -14; i <= 14; i++) lines.push(h("line", { key: "v" + i, x1: vx + i * 14, y1: 0, x2: vx + i * 120, y2: H, stroke: "var(--grid-line)" }));
    while (y < H) { lines.push(h("line", { key: "h" + y, x1: 0, x2: W, y1: y, y2: y, stroke: "var(--grid-line)" })); st *= 1.32; y += st; }
    return h("div", { className: cx("ezm-floor", props.className), style: Object.assign({ height: props.height || 320 }, props.style) },
      props.glow === false ? null : h("div", { className: "ezm-floor__glow" }),
      h("svg", { className: "ezm-floor__svg", viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "none", "aria-hidden": true }, lines),
      h("div", { className: "ezm-floor__content" }, props.children));
  }

  function Tilt(props) {
    var ref = React.useRef(null);
    var reduceRef = React.useRef(false);
    React.useEffect(function () {
      var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      reduceRef.current = mq.matches;
      function on() { reduceRef.current = mq.matches; }
      if (mq.addEventListener) mq.addEventListener("change", on); else mq.addListener(on);
      return function () { if (mq.removeEventListener) mq.removeEventListener("change", on); else mq.removeListener(on); };
    }, []);
    var max = props.max != null ? props.max : 10;
    var scale = props.scale != null ? props.scale : 1.02;
    var persp = props.perspective || 900;
    var rest = omit(props, ["max", "scale", "perspective", "disabled", "className", "style", "children", "onPointerMove", "onPointerLeave"]);
    rest.ref = ref;
    rest.className = cx("ezm-tilt-el", props.className);
    rest.style = Object.assign({ transformStyle: "preserve-3d", willChange: "transform" }, props.style);
    rest.onPointerMove = function (e) {
      if (props.onPointerMove) props.onPointerMove(e);
      var el = ref.current;
      if (!el || props.disabled || reduceRef.current) return;
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--mx", (px + 0.5) * 100 + "%");
      el.style.setProperty("--my", (py + 0.5) * 100 + "%");
      el.style.transition = "transform 60ms linear";
      el.style.transform = "perspective(" + persp + "px) rotateX(" + (-py * max).toFixed(2) + "deg) rotateY(" + (px * max).toFixed(2) + "deg) scale(" + scale + ")";
    };
    rest.onPointerLeave = function (e) {
      if (props.onPointerLeave) props.onPointerLeave(e);
      var el = ref.current;
      if (!el) return;
      el.style.transition = "transform var(--duration-base) var(--ease-emphasized)";
      el.style.transform = "";
    };
    return h("div", rest, props.children);
  }
  Tilt.displayName = "Tilt";

  function Reveal(props) {
    var ref = React.useRef(null);
    var once = props.once !== false;
    var delay = props.delay || 0;
    var rest = omit(props, ["delay", "once", "className", "style", "children"]);
    rest.ref = ref;
    rest.className = props.className;
    var inline = {};
    for (var k in props.style) inline[k] = props.style[k];
    if (delay) inline["--reveal-delay"] = delay + "ms";
    rest.style = inline;
    React.useEffect(function () {
      var el = ref.current;
      if (!el) return;
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || typeof IntersectionObserver === "undefined") { el.classList.add("is-inview"); return; }
      document.documentElement.classList.add("js");
      el.classList.add("ezm-js-reveal");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            if (once) io.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("is-inview");
          }
        });
      }, { threshold: 0.15 });
      io.observe(el);
      return function () { io.disconnect(); };
    }, [once]);
    return h("div", rest, props.children);
  }
  Reveal.displayName = "Reveal";

  var PRODUCT_FILES = {
    channel: "ezymap-channel-icon", miniapp: "ezymap-miniapp-icon", bot: "ezymap-bot-icon",
    ticker: "ezymap-ticker-icon", calculators: "ezymap-calculators-icon", exchanges: "ezymap-exchanges-icon",
    pro: "ezymap-pro-icon", ebooks: "ezymap-ebooks-icon", "macro-bot": "ezymap-macro-bot-icon",
    crypto: "ezymap-crypto-icon", forex: "ezymap-forex-icon"
  };
  var PRODUCT_LABELS = {
    channel: "EzyMap channel", miniapp: "EzyMap Mini App", bot: "EzyMap gated bot",
    ticker: "EzyMap live ticker", calculators: "EzyMap calculators", exchanges: "EzyMap exchanges and bots",
    pro: "EzyMapPro", ebooks: "EzyMap ebooks", "macro-bot": "EzyMap Macro Bot",
    crypto: "EzyMap crypto", forex: "EzyMap forex"
  };
  function ProductIcon(props) {
    var product = props.product || "channel";
    var variant = props.variant || "default";
    var basePath = (props.basePath || "assets/products").replace(/\/$/, "");
    var suffix = variant === "default" ? "" : "-" + variant;
    var rest = omit(props, ["product", "src", "variant", "basePath", "alt", "className"]);
    rest.className = cx("ezm-product-icon", props.className);
    rest.src = props.src || (basePath + "/" + PRODUCT_FILES[product] + suffix + ".svg");
    rest.alt = props.alt != null ? props.alt : PRODUCT_LABELS[product];
    if (!rest.loading) rest.loading = "lazy";
    if (!rest.decoding) rest.decoding = "async";
    return h("img", rest);
  }
  ProductIcon.displayName = "ProductIcon";

  function LiveBadge(props) {
    var ping = props.ping !== false;
    var rest = omit(props, ["ping", "className", "children"]);
    rest.className = cx("ezm-live-badge", ping && "ezm-live-ping", ping && "is-live", props.className);
    return h("span", rest,
      h("span", { className: "ezm-live-badge__dot", "aria-hidden": true }),
      props.children != null ? props.children : "Live");
  }
  LiveBadge.displayName = "LiveBadge";

  function Marquee(props) {
    var direction = props.direction || "left";
    var duration = props.duration || 32;
    var pauseOnHover = props.pauseOnHover !== false;
    var rest = omit(props, ["direction", "duration", "pauseOnHover", "label", "className", "style", "children"]);
    rest.className = cx("ezm-marquee", direction === "right" && "ezm-marquee-reverse", !pauseOnHover && "ezm-marquee--always", props.className);
    if (props.label) { rest.role = "region"; rest["aria-label"] = props.label; }
    var inline = {};
    for (var k in props.style) inline[k] = props.style[k];
    if (duration !== 32) inline["--marquee-duration"] = duration + "s";
    rest.style = inline;
    var kids = props.children;
    return h("div", rest,
      h("div", { className: "ezm-marquee__track" }, kids, h("span", { className: "ezm-marquee__dup", "aria-hidden": true }, kids)));
  }
  Marquee.displayName = "Marquee";

  var len = function (v, d) { return v == null ? d : typeof v === "number" ? v + "px" : v; };
  function Skeleton(props) {
    var lines = props.lines || 1;
    var width = len(props.width, "100%");
    var height = len(props.height, lines > 1 ? "14px" : "16px");
    var rest = omit(props, ["width", "height", "lines", "className", "style"]);
    if (lines > 1) {
      var bars = [];
      for (var i = 0; i < lines; i++) {
        bars.push(h("span", { key: i, className: "ezm-skeleton ezm-skeleton--line",
          style: { width: i === lines - 1 ? "62%" : width, height: height } }));
      }
      rest.className = cx("ezm-skeleton-lines", props.className);
      return h("div", rest, bars);
    }
    rest.className = cx("ezm-skeleton", props.className);
    var inline = {};
    for (var s in props.style) inline[s] = props.style[s];
    inline.width = width; inline.height = height;
    rest.style = inline;
    return h("span", rest);
  }
  Skeleton.displayName = "Skeleton";

  function GlowCard(props) {
    var rest = omit(props, ["variant", "eyebrow", "title", "className", "children"]);
    rest.className = cx("ezm-card", "ezm-glow-card", props.variant === "beam" ? "ezm-beam" : "ezm-glow", props.className);
    return h("div", rest,
      props.eyebrow ? h("p", { className: "ezm-card__eyebrow" }, props.eyebrow) : null,
      props.title ? h("h3", { className: "ezm-card__title" }, props.title) : null,
      props.children);
  }
  GlowCard.displayName = "GlowCard";

  function CardStack(props) {
    var visible = (props.items || []).slice(0, Math.max(1, props.max != null ? props.max : 3));
    var rest = omit(props, ["items", "max", "gap", "className", "style", "children"]);
    rest.className = cx("ezm-stack-3d", props.className);
    rest.style = Object.assign({ gap: (props.gap != null ? props.gap : 10) + "px" }, props.style);
    rest.children = visible.map(function (item, i) {
      return h("div", { key: i, className: "ezm-stack-item" },
        h("div", { className: "ezm-stack-card" },
          item.title != null ? h("h4", { className: "ezm-stack-card__title" }, item.title) : null,
          item.subtitle != null ? h("p", { className: "ezm-stack-card__subtitle" }, item.subtitle) : null));
    });
    return h("div", rest);
  }
  CardStack.displayName = "CardStack";

  function CursorSpotlight(props) {
    var ref = React.useRef(null);
    var xy = React.useState([50, 50]);
    var x = xy[0], setXy = xy[1];
    React.useEffect(function () {
      var el = ref.current;
      if (!el || typeof document === "undefined") return;
      function on(e) {
        var r = el.getBoundingClientRect();
        if (!r.width) return;
        setXy([
          Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)),
          Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100))
        ]);
      }
      document.addEventListener("pointermove", on);
      return function () { document.removeEventListener("pointermove", on); };
    }, []);
    var rest = omit(props, ["className", "style"]);
    rest.ref = ref;
    rest.className = cx("ezm-cursor-spotlight", props.className);
    rest.style = Object.assign({ "--mx": x[0] + "%", "--my": x[1] + "%" }, props.style);
    return h("div", rest, props.children);
  }
  CursorSpotlight.displayName = "CursorSpotlight";

  function Carousel3D(props) {
    var itemW = props.itemWidth != null ? props.itemWidth : 160;
    var itemH = props.itemHeight != null ? props.itemHeight : 200;
    var items = props.items || [];
    var n = Math.max(1, items.length);
    var rest = omit(props, ["items", "itemWidth", "itemHeight", "className", "style"]);
    rest.className = cx("ezm-carousel-3d", props.className);
    rest.style = Object.assign({ "--item-w": itemW + "px", "--item-h": itemH + "px" }, props.style);
    rest.children = h("div", { className: "ezm-carousel-3d__ring", style: { "--n": n } },
      items.map(function (item, i) {
        return h("div", { key: i, className: "ezm-carousel-3d__item", style: { "--i": i } },
          item.title != null ? h("h4", { className: "ezm-carousel-3d__title" }, item.title) : null,
          item.subtitle != null ? h("p", { className: "ezm-carousel-3d__subtitle" }, item.subtitle) : null);
      }));
    return h("div", rest);
  }
  Carousel3D.displayName = "Carousel3D";

  function Coin3D(props) {
    var rest = omit(props, ["size", "className", "style"]);
    rest.className = cx("ezm-coin-3d", props.className);
    rest.style = Object.assign({ "--size": (props.size != null ? props.size : 72) + "px" }, props.style);
    return h("span", rest, props.children);
  }
  Coin3D.displayName = "Coin3D";

  function Parallax3D(props) {
    var ref = React.useRef(null);
    var rest = omit(props, ["className", "style", "onPointerMove", "onPointerLeave"]);
    function clamp(v) { return Math.min(1, Math.max(-1, v)); }
    function move(e) {
      var el = ref.current;
      if (el) {
        var r = el.getBoundingClientRect();
        if (r.width && r.height) {
          el.style.setProperty("--px", clamp(((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          el.style.setProperty("--py", clamp(((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        }
      }
      if (props.onPointerMove) props.onPointerMove(e);
    }
    function leave(e) {
      var el = ref.current;
      if (el) { el.style.setProperty("--px", "0"); el.style.setProperty("--py", "0"); }
      if (props.onPointerLeave) props.onPointerLeave(e);
    }
    rest.ref = ref;
    rest.className = cx("ezm-parallax-3d", props.className);
    rest.style = props.style;
    rest.onPointerMove = move;
    rest.onPointerLeave = leave;
    return h("div", rest, props.children);
  }
  Parallax3D.displayName = "Parallax3D";

  /* Trading pack (v2.8) */
  function isNum(n) { return typeof n === "number" && isFinite(n); }
  function fmtNum(n, d) { return isNum(n) ? n.toFixed(d) : "\u2014"; }

  function Sparkline(props) {
    var w = props.width != null ? props.width : 120, ht = props.height != null ? props.height : 32;
    var data = (props.values || []).filter(isNum);
    if (data.length < 2) return null;
    var pad = 2, lo = Math.min.apply(null, data), hi = Math.max.apply(null, data), last = data.length - 1;
    function px(i) { return pad + (i * (w - 2 * pad)) / last; }
    function py(v) { return hi === lo ? ht / 2 : ht - pad - ((v - lo) / (hi - lo)) * (ht - 2 * pad); }
    var line = data.map(function (v, i) { return (i ? "L" : "M") + px(i).toFixed(2) + " " + py(v).toFixed(2); }).join(" ");
    var fill = line + " L" + px(last).toFixed(2) + " " + (ht - pad) + " L" + px(0).toFixed(2) + " " + (ht - pad) + " Z";
    var tone = props.tone || "auto";
    tone = tone === "auto" ? (data[last] >= data[0] ? "up" : "down") : (tone === "neutral" ? undefined : tone);
    var rest = omit(props, ["values", "width", "height", "tone", "area", "label", "className"]);
    rest.className = cx("ezm-spark", props.className);
    rest.viewBox = "0 0 " + w + " " + ht;
    rest.width = w; rest.height = ht;
    rest.role = "img";
    rest["aria-label"] = props.label || "Price trend";
    rest["data-tone"] = tone;
    return h("svg", rest,
      props.area === false ? null : h("path", { className: "ezm-spark__area", d: fill }),
      h("path", { className: "ezm-spark__line", d: line, pathLength: 1 }),
      h("circle", { className: "ezm-spark__dot", cx: px(last), cy: py(data[last]), r: 2 }));
  }
  Sparkline.displayName = "Sparkline";

  function DeltaBadge(props) {
    var dec = props.decimals != null ? props.decimals : 2;
    var suffix = props.suffix != null ? props.suffix : "%";
    var finite = isNum(props.value);
    var r = finite ? Number(props.value.toFixed(dec)) : 0;
    var tone = !finite || r === 0 ? "flat" : (r > 0 ? "up" : "down");
    var sign = tone === "up" ? "+" : (tone === "down" ? "\u2212" : "");
    var arrow = tone === "up" ? "\u25B2" : (tone === "down" ? "\u25BC" : "\u25AC");
    var rest = omit(props, ["value", "decimals", "suffix", "className"]);
    rest.className = cx("ezm-delta", props.className);
    rest["data-tone"] = tone;
    return h("span", rest,
      h("span", { className: "ezm-delta__arrow", "aria-hidden": "true" }, arrow),
      finite ? sign + Math.abs(r).toFixed(dec) + suffix : "\u2014");
  }
  DeltaBadge.displayName = "DeltaBadge";

  function PriceFlash(props) {
    var prev = React.useRef(props.value);
    var st = React.useState(null), flash = st[0], setFlash = st[1];
    React.useEffect(function () {
      if (!isNum(props.value) || !isNum(prev.current)) { prev.current = props.value; return; }
      if (props.value === prev.current) return;
      var dir = props.value > prev.current ? "up" : "down";
      prev.current = props.value;
      setFlash(function (f) { return { dir: dir, id: f ? f.id + 1 : 1 }; });
    }, [props.value]);
    var rest = omit(props, ["value", "decimals", "className"]);
    rest.key = flash ? flash.id : 0;
    rest.className = cx("ezm-price", props.className);
    rest["data-flash"] = flash ? flash.dir : undefined;
    return h("span", rest, fmtNum(props.value, props.decimals != null ? props.decimals : 2));
  }
  PriceFlash.displayName = "PriceFlash";

  function OrderBook(props) {
    var n = props.levels != null ? props.levels : 6;
    var dec = props.decimals != null ? props.decimals : 2;
    var sdec = props.sizeDecimals != null ? props.sizeDecimals : 2;
    function clean(list) { return (list || []).filter(function (l) { return l && isNum(l.price) && isNum(l.size); }); }
    function cumulate(list) {
      var t = 0;
      return list.map(function (l) { t += l.size; return { price: l.price, size: l.size, total: t }; });
    }
    var b = cumulate(clean(props.bids).sort(function (p, q) { return q.price - p.price; }).slice(0, n));
    var a = cumulate(clean(props.asks).sort(function (p, q) { return p.price - q.price; }).slice(0, n));
    var max = Math.max(b.length ? b[b.length - 1].total : 0, a.length ? a[a.length - 1].total : 0) || 1;
    var spread = a.length && b.length ? a[0].price - b[0].price : null;
    function row(side) {
      return function (l, i) {
        return h("div", { key: side + i, className: "ezm-book__row", "data-side": side, style: { "--depth": (l.total / max).toFixed(3) } },
          h("span", { className: "ezm-book__price" }, l.price.toFixed(dec)),
          h("span", null, l.size.toFixed(sdec)),
          h("span", null, l.total.toFixed(sdec)));
      };
    }
    var rest = omit(props, ["bids", "asks", "levels", "decimals", "sizeDecimals", "className"]);
    rest.className = cx("ezm-book", props.className);
    rest.role = "group";
    rest["aria-label"] = props["aria-label"] || "Order book";
    return h("div", rest,
      h("div", { className: "ezm-book__head" }, h("span", null, "Price"), h("span", null, "Size"), h("span", null, "Total")),
      a.slice().reverse().map(row("ask")),
      h("div", { className: "ezm-book__spread" }, h("span", null, "Spread"), h("span", null, spread == null ? "\u2014" : spread.toFixed(dec))),
      b.map(row("bid")));
  }
  OrderBook.displayName = "OrderBook";

  function RiskMeter(props) {
    var v = isNum(props.value) ? Math.min(100, Math.max(0, props.value)) : 0;
    var label = props.label != null ? props.label : "Risk";
    var arc = "M10 60 A50 50 0 0 1 110 60";
    var rest = omit(props, ["value", "label", "className"]);
    rest.className = cx("ezm-risk", props.className);
    rest["data-level"] = v < 34 ? "low" : (v < 67 ? "medium" : "high");
    rest["data-empty"] = v === 0 ? "" : undefined;
    rest.role = "meter";
    rest["aria-label"] = label;
    rest["aria-valuemin"] = 0;
    rest["aria-valuemax"] = 100;
    rest["aria-valuenow"] = Math.round(v);
    return h("div", rest,
      h("svg", { className: "ezm-risk__svg", viewBox: "0 0 120 68", "aria-hidden": "true", focusable: "false" },
        h("path", { className: "ezm-risk__track", d: arc, pathLength: 100 }),
        h("path", { className: "ezm-risk__fill", d: arc, pathLength: 100, style: { strokeDasharray: v + " 100" } })),
      h("div", { className: "ezm-risk__value" }, Math.round(v)),
      h("div", { className: "ezm-risk__label" }, label));
  }
  RiskMeter.displayName = "RiskMeter";

  function TradeCard(props) {
    var dec = props.decimals != null ? props.decimals : 2;
    var targets = props.targets || [];
    var risk = Math.abs(props.entry - props.stopLoss);
    var reward = targets.length ? Math.abs(targets[0] - props.entry) : NaN;
    var rr = risk > 0 && isNum(reward) ? reward / risk : null;
    function cell(kind, label, value) {
      return h("div", { key: label, className: "ezm-trade__cell", "data-kind": kind },
        h("div", { className: "ezm-trade__label" }, label),
        h("div", { className: "ezm-trade__value" }, fmtNum(value, dec)));
    }
    var rest = omit(props, ["pair", "side", "entry", "stopLoss", "targets", "status", "decimals", "className"]);
    rest.className = cx("ezm-trade", props.className);
    rest["data-side"] = props.side;
    return h("div", rest,
      h("div", { className: "ezm-trade__head" },
        h("div", { className: "ezm-trade__pair" }, props.pair,
          h("span", { className: "ezm-trade__side" }, props.side === "buy" ? "Buy" : "Sell")),
        props.status ? h(SignalFlag, { status: props.status }) : null),
      h("div", { className: "ezm-trade__grid" },
        cell("entry", "Entry", props.entry),
        cell("sl", "Stop loss", props.stopLoss),
        targets.map(function (t, i) { return cell("tp", "TP" + (i + 1), t); })),
      rr != null ? h("div", { className: "ezm-trade__rr" }, h("span", null, "Risk : reward"), h("span", null, "1 : " + rr.toFixed(2))) : null);
  }
  TradeCard.displayName = "TradeCard";

  function CandleStrip(props) {
    var w = props.width != null ? props.width : 160, ht = props.height != null ? props.height : 56;
    var data = (props.candles || []).filter(function (c) { return c && isNum(c.open) && isNum(c.high) && isNum(c.low) && isNum(c.close); });
    if (!data.length) return null;
    var pad = 2;
    var hi = Math.max.apply(null, data.map(function (c) { return c.high; }));
    var lo = Math.min.apply(null, data.map(function (c) { return c.low; }));
    function py(v) { return hi === lo ? ht / 2 : ht - pad - ((v - lo) / (hi - lo)) * (ht - 2 * pad); }
    var slot = w / data.length, bodyW = Math.max(2, slot * 0.6);
    var rest = omit(props, ["candles", "width", "height", "label", "className"]);
    rest.className = cx("ezm-candles", props.className);
    rest.viewBox = "0 0 " + w + " " + ht;
    rest.width = w; rest.height = ht;
    rest.role = "img";
    rest["aria-label"] = props.label || "Candlestick chart";
    return h("svg", rest, data.map(function (c, i) {
      var mid = slot * i + slot / 2;
      return h("g", { key: i, className: "ezm-candles__c", "data-tone": c.close >= c.open ? "up" : "down", style: { "--i": i } },
        h("line", { x1: mid, x2: mid, y1: py(c.high), y2: py(c.low) }),
        h("rect", { x: mid - bodyW / 2, y: Math.min(py(c.open), py(c.close)), width: bodyW, height: Math.max(1, Math.abs(py(c.open) - py(c.close))), rx: 1 }));
    }));
  }
  CandleStrip.displayName = "CandleStrip";

  var DEFAULT_SESSIONS = [
    { name: "Sydney", open: 22, close: 7 },
    { name: "Tokyo", open: 0, close: 9 },
    { name: "London", open: 8, close: 17 },
    { name: "New York", open: 13, close: 22 }
  ];
  function sessionOpen(hr, s) { return s.open < s.close ? hr >= s.open && hr < s.close : hr >= s.open || hr < s.close; }
  function sessionSegs(s) { return s.open < s.close ? [[s.open, s.close]] : [[s.open, 24], [0, s.close]]; }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function fmtHour(hr) { return pad2(Math.floor(hr) % 24) + ":" + pad2(Math.round((hr - Math.floor(hr)) * 60)); }

  function SessionClock(props) {
    var st = React.useState(function () { return new Date(); }), tick = st[0], setTick = st[1];
    React.useEffect(function () {
      if (props.now) return;
      var id = setInterval(function () { setTick(new Date()); }, 30000);
      return function () { clearInterval(id); };
    }, [props.now]);
    var current = props.now || tick;
    var hr = current.getUTCHours() + current.getUTCMinutes() / 60;
    var sessions = props.sessions || DEFAULT_SESSIONS;
    var rest = omit(props, ["sessions", "now", "className", "style"]);
    rest.className = cx("ezm-sessions", props.className);
    rest.role = "group";
    rest["aria-label"] = "Market sessions";
    rest.style = Object.assign({ "--now": hr / 24 }, props.style);
    return h("div", rest, sessions.map(function (s) {
      var open = sessionOpen(hr, s);
      return h("div", { key: s.name, className: "ezm-sessions__row", "data-open": open },
        h("div", null,
          h("div", { className: "ezm-sessions__name" }, s.name),
          h("div", { className: "ezm-sessions__hours" }, fmtHour(s.open) + "\u2013" + fmtHour(s.close) + " UTC")),
        h("div", { className: "ezm-sessions__track", "aria-hidden": "true" },
          sessionSegs(s).map(function (seg, i) {
            return h("span", { key: i, className: "ezm-sessions__seg", style: { "--l": seg[0] / 24, "--w": (seg[1] - seg[0]) / 24 } });
          }),
          h("span", { className: "ezm-sessions__now" })),
        h("span", { className: "ezm-sessions__state" }, open ? "Open" : "Closed"));
    }));
  }
  SessionClock.displayName = "SessionClock";

  function HeatGrid(props) {
    var cols = props.columns != null ? props.columns : 4;
    var cap = props.max > 0 ? props.max : (props.max == null ? 3 : 1);
    var dec = props.decimals != null ? props.decimals : 2;
    var rest = omit(props, ["items", "columns", "max", "decimals", "className", "style"]);
    rest.className = cx("ezm-heat", props.className);
    rest.role = "list";
    rest.style = Object.assign({ "--cols": cols }, props.style);
    return h("div", rest, (props.items || []).map(function (item, i) {
      var c = isNum(item.change) ? item.change : 0;
      var r = Number(c.toFixed(dec));
      var tone = r > 0 ? "up" : (r < 0 ? "down" : "flat");
      var sign = tone === "up" ? "+" : (tone === "down" ? "\u2212" : "");
      return h("div", { key: i, className: "ezm-heat__tile", role: "listitem", "data-tone": tone, style: { "--k": Math.min(1, Math.abs(c) / cap).toFixed(3) } },
        h("span", { className: "ezm-heat__label" }, item.label),
        h("span", { className: "ezm-heat__change" }, sign + Math.abs(r).toFixed(dec) + "%"));
    }));
  }
  HeatGrid.displayName = "HeatGrid";

  var FEED_LABEL = { live: "Live", delayed: "Delayed", offline: "Offline" };
  function FeedStatus(props) {
    var rest = omit(props, ["status", "latencyMs", "children", "className"]);
    rest.className = cx("ezm-feed", props.className);
    rest["data-status"] = props.status;
    rest.role = "status";
    return h("span", rest,
      h("span", { className: "ezm-feed__dot", "aria-hidden": "true" }),
      props.children != null ? props.children : FEED_LABEL[props.status],
      isNum(props.latencyMs) ? h("span", { className: "ezm-feed__ms" }, Math.round(props.latencyMs) + " ms") : null);
  }
  FeedStatus.displayName = "FeedStatus";

  var BADGE_TONE = { success: "var(--market-up)", warning: "var(--accent)", danger: "var(--destructive)", neutral: "var(--status-neutral)", info: "var(--primary)" };
  function Badge(props) {
    var rest = omit(props, ["tone", "variant", "dot", "className", "children"]);
    rest.className = cx("ezm-badge", props.className);
    rest["data-tone"] = props.tone || "neutral";
    rest["data-variant"] = props.variant || "soft";
    rest.style = Object.assign({ "--badge-tone": BADGE_TONE[props.tone] || BADGE_TONE.neutral }, props.style);
    return h("span", rest,
      props.dot ? h("span", { className: "ezm-badge__dot", "aria-hidden": "true" }) : null,
      props.children);
  }
  Badge.displayName = "Badge";
  var fieldSeq = 0;
  function Input(props) {
    var rest = omit(props, ["label", "helperText", "error", "invalid", "size", "mono", "prefix", "suffix", "id", "className"]);
    var fieldSeq2 = ++fieldSeq;
    var inputId = props.id || "ezm-field-" + fieldSeq2;
    var helpId = props.error != null || props.helperText != null ? inputId + "-help" : undefined;
    var isInvalid = props.invalid || props.error != null;
    rest.id = inputId;
    rest.className = "ezm-field__input";
    rest["aria-invalid"] = isInvalid ? true : undefined;
    rest["aria-describedby"] = helpId;
    return h("div", { className: cx("ezm-field", props.className), "data-size": props.size || "md" },
      h("label", { className: "ezm-field__label", htmlFor: inputId }, props.label),
      h("div", { className: cx("ezm-field__box", props.mono && "ezm-field__box--mono"), "data-invalid": isInvalid ? "" : undefined },
        props.prefix != null ? h("span", { className: "ezm-field__affix", "aria-hidden": "true" }, props.prefix) : null,
        h("input", rest),
        props.suffix != null ? h("span", { className: "ezm-field__affix", "aria-hidden": "true" }, props.suffix) : null),
      h("p", { className: "ezm-field__help", id: helpId, "data-error": props.error != null ? "" : undefined },
        props.error != null ? props.error : props.helperText));
  }
  Input.displayName = "Input";
  var dialogSeq = 0;
  function Dialog(props) {
    var ref = React.useRef(null);
    var titleId = React.useRef(null);
    if (titleId.current == null) { ++dialogSeq; titleId.current = "ezm-dialog-" + dialogSeq; }
    React.useEffect(function () {
      var el = ref.current;
      if (!el) return;
      if (props.open && !el.open) { if (el.showModal) el.showModal(); else el.setAttribute("open", ""); }
      else if (!props.open && el.open) { if (el.close) el.close(); else el.removeAttribute("open"); }
    }, [props.open]);
    var onClose = props.onClose;
    React.useEffect(function () {
      var el = ref.current;
      if (!el) return;
      var onCancel = function (e) { e.preventDefault(); onClose(); };
      el.addEventListener("cancel", onCancel);
      return function () { el.removeEventListener("cancel", onCancel); };
    }, [onClose]);
    return h("dialog", {
      ref: ref, className: cx("ezm-dialog", props.className), "data-size": props.size || "md",
      "aria-labelledby": titleId.current, onClose: onClose
    },
      h("div", { className: "ezm-dialog__body" },
        h("header", { className: "ezm-dialog__head" },
          h("div", null,
            h("h2", { className: "ezm-dialog__title", id: titleId.current }, props.title),
            props.description != null ? h("p", { className: "ezm-dialog__desc" }, props.description) : null),
          props.showClose !== false ? h("button", { type: "button", className: "ezm-dialog__close", onClick: onClose, "aria-label": "Close" },
            h("svg", { width: 16, height: 16, viewBox: "0 0 16 16", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" },
              h("path", { d: "M3.5 3.5l9 9M12.5 3.5l-9 9" }))) : null),
        h("div", { className: "ezm-dialog__content" }, props.children),
        props.footer != null ? h("footer", { className: "ezm-dialog__foot" }, props.footer) : null));
  }
  Dialog.displayName = "Dialog";
  function Tabs(props) {
    var items = props.items || [];
    var refs = React.useRef([]);
    var enabled = items.filter(function (t) { return !t.disabled; });
    var onKeyDown = function (e) {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(e.key) < 0) return;
      e.preventDefault();
      var idx = 0;
      for (var i = 0; i < enabled.length; i++) if (enabled[i].value === props.value) { idx = i; break; }
      var next = idx;
      if (e.key === "ArrowRight") next = (idx + 1) % enabled.length;
      if (e.key === "ArrowLeft") next = (idx - 1 + enabled.length) % enabled.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = enabled.length - 1;
      var target = enabled[next];
      if (!target) return;
      props.onChange(target.value);
      var node = refs.current[items.indexOf(target)];
      if (node) node.focus();
    };
    return h("div", { className: cx("ezm-tabs", props.className), "data-variant": props.variant || "underline" },
      h("div", { className: "ezm-tabs__list", role: "tablist", "aria-label": props.label, onKeyDown: onKeyDown },
        items.map(function (t, i) {
          var selected = t.value === props.value;
          return h("button", {
            key: t.value,
            ref: function (el) { refs.current[i] = el; },
            type: "button", role: "tab", id: "ezm-tab-" + t.value,
            "aria-selected": selected, "aria-controls": "ezm-panel-" + t.value,
            tabIndex: selected ? 0 : -1, disabled: t.disabled,
            className: "ezm-tabs__tab", onClick: function () { props.onChange(t.value); }
          }, t.label);
        })),
      items.filter(function (t) { return t.content != null; }).map(function (t) {
        return h("div", {
          key: t.value, role: "tabpanel", id: "ezm-panel-" + t.value,
          "aria-labelledby": "ezm-tab-" + t.value, hidden: t.value !== props.value,
          className: "ezm-tabs__panel"
        }, t.content);
      }));
  }
  Tabs.displayName = "Tabs";
  function SegmentedControl(props) {
    return h("div", { className: cx("ezm-seg", props.className), "data-size": props.size || "md", role: "radiogroup", "aria-label": props.label },
      (props.options || []).map(function (o) {
        return h("button", {
          key: o.value, type: "button", role: "radio",
          "aria-checked": o.value === props.value,
          className: "ezm-seg__opt", onClick: function () { props.onChange(o.value); }
        }, o.label);
      }));
  }
  SegmentedControl.displayName = "SegmentedControl";
  function EmptyState(props) {
    return h("div", { className: cx("ezm-state", props.className), "data-kind": "empty" },
      props.icon != null ? h("div", { className: "ezm-state__icon", "aria-hidden": "true" }, props.icon) : null,
      h("p", { className: "ezm-state__title" }, props.title),
      props.description != null ? h("p", { className: "ezm-state__desc" }, props.description) : null,
      props.action != null ? h("div", { className: "ezm-state__action" }, props.action) : null);
  }
  EmptyState.displayName = "EmptyState";
  function ErrorState(props) {
    return h("div", { className: cx("ezm-state", props.className), "data-kind": "error", role: "alert" },
      h("svg", { className: "ezm-state__icon", width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
        h("circle", { cx: 12, cy: 12, r: 9 }), h("path", { d: "M12 8v4.5" }), h("circle", { cx: 12, cy: 16, r: 0.5, fill: "currentColor" })),
      h("p", { className: "ezm-state__title" }, props.title || "Something went wrong"),
      props.description != null ? h("p", { className: "ezm-state__desc" }, props.description) : null,
      props.onRetry != null ? h("div", { className: "ezm-state__action" },
        h("button", { type: "button", className: "ezm-btn ezm-btn--outline ezm-btn--sm", onClick: props.onRetry, disabled: props.retrying, "aria-disabled": props.retrying || undefined },
          props.retrying ? "Retrying" : "Try again")) : null);
  }
  ErrorState.displayName = "ErrorState";
  function DataTable(props) {
    var columns = props.columns || [];
    var rows = props.rows || [];
    var loading = !!props.loading;
    var emptyBody = !loading && rows.length === 0;
    return h("div", { className: cx("ezm-table", props.className), "data-sticky": props.stickyHeader ? "" : undefined },
      h("table", { "aria-label": props.label, "aria-busy": loading || undefined },
        h("colgroup", null, columns.map(function (c) {
          return h("col", { key: c.key, style: c.width ? { width: c.width } : undefined });
        })),
        h("thead", null, h("tr", null, columns.map(function (c) {
          return h("th", { key: c.key, scope: "col", "data-numeric": c.numeric ? "" : undefined }, c.header);
        }))),
        h("tbody", null,
          loading
            ? Array.from({ length: 4 }, function (_, i) {
                return h("tr", { key: i, className: "ezm-table__row" }, columns.map(function (c) {
                  return h("td", { key: c.key },
                    h(Skeleton, { height: 13, width: c.numeric ? "56%" : "82%", className: "ezm-table__skeleton" }));
                }));
              })
            : rows.map(function (row, i) {
                return h("tr", { key: props.rowKey ? props.rowKey(row, i) : i, className: "ezm-table__row" }, columns.map(function (c) {
                  return h("td", { key: c.key, "data-numeric": c.numeric ? "" : undefined },
                    c.render ? c.render(row, i) : String(row[c.key] != null ? row[c.key] : ""));
                }));
              }))),
      emptyBody ? h("div", { className: "ezm-table__empty" },
        props.empty || h(EmptyState, { title: "Nothing here yet", description: "Rows will appear once data lands." })) : null);
  }
  DataTable.displayName = "DataTable";
  function Callout(props) {
    return h("aside", { className: cx("ezm-callout", props.className), "data-tone": props.tone || "primary" },
      props.title != null ? h("p", { className: "ezm-callout__title" }, props.title) : null,
      h("div", { className: "ezm-callout__body" }, props.children));
  }
  Callout.displayName = "Callout";
  function NumberedSteps(props) {
    var start = props.start || 1;
    return h("ol", { className: cx("ezm-steps", props.className), style: { counterReset: "ezm-steps " + (start - 1) } },
      (props.items || []).map(function (item, i) {
        return h("li", { key: i },
          h("span", { className: "ezm-steps__title" }, item.title),
          item.body != null ? h("span", { className: "ezm-steps__body" }, item.body) : null);
      }));
  }
  NumberedSteps.displayName = "NumberedSteps";
  var checkSeq = 0;
  function ChecklistRow(props) {
    var ref = React.useRef(null);
    if (ref.current == null) { ++checkSeq; ref.current = "ezm-check-" + checkSeq; }
    if (props.writeIn) {
      return h("div", { className: cx("ezm-check", props.className), "data-write-in": "" },
        h("span", { className: "ezm-check__label" }, props.label),
        props.hint != null ? h("span", { className: "ezm-check__hint" }, props.hint) : null,
        h("span", { className: "ezm-check__line", "aria-hidden": "true" }));
    }
    return h("div", { className: cx("ezm-check", props.className) },
      h("input", { id: ref.current, type: "checkbox", className: "ezm-check__box", checked: props.checked,
        onChange: function (e) { if (props.onChange) props.onChange(e.target.checked); } }),
      h("label", { className: "ezm-check__label", htmlFor: ref.current }, props.label),
      props.hint != null ? h("span", { className: "ezm-check__hint" }, props.hint) : null);
  }
  ChecklistRow.displayName = "ChecklistRow";
  function Cube3D(props) {
    var size = props.size || 90, half = size / 2;
    rest = {};
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && ["size", "children", "className", "style"].indexOf(k) < 0) rest[k] = props[k];
    rest.className = cx("ezm-stage", props.className);
    return h("div", rest,
      h("div", { className: "ezm-cube-3d", style: { width: size, height: size, position: "relative" }, "aria-hidden": "true" },
        h("div", { className: "ezm-cube-face", style: { transform: "translateZ(" + half + "px)" } }, props.children),
        h("div", { className: "ezm-cube-face", style: { transform: "rotateY(90deg) translateZ(" + half + "px)" } }),
        h("div", { className: "ezm-cube-face", style: { transform: "rotateY(-90deg) translateZ(" + half + "px)" } })));
  }
  Cube3D.displayName = "Cube3D";
  function Orbit3D(props) {
    var n = Math.min(8, Math.max(2, props.markers || 3));
    rest = {};
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && ["markers", "className", "style"].indexOf(k) < 0) rest[k] = props[k];
    rest.className = cx("ezm-stage", props.className);
    rest["aria-hidden"] = "true";
    return h("div", rest, h("div", { className: "ezm-orbit-3d" },
      Array.from({ length: n }, function (_, i) {
        return h("span", { key: i, className: "ezm-orbit-3d-marker", style: { "--i": i } });
      })));
  }
  Orbit3D.displayName = "Orbit3D";
  function FlipCard(props) {
    var controlled = props.flipped != null;
    return h("div", {
      className: cx("ezm-flip", props.className),
      "data-flipped": controlled ? (props.flipped ? "" : "off") : undefined,
      style: { minHeight: props.minHeight || 160 }, tabIndex: 0
    },
      h("div", { className: "ezm-flip__inner" },
        h("div", { className: "ezm-flip__face" }, props.front),
        h("div", { className: "ezm-flip__face ezm-flip__back" }, props.back)));
  }
  FlipCard.displayName = "FlipCard";
  function Book3D(props) {
    rest = {};
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && ["cover", "title", "openOnHover", "className", "children"].indexOf(k) < 0) rest[k] = props[k];
    rest.className = cx("ezm-book", props.className);
    if (props.openOnHover === false) rest["data-open"] = undefined;
    else rest["data-open"] = "";
    return h("div", rest,
      h("div", { className: "ezm-book__back", "aria-hidden": "true" }),
      h("div", { className: "ezm-book__cover" }, props.cover),
      props.title != null ? h("span", { className: "ezm-book__title" }, props.title) : null);
  }
  Book3D.displayName = "Book3D";
  function ExtrudeText(props) {
    var d = Math.min(7, Math.max(1, Math.round(props.depth || 4)));
    var layers = [];
    for (var i = 1; i <= d; i++) layers.push(i + "px " + i + "px 0 color-mix(in srgb, var(--foreground) " + Math.max(8, 16 - i * 2) + "%, var(--background))");
    layers.push(d + "px " + d + "px 14px rgba(0, 0, 0, 0.35)");
    return h(props.as || "span", {
      className: cx("ezm-extrude", props.className), "data-tone": props.tone || "ink",
      style: { textShadow: layers.join(", ") }
    }, props.children);
  }
  ExtrudeText.displayName = "ExtrudeText";
  function TextReveal(props) {
    var mode = props.mode || "words", Tag = props.as || "span";
    if (mode === "underline") return h(Tag, { className: cx("ezm-underline", props.className) }, props.children);
    var items = (mode === "words" ? String(props.children).split(/\s+/).filter(Boolean) : String(props.children).split("\n").filter(Boolean));
    return h(Tag, { className: cx(mode === "words" ? "ezm-words" : "ezm-line", props.className) },
      items.map(function (item, i) {
        return h("span", {
          key: i,
          style: { "--i": i, animationDelay: props.delay ? "calc(" + props.delay + "ms + " + (i * (mode === "words" ? 60 : 90)) + "ms)" : undefined }
        }, item, mode === "words" ? " " : null);
      }));
  }
  TextReveal.displayName = "TextReveal";
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function CountUp(props) {
    var from = props.from == null ? 0 : props.from;
    var st = React.useState(props.value), shown = st[0], setShown = st[1];
    React.useEffect(function () {
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var duration = props.duration == null ? 900 : props.duration;
      if (reduce || duration <= 0) { setShown(props.value); return; }
      var raf = 0, start = performance.now();
      var step = function (now) {
        var t = Math.min(1, (now - start) / duration);
        setShown(from + (props.value - from) * easeOut(t));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      setShown(from);
      raf = requestAnimationFrame(step);
      return function () { cancelAnimationFrame(raf); };
    }, [props.value, from, props.duration]);
    var decimals = props.decimals || 0;
    var text = props.group === false ? shown.toFixed(decimals) : shown.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    return h("span", { className: cx("ezm-count", props.className), style: { fontVariantNumeric: "tabular-nums" } },
      props.prefix, text, props.suffix);
  }
  CountUp.displayName = "CountUp";
  function Rotator(props) {
    var words = props.words || [];
    var list = words.length > 1 ? words.concat([words[0]]) : words;
    var n = words.length || 1;
    return h("span", { className: cx("ezm-rotator", props.className), style: { "--n": n } },
      h("span", { className: "ezm-rotator__track", style: { animationDuration: (n * (props.secondsPerWord || 2.2)) + "s" } },
        list.map(function (w, i) { return h("span", { key: i }, w); })));
  }
  Rotator.displayName = "Rotator";
  function DepthHero(props) {
    var layers = props.layers || (props.children != null ? [props.children] : []);
    var spread = props.spread != null ? props.spread : 18;
    var tilt = props.tilt != null ? props.tilt : 12;
    var n = Math.max(layers.length, 1);
    var rest = omit(props, ["layers", "children", "spread", "tilt", "height", "className", "style"]);
    rest.className = cx("ezm-depthhero", props.className);
    rest.style = Object.assign({ height: props.height || 300 }, props.style);
    var nodes = layers.map(function (layer, i) {
      return h("div", { key: i, className: "ezm-depthhero__layer", style: {
        "--ezm-depth-i": i, "--ezm-depth-n": n,
        "--ezm-depth-spread": spread + "px", "--ezm-depth-tilt": tilt + "deg" } }, layer);
    });
    return h("div", rest, nodes);
  }
  DepthHero.displayName = "DepthHero";

  var MATERIAL_FACES = {
    metal: { bg: "var(--gradient-metal)", fg: "var(--foreground)" },
    green: { bg: "var(--gradient-green)", fg: "var(--foreground)" },
    gold: { bg: "var(--gradient-gold)", fg: "var(--foreground)" },
    quiet: { bg: "var(--surface-elevated)", fg: "var(--body-text)" }
  };
  function MaterialFace(props) {
    var name = props.material || "metal";
    var dry = MATERIAL_FACES[name] || MATERIAL_FACES.metal;
    var rest = { style: Object.assign({ "--ezm-face-fg": dry.fg }, props.style) };
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && ["material", "children", "className"].indexOf(k) < 0) rest[k] = props[k];
    rest.className = cx("ezm-material-face", "ezm-material-face--" + name, props.className);
    rest["data-material"] = name;

    return h("div", rest, props.children);
  }
  MaterialFace.displayName = "MaterialFace";

  function CornerBracket(props) {
    var size = props.size != null ? props.size : 18;
    var rest = { className: cx("ezm-corner-bracket", props.className), "aria-hidden": "true",
      style: Object.assign({ "--ezm-corner": size + "px" }, props.style) };
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && ["size", "className", "style"].indexOf(k) < 0) rest[k] = props[k];
    return h("span", rest);
  }
  CornerBracket.displayName = "CornerBracket";

  function StudioScene(props) {
    var kind = props.kind || "stack";
    var bars = [35, 52, 46, 68, 88];
    var visual = null;
    if (kind === "stack") visual = h("div", { className: "ezm-scene__stack" },
      h("div", { className: "ezm-scene__plate" }), h("div", { className: "ezm-scene__plate" }),
      h("div", { className: "ezm-scene__plate" }, bars.map(function (b, i) {
        return h("i", { key: i, style: { "--bar": b + "%" } });
      })));
    if (kind === "range") visual = h("div", { className: "ezm-scene__range" },
      h("div", { className: "ezm-scene__zone" }),
      h("svg", { viewBox: "0 0 300 180", preserveAspectRatio: "none", fill: "none", "aria-hidden": "true" },
        h("path", { d: "M0 135L29 118L57 128L85 93L113 105L145 79L172 89L206 58L234 73L268 60L300 34", strokeWidth: 3, vectorEffect: "non-scaling-stroke" })),
      h("div", { className: "ezm-scene__marker" }));
    if (kind === "relay") visual = h("div", { className: "ezm-scene__relay" },
      h("div", { className: "ezm-scene__rail" }),
      h("span", { className: "ezm-scene__node" }), h("span", { className: "ezm-scene__node" }), h("span", { className: "ezm-scene__node" }),
      h("div", { className: "ezm-scene__pulse" }));
    return h("div", {
      className: cx("ezm-scene", props.className), "data-scene": kind,
      "data-format": props.format || "landscape", "data-motion": props.playing === false ? undefined : "ready",
      "aria-hidden": "true"
    }, h("div", { className: "ezm-scene__visual" }, visual));
  }
  StudioScene.displayName = "StudioScene";
  window.EzyMap = { Button: Button, Card: Card, HeroPill: HeroPill, SignalFlag: SignalFlag, EzyMapLogo: EzyMapLogo, HudFrame: HudFrame, StatTile: StatTile, GridFloor: GridFloor, PriceTicker: PriceTicker, Tilt: Tilt, Reveal: Reveal, ProductIcon: ProductIcon, LiveBadge: LiveBadge, Marquee: Marquee, Skeleton: Skeleton, GlowCard: GlowCard, CardStack: CardStack, CursorSpotlight: CursorSpotlight, Carousel3D: Carousel3D, Coin3D: Coin3D, Parallax3D: Parallax3D, Sparkline: Sparkline, DeltaBadge: DeltaBadge, PriceFlash: PriceFlash, OrderBook: OrderBook, RiskMeter: RiskMeter, TradeCard: TradeCard, CandleStrip: CandleStrip, SessionClock: SessionClock, HeatGrid: HeatGrid, FeedStatus: FeedStatus, Badge: Badge, Input: Input, Dialog: Dialog, Tabs: Tabs, SegmentedControl: SegmentedControl, EmptyState: EmptyState, ErrorState: ErrorState, DataTable: DataTable, Callout: Callout, NumberedSteps: NumberedSteps, ChecklistRow: ChecklistRow, Cube3D: Cube3D, Orbit3D: Orbit3D, FlipCard: FlipCard, Book3D: Book3D, ExtrudeText: ExtrudeText, TextReveal: TextReveal, CountUp: CountUp, Rotator: Rotator, StudioScene: StudioScene, DepthHero: DepthHero, MaterialFace: MaterialFace, CornerBracket: CornerBracket };
})();
