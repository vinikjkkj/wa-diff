__d(
  "WAWebPathfinderKeyboard",
  [
    "WAWebAppPortalContainers",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderEditKey",
    "WAWebPathfinderFieldEmptiness",
    "WAWebPathfinderHealthReporter",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderScreenName",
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
      _ = null,
      f = null,
      g = new WeakMap(),
      h = 0,
      y = null,
      C = null,
      b = null,
      v = null,
      S = null,
      R = null,
      L = 0,
      E = null,
      k = new WeakSet();
    function I(e) {
      var t,
        n,
        r,
        a = o("WAWebPathfinderScreenName").getCurrentScreenName();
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
        : null;
    }
    function T(e) {
      var t,
        n = e.target;
      !(n instanceof HTMLElement) ||
        !s(n) ||
        r("justknobx")._("8647") ||
        !m(n) ||
        k.has(n) ||
        (R != null && window.clearTimeout(R),
        (C = n),
        (b = (t = y != null && g.get(n) === y ? f : null) != null ? t : I(n)),
        (v = o(
          "WAWebPathfinderAccountToken",
        ).getPathfinderCaptureAccountToken()),
        (S = N()),
        (E = L),
        (R = window.setTimeout(function () {
          R = null;
          var e = C,
            t = b,
            n = v,
            r = S,
            a = E;
          if (
            ((C = null),
            (b = null),
            (v = null),
            (S = null),
            (E = null),
            !(e == null || r == null || r !== N()))
          ) {
            var i = o("WAWebPathfinderFieldEmptiness").getContentChangedIsEmpty(
              e,
            );
            i != null &&
              (D(e, a),
              o("WAWebPathfinderLogger").emitPathfinderEvent({
                accountTokenAtCapture: n,
                eventType: "CONTENT_CHANGED",
                context: JSON.stringify({ is_empty: String(i) }),
                heldBackSurface: t,
                screenName: o(
                  "WAWebPathfinderScreenName",
                ).getCurrentScreenName(),
                timestampMs: Date.now(),
              }));
          }
        }, p)));
    }
    function D(e, t) {
      t === L && k.add(e);
    }
    function x() {
      (R != null && (window.clearTimeout(R), (R = null)),
        (C = null),
        (b = null),
        (v = null),
        (S = null),
        (E = null));
    }
    function $(e) {
      var t = e.target;
      if (!(!(t instanceof HTMLElement) || !s(t))) {
        if (
          (L++,
          o("WAWebPathfinderFieldEmptiness").markPasswordField(t),
          k.delete(t),
          !m(t))
        ) {
          o("WAWebPathfinderHealthReporter").recordPathfinderHealthCounter(
            o("WAWebPathfinderHealthReporter").COUNTER_EDIT_CONTAINMENT_SKIPPED,
            1,
          );
          return;
        }
        var n = o("WAWebPathfinderEditKey").getStableEditKey(t);
        n != null &&
          _ !== n &&
          ((_ = n),
          (y = h++),
          g.set(t, y),
          (f = I(t)),
          o("WAWebPathfinderLogger").emitPathfinderEvent({
            eventType: "BEGIN_EDITING",
            heldBackSurface: f,
            isInputEmpty: o("WAWebPathfinderFieldEmptiness").getLoggedIsEmpty(
              t,
            ),
            screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
            targetTrackingId: n,
            timestampMs: Date.now(),
          }));
      }
    }
    function P(e) {
      var t = e.target;
      if (!(!(t instanceof HTMLElement) || !s(t)) && !(!M(t) && !m(t))) {
        var n =
          y != null && g.get(t) === y
            ? _
            : o("WAWebPathfinderEditKey").getStableEditKey(t);
        if (n == null) {
          _ = null;
          return;
        }
        if (_ === n) {
          var r = f;
          ((_ = null),
            (y = null),
            (f = null),
            o("WAWebPathfinderLogger").emitPathfinderEvent({
              eventType: "END_EDITING",
              heldBackSurface: r,
              isInputEmpty: o("WAWebPathfinderFieldEmptiness").getLoggedIsEmpty(
                t,
              ),
              screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
              targetTrackingId: n,
              timestampMs: Date.now(),
            }));
        }
      }
    }
    function N() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function M(e) {
      return y != null && g.get(e) === y;
    }
    ((l.handleInput = T),
      (l.discardPendingContentChanged = x),
      (l.handleFocusIn = $),
      (l.handleFocusOut = P));
  },
  98,
);
