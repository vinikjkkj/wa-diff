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
          (t.exitScreenName !== void 0 && D(t.exitScreenName)) ||
            e.emitPathfinderComposerEvent(t.event);
        },
        "pathfinder-composer-event-load-failed",
      );
    function y(e, t) {
      try {
        var n = e === 22,
          r = n
            ? o("WAWebPathfinderScreenName").getCurrentScreenName()
            : o("WAWebPathfinderScreenName").getEditingScreenName();
        if (T(n, r)) {
          C(n, t);
          return;
        }
        b(e, n, t, r);
      } catch (e) {
        (f(t), L(e));
      }
    }
    function C(e, t) {
      !e &&
        t != null &&
        E(
          t,
          null,
          !0,
          $(),
          o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken(),
        );
    }
    function b(e, t, n, r) {
      t ? S(n, r) : n != null && v(e, n, r);
    }
    function v(e, t, n) {
      var r = $(),
        a = o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken();
      (E(t, n, !1, r, a),
        h({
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
        }));
    }
    function S(e, t) {
      var n = $(),
        r = o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken();
      h({
        event: {
          customEventType: 22,
          capturedAt: {
            timestampMs: Date.now(),
            screenName: k(e, t, n, r),
            unifiedSessionId: n,
            heldBackSurface: void 0,
            accountToken: r,
          },
        },
        exitScreenName: R() ? void 0 : t,
      });
    }
    function R() {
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
              x(t),
            )
            .sendLogs("pathfinder-composer-emitter-probe-failed"),
          !1
        );
      }
    }
    function L(e) {
      o("WALogger")
        .WARN(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[pathfinder] composer event not recorded (",
              ")",
            ])),
          x(e),
        )
        .sendLogs("pathfinder-composer-event-record-failed");
    }
    function E(e, t, n, r, o) {
      ((e.kind = n ? "withheld" : "eligible"),
        (e.screenName = n ? null : t),
        (e.sessionId = r),
        (e.accountToken = o));
    }
    function k(e, t, n, r) {
      return e == null || e.accountToken !== r
        ? t
        : e.kind === "withheld"
          ? null
          : e.kind === "eligible" && I(e, n)
            ? e.screenName
            : t;
    }
    function I(e, t) {
      return e.screenName != null && e.sessionId === t && !D(e.screenName);
    }
    function T(e, t) {
      return (
        (!e && o("WAWebPathfinderKeyboard").isCurrentEditWithheld()) || D(t)
      );
    }
    function D(e) {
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
              x(e),
            )
            .sendLogs("pathfinder-composer-event-held-back-unreadable"),
          !0
        );
      }
    }
    function x(e) {
      return e instanceof Error ? e.name : typeof e;
    }
    function $() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    ((l.isComposerTextBlank = d),
      (l.isComposerAppWrite = m),
      (l.createComposerPathfinderTracker = p));
  },
  98,
);
