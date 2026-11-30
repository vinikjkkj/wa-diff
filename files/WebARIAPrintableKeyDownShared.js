__d(
  "WebARIAPrintableKeyDownShared",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = ["focusManager", "key", "listboxRef"],
      l = 1e3,
      s = 250;
    function u(e) {
      return e.length === 1;
    }
    function c(e) {
      var t;
      (m(e),
        window.clearTimeout(
          (t = e.printableCharacterTimeout.current) != null ? t : void 0,
        ));
    }
    function d(t) {
      var n,
        r = t.focusManager,
        o = t.key,
        a = t.listboxRef,
        i = babelHelpers.objectWithoutPropertiesLoose(t, e),
        u,
        d = i.previousInteractionTime,
        _ = i.printableCharacterTimeout,
        f = i.printableFirstCharacterMatchIndex,
        g = i.printableInput,
        h = g.current == null ? o : g.current + o,
        y = Date.now();
      if (
        (window.clearTimeout((n = _.current) != null ? n : void 0),
        (_.current = window.setTimeout(function () {
          m(i);
        }, l)),
        y - d.current >= s &&
          h != null &&
          h.split("").every(function (e) {
            return e === (h == null ? void 0 : h.charAt(0));
          }))
      ) {
        var C = f.current == null ? 0 : f.current + 1;
        ((u = p(r, a, C, h.charAt(0))), (f.current = C));
      } else u = p(r, a, 0, h);
      return ((g.current = h), (d.current = y), u == null && c(i), u);
    }
    function m(e) {
      var t = e.previousInteractionTime,
        n = e.printableFirstCharacterMatchIndex,
        r = e.printableInput;
      ((r.current = null), (n.current = null), (t.current = 0));
    }
    function p(e, t, n, r) {
      var o,
        a = e.getOptions(t),
        i =
          r == null
            ? null
            : a.filter(function (t) {
                return e.getMatchesOption(t, r);
              });
      return i == null
        ? void 0
        : i[n % ((o = i == null ? void 0 : i.length) != null ? o : 0)];
    }
    ((i.isPrintableCharacter = u),
      (i.resetPrintableStatesAndClearTimeout = c),
      (i.getOptionToFocusFromPrintableCharacter = d));
  },
  66,
);
