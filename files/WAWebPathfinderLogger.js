__d(
  "WAWebPathfinderLogger",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebCrashlog",
    "WAWebMdSessionIdCache",
    "WAWebODS",
    "WAWebPathfinderAccountToken",
    "WAWebPathfinderAppReactionMetadata",
    "WAWebPathfinderBackIntent",
    "WAWebPathfinderHealthReporter",
    "WAWebPathfinderHeldBackPermit",
    "WAWebPathfinderHeldBackScreen",
    "WAWebPathfinderHeldBackSurface",
    "WAWebPathfinderPIIFilter",
    "WAWebPathfinderReservedMetadataKeys",
    "WAWebPathfinderTraceEnvelope",
    "WAWebPathfinderUnsamplingConfig",
    "WAWebPonyfillsCryptoRandomUUID",
    "WAWebStreamModel",
    "WAWebUnifiedSession",
    "WAWebUserPrefsHasLoggedIn",
    "WamPathfinderWebFalcoEvent",
    "WamPathfinderWebUnsampledFalcoEvent",
    "err",
    "getErrorSafe",
    "isEmptyObject",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y = {
        TAP: { category: 1, eventName: 1 },
        DOUBLE_TAP: { category: 1, eventName: 3 },
        SCROLL: { category: 1, eventName: 2 },
        LONG_PRESS: { category: 1, eventName: 4 },
        SWIPE: { category: 1, eventName: 5 },
        SCREEN_CHANGED: { category: 2, eventName: 6 },
        BACKGROUND: { category: 4, eventName: 12 },
        FOREGROUND: { category: 4, eventName: 11 },
        KEYBOARD_SHOWN: { category: 3, eventName: 7 },
        KEYBOARD_CLOSED: { category: 3, eventName: 8 },
        BEGIN_EDITING: { category: 3, eventName: 9 },
        END_EDITING: { category: 3, eventName: 10 },
        OTHER_GESTURE: { category: 1, eventName: 24 },
        CONTENT_CHANGED: { category: 6, eventName: 14 },
        ALERT_SHOWN: { category: 5, eventName: 13 },
        ALERT_CLOSED: { category: 5, eventName: 25 },
        TOAST_PRESENTED: { category: 5, eventName: 18 },
        SHEET_PRESENTED: { category: 5, eventName: 26 },
        SHEET_DISMISSED: { category: 5, eventName: 27 },
        TOGGLE_STATE_CHANGED: { category: 5, eventName: 29 },
        SELECTION_MADE: { category: 5, eventName: 30 },
        CUSTOM_EVENT: { category: 6, eventName: 19 },
      },
      C = new Set([
        "TAP",
        "DOUBLE_TAP",
        "SCROLL",
        "LONG_PRESS",
        "SWIPE",
        "OTHER_GESTURE",
      ]),
      b = { 1: "UP", 2: "DOWN", 3: "LEFT", 4: "RIGHT" },
      v = 50,
      S = 25,
      R = 100;
    function L(t, n, r, a, i) {
      (t.length > 0 &&
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[Pathfinder]",
              " dropped reserved keys: ",
              " (reason=reserved_key)",
            ])),
          i,
          t.length,
        ),
        n.length > 0 &&
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[Pathfinder]",
                " Dropped metadata keys longer than ",
                " chars: ",
                " (reason=key_too_long)",
              ])),
            i,
            S,
            n.length,
          ),
        r.length > 0 &&
          o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[Pathfinder]",
                " truncated values >",
                " chars: ",
                " (reason=value_too_long)",
              ])),
            i,
            R,
            r.length,
          ),
        a.length > 0 &&
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[Pathfinder]",
                " dropped ",
                " keys over ",
                "-key cap (reason=key_cap)",
              ])),
            i,
            a.length,
            v,
          ));
    }
    function E(e, t, n) {
      if (e != null) {
        for (
          var a = {},
            i = Object.keys(e).sort(),
            l = [],
            s = [],
            u = [],
            c = 0,
            d = -1,
            m = 0;
          m < i.length;
          m++
        ) {
          var p = i[m];
          if (c >= v) {
            d = m;
            break;
          }
          if (p.length > S) {
            l.push(p);
            continue;
          }
          if (
            o("WAWebPathfinderReservedMetadataKeys").RESERVED_METADATA_KEYS.has(
              p,
            )
          ) {
            s.push(p);
            continue;
          }
          var _ = e[p];
          (_.length > R ? (u.push(p), (a[p] = _.slice(0, R))) : (a[p] = _),
            c++);
        }
        var f = d >= 0 ? i.slice(d) : [],
          g = t != null ? " [" + t + "]" : "";
        return (L(s, l, u, f, g), r("isEmptyObject")(a) ? void 0 : a);
      }
    }
    function k(e, t, n) {
      var o,
        a = (o = E(e, n)) != null ? o : {};
      for (var i of (l = t.pairs) != null ? l : []) {
        var l,
          s = i[0],
          u = i[1];
        a[s] = u;
      }
      return (
        t.triggering_testid != null &&
          t.triggering_testid !== "" &&
          (a.triggering_testid = t.triggering_testid),
        t.press_kind != null && (a.press_kind = t.press_kind),
        t.is_back === !0 && (a.is_back = "true"),
        t.is_empty != null && (a.is_empty = String(t.is_empty)),
        t.touch_list_item_index != null &&
          (a.touch_list_item_index = String(t.touch_list_item_index)),
        r("isEmptyObject")(a) ? void 0 : a
      );
    }
    function I(e, t) {
      var n = t.visibilityState;
      return (
        t.eventType === "BACKGROUND" &&
          n != null &&
          e.push(["visibility_state", n]),
        e
      );
    }
    var T = new Set(["secondary_click", "keyboard_menu", "long_hold"]);
    function D(e) {
      if (e.eventType !== "LONG_PRESS") return null;
      var t = e.pressKind;
      return t != null && T.has(t) ? t : "long_hold";
    }
    var x = new Set(["TAP", "DOUBLE_TAP", "LONG_PRESS"]);
    function $(e) {
      var t = e.listItemIndex;
      return t != null && Number.isInteger(t) && t >= 0 && x.has(e.eventType)
        ? t
        : null;
    }
    function P(e, t) {
      if (e.eventType !== "CUSTOM_EVENT") return t;
      if (Ze(e)) return null;
      var n = e.originalEventName;
      return n == null ? null : y[n].eventName;
    }
    var N = null;
    function M() {
      var e = self.crypto;
      return (
        N == null &&
          e != null &&
          (N = String(e.getRandomValues(new Uint32Array(1))[0])),
        N
      );
    }
    var w = null;
    function A() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e != null && e !== ""
        ? e
        : (w == null && (w = r("WAWebPonyfillsCryptoRandomUUID")()), w);
    }
    var F = new Map();
    function O(e, t) {
      var n = !1,
        r = void 0;
      return function () {
        return (n || ((n = !0), (r = B(e, t))), r);
      };
    }
    function B(e, t) {
      var n = o("WAWebMdSessionIdCache").getCachedMdSessionId();
      if (!(n == null || n === "")) {
        var r = F.get(e);
        if (
          !(
            (r == null ? void 0 : r.sessionId) === t &&
            (r == null ? void 0 : r.mdSessionId) === n
          )
        )
          return (F.set(e, { sessionId: t, mdSessionId: n }), n);
      }
    }
    var W = null;
    function q() {
      return (W == null && (W = r("qex")._("2703") === !0), W);
    }
    function U() {
      return o("WAWebUserPrefsHasLoggedIn").hasLoggedInLightweight();
    }
    function V() {
      return H() !== "disabled";
    }
    function H() {
      return r("justknobx")._("918")
        ? "disabled"
        : U()
          ? "paired"
          : q()
            ? "logged_out"
            : "disabled";
    }
    var G = new Set(["BEGIN_EDITING", "END_EDITING"]),
      z = 500,
      j = new Map(),
      K = new Set(),
      Q = new Set(),
      X = "";
    function Y(e, t) {
      return e + "\0" + t;
    }
    function J(e, t) {
      var n = j.get(e);
      return n != null && t - n < z;
    }
    var Z = !1,
      ee = 10,
      te = 0;
    function ne(e, t) {
      (ze(),
        (Z = !0),
        o("WAWebPathfinderHealthReporter").recordPathfinderHealthCounter(e, t));
    }
    function re() {
      if (Z) {
        if (((Z = !1), te >= ee)) {
          o("WAWebPathfinderHealthReporter").discardPathfinderHealthCounters();
          return;
        }
        o("WAWebPathfinderHealthReporter").drainPathfinderHealthCounters() &&
          te++;
      }
    }
    function oe() {
      (he++,
        ne(o("WAWebPathfinderHealthReporter").COUNTER_EDITING_DEDUP_DROPS, 1),
        he === 1 &&
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] Editing-event dedup active (window=",
                "ms), suppressing rapid duplicate BEGIN/END events",
              ])),
            String(z),
          ));
    }
    function ae(e) {
      var t,
        n = (t = e.targetTrackingId) != null ? t : X;
      if (e.eventType !== "BEGIN_EDITING") return ie(n, e);
      var r = Y(e.eventType, n);
      return J(r, e.timestampMs)
        ? (K.add(n), oe(), !1)
        : (j.set(r, e.timestampMs), Q.add(n), K.delete(n), !0);
    }
    function ie(e, t) {
      if (K.has(e)) return (K.delete(e), Q.delete(e), oe(), !1);
      var n = Y(t.eventType, e);
      return Q.has(e)
        ? (Q.delete(e), j.set(n, t.timestampMs), !0)
        : J(n, t.timestampMs)
          ? (oe(), !1)
          : (j.set(n, t.timestampMs), !0);
    }
    var le = 100,
      se = 5e4,
      ue = 1e5,
      ce = 1e4,
      de = 5e4,
      me = 864e5,
      pe = -1,
      _e = 0,
      fe = 0,
      ge = 0,
      he = 0,
      ye = !1,
      Ce = -1,
      be = ce,
      ve = de,
      Se = !1;
    function Re(e) {
      var t = e.max,
        n = e.min,
        r = e.value;
      return Math.max(n, Math.min(t, r));
    }
    function Le(e, t) {
      return !Number.isFinite(e) || e <= 0 ? t : e;
    }
    function Ee() {
      var e = r("justknobx")._("2845");
      return Re({ max: se, min: le, value: Le(e, ce) });
    }
    function ke() {
      be = Ee();
      var e = r("justknobx")._("2846");
      ((Se = e === pe), (ve = Re({ max: ue, min: le, value: Le(e, de) })));
    }
    function Ie() {
      var e = Math.floor(Date.now() / me);
      e !== Ce &&
        ((fe = 0), (_e = 0), (ge = 0), (he = 0), (ye = !1), (Ce = e), ke());
    }
    function Te() {
      (re(),
        (te = 0),
        (_e = 0),
        (qe = 0),
        j.clear(),
        K.clear(),
        Q.clear(),
        F.clear());
    }
    var De = 50,
      xe = new Array(De),
      $e = 0,
      Pe = r("justknobx")._("8639") ? new Array(De).fill(!1) : null;
    function Ne() {
      Pe != null &&
        o("WAWebStreamModel").Stream.mode ===
          o("WAWebStreamModel").StreamMode.QR &&
        Pe.fill(!1);
    }
    Pe != null && o("WAWebStreamModel").Stream.on("change:mode", Ne);
    var Me = Pe != null && r("justknobx")._("8728"),
      we = 0;
    function Ae() {
      (o("WAWebStreamModel").Stream.mode ===
        o("WAWebStreamModel").StreamMode.QR && we++,
        Fe());
    }
    function Fe() {
      o("WAWebPathfinderAccountToken").publishPathfinderCaptureAccountToken(
        We(o("WAWebStreamModel").Stream.mode) ? we : null,
      );
    }
    Me && (Fe(), o("WAWebStreamModel").Stream.on("change:mode", Ae));
    function Oe(e, t, n) {
      Pe != null &&
        (Pe[e] =
          n === "paired" &&
          We(o("WAWebStreamModel").Stream.mode) &&
          (!Me || Be(t)));
    }
    function Be(e) {
      return (
        e.accountTokenAtCapture === void 0 || e.accountTokenAtCapture === we
      );
    }
    function We(e) {
      return e === o("WAWebStreamModel").StreamMode.MAIN ||
        e === o("WAWebStreamModel").StreamMode.SYNCING ||
        e === o("WAWebStreamModel").StreamMode.OFFLINE ||
        e === o("WAWebStreamModel").StreamMode.CONFLICT ||
        e === o("WAWebStreamModel").StreamMode.TOS_BLOCK ||
        e === o("WAWebStreamModel").StreamMode.SMB_TOS_BLOCK
        ? !0
        : e === o("WAWebStreamModel").StreamMode.QR ||
            e === o("WAWebStreamModel").StreamMode.PROXYBLOCK
          ? !1
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    var qe = 0,
      Ue = 0,
      Ve = !1;
    function He() {
      Ve ||
        ((Ve = !0),
        o("WAWebCrashlog").registerPathfinderTraceCallback(function () {
          try {
            if (!V()) return null;
            var e = o(
              "WAWebPathfinderTraceEnvelope",
            ).buildPathfinderTraceEnvelope(ft());
            return e != null &&
              o("WAWebPathfinderTraceEnvelope").exceedsTraceByteBudget(e)
              ? (o("WALogger")
                  .ERROR(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "Pathfinder crash-log trace exceeds ",
                        "B, skipping trace attachment",
                      ])),
                    o("WAWebPathfinderTraceEnvelope").MAX_TRACE_BYTES,
                  )
                  .sendLogs("pathfinder-trace-crashlog-too-large"),
                null)
              : e;
          } catch (e) {
            return (
              o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "Pathfinder crash-log trace build failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("pathfinder-trace-crashlog-fail"),
              null
            );
          }
        }));
    }
    var Ge = !1;
    function ze() {
      Ge || ((Ge = !0), self.addEventListener("pagehide", re));
    }
    var je = null;
    function Ke(e) {
      je = e;
    }
    var Qe = "web.pathfinder.ring_buffer_overflow";
    function Xe() {
      try {
        r("WAWebODS").incr("web.pathfinder.event_cap_drop");
      } catch (e) {}
    }
    function Ye() {
      try {
        r("WAWebODS").incr("web.pathfinder.unresolvable_custom_event_drop");
      } catch (e) {}
    }
    function Je() {
      try {
        r("WAWebODS").incr("web.pathfinder.ring_buffer_overflow");
      } catch (e) {}
    }
    function Ze(e) {
      return (
        e.eventType === "CUSTOM_EVENT" &&
        (e.originalEventName == null ||
          e.originalEventName === "CUSTOM_EVENT" ||
          !Object.prototype.hasOwnProperty.call(y, e.originalEventName) ||
          o(
            "WAWebPathfinderAppReactionMetadata",
          ).FRAMEWORK_ONLY_EVENT_TYPES.has(e.originalEventName))
      );
    }
    function et() {
      (ne(
        o("WAWebPathfinderHealthReporter")
          .COUNTER_UNRESOLVABLE_CUSTOM_EVENT_DROPS,
        1,
      ),
        Ye(),
        ye ||
          (o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] dropped custom event without a semantic event name",
                ])),
            )
            .sendLogs("pathfinder-custom-event-unresolvable-name"),
          (ye = !0)));
    }
    function tt(e) {
      return Math.round(e - o("WATimeUtils").getClockSkew() * 1e3);
    }
    function nt(e) {
      var t =
        e.eventType === "SCREEN_CHANGED"
          ? [e.destinationName, e.screenName]
          : [e.screenName];
      return Array.from(
        new Set(
          t.flatMap(function (e) {
            return o(
              "WAWebPathfinderUnsamplingConfig",
            ).getUnsamplingRuleIdsForScreen(e);
          }),
        ),
      );
    }
    function rt(e) {
      return (
        C.has(e.eventType) &&
        (e.targetTrackingId == null || e.targetTrackingId === "") &&
        (e.targetType == null || e.targetType === "") &&
        r("justknobx")._("3611")
      );
    }
    function ot(e) {
      return (
        (e.targetTrackingId != null &&
          o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(
            e.targetTrackingId,
            G.has(e.eventType),
          )) ||
        (e.triggeringTestId != null &&
          o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(
            e.triggeringTestId,
          ))
      );
    }
    function at(e, t) {
      return t === "disabled" || (Ie(), Se) || ot(e)
        ? !1
        : _e >= be || fe >= ve
          ? (ge++,
            ne(o("WAWebPathfinderHealthReporter").COUNTER_CAP_DROPS, 1),
            ge === 1 &&
              o("WALogger").WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] Event cap reached (session=",
                    " daily=",
                    "), dropping subsequent events",
                  ])),
                String(_e),
                String(fe),
              ),
            Xe(),
            !1)
          : Ze(e)
            ? (et(), !1)
            : rt(e)
              ? (ut(),
                ne(
                  o("WAWebPathfinderHealthReporter")
                    .COUNTER_TARGETLESS_TOUCH_DROPS,
                  1,
                ),
                !1)
              : G.has(e.eventType) && !ae(e)
                ? !1
                : (ut(), !0);
    }
    function it(e) {
      var t = e.targetTrackingId,
        n = e.triggeringTestId,
        r =
          t != null
            ? o("WAWebPathfinderPIIFilter").maskPathfinderMessageIds(t)
            : t,
        a =
          n != null
            ? o("WAWebPathfinderPIIFilter").maskPathfinderMessageIds(n)
            : n;
      return r === t && a === n
        ? e
        : babelHelpers.extends({}, e, {
            targetTrackingId: r,
            triggeringTestId: a,
          });
    }
    function lt(e, t) {
      return;
      var n;
    }
    function st(e) {}
    function ut() {
      (_e++, fe++);
    }
    function ct(e) {
      return (Ie(), _e + e <= be && fe + e <= ve);
    }
    function dt(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u =
          e.eventType === "SCREEN_CHANGED" &&
          o("WAWebPathfinderBackIntent").consumeBackIntent(e.timestampMs) &&
          e.screenName !== o("WAWebPathfinderHeldBackScreen").UNNAMED_SCREEN;
      if (
        !o("WAWebPathfinderHeldBackPermit").takePermittedHeldBackRow(e) &&
        mt(e)
      )
        return !1;
      var c = H();
      if (!at(e, c)) return !1;
      var d = it(e),
        m = y[d.eventType],
        p = m != null ? P(d, m.eventName) : null;
      if (d.eventType === "CUSTOM_EVENT" && p == null) return (et(), !1);
      ne(o("WAWebPathfinderHealthReporter").COUNTER_CAPTURE_VOLUME, 1);
      var _ = [];
      if (
        (d.screenName != null && _.push("screen=" + d.screenName),
        d.targetTrackingId != null && _.push("target=" + d.targetTrackingId),
        d.destinationName != null && _.push("dest=" + d.destinationName),
        d.context != null && _.push("ctx=" + d.context),
        d.debounceCount != null &&
          d.debounceCount > 1 &&
          _.push("debounce=" + String(d.debounceCount)),
        d.gestureDirection != null)
      ) {
        var f;
        _.push(
          "direction=" +
            ((f = b[d.gestureDirection]) != null
              ? f
              : String(d.gestureDirection)),
        );
      }
      var g = D(d);
      if (
        (g != null && _.push("kind=" + g),
        lt(d.eventType, _),
        m != null && p != null)
      ) {
        var C,
          v,
          S,
          R,
          L,
          T,
          x,
          N = void 0,
          w = {
            event_category: m.category,
            event_name: p,
            client_timestamp_ms: String(tt(d.timestampMs)),
            unified_session_id:
              d.unifiedSessionId !== void 0
                ? (C = d.unifiedSessionId) != null
                  ? C
                  : ""
                : A(),
            process_id: M(),
            debounce_count:
              d.debounceCount != null ? String(d.debounceCount) : void 0,
            gesture_direction: (v = d.gestureDirection) != null ? v : void 0,
            screen_name: (S = d.screenName) != null ? S : void 0,
            destination_screen_name:
              (R = d.destinationName) != null ? R : void 0,
            target_testid: (L = d.targetTrackingId) != null ? L : void 0,
            target_element_type: (T = d.targetType) != null ? T : void 0,
            event_metadata: k(
              d.eventMetadata,
              {
                pairs: I(
                  o(
                    "WAWebPathfinderAppReactionMetadata",
                  ).toAppReactionEventMetadata(
                    d.eventType,
                    d.appReactionMetadata,
                  ),
                  d,
                ),
                triggering_testid: d.triggeringTestId,
                press_kind: g,
                is_back: u,
                is_empty: d.isInputEmpty,
                touch_list_item_index: $(d),
              },
              N,
            ),
            custom_metadata: E(d.customMetadata, N, !0),
            custom_event_type_id:
              d.customEventTypeId != null
                ? String(d.customEventTypeId)
                : void 0,
          },
          F = O("sampled", w.unified_session_id);
        r("WamPathfinderWebFalcoEvent").log(function () {
          return babelHelpers.extends({}, w, { md_session_id: F() });
        });
        var B =
          d.eventType === "SCREEN_CHANGED" &&
          (x = o(
            "WAWebPathfinderUnsamplingConfig",
          ).getUnsamplingRuleIdForScreen(d.destinationName)) != null
            ? x
            : o("WAWebPathfinderUnsamplingConfig").getUnsamplingRuleIdForScreen(
                d.screenName,
              );
        if (B != null) {
          var W = O("unsampled", w.unified_session_id);
          r("WamPathfinderWebUnsampledFalcoEvent").log(function () {
            return babelHelpers.extends({}, w, {
              md_session_id: W(),
              sampling_reason: "TRIGGER_SCREEN",
              session_flag_rule_id: B,
              session_flag_rule_ids: nt(d),
            });
          });
        }
      }
      He();
      var q = {
        eventType: d.eventType,
        timestampMs: d.timestampMs,
        trackingId: (t = d.targetTrackingId) != null ? t : void 0,
        screenName: (n = d.screenName) != null ? n : void 0,
        targetType: (a = d.targetType) != null ? a : void 0,
        destinationName: (i = d.destinationName) != null ? i : void 0,
        context: (l = d.context) != null ? l : void 0,
        debounceCount: (s = d.debounceCount) != null ? s : void 0,
      };
      if (
        (_.length > 0 && (q.extra = _.join(" ")),
        qe >= De &&
          (ne(
            o("WAWebPathfinderHealthReporter").COUNTER_RING_BUFFER_OVERFLOWS,
            1,
          ),
          Je()),
        qe++,
        Ue++,
        Oe($e, d, c),
        (xe[$e] = q),
        ($e = ($e + 1) % De),
        je != null)
      )
        try {
          je(d.eventType);
        } catch (e) {
          try {
            o("WALogger")
              .ERROR(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] emit observer threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("pathfinder-observer-error");
          } catch (e) {}
        }
      return !0;
    }
    function mt(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackEvent(e) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(
          e.screenName,
        ) != null
      );
    }
    function pt() {
      for (var e = [], t = 0; t < De; t++) {
        var n = ($e + t) % De,
          r = xe[n];
        r != null && e.push(r);
      }
      return e;
    }
    function _t() {
      var e = Pe;
      if (e == null) return null;
      for (var t = [], n = 0; n < De; n++) {
        var r = ($e + n) % De;
        xe[r] != null && t.push(e[r]);
      }
      return t;
    }
    function ft() {
      return {
        entries: pt(),
        headClipped: Ue > De,
        totalRecorded: Ue,
        pairedFlags: _t(),
      };
    }
    ((l.FALCO_MAP = y),
      (l.isPathfinderLoggingEnabled = V),
      (l.resetPathfinderSessionState = Te),
      (l.registerPathfinderEmitObserver = Ke),
      (l.PATHFINDER_RING_BUFFER_OVERFLOW_ODS_KEY = Qe),
      (l.hasPathfinderEventCapRoom = ct),
      (l.emitPathfinderEvent = dt),
      (l.getPathfinderLogSnapshot = pt),
      (l.getPathfinderLogSnapshotWithMeta = ft));
  },
  98,
);
