__d(
  "MAIBAFirstTokenDisplayedTextTransform",
  [
    "MAIBAFirstTokenDisplayedText.react",
    "baseTextTransformAllStrings",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = 0;
      return r("baseTextTransformAllStrings")(e, function (e) {
        return s.jsx(
          r("MAIBAFirstTokenDisplayedText.react"),
          { children: e },
          "maiba-text-" + t++,
        );
      });
    }
    ((u.displayName = u.name + " [from " + i.id + "]"), (l.default = u));
  },
  98,
);
