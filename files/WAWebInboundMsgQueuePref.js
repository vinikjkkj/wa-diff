__d(
  "WAWebInboundMsgQueuePref",
  ["WALogger", "WAWebUserPrefsKeys", "WAWebUserPrefsStore", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = !1,
      d = !1;
    function m() {
      c ||
        (r("WAWebUserPrefsStore").set(
          o("WAWebUserPrefsKeys").UserPrefs.InboundMsgQueueMayHaveRows,
          !0,
        ),
        (c = !0));
    }
    function p() {
      ((c = !1),
        r("WAWebUserPrefsStore").set(
          o("WAWebUserPrefsKeys").UserPrefs.InboundMsgQueueMayHaveRows,
          !1,
        ));
    }
    function _() {
      if (!d)
        try {
          (r("WAWebUserPrefsStore").set(
            o("WAWebUserPrefsKeys").UserPrefs.InboundMsgQueueSignalStateHeld,
            !0,
          ),
            (d = !0));
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] failed to persist signal-state-held flag",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .tags("messaging");
        }
    }
    function f() {
      if (!d) return !0;
      try {
        return (
          r("WAWebUserPrefsStore").set(
            o("WAWebUserPrefsKeys").UserPrefs.InboundMsgQueueSignalStateHeld,
            !1,
          ),
          (d = !1),
          !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] failed to clear signal-state-held flag",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          !1
        );
      }
    }
    function g() {
      try {
        var e =
          r("WAWebUserPrefsStore").get(
            o("WAWebUserPrefsKeys").UserPrefs.InboundMsgQueueSignalStateHeld,
          ) === !0;
        return (
          e &&
            ((d = !1),
            r("WAWebUserPrefsStore").set(
              o("WAWebUserPrefsKeys").UserPrefs.InboundMsgQueueSignalStateHeld,
              !1,
            )),
          e
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[inbound-msg-queue] failed to read signal-state-held flag",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("messaging"),
          !1
        );
      }
    }
    ((l.markInboundMsgQueueMayHaveRows = m),
      (l.clearInboundMsgQueueMayHaveRows = p),
      (l.markInboundMsgSignalStateHeld = _),
      (l.clearInboundMsgSignalStateHeld = f),
      (l.consumeInboundMsgSignalStateHeldFromPriorSession = g));
  },
  98,
);
