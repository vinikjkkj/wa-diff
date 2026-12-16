__d(
  "WAWebSignalCommonErrors",
  ["WACustomError"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t != null ? t : "") || this),
            (n.name = "SignalDecryptionError"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      s = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t != null ? t : "") || this),
            (n.name = "SignalMessageCounterError"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      u = (function (e) {
        function t() {
          var t;
          return (
            (t = e.call(this, "identity-mismatch") || this),
            (t.name = "IdentityMismatchError"),
            t
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    ((l.SignalDecryptionError = e),
      (l.SignalMessageCounterError = s),
      (l.IdentityMismatchError = u));
  },
  98,
);
