__d(
  "WAWebTeeErrors",
  ["WACustomError"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
        function t(t) {
          var n,
            r = t.cause,
            o = t.failure,
            a = t.identifier,
            i = t.message,
            l = t.requestBytes;
          return (
            (n = e.call(this, i) || this),
            (n.name = "TeeTestRequestError"),
            (n.cause = r),
            (n.failure = o),
            (n.identifier = a),
            (n.requestBytes = l),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      s = (function (e) {
        function t(t) {
          var n;
          return (
            (n =
              e.call(this, "RA-TLS decapsulate failed with code " + t) || this),
            (n.name = "TeeDecapsulationError"),
            (n.resultCode = t),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    ((l.TeeTestRequestError = e), (l.TeeDecapsulationError = s));
  },
  98,
);
