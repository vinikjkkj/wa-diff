__d(
  "WAWebPathfinderHealthReporter",
  [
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
      g = [s, u, c, d, m, p, _, f],
      h = [s, p, _],
      y = C();
    function C() {
      var e = {};
      for (var t of g) e[t] = 0;
      return e;
    }
    function b(e, t) {
      y[e] == null || !Number.isFinite(t) || t < 0 || (y[e] += t);
    }
    function v() {
      var e = [],
        t = !1;
      for (var n of g) {
        var r = y[n];
        (r !== 0 && h.includes(n) && (t = !0), e.push(n + ": " + String(r)));
      }
      if (!t) return (L(), !1);
      var o = e.join(", ");
      return (L(), S(o), !0);
    }
    function S(t) {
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
    function R() {
      L();
    }
    function L() {
      for (var e of g) y[e] = 0;
    }
    ((l.COUNTER_CAP_DROPS = s),
      (l.COUNTER_EDITING_DEDUP_DROPS = u),
      (l.COUNTER_CAPTURE_VOLUME = c),
      (l.COUNTER_RING_BUFFER_OVERFLOWS = d),
      (l.COUNTER_TARGETLESS_TOUCH_DROPS = m),
      (l.COUNTER_UNRESOLVABLE_CUSTOM_EVENT_DROPS = p),
      (l.COUNTER_EDIT_CONTAINMENT_UNRESOLVED = _),
      (l.COUNTER_EDIT_CONTAINMENT_SKIPPED = f),
      (l.recordPathfinderHealthCounter = b),
      (l.drainPathfinderHealthCounters = v),
      (l.discardPathfinderHealthCounters = R));
  },
  98,
);
