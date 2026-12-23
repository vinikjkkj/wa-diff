__d(
  "WAWebNonMmFeedbackState",
  [
    "WALogger",
    "WAWebMsgGetters",
    "WAWebNonMmFeedbackEligibility",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map(),
      u = new Set(),
      c = 1;
    function d(e, t, n) {
      if (!o("WAWebNonMmFeedbackEligibility").isEligibleNonMmFeedback(e))
        return null;
      var r = o("WAWebMsgGetters").getId(e);
      if (s.has(r.toString())) return null;
      var a = { entryPoint: n, msgKey: r, polarity: t, token: c++ };
      return (s.set(r.toString(), a), g(), a);
    }
    function m(e) {
      var t,
        n = e.msgKey.toString();
      return ((t = s.get(n)) == null ? void 0 : t.token) !== e.token
        ? !1
        : (s.delete(n), g(), !0);
    }
    function p(e) {
      var t;
      return (
        ((t = s.get(e.msgKey.toString())) == null ? void 0 : t.token) ===
        e.token
      );
    }
    function _(e) {
      var t;
      return (t = s.get(o("WAWebMsgGetters").getId(e).toString())) == null
        ? void 0
        : t.polarity;
    }
    function f(e) {
      return (
        u.add(e),
        function () {
          u.delete(e);
        }
      );
    }
    function g() {
      u.forEach(function (t) {
        try {
          t();
        } catch (t) {
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Non-MM feedback state observer failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("non-mm-feedback-observer-fail");
        }
      });
    }
    ((l.submitNonMmFeedback = d),
      (l.undoNonMmFeedback = m),
      (l.isNonMmFeedbackRatingCurrent = p),
      (l.getNonMmFeedbackPolarity = _),
      (l.subscribeToNonMmFeedbackState = f));
  },
  98,
);
