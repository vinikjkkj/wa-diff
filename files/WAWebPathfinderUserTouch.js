__d(
  "WAWebPathfinderUserTouch",
  [
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderCrashLog",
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
      c = "data-chatlist-index",
      d = "[" + c + "]",
      m = /^\d+$/,
      p = 50,
      _ = 550,
      f = 2e3,
      g = 2e3,
      h = 2600,
      y = 0,
      C = null,
      b = null,
      v = null,
      S = 0,
      R = -1 / 0,
      L = -1 / 0,
      E = 0,
      k = 0,
      I = 0,
      T = 4,
      D = new Array(T).fill(-1),
      x = 0,
      $ = -1,
      P = null,
      N = null,
      M = null,
      w = null,
      A = 0,
      F = null;
    function O(e, t, n, r) {
      (e === void 0 && (e = He()),
        t === void 0 && (t = self.performance.now()),
        n === void 0 && (n = null),
        r === void 0 && (r = n));
      var o = r != null ? r : 1 / 0;
      U(o);
      var a = B(e, t, o) && !W(r, n) ? b : null;
      return (j(o), a);
    }
    function B(e, t, n) {
      return v === e && R < n && t - S <= h;
    }
    function W(e, t) {
      if (t == null) return !1;
      var n = e != null ? e : t;
      if (n <= $) return !0;
      for (var r = 0; r < T; r++) {
        var o = D[r];
        if (o >= n && o <= t) return !0;
      }
      return !1;
    }
    function q(e) {
      L = Math.max(L, e);
      var t = C,
        n = t != null ? t.lastClickInputOrder : k;
      I > n && (($ = Math.max($, D[x])), (D[x] = e), (x = (x + 1) % T));
    }
    function U(e) {
      var t = C;
      if (!(t == null || t.afterSequence >= e)) {
        if (
          !o("WAWebPathfinderLogger").hasPathfinderEventCapRoom(
            t.displacedTap != null ? 3 : 2,
          )
        ) {
          oe();
          return;
        }
        (window.clearTimeout(t.timer),
          (C = null),
          o("WAWebPathfinderCrashLog").deferCrashTraceFlush(!0));
        try {
          Re(t, t.repeatCount);
        } finally {
          o("WAWebPathfinderCrashLog").deferCrashTraceFlush(!1);
        }
      }
    }
    function V() {
      I = ++E;
    }
    function H(e) {
      j(e);
      var t = C;
      t != null && t.afterSequence < e && (t.isTriggerless = !0);
    }
    function G() {
      z();
    }
    function z() {
      ((b = null), (v = null));
    }
    function j(e) {
      R < e && z();
    }
    function K() {
      N != null && (M = He());
    }
    function Q() {
      C != null &&
        ((C.heldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (C.lastClickHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK),
        (C.doubleTapHeldBackSurface = o(
          "WAWebPathfinderHeldBackSurface",
        ).HeldBackSurface.SCREEN_LOCK));
    }
    function X(e, t, n) {
      var r, a;
      return (r =
        (a = o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(e)) !=
        null
          ? a
          : Y(n)) != null
        ? r
        : o("WAWebPathfinderHeldBackSurface").isHeldBackTapTrackingId(t) ||
            o("WAWebPathfinderHeldBackSurface").isInsideHeldTapElement(e)
          ? o("WAWebPathfinderHeldBackSurface").HeldBackSurface.SCREEN_LOCK
          : null;
    }
    function Y(e) {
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
    function J() {
      return A;
    }
    function Z(e) {
      var t = e.accountTokenAtCapture,
        n = e.causeAfterSequence,
        r = e.causeAtPerfMs,
        a = e.causeInputOrder,
        i = e.eventType,
        l = e.heldBackSurface,
        s = e.isTriggerless,
        u = e.listItemIndex,
        c = e.repeatCount,
        d = e.screenName,
        m = e.sessionId,
        p = e.targetType,
        _ = e.timestampMs,
        f = e.trackingId;
      if (!Ge(m) || ee(l, d)) {
        ne(i, null, m, r, a, n);
        return;
      }
      var g = o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: i,
        debounceCount: c > 0 ? c : void 0,
        heldBackSurface: l,
        listItemIndex: u,
        screenName: d,
        targetTrackingId: f,
        targetType: p,
        timestampMs: _,
      });
      ne(i, g && !s ? f : null, m, r, a, n);
    }
    function ee(e, t) {
      if (e != null || te(t)) return !0;
      var n = o("WAWebPathfinderScreenName").getCurrentScreenName();
      return (
        (n !== t && te(n)) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(n) != null
      );
    }
    function te(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackScreen(e) ||
        o("WAWebPathfinderHeldBackSurface").captureHeldBackScreen(e) != null
      );
    }
    function ne(e, t, n, r, o, a) {
      re(e) && ((R = a), (b = t), (v = t != null ? n : null), (S = r), (k = o));
    }
    function re(e) {
      return e === "TAP" || e === "DOUBLE_TAP";
    }
    function oe() {
      (z(), C != null && (C.isTriggerless = !0));
    }
    var ae = { UP: 1, DOWN: 2, LEFT: 3, RIGHT: 4 };
    function ie(e) {
      var t = Math.abs(e.deltaX),
        n = Math.abs(e.deltaY);
      return t === 0 && n === 0
        ? null
        : n >= t
          ? e.deltaY > 0
            ? ae.DOWN
            : ae.UP
          : e.deltaX > 0
            ? ae.RIGHT
            : ae.LEFT;
    }
    function le(e, t, n, r) {
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        eventType: "SCROLL",
        heldBackSurface: e,
        screenName: t,
        timestampMs: n,
        gestureDirection: r,
      });
    }
    function se(e) {
      var t = e.accountTokenAtCapture,
        n = e.heldBackSurface,
        r = e.listItemIndex,
        a = e.pressKind,
        i = e.targetType,
        l = e.timestampMs,
        s = e.trackingId;
      o("WAWebPathfinderLogger").emitPathfinderEvent({
        accountTokenAtCapture: t,
        eventType: "LONG_PRESS",
        heldBackSurface: n,
        listItemIndex: r,
        pressKind: a,
        screenName: o("WAWebPathfinderScreenName").getCurrentScreenName(),
        targetTrackingId: s,
        targetType: i,
        timestampMs: l,
      });
    }
    function ue(e, t) {
      var n = _e(e);
      n != null &&
        se({
          trackingId: n,
          targetType: de(e),
          timestampMs: Date.now(),
          pressKind: t,
          heldBackSurface: X(
            e,
            n,
            o("WAWebPathfinderScreenName").getCurrentScreenName(),
          ),
          listItemIndex: he(e),
        });
    }
    function ce(e) {
      var t;
      return (t = e.getAttribute("data-testid")) != null
        ? t
        : e.getAttribute("testid");
    }
    function de(e) {
      return e.tagName.toLowerCase();
    }
    function me(e) {
      return (
        e.button === y &&
        e.ctrlKey &&
        o("WAWebUA").UA.os === o("WAWebUA").OS_TYPE.MAC
      );
    }
    function pe(t) {
      if (t instanceof HTMLElement) return t;
      if (!(t instanceof Element) || !r("justknobx")._("8301")) return null;
      for (var n = t, o = 0; n != null && o < e; ) {
        if (n instanceof HTMLElement) return n;
        ((n = n.parentElement), o++);
      }
      return null;
    }
    function _e(t) {
      for (var n = t, r = 0, a = []; n instanceof HTMLElement && r < e; ) {
        var i = ce(n);
        if (i != null) {
          if (o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(i))
            return null;
          i !== "" && a.push(fe(i));
        }
        ((n = n.parentElement), r++);
      }
      return ge(a);
    }
    function fe(e) {
      if (!e.includes("chatlist-")) return e;
      for (
        var t = 0;
        t < o("WAWebPathfinderPIIFilter").CHATLIST_MESSAGE_PREFIXES.length;
        t++
      )
        if (
          e.startsWith(
            o("WAWebPathfinderPIIFilter").CHATLIST_MESSAGE_PREFIXES[t],
          )
        )
          return o("WAWebPathfinderPIIFilter").MASKED_CHATLIST_MESSAGE_TESTIDS[
            t
          ];
      return o("WAWebPathfinderPIIFilter").hasRawChatlistMessageKey(e)
        ? o("WAWebPathfinderPIIFilter").MESSAGE_ID_PLACEHOLDER
        : e;
    }
    function ge(e) {
      for (var t = "", n = e.length - 1; n >= 0; n--) {
        var r = e[n];
        s.test(r) || (t = t === "" ? r : t + "/" + r);
      }
      return t !== "" ? t : e.length > 0 ? u : null;
    }
    function he(e) {
      var t,
        n = (t = e.closest(d)) == null ? void 0 : t.getAttribute(c);
      return n != null && m.test(n) ? Number(n) : null;
    }
    function ye(e) {
      if (!(e instanceof MouseEvent && me(e))) {
        var t = pe(e.target);
        if (!De(e, t)) {
          if (t == null) {
            Se();
            return;
          }
          var n = _e(t);
          if (n == null) {
            Se();
            return;
          }
          Ce(e, t, n);
        }
      }
    }
    function Ce(e, t, n) {
      var r,
        a,
        i,
        l,
        s = Date.now(),
        u = self.performance.now(),
        c = He(),
        d = o("WAWebPathfinderScreenName").getCurrentScreenName(),
        m = X(t, n, d),
        p = he(t);
      if (!ve(t, n, c, e, s, u, d, m, p)) {
        var f = Ee(t, c),
          g = ke(t, c, s),
          h = {
            timer: 0,
            target: t,
            trackingId: n,
            targetType: de(t),
            timestampMs: s,
            lastClickAtMs: s,
            firstClickAtPerfMs: u,
            lastClickAtPerfMs: u,
            lastClickInputOrder: ++E,
            lastClickScreenName: d,
            lastClickHeldBackSurface: m,
            isLastClickNative: Me(e),
            areLastTwoClicksNative: !1,
            heldBackSurface: m,
            heldBackSurfaceBeforeLastClick: null,
            heldBackSurfaceBeforeLastTwoClicks: null,
            isTriggerless: !1,
            afterSequence: L,
            lastClickAfterSequence: L,
            doubleTapAfterSequence:
              (r = g == null ? void 0 : g.lastClickAfterSequence) != null
                ? r
                : L,
            firstNativeTimeStamp: e.timeStamp,
            nativeTimeStamp: e.timeStamp,
            repeatCount: 0,
            accountToken: o(
              "WAWebPathfinderAccountToken",
            ).getPathfinderCaptureAccountToken(),
            sessionId: c,
            screenName: d,
            doubleTapScreenName: g != null ? g.lastClickScreenName : d,
            doubleTapHeldBackSurface:
              (a = g == null ? void 0 : g.lastClickHeldBackSurface) != null
                ? a
                : m,
            doubleTapTimestampMs:
              (i = g == null ? void 0 : g.lastClickAtMs) != null ? i : s,
            doubleTapAtPerfMs:
              (l = g == null ? void 0 : g.lastClickAtPerfMs) != null ? l : u,
            canDoubleTap: f,
            displacedTap: g,
            listItemIndex: p,
            lastClickListItemIndex: p,
            doubleTapListItemIndex: g != null ? g.lastClickListItemIndex : p,
          };
        ((C = h), be(h, _));
      }
    }
    function be(e, t) {
      var n = e.repeatCount,
        r = window.setTimeout(function () {
          if (!(C !== e || e.timer !== r)) {
            var t = Math.min(
              _,
              e.lastClickAtPerfMs + _ - self.performance.now(),
            );
            if (e.repeatCount !== n && t > 0) {
              be(e, t);
              return;
            }
            ((C = null), Re(e, e.repeatCount));
          }
        }, t);
      e.timer = r;
    }
    function ve(e, t, n, r, a, i, l, s, u) {
      var c,
        d = C;
      return d == null ||
        d.target !== e ||
        d.trackingId !== t ||
        d.sessionId !== n ||
        d.accountToken !==
          o("WAWebPathfinderAccountToken").getPathfinderCaptureAccountToken() ||
        d.listItemIndex !== u ||
        i - d.firstClickAtPerfMs >= _ ||
        r.timeStamp - d.firstNativeTimeStamp >= _
        ? !1
        : (d.repeatCount++,
          (d.doubleTapTimestampMs = d.lastClickAtMs),
          (d.doubleTapAtPerfMs = d.lastClickAtPerfMs),
          (d.doubleTapScreenName = d.lastClickScreenName),
          (d.doubleTapHeldBackSurface = d.lastClickHeldBackSurface),
          (d.doubleTapListItemIndex = d.lastClickListItemIndex),
          (d.lastClickAtMs = a),
          (d.lastClickAtPerfMs = i),
          (d.lastClickInputOrder = ++E),
          (d.doubleTapAfterSequence = d.lastClickAfterSequence),
          (d.lastClickAfterSequence = L),
          (d.lastClickScreenName = l),
          (d.lastClickHeldBackSurface = s),
          (d.lastClickListItemIndex = u),
          (d.areLastTwoClicksNative = d.isLastClickNative && Me(r)),
          (d.isLastClickNative = Me(r)),
          (d.nativeTimeStamp = r.timeStamp),
          (d.heldBackSurfaceBeforeLastTwoClicks =
            d.heldBackSurfaceBeforeLastClick),
          (d.heldBackSurfaceBeforeLastClick = d.heldBackSurface),
          (c = d.heldBackSurface) != null || (d.heldBackSurface = s),
          (d.canDoubleTap = !0),
          !0);
    }
    function Se() {
      oe();
      var e = C;
      e != null &&
        (window.clearTimeout(e.timer), (C = null), Re(e, e.repeatCount));
    }
    function Re(e, t, n) {
      (n === void 0 && (n = e.heldBackSurface),
        Le(e),
        Z({
          accountTokenAtCapture: e.accountToken,
          causeAtPerfMs: e.firstClickAtPerfMs,
          causeAfterSequence: e.afterSequence,
          causeInputOrder: e.lastClickInputOrder,
          repeatCount: t,
          eventType: "TAP",
          heldBackSurface: n,
          isTriggerless: e.isTriggerless,
          listItemIndex: e.listItemIndex,
          screenName: e.screenName,
          sessionId: e.sessionId,
          targetType: e.targetType,
          timestampMs: e.timestampMs,
          trackingId: e.trackingId,
        }));
    }
    function Le(e) {
      var t = e.displacedTap;
      t != null && ((e.displacedTap = null), Re(t, t.repeatCount));
    }
    function Ee(e, t) {
      var n = C;
      return n == null || n.target !== e || n.sessionId === t;
    }
    function ke(e, t, n) {
      var r = C;
      return r == null
        ? null
        : (window.clearTimeout(r.timer),
          (C = null),
          Ie(r, e, t)
            ? (Le(r), r)
            : (r.target === e || n - r.lastClickAtMs >= p
                ? Re(r, r.repeatCount)
                : Te(r),
              null));
    }
    function Ie(e, t, n) {
      return e.target === t && e.sessionId === n;
    }
    function Te(e) {
      (A++,
        e.repeatCount > 0
          ? Re(e, e.repeatCount - 1, e.heldBackSurfaceBeforeLastClick)
          : Le(e));
    }
    function De(e, t) {
      var n = $e(e, t);
      return ((w = null), n || xe(t, e));
    }
    function xe(e, t) {
      var n = C;
      return (
        e != null &&
        n != null &&
        n.target === e &&
        n.nativeTimeStamp === t.timeStamp
      );
    }
    function $e(e, t) {
      return (
        w != null &&
        e instanceof MouseEvent &&
        e.detail !== 0 &&
        (t == null ? void 0 : t.contains(w)) === !0
      );
    }
    function Pe(e) {
      var t = Ae(e),
        n = C;
      t == null ||
        n == null ||
        n.target !== t ||
        !Ne(n) ||
        (window.clearTimeout(n.timer), (C = null), we(n));
    }
    function Ne(e) {
      if (e.repeatCount > 0) return e.areLastTwoClicksNative;
      var t = e.displacedTap;
      return (
        t != null &&
        t.accountToken === e.accountToken &&
        t.isLastClickNative &&
        e.isLastClickNative
      );
    }
    function Me(e) {
      return e instanceof MouseEvent && e.detail > 0;
    }
    function we(e) {
      var t,
        n = e.displacedTap;
      (e.repeatCount === 0 &&
        n != null &&
        ((e.displacedTap = null),
        n.repeatCount > 0 &&
          Re(n, n.repeatCount - 1, n.heldBackSurfaceBeforeLastClick)),
        Le(e),
        e.repeatCount >= 2 &&
          Re(e, e.repeatCount - 2, e.heldBackSurfaceBeforeLastTwoClicks),
        Z({
          accountTokenAtCapture: e.accountToken,
          causeAtPerfMs: e.doubleTapAtPerfMs,
          causeAfterSequence: e.doubleTapAfterSequence,
          causeInputOrder: e.lastClickInputOrder,
          repeatCount: 0,
          eventType: "DOUBLE_TAP",
          heldBackSurface:
            (t = e.doubleTapHeldBackSurface) != null
              ? t
              : e.lastClickHeldBackSurface,
          isTriggerless: e.isTriggerless,
          listItemIndex: e.doubleTapListItemIndex,
          screenName: e.doubleTapScreenName,
          sessionId: e.sessionId,
          targetType: e.targetType,
          timestampMs: e.doubleTapTimestampMs,
          trackingId: e.trackingId,
        }));
    }
    function Ae(e) {
      var t,
        n = Fe(e);
      return ((t = C) == null ? void 0 : t.canDoubleTap) === !1 ? null : n;
    }
    function Fe(e) {
      return e.timeStamp === F ? null : ((F = e.timeStamp), pe(e.target));
    }
    function Oe(e) {
      if (P == null && e instanceof WheelEvent) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName(),
          r = ie(e);
        ((P = window.setTimeout(function () {
          P = null;
        }, f)),
          le(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e.target,
            ),
            n,
            t,
            r,
          ));
      }
    }
    function Be(e) {
      if (P == null && !We(e == null ? void 0 : e.target)) {
        var t = Date.now(),
          n = o("WAWebPathfinderScreenName").getCurrentScreenName();
        ((P = window.setTimeout(function () {
          P = null;
        }, f)),
          le(
            o("WAWebPathfinderHeldBackSurface").captureHeldBackSurface(
              e == null ? void 0 : e.target,
            ),
            n,
            t,
          ));
      }
    }
    function We(e) {
      if (e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement)
        return !0;
      var t =
        e instanceof HTMLElement ? e.getAttribute("contenteditable") : null;
      return t != null && t !== "false";
    }
    function qe(e) {
      if (
        (o("WAWebPathfinderEditingStartBinding").noteFocusPress(e),
        !(!(e instanceof PointerEvent) || e.button !== 0))
      ) {
        I = ++E;
        var t = pe(e.target);
        if (
          t != null &&
          (N != null && (window.clearTimeout(N), (N = null)),
          (w = null),
          !me(e))
        ) {
          var n = _e(t);
          if (n != null) {
            var r = de(t),
              a = Date.now(),
              i = X(
                t,
                n,
                o("WAWebPathfinderScreenName").getCurrentScreenName(),
              ),
              l = he(t),
              s = o(
                "WAWebPathfinderAccountToken",
              ).getPathfinderCaptureAccountToken();
            ((M = He()),
              (N = window.setTimeout(function () {
                ((N = null),
                  (w = t),
                  Ge(M) &&
                    se({
                      trackingId: n,
                      targetType: r,
                      timestampMs: a,
                      pressKind: "long_hold",
                      heldBackSurface: i,
                      listItemIndex: l,
                      accountTokenAtCapture: s,
                    }));
              }, g)));
          }
        }
      }
    }
    function Ue(e) {
      !(e instanceof PointerEvent) ||
        e.button !== 0 ||
        (N != null && (window.clearTimeout(N), (N = null)));
    }
    function Ve() {
      N != null && (window.clearTimeout(N), (N = null));
    }
    function He() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e !== "" ? e : null;
    }
    function Ge(e) {
      return e != null && e === He();
    }
    function ze() {
      (z(),
        (S = 0),
        (R = -1 / 0),
        (L = -1 / 0),
        (k = 0),
        (I = 0),
        D.fill(-1),
        (x = 0),
        ($ = -1),
        C != null && (window.clearTimeout(C.timer), (C = null)),
        P != null && (window.clearTimeout(P), (P = null)),
        N != null && (window.clearTimeout(N), (N = null)),
        (w = null),
        (F = null));
    }
    ((l.consumeLastTapTrackingId = O),
      (l.noteNavigationStamped = q),
      (l.noteTapCauseKey = V),
      (l.spendTapCause = H),
      (l.discardTapCause = G),
      (l.continuePendingPressInSession = K),
      (l.withholdPendingPathfinderTap = Q),
      (l.getRapidFireSuppressedCount = J),
      (l.commitTargetLongPress = ue),
      (l.isMacContextClick = me),
      (l.resolveTapElement = pe),
      (l.getAncestorTrackingPath = _e),
      (l.maskChatlistMessageTestId = fe),
      (l.handleClick = ye),
      (l.handleDoubleClick = Pe),
      (l.handleWheel = Oe),
      (l.handleScroll = Be),
      (l.handlePointerDown = qe),
      (l.handlePointerUp = Ue),
      (l.handlePointerCancel = Ve),
      (l.disposePathfinderUserTouch = ze));
  },
  98,
);
