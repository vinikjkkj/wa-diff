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
      var n = e.disabled,
        r = e.disabledReason,
        a = e.label,
        i = e.onClick,
        l = e.showEndDropdownIcon,
        s = e.testid;
      if (!o("WAWebL10NFbtTypeUtils").isStringOrFbt(a) || !u(e)) return null;
      var c = d(e),
        m = babelHelpers.extends(
          {},
          c != null ? { accessibilityLabel: c } : null,
          {
            label: a,
            ref: t != null ? t : void 0,
            showEndDropdownIcon: l === !0,
            testid: s != null ? s : void 0,
          },
        );
      return n === !0 && r != null
        ? babelHelpers.extends({}, m, { disabledReason: r, isDisabled: !0 })
        : babelHelpers.extends({}, m, { onPress: i != null ? f(i) : void 0 });
    }
    function u(e) {
      var t = e.Icon,
        n = e.disabled,
        r = e.disabledReason,
        o = e.nativeFlowName,
        a = e.onClick,
        i = e.onImpression;
      return (
        (n !== !0 || r != null) &&
        t == null &&
        i == null &&
        o == null &&
        m(a) &&
        !c(e)
      );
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
