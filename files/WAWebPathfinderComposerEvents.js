__d(
  "WAWebPathfinderComposerEvents",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebLexicalUtils",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderDeferredEmitter",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderKeyboard",
    "WAWebPathfinderScreenName",
    "WAWebUnifiedSession",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = /\u200B/g;
    function d(e) {
      return e.replace(c, "").trim() === "";
    }
    function m(e) {
      return (
        e.has(o("WAWebLexicalUtils").TEXT_SEND_CLEAR_UPDATE_TAG) ||
        e.has(o("WAWebLexicalUtils").PROGRAMMATIC_TEXT_UPDATE_TAG)
      );
    }
    function p(e, t) {
      var n = d(e != null ? e : ""),
        r = !1,
        a = null;
      return {
        onEditorUpdate: function (t, i, l) {
          if (i.has(o("WAWebLexicalUtils").TEXT_SEND_CLEAR_UPDATE_TAG)) {
            ((n = d(t)), (r = !1), f(a));
            return;
          }
          if (i.has(o("WAWebLexicalUtils").PROGRAMMATIC_TEXT_UPDATE_TAG)) {
            ((n = d(t)), n && ((r = !1), f(a)));
            return;
          }
          if (!l) {
            r = !0;
            var e = d(t);
            if (e !== n) {
              n = e;
              var s = a != null ? a : _();
              ((a = s), y(e ? 21 : 20, s));
            }
          }
        },
        onUserPointerDown: function () {
          r = !0;
        },
        onExit: function () {
          (t && r && !n && y(22, a), (r = !1), f(a));
        },
      };
    }
    function _() {
      return {
        kind: "none",
        screenName: null,
        sessionId: null,
        accountToken: null,
      };
    }
    function f(e) {
      e != null && (e.kind = "none");
    }
    var g = r("JSResourceForInteraction")(
        "WAWebPathfinderComposerEventsEmitter",
      ).__setRef("WAWebPathfinderComposerEvents"),
      h = o("WAWebPathfinderDeferredEmitter").createPathfinderDeferredEmitter(
        g,
        function (e, t) {
          (t.exitScreenName !== void 0 && x(t.exitScreenName)) ||
            e.emitPathfinderComposerEvent(t.event, E);
        },
        "pathfinder-composer-event-load-failed",
      );
    function y(e, t) {
      var n = "screen";
      try {
        var r = e === 22,
          o = C(r);
        if (((n = "hold-check"), D(r, o))) {
          ((n = "withheld-note"), b(r, t));
          return;
        }
        n = "build-row";
        var a = v(e, r, t, o);
        a != null && ((n = "dispatch"), h(a));
      } catch (e) {
        (f(t), E(n, e));
      }
    }
    function C(e) {
      return e
        ? o("WAWebPathfinderScreenName").getCurrentScreenName()
        : o("WAWebPathfinderScreenName").getEditingScreenName();
    }
    function b(e, t) {
      !e &&
        t != null &&
        k(
          t,
          null,
          !0,
          P(),
          o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken(),
        );
    }
    function v(e, t, n, r) {
      return t ? R(n, r) : n != null ? S(e, n, r) : null;
    }
    function S(e, t, n) {
      var r = P(),
        a = o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken();
      return (
        k(t, n, !1, r, a),
        {
          event: {
            customEventType: e,
            capturedAt: {
              timestampMs: Date.now(),
              screenName: n,
              unifiedSessionId: r,
              heldBackSurface: null,
              accountToken: a,
            },
          },
        }
      );
    }
    function R(e, t) {
      var n = P(),
        r = o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken();
      return {
        event: {
          customEventType: 22,
          capturedAt: {
            timestampMs: Date.now(),
            screenName: I(e, t, n, r),
            unifiedSessionId: n,
            heldBackSurface: void 0,
            accountToken: r,
          },
        },
        exitScreenName: L() ? void 0 : t,
      };
    }
    function L() {
      try {
        return g.getModuleIfRequired() != null;
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] composer emitter readiness unreadable (",
                  ")",
                ])),
              $(t),
            )
            .sendLogs("pathfinder-composer-emitter-probe-failed"),
          !1
        );
      }
    }
    function E(e, t) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[pathfinder] composer event not recorded (",
              ") at ",
              "",
            ])),
          $(t),
          e,
        )
        .sendLogs("pathfinder-composer-event-record-failed");
    }
    function k(e, t, n, r, o) {
      ((e.kind = n ? "withheld" : "eligible"),
        (e.screenName = n ? null : t),
        (e.sessionId = r),
        (e.accountToken = o));
    }
    function I(e, t, n, r) {
      return e == null || e.accountToken !== r
        ? t
        : e.kind === "withheld"
          ? null
          : e.kind === "eligible" && T(e, n)
            ? e.screenName
            : t;
    }
    function T(e, t) {
      return e.screenName != null && e.sessionId === t && !x(e.screenName);
    }
    function D(e, t) {
      return (
        (!e && o("WAWebPathfinderKeyboard").isCurrentEditWithheld()) || x(t)
      );
    }
    function x(e) {
      try {
        return (
          o("WAWebPathfinderHeldBackSurface").isHeldBackEvent({
            screenName: e,
          }) ||
          o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e) != null
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] held-back verdict unreadable (",
                  ")",
                ])),
              $(e),
            )
            .sendLogs("pathfinder-composer-event-held-back-unreadable"),
          !0
        );
      }
    }
    function $(e) {
      return e instanceof Error ? e.name : typeof e;
    }
    function P() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    ((l.isComposerTextBlank = d),
      (l.isComposerAppWrite = m),
      (l.createComposerPathfinderTracker = p));
  },
  98,
);
