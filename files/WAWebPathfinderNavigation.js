__d(
  "WAWebPathfinderNavigation",
  [
    "WAWebBoolFunc",
    "WAWebPathfinderBackIntent",
    "WAWebPathfinderChatInfo",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderScreenName",
    "WAWebPathfinderTopSurface",
    "WAWebPathfinderUserTouch",
    "WAWebTimeSpentLoggingNavigation",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0,
      s = 0,
      u = 1 / 0,
      c = -1 / 0,
      d = o("WAWebBoolFunc").returnFalse;
    function m(t) {
      e = t;
    }
    function p(e, t, n) {
      ((u = e), (c = t), (d = n));
    }
    function _(t) {
      var n = t.navigatedAtPerfMs;
      return (
        (n >= u && n <= c && d(t)) ||
        t.unifiedSessionId == null ||
        t.sequence <= e
      );
    }
    function f(e, t, n) {
      return (
        t === "background" &&
          ((s = n.sequence),
          o("WAWebPathfinderUserTouch").spendTapCause(n.sequence)),
        n.realSourceId !== n.realDestinationId
          ? (e === "background" && t !== "background" && g(n.navigatedAtMs), !1)
          : n.realDestinationId < 0
            ? !1
            : (t !== "background"
                ? C(n.realDestination, n.navigatedAtMs, n)
                : e !== "background" &&
                  h(n.realDestination, n.navigatedAtMs, n),
              !0)
      );
    }
    function g(t) {
      ((v = !0),
        e < s &&
          (o("WAWebPathfinderUserTouch").discardTapCause(),
          o("WAWebPathfinderBackIntent").consumeBackIntent(t)));
    }
    function h(e, t, n) {
      var r,
        a,
        i = o("WAWebPathfinderHeldBackScreen").getOccurrenceVerdict(
          n,
          n.realDestination,
        );
      S({
        eventType: "BACKGROUND",
        screenName: e,
        timestampMs: t,
        heldBackSurface:
          (r =
            (a = o("WAWebPathfinderHeldBackScreen").leavingVerdict(e)) != null
              ? a
              : i) != null
            ? r
            : void 0,
        visibilityState: y(),
      });
    }
    function y() {
      var e,
        t = (e = globalThis.document) == null ? void 0 : e.visibilityState;
      return t === "hidden" ? "hidden" : t === "visible" ? "visible" : void 0;
    }
    function C(e, t, n) {
      var r;
      if (v) {
        o("WAWebPathfinderScreenName").updateCurrentScreenName(e);
        return;
      }
      var a = o("WAWebPathfinderHeldBackScreen").getOccurrenceVerdict(n, e);
      o("WAWebPathfinderScreenName").updateCurrentScreenName(e);
      var i = o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e);
      (i == null && o("WAWebPathfinderHeldBackScreen").noteEnteredScreen(e, a),
        S({
          eventType: "FOREGROUND",
          screenName: e,
          timestampMs: t,
          heldBackSurface: (r = i != null ? i : a) != null ? r : void 0,
        }));
    }
    var b = !1,
      v = !0;
    function S(e) {
      var t = e.eventType === "FOREGROUND";
      v !== t && o("WAWebPathfinderLogger").emitPathfinderEvent(e) && (v = t);
    }
    function R(e, t, n, r) {
      try {
        var a = t === "background" || e === "background";
        a &&
          o("WAWebPathfinderHeldBackSurface").noteBackgroundTransition(
            t === "background",
          );
        var i = !b && a && r.realSourceId === -1;
        if (((b = !0), _(r))) {
          E(r);
          return;
        }
        if (i) {
          I(t, r);
          return;
        }
        if (a && f(e, t, r)) return;
        if (r.realSourceId === r.realDestinationId) {
          L(t, r);
          return;
        }
        k(e, t, n, r.destinationChannelWid, r, a);
      } finally {
        o("WAWebPathfinderHeldBackScreen").settleNavigationDelivery(r);
      }
    }
    function L(e, t) {
      (o("WAWebPathfinderUserTouch").spendTapCause(t.sequence),
        o("WAWebPathfinderBackIntent").consumeBackIntent(t.navigatedAtMs),
        e !== "background" &&
          o("WAWebPathfinderScreenName").updateCurrentScreenName(e));
    }
    function E(e) {
      (o("WAWebPathfinderUserTouch").spendTapCause(e.sequence),
        o("WAWebPathfinderBackIntent").consumeBackIntent(e.navigatedAtMs),
        o("WAWebPathfinderScreenName").updateCurrentScreenName(
          e.realDestination,
        ),
        e.realDestination !== "background" &&
          o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(
            e.realDestination,
          ) == null &&
          o("WAWebPathfinderHeldBackScreen").noteEnteredScreen(
            e.realDestination,
            o("WAWebPathfinderHeldBackScreen").getOccurrenceVerdict(
              e,
              e.realDestination,
            ),
          ));
    }
    function k(e, t, n, r, a, i) {
      var l,
        s,
        u,
        c = i ? a.realSource : e,
        d = i ? a.realDestination : t,
        m = o("WAWebPathfinderHeldBackScreen").getOccurrenceVerdict(a, d),
        p =
          e === "background"
            ? o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(d)
            : void 0,
        _ =
          (l =
            (s =
              (u = o("WAWebPathfinderHeldBackScreen").getNavigationVerdict(
                c,
                d,
              )) != null
                ? u
                : p) != null
              ? s
              : m) != null
            ? l
            : void 0;
      (p == null &&
        d !== "background" &&
        o("WAWebPathfinderHeldBackScreen").noteEnteredScreen(d, m),
        o("WAWebPathfinderScreenName").updateCurrentScreenName(d));
      var f =
        d === n
          ? o("WAWebPathfinderChatInfo").getActiveChatInfoMetadata(n, r)
          : void 0;
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        eventType: "SCREEN_CHANGED",
        screenName: c,
        destinationName: d,
        timestampMs: a.navigatedAtMs,
        triggeringTestId: o(
          "WAWebPathfinderUserTouch",
        ).consumeLastTapTrackingId(
          a.unifiedSessionId,
          a.firstNavigatedAtPerfMs,
          a.sequence,
          a.firstSequence,
        ),
        customMetadata: f,
        heldBackSurface: _,
      });
    }
    function I(e, t) {
      if (
        (o("WAWebPathfinderScreenName").updateCurrentScreenName(
          t.realDestination,
        ),
        (v = !0),
        e !== "background")
      ) {
        var n = o("WAWebPathfinderHeldBackScreen").getOccurrenceVerdict(
          t,
          t.realDestination,
        );
        (o("WAWebPathfinderHeldBackScreen").noteEnteredScreen(
          t.realDestination,
          n,
        ),
          o("WAWebPathfinderLogger").emitPathfinderEvent({
            eventType: "FOREGROUND",
            screenName: t.realDestination,
            timestampMs: t.navigatedAtMs,
            heldBackSurface: n != null ? n : void 0,
          }));
      }
    }
    function T() {
      var e;
      ((b = !1), (v = !0));
      var t = (e = o(
          "WAWebTimeSpentLoggingNavigation",
        )).addNavigationEnqueueListener(D),
        n = e.addNavigationListener(R);
      return (
        o("WAWebPathfinderScreenName").registerTopScreenReader(
          e.getTopVisibleSurfaceViewName,
        ),
        o("WAWebPathfinderTopSurface").registerTopSurfaceReaders({
          topId: e.getTopVisibleSurfaceId,
          isVisible: e.isVisibleSurface,
        }),
        function () {
          (t(),
            n(),
            o("WAWebPathfinderScreenName").registerTopScreenReader(null),
            o("WAWebPathfinderTopSurface").registerTopSurfaceReaders(null));
        }
      );
    }
    function D(e, t, n, r) {
      (o("WAWebPathfinderUserTouch").noteNavigationStamped(r.sequence),
        o("WAWebPathfinderHeldBackScreen").captureNavigationStep(e, t, n, r));
    }
    ((l.noteSessionRotated = m),
      (l.noteUnlockRemountWindow = p),
      (l.isDroppedDelivery = _),
      (l.initNavigationListener = T));
  },
  98,
);
