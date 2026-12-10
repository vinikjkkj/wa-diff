__d(
  "MAIBAClientContextRequestError",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function (e) {
      function t(t) {
        var n;
        return (
          (n =
            e.call(this, "Could not get client context from the host") || this),
          (n.cause = t),
          n
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(babelHelpers.wrapNativeSuper(Error));
    i.default = e;
  },
  66,
);
