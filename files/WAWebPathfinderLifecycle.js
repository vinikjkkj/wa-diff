__d(
  "WAWebPathfinderLifecycle",
  [
    "WALogger",
    "WAWebPathfinderBackIntent",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderKeyboard",
    "WAWebPathfinderLogger",
    "WAWebPathfinderUserTouch",
    "WAWebUnifiedSession",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = 1 / 0,
      c = -1 / 0,
      d = !0,
      m = !1,
      p = 200,
      _ = 5e3;
    function f(t) {
      try {
        (o("WAWebPathfinderUserTouch").discardTapCause(),
          o("WAWebPathfinderKeyboard").discardPendingContentChanged(),
          t === o("WAWebUnifiedSession").UnifiedSessionGenReason.IdleTimeout
            ? o("WAWebPathfinderUserTouch").continuePendingPressInSession()
            : o("WAWebPathfinderBackIntent").discardBackIntent(),
          o("WAWebPathfinderLogger").resetPathfinderSessionState());
      } catch (t) {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] session rotation handling failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("pathfinder-session-rotation-failed");
      }
    }
    function g() {
      return (
        s != null &&
          s !== o("WAWebPathfinderHeldBackSurface").getScreenUnlockCount() &&
          ((u = self.performance.now()), (c = u + _), (d = !1), (m = !0)),
        function () {
          (d && (m = !1),
            (s = o("WAWebPathfinderHeldBackSurface").getScreenUnlockCount()));
        }
      );
    }
    function h() {
      var e = window.setTimeout(function () {
        ((c = Math.min(c, self.performance.now() + p)), (d = !0));
      }, 0);
      return function () {
        return window.clearTimeout(e);
      };
    }
    function y(e) {
      return e.navigatedAtPerfMs < u
        ? !1
        : e.realSourceId < 0 && m
          ? ((m = !1), e.navigatedAtPerfMs <= u + _)
          : e.navigatedAtPerfMs <= c;
    }
    ((l.handlePathfinderSessionRotated = f),
      (l.attachPathfinderLifecycleOwner = g),
      (l.stampRemountEnd = h),
      (l.isUnlockRemountRow = y));
  },
  98,
);
