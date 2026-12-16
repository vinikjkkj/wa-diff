__d(
  "WAWebPathfinderKeyboard",
  [
    "WAWebAppPortalContainers",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderEditKey",
    "WAWebPathfinderEditingEndScreen",
    "WAWebPathfinderEditingStartBinding",
    "WAWebPathfinderFieldEmptiness",
    "WAWebPathfinderHealthReporter",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderScreenName",
    "WAWebPathfinderTopSurface",
    "WAWebUnifiedSession",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
      "button",
      "checkbox",
      "color",
      "file",
      "image",
      "radio",
      "range",
      "reset",
      "submit",
    ]);
    function s(t) {
      return t instanceof HTMLInputElement
        ? !e.has(t.type)
        : t instanceof HTMLTextAreaElement || t.isContentEditable;
    }
    var u = [o("WAWebAppPortalContainers").APP_ROOT_ID]
        .concat(o("WAWebAppPortalContainers").APP_PORTAL_ANCHOR_IDS)
        .map(function (e) {
          return "#" + e;
        })
        .concat(
          "[" + o("WAWebAppPortalContainers").APP_PORTAL_MARKER_ATTR + "]",
        )
        .join(", "),
      c = new WeakMap(),
      d = !1;
    function m(e) {
      if (!r("justknobx")._("1102")) return !0;
      var t = c.get(e);
      if (t != null) return t;
      if (
        document.getElementById(o("WAWebAppPortalContainers").APP_ROOT_ID) ==
        null
      )
        return (
          d ||
            ((d = !0),
            o("WAWebPathfinderHealthReporter").recordPathfinderHealthCounter(
              o("WAWebPathfinderHealthReporter")
                .COUNTER_EDIT_CONTAINMENT_UNRESOLVED,
              1,
            )),
          !0
        );
      var n = e.closest(u) != null;
      return (c.set(e, n), n);
    }
    var p = 2e3,
      _ = "session-rotated-while-binding",
      f = null,
      g = null,
      h = new WeakMap(),
      y = 0,
      C = null,
      b = null,
      v = null,
      S = null,
      R = null,
      L = null,
      E = 0,
      k = null,
      I = null,
      T = new WeakSet();
    function D(e) {
      var t,
        n,
        r,
        a = o("WAWebPathfinderScreenName").getEditingScreenName();
      return (t =
        (n =
          (r = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
          null
            ? r
            : o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(a)) !=
        null
          ? n
          : o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(a)) != null
        ? t
        : a != null && o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(a)
          ? a
          : null;
    }
    function x(e) {
      var t;
      o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart();
      var n = e.target;
      !(n instanceof HTMLElement) ||
        !s(n) ||
        r("justknobx")._("8647") ||
        !m(n) ||
        T.has(n) ||
        (L != null && window.clearTimeout(L),
        (b = n),
        (v = (t = C != null && h.get(n) === C ? g : null) != null ? t : D(n)),
        (S = o(
          "WAWebPathfinderAccountToken",
        ).getPathfinderCaptureAccountToken()),
        (R = W()),
        (k = E),
        (I = o("WAWebPathfinderEditingEndScreen").stampScreen(
          o("WAWebPathfinderScreenName").getEditingScreenName(),
          o("WAWebPathfinderTopSurface").getTopSurfaceId(),
          R,
        )),
        (L = window.setTimeout(function () {
          L = null;
          var e = b,
            t = v,
            n = S,
            r = R,
            a = k,
            i = I;
          if (
            ((b = null),
            (v = null),
            (S = null),
            (R = null),
            (k = null),
            (I = null),
            !(e == null || r == null || r !== W()) &&
              !o("WAWebPathfinderFieldEmptiness").hasStaticSecretSignal(e))
          ) {
            var l = o(
              "WAWebPathfinderFieldEmptiness",
            ).getAllowListedTextEmptiness(e);
            ($(e, a),
              o("WAWebPathfinderLogger").emitPathfinderEvent({
                accountTokenAtCapture: n,
                eventType: "CONTENT_CHANGED",
                context:
                  l != null ? JSON.stringify({ is_empty: String(l) }) : null,
                heldBackSurface: t,
                screenName: o(
                  "WAWebPathfinderEditingEndScreen",
                ).getCoveredScreenName(i, t),
                timestampMs: Date.now(),
              }));
          }
        }, p)));
    }
    function $(e, t) {
      t === E && T.add(e);
    }
    function P() {
      (L != null && (window.clearTimeout(L), (L = null)),
        (b = null),
        (v = null),
        (S = null),
        (R = null),
        (k = null),
        (I = null));
    }
    function N(e) {
      o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart();
      var t = e.target,
        n = o("WAWebPathfinderEditingStartBinding").isUserFocus(t, e.timeStamp);
      if (!(!(t instanceof HTMLElement) || !s(t))) {
        if (
          (E++,
          o("WAWebPathfinderFieldEmptiness").markPasswordField(t),
          T.delete(t),
          !m(t))
        ) {
          o("WAWebPathfinderHealthReporter").recordPathfinderHealthCounter(
            o("WAWebPathfinderHealthReporter").COUNTER_EDIT_CONTAINMENT_SKIPPED,
            1,
          );
          return;
        }
        var r = o("WAWebPathfinderEditKey").getStableEditKey(t);
        if (r != null && !M(t, r)) {
          ((f = r),
            o("WAWebPathfinderEditingEndScreen").beginEditStart(r),
            (C = y++),
            h.set(t, C),
            (g = D(t)));
          var a = {
            eventType: "BEGIN_EDITING",
            heldBackSurface: g,
            isInputEmpty: o("WAWebPathfinderFieldEmptiness").getLoggedIsEmpty(
              t,
            ),
            screenName: null,
            targetTrackingId: r,
            timestampMs: Date.now(),
          };
          w(a, n);
        }
      }
    }
    function M(e, t) {
      return f === t && (g == null || q(e));
    }
    function w(e, t) {
      t
        ? ((e.screenName = o(
            "WAWebPathfinderScreenName",
          ).getEditingScreenName()),
          o("WAWebPathfinderEditingEndScreen").recordEditStart(
            e,
            o("WAWebPathfinderTopSurface").getTopSurfaceId(),
            o("WAWebPathfinderLogger").emitPathfinderEvent(e),
          ))
        : ((e.accountTokenAtCapture = o(
            "WAWebPathfinderAccountToken",
          ).getPathfinderCaptureAccountToken()),
          o("WAWebPathfinderEditingStartBinding").deferEditingStart(
            e,
            A,
            o("WAWebPathfinderEditingEndScreen").recordEditStart,
          ));
    }
    function A(e, t) {
      f === e && (g != null || (g = t));
    }
    function F() {
      return (
        o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart(),
        f != null && g != null
      );
    }
    function O() {
      var e = o(
        "WAWebPathfinderEditingStartBinding",
      ).discardPendingEditingStart();
      e != null && e === f && (g != null || (g = _));
    }
    function B(e) {
      o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart();
      var t = e.target;
      if (!(!(t instanceof HTMLElement) || !s(t)) && !(!q(t) && !m(t))) {
        var n =
          C != null && h.get(t) === C
            ? f
            : o("WAWebPathfinderEditKey").getStableEditKey(t);
        if (n == null) {
          ((f = null), o("WAWebPathfinderEditingEndScreen").clearEditStart());
          return;
        }
        if (f === n) {
          var r = g,
            a = o("WAWebPathfinderEditingEndScreen").getEditingEndScreenName(r);
          ((f = null),
            (C = null),
            (g = null),
            o("WAWebPathfinderEditingEndScreen").clearEditStart(),
            o("WAWebPathfinderLogger").emitPathfinderEvent({
              eventType: "END_EDITING",
              heldBackSurface: r,
              isInputEmpty: o("WAWebPathfinderFieldEmptiness").getLoggedIsEmpty(
                t,
              ),
              screenName: a,
              targetTrackingId: n,
              timestampMs: Date.now(),
            }));
        }
      }
    }
    function W() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function q(e) {
      return C != null && h.get(e) === C;
    }
    ((l.handleInput = x),
      (l.discardPendingContentChanged = P),
      (l.handleFocusIn = N),
      (l.isCurrentEditWithheld = F),
      (l.discardRotatedEditingStart = O),
      (l.handleFocusOut = B));
  },
  98,
);
