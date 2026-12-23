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
      y,
      C = {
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
      b = new Set([
        "TAP",
        "DOUBLE_TAP",
        "SCROLL",
        "LONG_PRESS",
        "SWIPE",
        "OTHER_GESTURE",
      ]),
      v = { 1: "UP", 2: "DOWN", 3: "LEFT", 4: "RIGHT" },
      S = 50,
      R = 25,
      L = 100;
    function E(t, n, r, a, i) {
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
            R,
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
            L,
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
            S,
          ));
    }
    function k(e, t, n) {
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
          if (c >= S) {
            d = m;
            break;
          }
          if (p.length > R) {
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
          (_.length > L ? (u.push(p), (a[p] = _.slice(0, L))) : (a[p] = _),
            c++);
        }
        var f = d >= 0 ? i.slice(d) : [],
          g = t != null ? " [" + t + "]" : "";
        return (E(s, l, u, f, g), r("isEmptyObject")(a) ? void 0 : a);
      }
    }
    function I(e, t, n) {
      var o,
        a = (o = k(e, n)) != null ? o : {};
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
        D(a, t),
        t.is_empty != null && (a.is_empty = String(t.is_empty)),
        t.touch_list_item_index != null &&
          (a.touch_list_item_index = String(t.touch_list_item_index)),
        r("isEmptyObject")(a) ? void 0 : a
      );
    }
    function T(e, t) {
      var n = t.visibilityState;
      return (
        t.eventType === "BACKGROUND" &&
          n != null &&
          e.push(["visibility_state", n]),
        e
      );
    }
    function D(e, t) {
      (t.is_back === !0 && (e.is_back = "true"),
        t.entry_source != null && (e.entry_source = t.entry_source));
    }
    var x = new Set(["secondary_click", "keyboard_menu", "long_hold"]);
    function $(e) {
      if (e.eventType !== "LONG_PRESS") return null;
      var t = e.pressKind;
      return t != null && x.has(t) ? t : "long_hold";
    }
    var P = new Set(["TAP", "DOUBLE_TAP", "LONG_PRESS"]);
    function N(e) {
      var t = e.listItemIndex;
      return t != null && Number.isInteger(t) && t >= 0 && P.has(e.eventType)
        ? t
        : null;
    }
    function M(e, t) {
      if (e.eventType !== "CUSTOM_EVENT") return t;
      if (nt(e)) return null;
      var n = e.originalEventName;
      return n == null ? null : C[n].eventName;
    }
    var w = null;
    function A() {
      var e = self.crypto;
      return (
        w == null &&
          e != null &&
          (w = String(e.getRandomValues(new Uint32Array(1))[0])),
        w
      );
    }
    var F = null;
    function O() {
      var e = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId();
      return e != null && e !== ""
        ? e
        : (F == null && (F = r("WAWebPonyfillsCryptoRandomUUID")()), F);
    }
    var B = new Map();
    function W(e, t) {
      var n = !1,
        r = void 0;
      return function () {
        return (n || ((n = !0), (r = q(e, t))), r);
      };
    }
    function q(e, t) {
      var n = o("WAWebMdSessionIdCache").getCachedMdSessionId();
      if (!(n == null || n === "")) {
        var r = B.get(e);
        if (
          !(
            (r == null ? void 0 : r.sessionId) === t &&
            (r == null ? void 0 : r.mdSessionId) === n
          )
        )
          return (B.set(e, { sessionId: t, mdSessionId: n }), n);
      }
    }
    var U = null;
    function V() {
      return (U == null && (U = r("qex")._("2703") === !0), U);
    }
    function H() {
      return o("WAWebUserPrefsHasLoggedIn").hasLoggedInLightweight();
    }
    function G() {
      return z() !== "disabled";
    }
    function z() {
      return r("justknobx")._("918")
        ? "disabled"
        : H()
          ? "paired"
          : V()
            ? "logged_out"
            : "disabled";
    }
    var j = new Set(["BEGIN_EDITING", "END_EDITING"]),
      K = 500,
      Q = new Map(),
      X = new Set(),
      Y = new Set(),
      J = "";
    function Z(e, t) {
      return e + "\0" + t;
    }
    function ee(e, t) {
      var n = Q.get(e);
      return n != null && t - n < K;
    }
    var te = !1,
      ne = 10,
      re = 0;
    function oe(e, t) {
      (Ke(),
        (te = !0),
        o("WAWebPathfinderHealthReporter").recordPathfinderHealthCounter(e, t));
    }
    function ae() {
      if (te) {
        if (((te = !1), re >= ne)) {
          o("WAWebPathfinderHealthReporter").discardPathfinderHealthCounters();
          return;
        }
        o("WAWebPathfinderHealthReporter").drainPathfinderHealthCounters() &&
          re++;
      }
    }
    function ie() {
      (Ce++,
        oe(o("WAWebPathfinderHealthReporter").COUNTER_EDITING_DEDUP_DROPS, 1),
        Ce === 1 &&
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] Editing-event dedup active (window=",
                "ms), suppressing rapid duplicate BEGIN/END events",
              ])),
            String(K),
          ));
    }
    function le(e) {
      var t,
        n = (t = e.targetTrackingId) != null ? t : J;
      if (e.eventType !== "BEGIN_EDITING") return se(n, e);
      var r = Z(e.eventType, n);
      return ee(r, e.timestampMs)
        ? (X.add(n), ie(), !1)
        : (Q.set(r, e.timestampMs), Y.add(n), X.delete(n), !0);
    }
    function se(e, t) {
      if (X.has(e)) return (X.delete(e), Y.delete(e), ie(), !1);
      var n = Z(t.eventType, e);
      return Y.has(e)
        ? (Y.delete(e), Q.set(n, t.timestampMs), !0)
        : ee(n, t.timestampMs)
          ? (ie(), !1)
          : (Q.set(n, t.timestampMs), !0);
    }
    var ue = 100,
      ce = 5e4,
      de = 1e5,
      me = 1e4,
      pe = 5e4,
      _e = 864e5,
      fe = -1,
      ge = 0,
      he = 0,
      ye = 0,
      Ce = 0,
      be = !1,
      ve = -1,
      Se = me,
      Re = pe,
      Le = !1;
    function Ee(e) {
      var t = e.max,
        n = e.min,
        r = e.value;
      return Math.max(n, Math.min(t, r));
    }
    function ke(e, t) {
      return !Number.isFinite(e) || e <= 0 ? t : e;
    }
    function Ie() {
      var e = r("justknobx")._("2845");
      return Ee({ max: ce, min: ue, value: ke(e, me) });
    }
    function Te() {
      Se = Ie();
      var e = r("justknobx")._("2846");
      ((Le = e === fe), (Re = Ee({ max: de, min: ue, value: ke(e, pe) })));
    }
    function De() {
      var e = Math.floor(Date.now() / _e);
      e !== ve &&
        ((he = 0), (ge = 0), (ye = 0), (Ce = 0), (be = !1), (ve = e), Te());
    }
    function xe() {
      (ae(),
        (re = 0),
        (ge = 0),
        (Ve = 0),
        Q.clear(),
        X.clear(),
        Y.clear(),
        B.clear());
    }
    var $e = 50,
      Pe = new Array($e),
      Ne = 0,
      Me = r("justknobx")._("8639") ? new Array($e).fill(!1) : null;
    function we() {
      Me != null &&
        o("WAWebStreamModel").Stream.mode ===
          o("WAWebStreamModel").StreamMode.QR &&
        (Me.fill(!1), Ye());
    }
    Me != null && o("WAWebStreamModel").Stream.on("change:mode", we);
    var Ae = Me != null && r("justknobx")._("8728"),
      Fe = 0;
    function Oe() {
      (o("WAWebStreamModel").Stream.mode ===
        o("WAWebStreamModel").StreamMode.QR && Fe++,
        Be());
    }
    function Be() {
      o("WAWebPathfinderAccountToken").publishPathfinderCaptureAccountToken(
        Ue(o("WAWebStreamModel").Stream.mode) ? Fe : null,
      );
    }
    Ae && (Be(), o("WAWebStreamModel").Stream.on("change:mode", Oe));
    function We(e, t, n) {
      Me != null &&
        (Me[e] =
          n === "paired" &&
          Ue(o("WAWebStreamModel").Stream.mode) &&
          (!Ae || qe(t)));
    }
    function qe(e) {
      return (
        e.accountTokenAtCapture === void 0 || e.accountTokenAtCapture === Fe
      );
    }
    function Ue(e) {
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
    var Ve = 0,
      He = 0,
      Ge = !1;
    function ze() {
      Ge ||
        ((Ge = !0),
        o("WAWebCrashlog").registerPathfinderTraceCallback(function () {
          try {
            if (!G()) return null;
            var e = o(
              "WAWebPathfinderTraceEnvelope",
            ).buildPathfinderTraceEnvelope(Ct());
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
    var je = !1;
    function Ke() {
      je || ((je = !0), self.addEventListener("pagehide", ae));
    }
    var Qe = null;
    function Xe(e) {
      Qe = e;
    }
    function Ye() {
      if (Qe != null)
        try {
          Qe(null);
        } catch (e) {
          try {
            o("WALogger")
              .ERROR(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] emit observer threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("pathfinder-observer-error");
          } catch (e) {}
        }
    }
    var Je = "web.pathfinder.ring_buffer_overflow";
    function Ze() {
      try {
        r("WAWebODS").incr("web.pathfinder.event_cap_drop");
      } catch (e) {}
    }
    function et() {
      try {
        r("WAWebODS").incr("web.pathfinder.unresolvable_custom_event_drop");
      } catch (e) {}
    }
    function tt() {
      try {
        r("WAWebODS").incr("web.pathfinder.ring_buffer_overflow");
      } catch (e) {}
    }
    function nt(e) {
      return (
        e.eventType === "CUSTOM_EVENT" &&
        (e.originalEventName == null ||
          e.originalEventName === "CUSTOM_EVENT" ||
          !Object.prototype.hasOwnProperty.call(C, e.originalEventName) ||
          o(
            "WAWebPathfinderAppReactionMetadata",
          ).FRAMEWORK_ONLY_EVENT_TYPES.has(e.originalEventName))
      );
    }
    function rt() {
      (oe(
        o("WAWebPathfinderHealthReporter")
          .COUNTER_UNRESOLVABLE_CUSTOM_EVENT_DROPS,
        1,
      ),
        et(),
        be ||
          (o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[pathfinder] dropped custom event without a semantic event name",
                ])),
            )
            .sendLogs("pathfinder-custom-event-unresolvable-name"),
          (be = !0)));
    }
    function ot(e, t) {
      return Math.round(e - at(t) * 1e3);
    }
    function at(e) {
      return o("WATimeUtils").hasClockSkew()
        ? o("WATimeUtils").getClockSkew()
        : (e === "paired" &&
            oe(o("WAWebPathfinderHealthReporter").COUNTER_DEVICE_CLOCK_ROWS, 1),
          0);
    }
    function it(e) {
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
    function lt(e) {
      return (
        b.has(e.eventType) &&
        (e.targetTrackingId == null || e.targetTrackingId === "") &&
        (e.targetType == null || e.targetType === "") &&
        r("justknobx")._("3611")
      );
    }
    function st(e) {
      return (
        (e.targetTrackingId != null &&
          o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(
            e.targetTrackingId,
            j.has(e.eventType),
          )) ||
        (e.triggeringTestId != null &&
          o("WAWebPathfinderPIIFilter").hasUnsafePathfinderTrackingId(
            e.triggeringTestId,
          ))
      );
    }
    function ut(e, t) {
      return t === "disabled" || (De(), Le) || st(e)
        ? !1
        : ge >= Se || he >= Re
          ? (ye++,
            oe(o("WAWebPathfinderHealthReporter").COUNTER_CAP_DROPS, 1),
            ye === 1 &&
              o("WALogger").WARN(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] Event cap reached (session=",
                    " daily=",
                    "), dropping subsequent events",
                  ])),
                String(ge),
                String(he),
              ),
            Ze(),
            !1)
          : nt(e)
            ? (rt(), !1)
            : lt(e)
              ? (pt(),
                oe(
                  o("WAWebPathfinderHealthReporter")
                    .COUNTER_TARGETLESS_TOUCH_DROPS,
                  1,
                ),
                !1)
              : j.has(e.eventType) && !le(e)
                ? !1
                : (pt(), !0);
    }
    function ct(e) {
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
    function dt(e, t) {
      return;
      var n;
    }
    function mt(e) {}
    function pt() {
      (ge++, he++);
    }
    function _t(e) {
      return (De(), ge + e <= Se && he + e <= Re);
    }
    function ft(e) {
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
        gt(e)
      )
        return !1;
      var c = z();
      if (!ut(e, c)) return !1;
      var d = ct(e),
        m = C[d.eventType],
        p = m != null ? M(d, m.eventName) : null;
      if (d.eventType === "CUSTOM_EVENT" && p == null) return (rt(), !1);
      oe(o("WAWebPathfinderHealthReporter").COUNTER_CAPTURE_VOLUME, 1);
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
            ((f = v[d.gestureDirection]) != null
              ? f
              : String(d.gestureDirection)),
        );
      }
      var g = $(d);
      if (
        (g != null && _.push("kind=" + g),
        dt(d.eventType, _),
        m != null && p != null)
      ) {
        var h,
          b,
          S,
          R,
          L,
          E,
          D,
          x = void 0,
          P = {
            event_category: m.category,
            event_name: p,
            client_timestamp_ms: String(ot(d.timestampMs, c)),
            unified_session_id:
              d.unifiedSessionId !== void 0
                ? (h = d.unifiedSessionId) != null
                  ? h
                  : ""
                : O(),
            process_id: A(),
            debounce_count:
              d.debounceCount != null ? String(d.debounceCount) : void 0,
            gesture_direction: (b = d.gestureDirection) != null ? b : void 0,
            screen_name: (S = d.screenName) != null ? S : void 0,
            destination_screen_name:
              (R = d.destinationName) != null ? R : void 0,
            target_testid: (L = d.targetTrackingId) != null ? L : void 0,
            target_element_type: (E = d.targetType) != null ? E : void 0,
            event_metadata: I(
              d.eventMetadata,
              {
                pairs: T(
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
                entry_source: d.entrySource,
                is_empty: d.isInputEmpty,
                touch_list_item_index: N(d),
              },
              x,
            ),
            custom_metadata: k(d.customMetadata, x, !0),
            custom_event_type_id:
              d.customEventTypeId != null
                ? String(d.customEventTypeId)
                : void 0,
          },
          w = W("sampled", P.unified_session_id);
        r("WamPathfinderWebFalcoEvent").log(function () {
          return babelHelpers.extends({}, P, { md_session_id: w() });
        });
        var F =
          d.eventType === "SCREEN_CHANGED" &&
          (D = o(
            "WAWebPathfinderUnsamplingConfig",
          ).getUnsamplingRuleIdForScreen(d.destinationName)) != null
            ? D
            : o("WAWebPathfinderUnsamplingConfig").getUnsamplingRuleIdForScreen(
                d.screenName,
              );
        if (F != null) {
          var B = W("unsampled", P.unified_session_id);
          r("WamPathfinderWebUnsampledFalcoEvent").log(function () {
            return babelHelpers.extends({}, P, {
              md_session_id: B(),
              sampling_reason: "TRIGGER_SCREEN",
              session_flag_rule_id: F,
              session_flag_rule_ids: it(d),
            });
          });
        }
      }
      ze();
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
        Ve >= $e &&
          (oe(
            o("WAWebPathfinderHealthReporter").COUNTER_RING_BUFFER_OVERFLOWS,
            1,
          ),
          tt()),
        Ve++,
        He++,
        We(Ne, d, c),
        (Pe[Ne] = q),
        (Ne = (Ne + 1) % $e),
        Qe != null)
      )
        try {
          Qe(d.eventType);
        } catch (e) {
          try {
            o("WALogger")
              .ERROR(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "[pathfinder] emit observer threw",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("pathfinder-observer-error");
          } catch (e) {}
        }
      return !0;
    }
    function gt(e) {
      return (
        o("WAWebPathfinderHeldBackSurface").isHeldBackEvent(e) ||
        o("WAWebPathfinderHeldBackScreen").claimedLeavingVerdict(
          e.screenName,
        ) != null
      );
    }
    function ht() {
      for (var e = [], t = 0; t < $e; t++) {
        var n = (Ne + t) % $e,
          r = Pe[n];
        r != null && e.push(r);
      }
      return e;
    }
    function yt() {
      var e = Me,
        t = [];
      if (e == null) return t;
      for (var n = 0; n < $e; n++) {
        var r = (Ne + n) % $e,
          o = Pe[r];
        o != null && e[r] === !0 && t.push(o);
      }
      return t;
    }
    function Ct() {
      return { entries: yt(), headClipped: He > $e, totalRecorded: He };
    }
    ((l.FALCO_MAP = C),
      (l.isPathfinderLoggingEnabled = G),
      (l.resetPathfinderSessionState = xe),
      (l.registerPathfinderEmitObserver = Xe),
      (l.PATHFINDER_RING_BUFFER_OVERFLOW_ODS_KEY = Je),
      (l.hasPathfinderEventCapRoom = _t),
      (l.emitPathfinderEvent = ft),
      (l.getPathfinderLogSnapshot = ht),
      (l.getPathfinderLogSnapshotWithMeta = Ct));
  },
  98,
);
