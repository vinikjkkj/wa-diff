__d(
  "FbtResult",
  ["FbtReactUtil", "FbtResultBase"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = function (t) {
        return t.content;
      },
      s = (function (t) {
        function n(n, r) {
          var a;
          return (
            (a = t.call(this, n, r) || this),
            (a.$$typeof = o("FbtReactUtil").REACT_ELEMENT_TYPE),
            (a.key = null),
            (a.ref = null),
            (a.type = e),
            (a.props = { content: n }),
            a
          );
        }
        return (
          babelHelpers.inheritsLoose(n, t),
          (n.get = function (t) {
            return new n(t.contents, t.errorListener);
          }),
          n
        );
      })(r("FbtResultBase"));
    i.exports = s;
  },
  34,
);
