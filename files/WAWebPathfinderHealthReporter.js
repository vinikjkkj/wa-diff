__d(
  "WAWebPathfinderHealthReporter",
  [
    "InsecureRandom",
    "WALogger",
    "WAWebPathfinderFrameworkHealthWamEvent",
    "WAWebWamEnumPathfinderHealthEventType",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "cap_drops",
      u = "editing_dedup_drops",
      c = "capture_volume",
      d = "ring_buffer_overflows",
      m = "targetless_touch_drops",
      p = "unresolvable_custom_event_drops",
      _ = "edit_containment_unresolved",
      f = "edit_containment_skipped",
      g = "device_clock_rows",
      h = [s, u, c, d, m, p, _, f, g],
      y = [s, p, _],
      C = 1e3,
      b = S(),
      v = null;
    function S() {
      var e = {};
      for (var t of h) e[t] = 0;
      return e;
    }
    function R(e, t) {
      b[e] == null || !Number.isFinite(t) || t < 0 || (b[e] += t);
    }
    function L() {
      var e = D();
      if (!E() && !e) return (N(), !1);
      var t = I();
      return (N(), $(t), !0);
    }
    function E() {
      return y.some(k);
    }
    function k(e) {
      return b[e] !== 0;
    }
    function I() {
      var e = h.map(T);
      return (
        e.push("device_clock_weight: " + String(v != null ? v : 0)),
        e.join(", ")
      );
    }
    function T(e) {
      return e + ": " + String(b[e]);
    }
    function D() {
      return b[g] === 0 || v != null ? !1 : ((v = x()), v !== 0);
    }
    function x() {
      return r("InsecureRandom").random() * C < 1 ? C : 0;
    }
    function $(t) {
      try {
        new (o(
          "WAWebPathfinderFrameworkHealthWamEvent",
        ).PathfinderFrameworkHealthWamEvent)({
          pathfinderHealthEventType: o("WAWebWamEnumPathfinderHealthEventType")
            .PATHFINDER_HEALTH_EVENT_TYPE.WEB_SESSION_FOOTPRINT,
          pathfinderHealthEventData: t,
        }).commit();
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[pathfinder] framework-health drain failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("pathfinder-framework-health-drain-failed");
      }
    }
    function P() {
      N();
    }
    function N() {
      for (var e of h) b[e] = 0;
    }
    ((l.COUNTER_CAP_DROPS = s),
      (l.COUNTER_EDITING_DEDUP_DROPS = u),
      (l.COUNTER_CAPTURE_VOLUME = c),
      (l.COUNTER_RING_BUFFER_OVERFLOWS = d),
      (l.COUNTER_TARGETLESS_TOUCH_DROPS = m),
      (l.COUNTER_UNRESOLVABLE_CUSTOM_EVENT_DROPS = p),
      (l.COUNTER_EDIT_CONTAINMENT_UNRESOLVED = _),
      (l.COUNTER_EDIT_CONTAINMENT_SKIPPED = f),
      (l.COUNTER_DEVICE_CLOCK_ROWS = g),
      (l.recordPathfinderHealthCounter = R),
      (l.drainPathfinderHealthCounters = L),
      (l.discardPathfinderHealthCounters = P));
  },
  98,
);
