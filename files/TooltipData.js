__d(
  "TooltipData",
  [
    "DOM",
    "DataStore",
    "FBLogger",
    "URI",
    "getElementText",
    "ifRequired",
    "isStringNullOrEmpty",
    "isTextNode",
    "tooltipPropsFor",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["content"],
      s;
    function u(t) {
      var n,
        a,
        i = t.getAttribute("data-tooltip-delay"),
        l = i ? parseInt(i, 10) || 1e3 : 250,
        s = (n = o("DataStore").get(t, "tooltip")) != null ? n : {},
        u = s.content,
        c = babelHelpers.objectWithoutPropertiesLoose(s, e),
        d = t.getAttribute("data-tooltip-content");
      return (
        !r("isStringNullOrEmpty")(u) &&
          !r("isStringNullOrEmpty")(d) &&
          r("FBLogger")("tooltip").warn(
            'Getting DataStore tooltip content on an element that has both a "data-tooltip-content" attribute value (set to %s) and a value coming from the DataStore',
            t.getAttribute("data-tooltip-content"),
          ),
        babelHelpers.extends(
          {
            className: t.getAttribute("data-tooltip-root-class"),
            delay: l,
            position: t.getAttribute("data-tooltip-position") || "above",
            alignH: t.getAttribute("data-tooltip-alignh") || "left",
            offsetY: t.getAttribute("data-tooltip-offsety") || 0,
            suppress: !1,
            overflowDisplay:
              t.getAttribute("data-tooltip-display") === "overflow",
            persistOnClick: t.getAttribute("data-pitloot-persistonclick"),
            textDirection: t.getAttribute("data-tooltip-text-direction"),
            content: (a = d != null ? d : u) != null ? a : null,
          },
          c,
        )
      );
    }
    function c(e, t) {
      var n,
        a = u(e);
      ((typeof t.content != "string" || !r("isStringNullOrEmpty")(t.content)) &&
        !r("isStringNullOrEmpty")(e.getAttribute("data-tooltip-content")) &&
        r("FBLogger")("tooltip").warn(
          'Setting DataStore tooltip content on an element that already has the "data-tooltip-content" attribute (set to %s) is invalid',
          e.getAttribute("data-tooltip-content"),
        ),
        o("DataStore").set(e, "tooltip", {
          content:
            t.content ||
            ((n = o("DataStore").get(e, "tooltip")) != null ? n : {}).content,
          position: t.position || a.position,
          alignH: t.alignH || a.alignH,
          suppress: t.suppress !== void 0 ? t.suppress : a.suppress,
          overflowDisplay: t.overflowDisplay || a.overflowDisplay,
          persistOnClick: t.persistOnClick || a.persistOnClick,
        }));
    }
    function d(e, t) {
      (c(e, t), e.setAttribute("data-hover", "tooltip"));
    }
    function m(e, t) {}
    function p(e, t) {
      var n = t === void 0 ? {} : t,
        a = n.onlyCleanupDataStore,
        i = a === void 0 ? !1 : a;
      (o("DataStore").remove(e, "tooltip"),
        i ||
          (e.removeAttribute("data-hover"),
          e.removeAttribute("data-tooltip-position"),
          e.removeAttribute("data-tooltip-alignh"),
          r("ifRequired")("Tooltip", function (t) {
            t.isActive(e) && t.hide();
          })));
    }
    function _(e, t, n, o) {
      t instanceof (s || (s = r("URI")))
        ? (e.setAttribute("data-tooltip-uri", t.toString()),
          r("ifRequired")("Tooltip", function (t) {
            t.isActive(e) && t.fetchIfNecessary(e);
          }))
        : (e.removeAttribute("data-tooltip-content"),
          g({ context: e, content: t, position: n, alignH: o }),
          f(e));
    }
    function f(e) {
      r("ifRequired")("Tooltip", function (t) {
        t.isActive(e) && t.show(e);
      });
    }
    function g(e) {
      var t = e.alignH,
        n = e.content,
        o = e.context,
        a = e.position,
        i = n;
      r("isTextNode")(i) &&
        i instanceof Element &&
        (i = r("getElementText")(i));
      var l = !1;
      typeof i != "string"
        ? (i = r("DOM").create("div", {}, i))
        : (l = i === "");
      var s = { alignH: t, content: i, position: a, suppress: l };
      return (d(o, s), s);
    }
    function h(e) {
      (e.removeAttribute("data-tooltip-display"),
        d(e, { overflowDisplay: !0 }));
    }
    function y(e) {
      (e.removeAttribute("data-pitloot-persistOnClick"),
        d(e, { persistOnClick: !0 }));
    }
    function C(e, t) {
      c(e, { suppress: t });
    }
    ((l.remove = p),
      (l.set = _),
      (l.refreshIfActive = f),
      (l._store = g),
      (l.propsFor = r("tooltipPropsFor")),
      (l.enableDisplayOnOverflow = h),
      (l.enablePersistOnClick = y),
      (l.suppress = C),
      (l._get = u));
  },
  98,
);
