__d(
  "WAWebPathfinderUserTouch",
  [
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderEditingStartBinding",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderLogger",
    "WAWebPathfinderPIIFilter",
    "WAWebPathfinderScreenName",
    "WAWebUA",
    "WAWebUnifiedSession",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 10,
      s = /^(?:label-)?list-item--?\d+$/,
      u = "list-item",
      c = 50,
      d = 300,
      m = 2e3,
      p = 2e3,
      _ = 0,
      f = null,
      g = null,
      h = null,
      y = null,
      C = null,
      b = null,
      v = null,
      S = 0,
      R = null;
    function L(e) {
      e === void 0 && (e = de());
      var t = h === e ? g : null;
      return (k(), t);
    }
    function E() {
      k();
    }
    function k() {
      ((g = null), (h = null));
    }
    function I() {
      C != null && (b = de());
    }
    function T() {
      f != null &&
        ((f.heldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (f.doubleTapHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK));
    }
    function D(e, t, n) {
      var r, a;
      return (r =
        (a = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
        null
          ? a
          : x(n)) != null
        ? r
        : o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(t) ||
            o("WAWebPathfinderHeldBackSurface").isInsideHeldTapElement(e)
          ? o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK
          : null;
    }
    function x(e) {
      var t, n;
      return (t =
        (n = o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e)
          ? e
          : null) != null
          ? n
          : o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e)) !=
        null
        ? t
        : o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(e);
    }
    function $() {
      return S;
    }
    function P(e) {
      var t = e.accountTokenAtCapture,
        n = e.duplicateCount,
        r = e.eventType,
        a = e.heldBackSurface,
        i = e.isTriggerless,
        l = e.screenName,
        s = e.sessionId,
        u = e.targetType,
        c = e.timestampMs,
        d = e.trackingId;
      if (!me(s) || N(a, l)) {
        w(r, null, s);
        return;
      }
      var m = o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: r,
        debounceCount: n > 0 ? n : void 0,
        heldBackSurface: a,
        screenName: l,
        targetTrackingId: d,
        targetType: u,
        timestampMs: c,
      });
      w(r, m && !i ? d : null, s);
    }
    function N(e, t) {
      if (e != null || M(t)) return !0;
      var n = o("WAWebPathfinderScreenName").getCurrentScreenName();
      return (
        (n !== t && M(n)) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(n) != null
      );
    }
    function M(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e) ||
        o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e) != null
      );
    }
    function w(e, t, n) {
      A(e) && ((g = t), (h = t != null ? n : null));
    }
    function A(e) {
      return e === "TAP" || e === "DOUBLE_TAP";
    }
    function F() {
      (k(), f != null && (f.isTriggerless = !0));
    }
    var O = { UP: 1, DOWN: 2, LEFT: 3, RIGHT: 4 };
    function B(e) {
      var t = Math.abs(e.deltaX),
        n = Math.abs(e.deltaY);
      return t === 0 && n === 0
        ? null
        : n >= t
          ? e.deltaY > 0
            ? O.DOWN
            : O.UP
          : e.deltaX > 0
            ? O.RIGHT
            : O.LEFT;
    }
    function W(e, t, n, r) {
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        eventType: "SCROLL",
        heldBackSurface: e,
        screenName: t,
        timestampMs: n,
        gestureDirection: r,
      });
    }
    function q(e) {
      var t = e.accountTokenAtCapture,
        n = e.heldBackSurface,
        r = e.pressKind,
        a = e.targetType,
        i = e.timestampMs,
        l = e.trackingId;
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: "LONG_PRESS",
        heldBackSurface: n,
        pressKind: r,
        screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
        targetTrackingId: l,
        targetType: a,
        timestampMs: i,
      });
    }
    function U(e, t) {
      var n = j(e);
      n != null &&
        q({
          trackingId: n,
          targetType: H(e),
          timestampMs: Date.now(),
          pressKind: t,
          heldBackSurface: D(
            e,
            n,
            o("WAWebPathfinderScreenName").getCurrentScreenName(),
          ),
        });
    }
    function V(e) {
      var t;
      return (t = e.getAttribute("data-testid")) != null
        ? t
        : e.getAttribute("testid");
    }
    function H(e) {
      return e.tagName.toLowerCase();
    }
    function G(e) {
      return (
        e.button === _ &&
        e.ctrlKey &&
        o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC
      );
    }
    function z(t) {
      if (t instanceof HTMLElement) return t;
      if (!(t instanceof Element) || !r("justknobx")._("8301")) return null;
      for (var n = t, o = 0; n != null && o < e; ) {
        if (n instanceof HTMLElement) return n;
        ((n = n.parentElement), o++);
      }
      return null;
    }
    function j(t) {
      for (var n = t, r = 0, a = []; n instanceof HTMLElement && r < e; ) {
        var i = V(n);
        if (i != null) {
          if (o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(i))
            return null;
          i !== "" && a.push(i);
        }
        ((n = n.parentElement), r++);
      }
      return K(a);
    }
    function K(e) {
      for (var t = "", n = e.length - 1; n >= 0; n--) {
        var r = e[n];
        s.test(r) || (t = t === "" ? r : t + "/" + r);
      }
      return t !== "" ? t : e.length > 0 ? u : null;
    }
    function Q(e) {
      var t, n, r, a;
      if (!(e instanceof MouseEvent && G(e))) {
        var i = z(e.target);
        if (!Z(e, i)) {
          if (i == null) {
            F();
            return;
          }
          var l = Date.now(),
            s = j(i);
          if (s == null) {
            F();
            return;
          }
          var u = H(i),
            c = de(),
            m = X(i),
            p = ((t = f) == null ? void 0 : t.target) === i ? f : null,
            _ = Y(i, c);
          J(i, l);
          var g = window.setTimeout(function () {
              var e = f;
              e != null &&
                e.timer === g &&
                (P({
                  accountTokenAtCapture: e.accountToken,
                  duplicateCount: e.duplicateCount,
                  eventType: "TAP",
                  heldBackSurface: e.heldBackSurface,
                  isTriggerless: e.isTriggerless,
                  screenName: e.screenName,
                  sessionId: e.sessionId,
                  targetType: e.targetType,
                  timestampMs: e.timestampMs,
                  trackingId: e.trackingId,
                }),
                (f = null));
            }, d),
            h = o("WAWebPathfinderScreenName").getCurrentScreenName(),
            y = D(i, s, h);
          f = {
            timer: g,
            target: i,
            trackingId: s,
            targetType: u,
            timestampMs: l,
            heldBackSurface: y,
            isTriggerless: !1,
            nativeTimeStamp: e.timeStamp,
            duplicateCount: 0,
            replacedDuplicateCount: m,
            accountToken: o(
              "WAWebPathfinderAccountToken",
            ).getPathfinderCaptureAccountToken(),
            sessionId: c,
            screenName: h,
            doubleTapScreenName:
              (n = p == null ? void 0 : p.doubleTapScreenName) != null ? n : h,
            doubleTapHeldBackSurface:
              (r = p == null ? void 0 : p.doubleTapHeldBackSurface) != null
                ? r
                : y,
            doubleTapTimestampMs:
              (a = p == null ? void 0 : p.doubleTapTimestampMs) != null ? a : l,
            canDoubleTap: _,
          };
        }
      }
    }
    function X(e) {
      var t = f;
      return t != null && t.target === e ? t.duplicateCount : 0;
    }
    function Y(e, t) {
      var n = f;
      return n == null || n.target !== e || n.sessionId === t;
    }
    function J(e, t) {
      var n = f;
      n != null &&
        (window.clearTimeout(n.timer),
        n.target !== e && t - n.timestampMs >= c
          ? P({
              accountTokenAtCapture: n.accountToken,
              duplicateCount: n.duplicateCount,
              eventType: "TAP",
              heldBackSurface: n.heldBackSurface,
              isTriggerless: n.isTriggerless,
              screenName: n.screenName,
              sessionId: n.sessionId,
              targetType: n.targetType,
              timestampMs: n.timestampMs,
              trackingId: n.trackingId,
            })
          : n.target !== e && S++);
    }
    function Z(e, t) {
      var n = te(e, t);
      return ((v = null), n || ee(t, e));
    }
    function ee(e, t) {
      var n = f;
      return e == null ||
        n == null ||
        n.target !== e ||
        n.nativeTimeStamp !== t.timeStamp
        ? !1
        : (n.duplicateCount++, !0);
    }
    function te(e, t) {
      return (
        v != null &&
        e instanceof MouseEvent &&
        e.detail !== 0 &&
        (t == null ? void 0 : t.contains(v)) === !0
      );
    }
    function ne(e) {
      var t = re(e);
      if (t != null) {
        var n = f;
        if (n != null) {
          (window.clearTimeout(n.timer),
            (f = null),
            P({
              accountTokenAtCapture: n.accountToken,
              duplicateCount: n.duplicateCount + n.replacedDuplicateCount,
              eventType: "DOUBLE_TAP",
              heldBackSurface: n.doubleTapHeldBackSurface,
              isTriggerless: n.isTriggerless,
              screenName: n.doubleTapScreenName,
              sessionId: n.sessionId,
              targetType: n.targetType,
              timestampMs: n.doubleTapTimestampMs,
              trackingId: n.trackingId,
            }));
          return;
        }
        var r = j(t);
        if (r == null) {
          F();
          return;
        }
        var a = o("WAWebPathfinderScreenName").getCurrentScreenName();
        P({
          duplicateCount: 0,
          eventType: "DOUBLE_TAP",
          heldBackSurface: D(t, r, a),
          isTriggerless: !1,
          screenName: a,
          sessionId: de(),
          targetType: H(t),
          timestampMs: Date.now(),
          trackingId: r,
        });
      }
    }
    function re(e) {
      var t,
        n = oe(e);
      return ((t = f) == null ? void 0 : t.canDoubleTap) === !1 ? null : n;
    }
    function oe(e) {
      return e.timeStamp === R ? null : ((R = e.timeStamp), z(e.target));
    }
    function ae(e) {
      if (y == null && e instanceof WheelEvent) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName(),
          r = B(e);
        ((y = window.setTimeout(function () {
          y = null;
        }, m)),
          W(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e.target,
            ),
            n,
            t,
            r,
          ));
      }
    }
    function ie(e) {
      if (y == null && !le(e == null ? void 0 : e.target)) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName();
        ((y = window.setTimeout(function () {
          y = null;
        }, m)),
          W(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e == null ? void 0 : e.target,
            ),
            n,
            t,
          ));
      }
    }
    function le(e) {
      if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement)
        return !0;
      var t =
        e instanceof HTMLElement ? e.getAttribute("contenteditable") : null;
      return t != null && t !== "false";
    }
    function se(e) {
      if (
        (o("WAWebPathfinderEditingStartBinding").noteFocusPress(e),
        !(!(e instanceof PointerEvent) || e.button !== 0))
      ) {
        var t = z(e.target);
        if (
          t != null &&
          (C != null && (window.clearTimeout(C), (C = null)), (v = null), !G(e))
        ) {
          var n = j(t);
          if (n != null) {
            var r = H(t),
              a = Date.now(),
              i = D(
                t,
                n,
                o("WAWebPathfinderScreenName").getCurrentScreenName(),
              ),
              l = o(
                "WAWebPathfinderAccountToken",
              ).getPathfinderCaptureAccountToken();
            ((b = de()),
              (C = window.setTimeout(function () {
                ((C = null),
                  (v = t),
                  me(b) &&
                    q({
                      trackingId: n,
                      targetType: r,
                      timestampMs: a,
                      pressKind: "long_hold",
                      heldBackSurface: i,
                      accountTokenAtCapture: l,
                    }));
              }, p)));
          }
        }
      }
    }
    function ue(e) {
      !(e instanceof PointerEvent) ||
        e.button !== 0 ||
        (C != null && (window.clearTimeout(C), (C = null)));
    }
    function ce() {
      C != null && (window.clearTimeout(C), (C = null));
    }
    function de() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function me(e) {
      return e != null && e === de();
    }
    function pe() {
      (f != null && (window.clearTimeout(f.timer), (f = null)),
        y != null && (window.clearTimeout(y), (y = null)),
        C != null && (window.clearTimeout(C), (C = null)),
        (v = null),
        (R = null));
    }
    ((l.consumeLastTapTrackingId = L),
      (l.discardTapCause = E),
      (l.continuePendingPressInSession = I),
      (l.withholdPendingPathfinderTap = T),
      (l.getRapidFireSuppressedCount = $),
      (l.commitTargetLongPress = U),
      (l.isMacContextClick = G),
      (l.resolveTapElement = z),
      (l.getAncestorTrackingPath = j),
      (l.handleClick = Q),
      (l.handleDoubleClick = ne),
      (l.handleWheel = ae),
      (l.handleScroll = ie),
      (l.handlePointerDown = se),
      (l.handlePointerUp = ue),
      (l.handlePointerCancel = ce),
      (l.disposePathfinderUserTouch = pe));
  },
  98,
);
