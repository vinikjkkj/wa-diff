__d(
  "AdsPerfInteractionSLITimeoutReclassification",
  ["QPLEvent", "QuickPerformanceLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "hidden_hero_complete",
      c = "navigation_before_vc",
      d = "sli_route_exit",
      m = "sli_reclassified_from",
      p = /error|fail/i,
      _ = /ThrowOnFieldError/g,
      f = "cacheHit_";
    function g(e) {
      return p.test(e.replace(_, ""));
    }
    function h(e, t) {
      return (t == null ? void 0 : t.exec(e)) == null && g(e);
    }
    function y(e, t) {
      return e.startsWith(f) ||
        !g(e) ||
        t == null ||
        t === !1 ||
        t === 0 ||
        t === ""
        ? !1
        : !Array.isArray(t) || t.length > 0;
    }
    function C(e) {
      return e == null
        ? !1
        : Object.keys(e).some(function (t) {
            return y(t, e[t]);
          });
    }
    function b(e, t) {
      if (e.wasOffline) return !0;
      var n = e.annotations;
      if (
        C(n.string) ||
        C(n.int) ||
        C(n.double) ||
        C(n.bool) ||
        C(n.string_array) ||
        C(n.int_array) ||
        C(n.double_array) ||
        C(n.bool_array)
      )
        return !0;
      var r = function (n) {
        return h(n, t);
      };
      return (
        Object.keys(e.markerPoints).some(r) || Object.keys(e.subSpans).some(r)
      );
    }
    function v(e, t) {
      var n = e.annotations,
        r = n.int,
        o = n.string;
      return (
        (o == null ? void 0 : o.cancelType) === "timeout" &&
        (r == null ? void 0 : r.endedByHeroComplete) === 1 &&
        (r == null ? void 0 : r.hidden) === 1 &&
        e.markerPoints.vc95 != null &&
        !b(e, t)
      );
    }
    function S(e, t) {
      var n,
        r = e.markerPoints[d],
        o = e.markerPoints.vc95;
      return (
        ((n = e.annotations.string) == null ? void 0 : n.cancelType) ===
          "timeout" &&
        r != null &&
        (o == null || r.timestamp < o.timestamp) &&
        !b(e, t)
      );
    }
    var R = ["hidden_hero_complete", "route_exit_before_vc"];
    function L(e, t) {
      return e == null ? !1 : typeof e == "string" ? e === t : e.includes(t);
    }
    function E(e, t, n) {
      return t === "hidden_hero_complete"
        ? v(e, n)
          ? u
          : null
        : t === "route_exit_before_vc"
          ? S(e, n)
            ? c
            : null
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            })();
    }
    function k(e, t, n) {
      for (var r of R)
        if (L(t, r)) {
          var o = E(e, r, n);
          if (o != null) return o;
        }
      return null;
    }
    function I(t, n) {
      var a = t.getQPLEventMarkerId(),
        i = t.getInstanceKey(),
        l = function (t, n) {
          return n === i && (s || (s = o("QPLEvent"))).getMarkerId(t) === a;
        },
        u = !1,
        c = null,
        d = function () {
          var e;
          ((e = c) == null || e.dispose(), (c = null));
        };
      return (
        (c = (e || (e = r("QuickPerformanceLogger"))).addListener({
          onMarkerPoint: function (t, r, o) {
            l(t, r) && h(o, n) && (u = !0);
          },
          onAnnotation: function (t, n, r, o) {
            l(t, n) && y(r, o) && (u = !0);
          },
          onMarkerEnd: function (t, n, r) {
            l(n, r) && d();
          },
          onMarkerDrop: function (t, n) {
            l(t, n) && d();
          },
        })),
        {
          hasError: function () {
            return u;
          },
          stop: d,
        }
      );
    }
    function T(e, t) {
      var n = e.getConfigAndDependencies().cfg.qplPointFilterRegex,
        r = I(e, n);
      e.onBeforeLog(function (o) {
        if ((r.stop(), !r.hasError())) {
          var a = k(o, t, n);
          a != null &&
            (e.addAnnotation(m, "timeout"), e.addAnnotation("cancelType", a));
        }
      });
    }
    ((l.HIDDEN_HERO_COMPLETE_CANCEL_TYPE = u),
      (l.ROUTE_EXIT_BEFORE_VC_CANCEL_TYPE = c),
      (l.ROUTE_EXIT_POINT = d),
      (l.RECLASSIFIED_FROM_ANNOTATION = m),
      (l.hasErrorSignal = b),
      (l.isHiddenHeroCompleteTimeout = v),
      (l.isRouteExitBeforeVCTimeout = S),
      (l.hasSLITimeoutReclassification = L),
      (l.attachSLITimeoutReclassification = T));
  },
  98,
);
