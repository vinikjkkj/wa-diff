__d(
  "WAWebGetMessageCache",
  ["WACustomError", "nullthrows"],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError),
      s;
    function u() {
      return r("nullthrows")(s, "MessageCache is not initialised");
    }
    function c(e) {
      s = e;
    }
    ((l.MessageCacheClosedError = e),
      (l.getMessageCache = u),
      (l.setMessageCache = c));
  },
  98,
);
