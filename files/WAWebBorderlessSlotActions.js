__d(
  "WAWebBorderlessSlotActions",
  ["WAWebL10NFbtTypeUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
      if (n || (r != null && e.length !== 1)) return "unmappable";
      if (e.length === 0) return null;
      if (t !== "vertical" && e.length > 2) return "unmappable";
      var o = [];
      for (var a of e) {
        var i = s(a, r);
        if (i == null) return "unmappable";
        o.push(i);
      }
      return { items: o, layout: h(e.length, t) };
    }
    function s(e, t) {
      var n = e.label,
        r = e.onClick,
        a = e.showEndDropdownIcon,
        i = e.testid;
      if (!o("WAWebL10NFbtTypeUtils").isStringOrFbt(n) || !u(e)) return null;
      var l = d(e);
      return babelHelpers.extends(
        {},
        l != null ? { accessibilityLabel: l } : null,
        {
          label: n,
          onPress: r != null ? f(r) : void 0,
          ref: t != null ? t : void 0,
          showEndDropdownIcon: a === !0,
          testid: i != null ? i : void 0,
        },
      );
    }
    function u(e) {
      var t = e.Icon,
        n = e.disabled,
        r = e.nativeFlowName,
        o = e.onClick,
        a = e.onImpression;
      return n !== !0 && t == null && a == null && r == null && m(o) && !c(e);
    }
    function c(e) {
      var t = e.ariaLabel,
        n = e.label,
        r = e.title;
      return r == null || String(r) === String(n)
        ? !1
        : t != null || !String(r).includes(String(n));
    }
    function d(e) {
      var t = e.ariaLabel,
        n = e.label,
        r = e.title;
      return t != null ? t : r != null && String(r) !== String(n) ? r : null;
    }
    function m(e) {
      return e == null || (e.length === 0 && _(e));
    }
    var p = /^(?:async\s*)?(?:function\s*\*?\s*)?[\w$]*\s*\(\s*\)/;
    function _(e) {
      var t = String(e);
      return (
        p.test(t) && !t.includes("arguments") && !t.includes("[native code]")
      );
    }
    function f(e) {
      return function () {
        e.apply(void 0, g);
      };
    }
    var g = [];
    function h(e, t) {
      return t === "vertical" || e < 2 ? "onePerRow" : "sideBySide";
    }
    l.getSlotActions = e;
  },
  98,
);
