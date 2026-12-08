__d(
  "WAWebPathfinderLifecycle",
  [
    "WALogger",
    "WAWebPathfinderBackIntent",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderKeyboard",
    "WAWebPathfinderLogger",
    "WAWebPathfinderNavigation",
    "WAWebPathfinderUserTouch",
    "WAWebTimeSpentLoggingNavigation",
    "WAWebUnifiedSession",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = 1 / 0,
      c = 1 / 0,
      d = -1 / 0,
      m = !0,
      p = !1,
      _ = 200,
      f = 5e3;
    function g(t) {
      try {
        (o("WAWebPathfinderNavigation").noteSessionRotated(
          o("WAWebTimeSpentLoggingNavigation").getLastNavigationSequence(),
        ),
          o("WAWebPathfinderUserTouch").discardTapCause(),
          o("WAWebPathfinderKeyboard").discardPendingContentChanged(),
          o("WAWebPathfinderKeyboard").discardRotatedEditingStart(),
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
    function h() {
      return (
        s != null &&
          s !== o("WAWebPathfinderHeldBackSurface").getScreenUnlockCount() &&
          ((c = self.performance.now()),
          (u = Math.min(
            o("WAWebPathfinderHeldBackSurface").getLastUnlockAtPerfMs(),
            c,
          )),
          (d = c + f),
          (m = !1),
          (p = !0),
          o("WAWebPathfinderNavigation").noteUnlockRemountWindow(u, d, C)),
        function () {
          (m && (p = !1),
            (s = o("WAWebPathfinderHeldBackSurface").getScreenUnlockCount()));
        }
      );
    }
    function y() {
      var e = window.setTimeout(function () {
        ((d = Math.min(d, self.performance.now() + _)), (m = !0));
      }, 0);
      return function () {
        return window.clearTimeout(e);
      };
    }
    function C(e) {
      return e.navigatedAtPerfMs < u
        ? !1
        : e.realSourceId < 0 && p
          ? ((p = !1), e.navigatedAtPerfMs <= c + f)
          : e.navigatedAtPerfMs <= d;
    }
    ((l.handlePathfinderSessionRotated = g),
      (l.attachPathfinderLifecycleOwner = h),
      (l.stampRemountEnd = y),
      (l.isUnlockRemountRow = C));
  },
  98,
);
