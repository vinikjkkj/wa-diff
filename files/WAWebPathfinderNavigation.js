__d(
  "WAWebPathfinderNavigation",
  [
    "WAWebBoolFunc",
    "WAWebChatCollection",
    "WAWebPathfinderBackIntent",
    "WAWebPathfinderChatInfo",
    "WAWebPathfinderChatReturnTracker",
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
      d = o("WAWebBoolFunc").returnFalse,
      m = null;
    function p(t) {
      ((e = t),
        (m = null),
        o("WAWebPathfinderChatReturnTracker").resetChatOpenTracker());
    }
    function _(e) {
      (o("WAWebPathfinderChatReturnTracker").armChatOpen(e.chat),
        (m =
          e.fromSystemNotification === !0 && e.chat.active !== !0
            ? { chatId: e.chat.id, sequence: null }
            : null));
    }
    function f(e, t) {
      var n = m;
      n != null &&
        n.sequence == null &&
        g(e) &&
        y(n.chatId, t) &&
        (m = { chatId: n.chatId, sequence: t.sequence });
    }
    function g(e) {
      return e === "chat" || e === "channel-thread";
    }
    function h(e, t) {
      var n = m;
      return (n == null ? void 0 : n.sequence) == null ||
        n.sequence > t.sequence
        ? null
        : ((m = null), g(e) && y(n.chatId, t) ? "notification" : null);
    }
    function y(e, t) {
      var n;
      return t.destinationChannelWid != null
        ? e.equals(t.destinationChannelWid)
        : ((n = o("WAWebChatCollection").ChatCollection.get(e)) == null
            ? void 0
            : n.active) === !0;
    }
    function C(e, t, n) {
      ((u = e), (c = t), (d = n));
    }
    function b(t) {
      var n = t.navigatedAtPerfMs;
      return (
        (n >= u && n <= c && d(t)) ||
        t.unifiedSessionId == null ||
        t.sequence <= e
      );
    }
    function v(e, t, n) {
      return (
        t === "background" &&
          ((s = n.sequence),
          o("WAWebPathfinderUserTouch").spendTapCause(n.sequence)),
        n.realSourceId !== n.realDestinationId
          ? (e === "background" && t !== "background" && S(n.navigatedAtMs), !1)
          : n.realDestinationId < 0
            ? !1
            : (o("WAWebPathfinderChatReturnTracker").takeChatStep(e, t, n),
              t !== "background"
                ? E(n.realDestination, n.navigatedAtMs, n)
                : e !== "background" &&
                  R(n.realDestination, n.navigatedAtMs, n),
              !0)
      );
    }
    function S(t) {
      ((I = !0),
        e < s &&
          (o("WAWebPathfinderUserTouch").discardTapCause(),
          o("WAWebPathfinderBackIntent").consumeBackIntent(t)));
    }
    function R(e, t, n) {
      var r,
        a,
        i = o("WAWebPathfinderHeldBackScreen").getOccurrenceVerdict(
          n,
          n.realDestination,
        );
      T({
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
        visibilityState: L(),
      });
    }
    function L() {
      var e,
        t = (e = globalThis.document) == null ? void 0 : e.visibilityState;
      return t === "hidden" ? "hidden" : t === "visible" ? "visible" : void 0;
    }
    function E(e, t, n) {
      var r;
      if (I) {
        o("WAWebPathfinderScreenName").updateCurrentScreenName(e);
        return;
      }
      var a = o("WAWebPathfinderHeldBackScreen").getOccurrenceVerdict(n, e);
      o("WAWebPathfinderScreenName").updateCurrentScreenName(e);
      var i = o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e);
      (i == null && o("WAWebPathfinderHeldBackScreen").noteEnteredScreen(e, a),
        T({
          eventType: "FOREGROUND",
          screenName: e,
          timestampMs: t,
          heldBackSurface: (r = i != null ? i : a) != null ? r : void 0,
        }));
    }
    var k = !1,
      I = !0;
    function T(e) {
      var t = e.eventType === "FOREGROUND";
      I !== t && o("WAWebPathfinderLogger").emitPathfinderEvent(e) && (I = t);
    }
    function D(e, t, n, r) {
      try {
        var a = t === "background" || e === "background";
        a &&
          o("WAWebPathfinderHeldBackSurface").noteBackgroundTransition(
            t === "background",
          );
        var i = !k && a && r.realSourceId === -1;
        if (((k = !0), b(r))) {
          $(r);
          return;
        }
        if (i) {
          N(t, r);
          return;
        }
        if (a && v(e, t, r)) return;
        if (r.realSourceId === r.realDestinationId) {
          x(t, r);
          return;
        }
        P(e, t, n, r.destinationChannelWid, r, a);
      } finally {
        o("WAWebPathfinderHeldBackScreen").settleNavigationDelivery(r);
      }
    }
    function x(e, t) {
      (h(t.realDestination, t),
        o("WAWebPathfinderChatReturnTracker").takeChatStep(
          t.realSource,
          t.realDestination,
          t,
        ),
        o("WAWebPathfinderUserTouch").spendTapCause(t.sequence),
        o("WAWebPathfinderBackIntent").consumeBackIntent(t.navigatedAtMs),
        e !== "background" &&
          o("WAWebPathfinderScreenName").updateCurrentScreenName(e));
    }
    function $(e) {
      (h(e.realDestination, e),
        o("WAWebPathfinderChatReturnTracker").takeChatStep(
          e.realSource,
          e.realDestination,
          e,
        ),
        o("WAWebPathfinderUserTouch").spendTapCause(e.sequence),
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
    function P(e, t, n, r, a, i) {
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
      var f = o("WAWebPathfinderChatReturnTracker").takeChatStep(c, d, a),
        g =
          d === n
            ? o("WAWebPathfinderChatInfo").getActiveChatInfoMetadata(n, r, f)
            : void 0,
        y = h(d, a);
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
        customMetadata: o("WAWebPathfinderChatReturnTracker").withReturnTrigger(
          g,
          f,
        ),
        entrySource: y,
        heldBackSurface: _,
      });
    }
    function N(e, t) {
      if (
        (o("WAWebPathfinderChatReturnTracker").takeChatStep(
          t.realSource,
          t.realDestination,
          t,
        ),
        o("WAWebPathfinderScreenName").updateCurrentScreenName(
          t.realDestination,
        ),
        (I = !0),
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
    function M() {
      var e;
      ((k = !1),
        (I = !0),
        o("WAWebPathfinderChatReturnTracker").resetChatOpenTracker());
      var t = (e = o(
          "WAWebTimeSpentLoggingNavigation",
        )).addNavigationEnqueueListener(w),
        n = e.addNavigationListener(D);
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
            o("WAWebPathfinderTopSurface").registerTopSurfaceReaders(null),
            (m = null),
            o("WAWebPathfinderChatReturnTracker").resetChatOpenTracker());
        }
      );
    }
    function w(e, t, n, r) {
      (o("WAWebPathfinderUserTouch").noteNavigationStamped(r.sequence),
        f(t, r),
        o("WAWebPathfinderChatReturnTracker").bindChatStep(e, t, r),
        o("WAWebPathfinderHeldBackScreen").captureNavigationStep(e, t, n, r));
    }
    ((l.noteSessionRotated = p),
      (l.handleChatOpened = _),
      (l.noteUnlockRemountWindow = C),
      (l.isDroppedDelivery = b),
      (l.initNavigationListener = M));
  },
  98,
);
