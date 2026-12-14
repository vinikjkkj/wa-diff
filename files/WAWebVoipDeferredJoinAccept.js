__d(
  "WAWebVoipDeferredJoinAccept",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebCallCollection",
    "WAWebEventEmitter",
    "WAWebVoipEventConstants",
    "WAWebVoipGatingUtils",
    "WAWebVoipWaCallEnums",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(r("WAWebEventEmitter")),
      u = new s(),
      c = o("WAWebVoipEventConstants").getChangeEvent(
        o("WAWebVoipEventConstants").VoipCallCollectionEvents.ACTIVE_CALL,
      ),
      d = null,
      m = !1,
      p = !1,
      _ = null;
    function f(e) {
      var t = e.directJoinSurface,
        n = e.isDeviceSwitch,
        r = e.joinAndAccept,
        o = e.ongoingCall,
        a = S(t, n, o);
      return { deferAccept: a, joinAndAccept: r, skipsLobby: r || a };
    }
    function g(e, t, n) {
      return e.deferAccept && n === "web"
        ? (h(t), !1)
        : (y(t), e.joinAndAccept);
    }
    function h(e) {
      d !== e && (k(), (d = e), r("WAWebCallCollection").on(c, E), E(), L(e));
    }
    function y(e) {
      d === e && k();
    }
    function C(e) {
      d === e && (p = !0);
    }
    function b(e) {
      return e != null && e === d;
    }
    function v(e) {
      return (
        b(e.id) &&
        !m &&
        e.getState() === o("WAWebVoipWaCallEnums").CallState.Rejoining
      );
    }
    function S(e, t, n) {
      return e == null ||
        n == null ||
        t ||
        n.isVoiceChat === !0 ||
        R(n) ||
        !o("WAWebVoipGatingUtils").isWebCallingUiEnabled()
        ? !1
        : e === "calls_tab"
          ? o("WAWebVoipGatingUtils").getDirectJoinMode() !== "off"
          : e === "chat"
            ? o("WAWebVoipGatingUtils").getDirectJoinMode() === "everywhere"
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function R(e) {
      var t;
      return (
        e.isCallLink === !0 || ((t = e.callLinkToken) != null ? t : "") !== ""
      );
    }
    async function L(t) {
      try {
        var n = await r("JSResourceForInteraction")(
            "WAWebVoipDeferredJoinAcceptWatcher",
          )
            .__setRef("WAWebVoipDeferredJoinAccept")
            .load(),
          a = n.watchDeferredJoin;
        if (d !== t || _ != null) return;
        var i = a(t, {
          canAccept: function () {
            return !p;
          },
          onAccepting: function () {
            m = !0;
          },
          onStop: function () {
            return y(t);
          },
        });
        d === t ? (_ = i) : i();
      } catch (n) {
        (y(t),
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: deferred join: loading the watcher failed",
                ])),
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("voip-deferred-join-watcher-load-failed"));
      }
    }
    function E() {
      u.trigger("change");
    }
    function k() {
      r("WAWebCallCollection").off(c, E);
      var e = _;
      ((_ = null),
        (m = !1),
        (p = !1),
        e == null || e(),
        d != null && ((d = null), E()));
    }
    ((l.DeferredJoinAcceptEmitter = u),
      (l.planJoinAccept = f),
      (l.startJoinAccept = g),
      (l.deferJoinAccept = h),
      (l.cancelDeferredJoinAccept = y),
      (l.leaveDeferredJoinLobby = C),
      (l.isJoinAcceptDeferred = b),
      (l.isDeferredJoinInLobby = v));
  },
  98,
);
