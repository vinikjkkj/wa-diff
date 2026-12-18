__d(
  "InlineFbtResultImplComet",
  ["FBLogger", "FbtHooks", "FbtReactUtil", "FbtResultBase", "react"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = e || (e = o("react"));
    function c(e) {
      var t = e.content,
        n = e.hash,
        o = e.inlineMode,
        a = e.translation;
      return (
        n == null &&
          r("FBLogger")("internationalization").mustfix(
            'Fbt string hash should not be null for translated string "%s" [inlineMode=%s]',
            a,
            o,
          ),
        u.jsx("span", {
          "data-intl-hash": n,
          "data-intl-translation": a,
          "data-intl-trid": "",
          children: t,
        })
      );
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = (function (e) {
      function t(t, n, r, a) {
        var i;
        return (
          (i =
            e.call(
              this,
              t,
              (s || (s = o("FbtHooks"))).getErrorListener({
                hash: a,
                translation: r,
              }),
            ) || this),
          (i.$$typeof = o("FbtReactUtil").REACT_ELEMENT_TYPE),
          (i.key = null),
          (i.ref = null),
          (i.type = c),
          (i.props = { content: t, hash: a, inlineMode: n, translation: r }),
          i
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(r("FbtResultBase"));
    l.default = d;
  },
  98,
);
