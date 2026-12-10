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
      for (var i of (l = t.appReaction) != null ? l : []) {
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
    var I = new Set(["secondary_click", "keyboard_menu", "long_hold"]);
    function T(e) {
      if (e.eventType !== "LONG_PRESS") return null;
      var t = e.pressKind;
      return t != null && I.has(t) ? t : "long_hold";
    }
    var D = new Set(["TAP", "DOUBLE_TAP", "LONG_PRESS"]);
    function x(e) {
      var t = e.listItemIndex;
      return t != null && Number.isInteger(t) && t >= 0 && D.has(e.eventType)
        ? t
        : null;
    }
    function $(e, t) {
      if (e.eventType !== "CUSTOM_EVENT") return t;
      if (Je(e)) return null;
      var n = e.originalEventName;
      return n == null ? null : y[n].eventName;
    }
    var P = null;
    function N() {
      var e = self.crypto;
      return (
        P == null &&
          e != null &&
          (P = String(e.getRandomValues(new Uint32Array(1))[0])),
        P
      );
    }
    var M = null;
    function w() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e != null && e !== ""
        ? e
        : (M == null && (M = r("WAWebPonyfillsCryptoRandomUUID")()), M);
    }
    var A = new Map();
    function F(e, t) {
      var n = !1,
        r = void 0;
      return function () {
        return (n || ((n = !0), (r = O(e, t))), r);
      };
    }
    function O(e, t) {
      var n = o("WAWebMdSessionIdCache").getCachedMdSessionId();
      if (!(n == null || n === "")) {
        var r = A.get(e);
        if (
          !(
            (r == null ? void 0 : r.sessionId) === t &&
            (r == null ? void 0 : r.mdSessionId) === n
          )
        )
          return (A.set(e, { sessionId: t, mdSessionId: n }), n);
      }
    }
    var B = null;
    function W() {
      return (B == null && (B = r("qex")._("2703") === !0), B);
    }
    function q() {
      return o("WAWebUserPrefsHasLoggedIn").hasLoggedInLightweight();
    }
    function U() {
      return V() !== "disabled";
    }
    function V() {
      return r("justknobx")._("918")
        ? "disabled"
        : q()
          ? "paired"
          : W()
            ? "logged_out"
            : "disabled";
    }
    var H = new Set(["BEGIN_EDITING", "END_EDITING"]),
      G = 500,
      z = new Map(),
      j = new Set(),
      K = new Set(),
      Q = "";
    function X(e, t) {
      return e + "\0" + t;
    }
    function Y(e, t) {
      var n = z.get(e);
      return n != null && t - n < G;
    }
    var J = !1,
      Z = 10,
      ee = 0;
    function te(e, t) {
      (Ge(),
        (J = !0),
        o("WAWebPathfinderHealthReporter").recordPathfinderHealthCounter(e, t));
    }
    function ne() {
      if (J) {
        if (((J = !1), ee >= Z)) {
          o("WAWebPathfinderHealthReporter").discardPathfinderHealthCounters();
          return;
        }
        o("WAWebPathfinderHealthReporter").drainPathfinderHealthCounters() &&
          ee++;
      }
    }
    function re() {
      (ge++,
        te(o("WAWebPathfinderHealthReporter").COUNTER_EDITING_DEDUP_DROPS, 1),
        ge === 1 &&
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] Editing-event dedup active (window=",
                "ms), suppressing rapid duplicate BEGIN/END events",
              ])),
            String(G),
          ));
    }
    function oe(e) {
      var t,
        n = (t = e.targetTrackingId) != null ? t : Q;
      if (e.eventType !== "BEGIN_EDITING") return ae(n, e);
      var r = X(e.eventType, n);
      return Y(r, e.timestampMs)
        ? (j.add(n), re(), !1)
        : (z.set(r, e.timestampMs), K.add(n), j.delete(n), !0);
    }
    function ae(e, t) {
      if (j.has(e)) return (j.delete(e), K.delete(e), re(), !1);
      var n = X(t.eventType, e);
      return K.has(e)
        ? (K.delete(e), z.set(n, t.timestampMs), !0)
        : Y(n, t.timestampMs)
          ? (re(), !1)
          : (z.set(n, t.timestampMs), !0);
    }
    var ie = 100,
      le = 5e4,
      se = 1e5,
      ue = 1e4,
      ce = 5e4,
      de = 864e5,
      me = -1,
      pe = 0,
      _e = 0,
      fe = 0,
      ge = 0,
      he = !1,
      ye = -1,
      Ce = ue,
      be = ce,
      ve = !1;
    function Se(e) {
      var t = e.max,
        n = e.min,
        r = e.value;
      return Math.max(n, Math.min(t, r));
    }
    function Re(e, t) {
      return !Number.isFinite(e) || e <= 0 ? t : e;
    }
    function Le() {
      var e = r("justknobx")._("2845");
      return Se({ max: le, min: ie, value: Re(e, ue) });
    }
    function Ee() {
      Ce = Le();
      var e = r("justknobx")._("2846");
      ((ve = e === me), (be = Se({ max: se, min: ie, value: Re(e, ce) })));
    }
    function ke() {
      var e = Math.floor(Date.now() / de);
      e !== ye &&
        ((_e = 0), (pe = 0), (fe = 0), (ge = 0), (he = !1), (ye = e), Ee());
    }
    function Ie() {
      (ne(),
        (ee = 0),
        (pe = 0),
        (We = 0),
        z.clear(),
        j.clear(),
        K.clear(),
        A.clear());
    }
    var Te = 50,
      De = new Array(Te),
      xe = 0,
      $e = r("justknobx")._("8639") ? new Array(Te).fill(!1) : null;
    function Pe() {
      $e != null &&
        o("WAWebStreamModel").Stream.mode ===
          o("WAWebStreamModel").StreamMode.QR &&
        $e.fill(!1);
    }
    $e != null && o("WAWebStreamModel").Stream.on("change:mode", Pe);
    var Ne = $e != null && r("justknobx")._("8728"),
      Me = 0;
    function we() {
      (o("WAWebStreamModel").Stream.mode ===
        o("WAWebStreamModel").StreamMode.QR && Me++,
        Ae());
    }
    function Ae() {
      o("WAWebPathfinderAccountToken").publishPathfinderCaptureAccountToken(
        Be(o("WAWebStreamModel").Stream.mode) ? Me : null,
      );
    }
    Ne && (Ae(), o("WAWebStreamModel").Stream.on("change:mode", we));
    function Fe(e, t, n) {
      $e != null &&
        ($e[e] =
          n === "paired" &&
          Be(o("WAWebStreamModel").Stream.mode) &&
          (!Ne || Oe(t)));
    }
    function Oe(e) {
      return (
        e.accountTokenAtCapture === void 0 || e.accountTokenAtCapture === Me
      );
    }
    function Be(e) {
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
    var We = 0,
      qe = 0,
      Ue = !1;
    function Ve() {
      Ue ||
        ((Ue = !0),
        o("WAWebCrashlog").registerPathfinderTraceCallback(function () {
          try {
            if (!U()) return null;
            var e = o(
              "WAWebPathfinderTraceEnvelope",
            ).buildPathfinderTraceEnvelope(_t());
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
    var He = !1;
    function Ge() {
      He || ((He = !0), self.addEventListener("pagehide", ne));
    }
    var ze = null;
    function je(e) {
      ze = e;
    }
    var Ke = "web.pathfinder.ring_buffer_overflow";
    function Qe() {
      try {
        r("WAWebODS").incr("web.pathfinder.event_cap_drop");
      } catch (e) {}
    }
    function Xe() {
      try {
        r("WAWebODS").incr("web.pathfinder.unresolvable_custom_event_drop");
      } catch (e) {}
    }
    function Ye() {
      try {
        r("WAWebODS").incr("web.pathfinder.ring_buffer_overflow");
      } catch (e) {}
    }
    function Je(e) {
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
    function Ze() {
      (te(
        o("WAWebPathfinderHealthReporter")
          .COUNTER_UNRESOLVABLE_CUSTOM_EVENT_DROPS,
        1,
      ),
        Xe(),
        he ||
          (o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] dropped custom event without a semantic event name",
                ])),
            )
            .sendLogs("pathfinder-custom-event-unresolvable-name"),
          (he = !0)));
    }
    function et(e) {
      return Math.round(e - o("WATimeUtils").getClockSkew() * 1e3);
    }
    function tt(e) {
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
    function nt(e) {
      return (
        C.has(e.eventType) &&
        (e.targetTrackingId == null || e.targetTrackingId === "") &&
        (e.targetType == null || e.targetType === "") &&
        r("justknobx")._("3611")
      );
    }
    function rt(e) {
      return (
        (e.targetTrackingId != null &&
          o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(
            e.targetTrackingId,
            H.has(e.eventType),
          )) ||
        (e.triggeringTestId != null &&
          o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(
            e.triggeringTestId,
          ))
      );
    }
    function ot(e, t) {
      return t === "disabled" || (ke(), ve) || rt(e)
        ? !1
        : pe >= Ce || _e >= be
          ? (fe++,
            te(o("WAWebPathfinderHealthReporter").COUNTER_CAP_DROPS, 1),
            fe === 1 &&
              o("WALogger").WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] Event cap reached (session=",
                    " daily=",
                    "), dropping subsequent events",
                  ])),
                String(pe),
                String(_e),
              ),
            Qe(),
            !1)
          : Je(e)
            ? (Ze(), !1)
            : nt(e)
              ? (st(),
                te(
                  o("WAWebPathfinderHealthReporter")
                    .COUNTER_TARGETLESS_TOUCH_DROPS,
                  1,
                ),
                !1)
              : H.has(e.eventType) && !oe(e)
                ? !1
                : (st(), !0);
    }
    function at(e) {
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
    function it(e, t) {
      return;
      var n;
    }
    function lt(e) {}
    function st() {
      (pe++, _e++);
    }
    function ut(e) {
      return (ke(), pe + e <= Ce && _e + e <= be);
    }
    function ct(e) {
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
        dt(e)
      )
        return !1;
      var c = V();
      if (!ot(e, c)) return !1;
      var d = at(e),
        m = y[d.eventType],
        p = m != null ? $(d, m.eventName) : null;
      if (d.eventType === "CUSTOM_EVENT" && p == null) return (Ze(), !1);
      te(o("WAWebPathfinderHealthReporter").COUNTER_CAPTURE_VOLUME, 1);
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
      var g = T(d);
      if (
        (g != null && _.push("kind=" + g),
        it(d.eventType, _),
        m != null && p != null)
      ) {
        var C,
          v,
          S,
          R,
          L,
          I,
          D,
          P = void 0,
          M = {
            event_category: m.category,
            event_name: p,
            client_timestamp_ms: String(et(d.timestampMs)),
            unified_session_id:
              d.unifiedSessionId !== void 0
                ? (C = d.unifiedSessionId) != null
                  ? C
                  : ""
                : w(),
            process_id: N(),
            debounce_count:
              d.debounceCount != null ? String(d.debounceCount) : void 0,
            gesture_direction: (v = d.gestureDirection) != null ? v : void 0,
            screen_name: (S = d.screenName) != null ? S : void 0,
            destination_screen_name:
              (R = d.destinationName) != null ? R : void 0,
            target_testid: (L = d.targetTrackingId) != null ? L : void 0,
            target_element_type: (I = d.targetType) != null ? I : void 0,
            event_metadata: k(
              d.eventMetadata,
              {
                appReaction: o(
                  "WAWebPathfinderAppReactionMetadata",
                ).toAppReactionEventMetadata(
                  d.eventType,
                  d.appReactionMetadata,
                ),
                triggering_testid: d.triggeringTestId,
                press_kind: g,
                is_back: u,
                is_empty: d.isInputEmpty,
                touch_list_item_index: x(d),
              },
              P,
            ),
            custom_metadata: E(d.customMetadata, P, !0),
            custom_event_type_id:
              d.customEventTypeId != null
                ? String(d.customEventTypeId)
                : void 0,
          },
          A = F("sampled", M.unified_session_id);
        r("WamPathfinderWebFalcoEvent").log(function () {
          return babelHelpers.extends({}, M, { md_session_id: A() });
        });
        var O =
          d.eventType === "SCREEN_CHANGED" &&
          (D = o(
            "WAWebPathfinderUnsamplingConfig",
          ).getUnsamplingRuleIdForScreen(d.destinationName)) != null
            ? D
            : o("WAWebPathfinderUnsamplingConfig").getUnsamplingRuleIdForScreen(
                d.screenName,
              );
        if (O != null) {
          var B = F("unsampled", M.unified_session_id);
          r("WamPathfinderWebUnsampledFalcoEvent").log(function () {
            return babelHelpers.extends({}, M, {
              md_session_id: B(),
              sampling_reason: "TRIGGER_SCREEN",
              session_flag_rule_id: O,
              session_flag_rule_ids: tt(d),
            });
          });
        }
      }
      Ve();
      var W = {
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
        (_.length > 0 && (W.extra = _.join(" ")),
        We >= Te &&
          (te(
            o("WAWebPathfinderHealthReporter").COUNTER_RING_BUFFER_OVERFLOWS,
            1,
          ),
          Ye()),
        We++,
        qe++,
        Fe(xe, d, c),
        (De[xe] = W),
        (xe = (xe + 1) % Te),
        ze != null)
      )
        try {
          ze(d.eventType);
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
    function dt(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackEvent(e) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(
          e.screenName,
        ) != null
      );
    }
    function mt() {
      for (var e = [], t = 0; t < Te; t++) {
        var n = (xe + t) % Te,
          r = De[n];
        r != null && e.push(r);
      }
      return e;
    }
    function pt() {
      var e = $e;
      if (e == null) return null;
      for (var t = [], n = 0; n < Te; n++) {
        var r = (xe + n) % Te;
        De[r] != null && t.push(e[r]);
      }
      return t;
    }
    function _t() {
      return {
        entries: mt(),
        headClipped: qe > Te,
        totalRecorded: qe,
        pairedFlags: pt(),
      };
    }
    ((l.FALCO_MAP = y),
      (l.isPathfinderLoggingEnabled = U),
      (l.resetPathfinderSessionState = Ie),
      (l.registerPathfinderEmitObserver = je),
      (l.PATHFINDER_RING_BUFFER_OVERFLOW_ODS_KEY = Ke),
      (l.hasPathfinderEventCapRoom = ut),
      (l.emitPathfinderEvent = ct),
      (l.getPathfinderLogSnapshot = mt),
      (l.getPathfinderLogSnapshotWithMeta = _t));
  },
  98,
);
