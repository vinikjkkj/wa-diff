__d(
  "SUIPlaceholderStyle",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = [
        { name: "::-webkit-input-placeholder", isImportant: !1 },
        { name: "::-moz-placeholder", isImportant: !1 },
        { name: ":-ms-input-placeholder", isImportant: !0 },
        { name: "::input-placeholder", isImportant: !1 },
      ],
      l,
      s = new Set();
    function u(e, t, n) {
      l ||
        ((l = document.createElement("style")),
        document.head && document.head.appendChild(l));
      for (
        var r = n ? " !important" : "",
          o = arguments.length,
          a = new Array(o > 3 ? o - 3 : 0),
          i = 3;
        i < o;
        i++
      )
        a[i - 3] = arguments[i];
      var s =
          "." +
          e +
          a.join("") +
          " {\n    color: " +
          t +
          r +
          ";\n    -webkit-text-fill-color: currentcolor;\n  }",
        u = l.sheet;
      u.insertRule(s, u.cssRules.length);
    }
    function c(t, n, r, o) {
      var a = n + "_" + t.id;
      s.has(a) ||
        (s.add(a),
        e.forEach(function (e) {
          try {
            (u(a, r, e.isImportant, e.name),
              u(a, o, e.isImportant, ":focus", e.name));
          } catch (e) {}
        }));
    }
    i.ensureInjectForTheme = c;
  },
  66,
);
