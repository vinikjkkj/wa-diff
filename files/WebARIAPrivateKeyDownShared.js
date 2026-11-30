__d(
  "WebARIAPrivateKeyDownShared",
  [
    "Keys",
    "WebARIAPrintableKeyDownShared",
    "clearImmediate",
    "getWebARIAComboboxFocusedOption",
    "getWebARIAPrivateFocusedOptionIndex",
    "mod",
    "setImmediate",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o) {
      var a = t.getOptions(e),
        i = r("getWebARIAPrivateFocusedOptionIndex")(e, t, n);
      if (!(i === 0 && o === -1) && !(i === a.length - 1 && o === 1)) {
        var l = r("mod")(i + o, a.length);
        return a[l];
      }
    }
    function s(t) {
      var n = t.activeDescendant,
        a = t.focusManager,
        i = t.isExpanded,
        l = t.listboxRef,
        s = t.onListboxSelect,
        c = t.onSelect,
        d = t.selectDescendant,
        m = t.setActiveDescendant,
        p = t.setIsExpanded;
      return function (_) {
        var f,
          g = !1;
        switch (_.keyCode) {
          case r("Keys").UP: {
            _.preventDefault();
            var h = a.getOptions(l),
              y = h[h.length - 1];
            !i && h.length > 0
              ? (p(!0), (f = y), (g = !0))
              : (f = n != null ? e(l, a, n, -1) : y);
            break;
          }
          case r("Keys").DOWN: {
            _.preventDefault();
            var C = a.getOptions(l),
              b = C[0];
            !i && C.length > 0
              ? (p(!0), (f = b), (g = !0))
              : (f = n != null ? e(l, a, n, 1) : b);
            break;
          }
          case r("Keys").RETURN: {
            u(t, _);
            break;
          }
          case r("Keys").ESC: {
            i && (p(!1), m(null));
            break;
          }
          case r("Keys").TAB: {
            var v = r("getWebARIAComboboxFocusedOption")(l, a, n);
            (i && v != null && !a.getIsDisabled(v) && (s(_), c(v, _)),
              m(null),
              i && p(!1));
            break;
          }
          default: {
            o("WebARIAPrintableKeyDownShared").isPrintableCharacter(_.key) &&
              m(null);
            return;
          }
        }
        if (g && f != null) {
          var S = f,
            R = r("setImmediate")(function () {
              return d(S);
            });
          return function () {
            return r("clearImmediate")(R);
          };
        } else f != null && d(f);
      };
    }
    function u(e, t) {
      var n = e.activeDescendant,
        o = e.focusManager,
        a = e.isExpanded,
        i = e.isMultiSelectable,
        l = e.listboxRef,
        s = e.onListboxSelect,
        u = e.onSelect,
        c = e.setActiveDescendant,
        d = e.setIsExpanded,
        m = r("getWebARIAComboboxFocusedOption")(l, o, n);
      a &&
        m != null &&
        !o.getIsDisabled(m) &&
        (s(t),
        u(m, t),
        i ? t.keyCode === r("Keys").RETURN && d(!1) : (d(!1), c(null)));
    }
    ((l.getKeyDownShared = s), (l.getKeyDownActivation = u));
  },
  98,
);
