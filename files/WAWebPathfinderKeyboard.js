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
      I = new WeakSet();
    function T(e) {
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
    function D(e) {
      var t;
      o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart();
      var n = e.target;
      !(n instanceof HTMLElement) ||
        !s(n) ||
        r("justknobx")._("8647") ||
        !m(n) ||
        I.has(n) ||
        (L != null && window.clearTimeout(L),
        (b = n),
        (v = (t = C != null && h.get(n) === C ? g : null) != null ? t : T(n)),
        (S = o(
          "WAWebPathfinderAccountToken",
        ).getPathfinderCaptureAccountToken()),
        (R = B()),
        (k = E),
        (L = window.setTimeout(function () {
          L = null;
          var e = b,
            t = v,
            n = S,
            r = R,
            a = k;
          if (
            ((b = null),
            (v = null),
            (S = null),
            (R = null),
            (k = null),
            !(e == null || r == null || r !== B()) &&
              !o("WAWebPathfinderFieldEmptiness").hasStaticSecretSignal(e))
          ) {
            var i = o(
              "WAWebPathfinderFieldEmptiness",
            ).getAllowListedTextEmptiness(e);
            (x(e, a),
              o("WAWebPathfinderLogger").emitPathfinderEvent({
                accountTokenAtCapture: n,
                eventType: "CONTENT_CHANGED",
                context:
                  i != null ? JSON.stringify({ is_empty: String(i) }) : null,
                heldBackSurface: t,
                screenName: o(
                  "WAWebPathfinderScreenName",
                ).getEditingScreenName(),
                timestampMs: Date.now(),
              }));
          }
        }, p)));
    }
    function x(e, t) {
      t === E && I.add(e);
    }
    function $() {
      (L != null && (window.clearTimeout(L), (L = null)),
        (b = null),
        (v = null),
        (S = null),
        (R = null),
        (k = null));
    }
    function P(e) {
      o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart();
      var t = e.target,
        n = o("WAWebPathfinderEditingStartBinding").isUserFocus(t, e.timeStamp);
      if (!(!(t instanceof HTMLElement) || !s(t))) {
        if (
          (E++,
          o("WAWebPathfinderFieldEmptiness").markPasswordField(t),
          I.delete(t),
          !m(t))
        ) {
          o("WAWebPathfinderHealthReporter").recordPathfinderHealthCounter(
            o("WAWebPathfinderHealthReporter").COUNTER_EDIT_CONTAINMENT_SKIPPED,
            1,
          );
          return;
        }
        var r = o("WAWebPathfinderEditKey").getStableEditKey(t);
        if (r != null && !N(t, r)) {
          ((f = r),
            o("WAWebPathfinderEditingEndScreen").beginEditStart(r),
            (C = y++),
            h.set(t, C),
            (g = T(t)));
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
          M(a, n);
        }
      }
    }
    function N(e, t) {
      return f === t && (g == null || W(e));
    }
    function M(e, t) {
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
            w,
            o("WAWebPathfinderEditingEndScreen").recordEditStart,
          ));
    }
    function w(e, t) {
      f === e && (g != null || (g = t));
    }
    function A() {
      return (
        o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart(),
        f != null && g != null
      );
    }
    function F() {
      var e = o(
        "WAWebPathfinderEditingStartBinding",
      ).discardPendingEditingStart();
      e != null && e === f && (g != null || (g = _));
    }
    function O(e) {
      o("WAWebPathfinderEditingStartBinding").flushPendingEditingStart();
      var t = e.target;
      if (!(!(t instanceof HTMLElement) || !s(t)) && !(!W(t) && !m(t))) {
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
    function B() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function W(e) {
      return C != null && h.get(e) === C;
    }
    ((l.handleInput = D),
      (l.discardPendingContentChanged = $),
      (l.handleFocusIn = P),
      (l.isCurrentEditWithheld = A),
      (l.discardRotatedEditingStart = F),
      (l.handleFocusOut = O));
  },
  98,
);
