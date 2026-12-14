__d(
  "WAWebVoipDeferredJoinAcceptWatcher",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebCallCollection",
    "WAWebODS",
    "WAWebVoipEventConstants",
    "WAWebVoipLobbyUtils",
    "WAWebVoipStackInterface",
    "WAWebVoipVideoStateUtils",
    "WAWebVoipWaCallEnums",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (u = o("WAWebVoipEventConstants")).getChangeEvent(
        u.VoipCallCollectionEvents.ACTIVE_CALL,
      ),
      d = u.getChangeEvent(u.VoipCallModelEvents.STATE),
      m = u.getChangeEvent(u.VoipCallModelEvents.GROUP_CALL_PARTICIPANT_STATES),
      p = 1e4,
      _ = 1e4,
      f = null,
      g = null,
      h = null,
      y = !1,
      C = !1,
      b = null;
    function v(e, t) {
      return (
        x(),
        (f = e),
        (g = t),
        r("WAWebODS").incr("web.call.direct_join.deferred"),
        I(o("WATimeUtils").MINUTE_MILLISECONDS, function () {
          return r("WAWebODS").incr("web.call.direct_join.no_lobby");
        }),
        r("WAWebCallCollection").on(c, S),
        S(r("WAWebCallCollection").activeCall),
        function () {
          g === t && x();
        }
      );
    }
    function S(e) {
      if (e !== h) {
        if (h != null || (e != null && e.id !== f)) {
          D();
          return;
        }
        e != null && ((h = e), e.on(d, R), e.on(m, R), R());
      }
    }
    function R() {
      var e = h,
        t = e == null ? void 0 : e.getState();
      if (!(e == null || t == null)) {
        if (e.isBotGroupCall) {
          (r("WAWebODS").incr("web.call.direct_join.lobby_meta_ai"), D());
          return;
        }
        if (t === o("WAWebVoipWaCallEnums").CallState.Rejoining) {
          L(e);
          return;
        }
        if (t === o("WAWebVoipWaCallEnums").CallState.ReceivedCall && y) {
          E() && $(e);
          return;
        }
        D();
      }
    }
    function L(e) {
      (y ||
        ((y = !0),
        I(p, function () {
          return r("WAWebODS").incr("web.call.direct_join.lobby_nobody_live");
        })),
        E() && k(e) && $(e));
    }
    function E() {
      var e;
      return !C && ((e = g) == null ? void 0 : e.canAccept()) === !0;
    }
    function k(e) {
      var t, n;
      return o("WAWebVoipLobbyUtils").getArePeersActiveInCall(
        (t = e.groupCallParticipants) != null ? t : [],
        (n = e.groupCallParticipantStates) != null ? n : new Map(),
      );
    }
    function I(e, t) {
      (T(),
        (b = self.setTimeout(function () {
          (t(), D());
        }, e)));
    }
    function T() {
      b != null && (self.clearTimeout(b), (b = null));
    }
    function D() {
      var e = g;
      (x(), e == null || e.onStop());
    }
    function x() {
      var e, t;
      (T(),
        r("WAWebCallCollection").off(c, S),
        (e = h) == null || e.off(d, R),
        (t = h) == null || t.off(m, R),
        (h = null),
        (f = null),
        (g = null),
        (y = !1),
        (C = !1));
    }
    function $(e) {
      var t;
      ((C = !0),
        (t = g) == null || t.onAccepting(),
        r("WAWebODS").incr("web.call.direct_join.accept"),
        I(_, function () {
          return r("WAWebODS").incr(
            "web.call.direct_join.lobby_accept_stalled",
          );
        }),
        P(e));
    }
    async function P(t) {
      try {
        var n = await o("WAWebVoipStackInterface").getVoipStackInterface();
        if (!N(t)) return;
        if (
          (n == null ? void 0 : n.type) !== "web" ||
          r("WAWebCallCollection").activeCall !== t
        ) {
          D();
          return;
        }
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: deferred join: the call is live, accepting",
            ])),
        ),
          await n.acceptCall(
            !t.selfMicMuted,
            o("WAWebVoipVideoStateUtils").isVideoEnabled(t.selfVideoState),
          ));
      } catch (e) {
        (N(t) &&
          (r("WAWebODS").incr("web.call.direct_join.lobby_accept_failed"), D()),
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: deferred join: accept failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-deferred-join-accept-failed"));
      }
    }
    function N(e) {
      return C && h === e;
    }
    l.watchDeferredJoin = v;
  },
  98,
);
