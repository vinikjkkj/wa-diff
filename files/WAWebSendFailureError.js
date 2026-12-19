__d(
  "WAWebSendFailureError",
  [],
  function (t, n, r, o, a, i) {
    var e = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      babelHelpers.inheritsLoose(t, e);
      var n = t.prototype;
      return (
        (n.getPreconditionFailReason = function () {
          return null;
        }),
        (n.logPreconditionFailure = function (t) {}),
        t
      );
    })(babelHelpers.wrapNativeSuper(Error));
    function l(t) {
      if (!(t instanceof e)) return null;
      var n = t.getPreconditionFailReason();
      return n != null ? { error: t, failReason: n } : null;
    }
    ((i.WAWebSendFailureError = e), (i.getSendPreconditionFailure = l));
  },
  66,
);
