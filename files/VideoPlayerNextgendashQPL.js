__d(
  "VideoPlayerNextgendashQPL",
  ["emptyFunction", "nextgendasherr"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      return e == null
        ? {}
        : {
            string: {
              error: o(
                "nextgendasherr",
              ).reduceCardinalityOfNextgendashErrorName(e.name),
              errorMessageFormat: e.messageFormat,
            },
            string_array: { errorMessageParams: e.messageParams },
          };
    }
    var u = [
      "bool",
      "bool_array",
      "double",
      "double_array",
      "int",
      "int_array",
      "string",
      "string_array",
    ];
    function c(e, t) {
      return e == null ? t : t == null ? e : babelHelpers.extends({}, e, t);
    }
    function d() {
      for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
        t[n] = arguments[n];
      var r = t.filter(Boolean);
      if (r.length !== 0) {
        for (var o = {}, a = 0; a < r.length; ++a) {
          var i = r[a];
          if (i != null)
            for (var l = 0; l < u.length; ++l) {
              var s = u[l];
              e: {
                if (s === "bool") {
                  var d = c(o.bool, i.bool);
                  d != null && (o.bool = d);
                  break e;
                }
                if (s === "bool_array") {
                  var m = c(o.bool_array, i.bool_array);
                  m != null && (o.bool_array = m);
                  break e;
                }
                if (s === "double") {
                  var p = c(o.double, i.double);
                  p != null && (o.double = p);
                  break e;
                }
                if (s === "double_array") {
                  var _ = c(o.double_array, i.double_array);
                  _ != null && (o.double_array = _);
                  break e;
                }
                if (s === "int") {
                  var f = c(o.int, i.int);
                  f != null && (o.int = f);
                  break e;
                }
                if (s === "int_array") {
                  var g = c(o.int_array, i.int_array);
                  g != null && (o.int_array = g);
                  break e;
                }
                if (s === "string") {
                  var h = c(o.string, i.string);
                  h != null && (o.string = h);
                  break e;
                }
                if (s === "string_array") {
                  var y = c(o.string_array, i.string_array);
                  y != null && (o.string_array = y);
                  break e;
                }
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    s,
                );
              }
            }
        }
        return o;
      }
    }
    var m = 0;
    function p(e, t) {
      return e + "." + (t != null ? t : "");
    }
    function _(e) {
      var t = e.loggingState.metadata.nextgendashInstanceIndex;
      t == null &&
        (++m,
        (t = Number.MAX_SAFE_INTEGER - m),
        e.logging.log(e, {
          error: o("nextgendasherr").nextgendasherr(
            e,
            "VideoPlayerNextgendashQPLStartPlayingWithFallbackInstanceKey",
            "START_PLAYING QPL API created with fallback instance key (%s).",
            t,
          ),
          type: "generic_error_as_warning",
        }));
      var n = h(e, "START_PLAYING", t);
      return n;
    }
    var f = new Map(),
      g = {
        endWithAbort: (e = r("emptyFunction")),
        endWithError: e,
        endWithSuccess: e,
        point: e,
        start: e,
        subspan: e.thatReturns(e),
      };
    function h(e, t, n) {
      var a = p(t, n),
        i = f.get(a);
      if (i != null) return i;
      var l = !1,
        u = !1,
        c = new Map(),
        m = new Set();
      function _(t) {
        return t != null ? t : C(e);
      }
      function h(r) {
        l ||
          u ||
          ((l = !0),
          e.logging.log(e, {
            qplCall: {
              event: t,
              instanceKey: n,
              method: "markerStart",
              timestamp: _(r),
            },
            type: "qpl_call",
          }),
          e.config.isInWorkerType == null &&
            e.logging.log(e, {
              qplCall: {
                annotations: {
                  int: {
                    clientRev: e.loggingState.metadata.clientRev,
                    cometEnv: e.loggingState.metadata.cometEnv,
                    dev: void 0,
                    nextgendashInstanceIndex:
                      e.loggingState.metadata.nextgendashInstanceIndex,
                  },
                  string: {
                    playerInstanceKey:
                      e.loggingState.metadata.playerInstanceKey,
                    playerSubOrigin: e.loggingState.metadata.playerSubOrigin,
                    videoFBID: e.loggingState.metadata.videoFBID,
                  },
                },
                event: t,
                instanceKey: n,
                method: "markerAnnotate",
              },
              type: "qpl_call",
            }));
      }
      function y(t) {
        e.config.isInWorkerType == null ? h(t) : u || (l = !0);
      }
      function b() {
        return e.config.qplMarkersEnded.includes(a) ? (v(), !0) : !1;
      }
      function v() {
        ((u = !0), c.clear(), m.clear(), f.set(a, g));
      }
      var S = /(_(?:(?:start)|(?:begin)|(?:finish)|(?:end)|(?:success)))$/;
      function R(e, t) {
        var n = e + ":" + t,
          r = t,
          o = c.get(n);
        if (o != null) {
          ((S.lastIndex = 0),
            (r = r.replace(S, "_" + o + "$1")),
            r === t && (r = t + "_" + o));
          var a = 5;
          (o > a && (r = t + "_" + a + "_more"), (o += 1));
        } else o = 1;
        return (c.set(n, o), r);
      }
      function L(r, o, a) {
        u ||
          b() ||
          (Array.from(m)
            .reverse()
            .forEach(function (e) {
              e({ bool: { markerEnd: !0 } });
            }),
          o != null &&
            e.logging.log(e, {
              qplCall: {
                annotations: o,
                event: t,
                instanceKey: n,
                method: "markerAnnotate",
              },
              type: "qpl_call",
            }),
          e.logging.log(e, {
            qplCall: {
              action: r != null ? r : "END",
              event: t,
              instanceKey: n,
              method: "markerEnd",
              timestamp: _(a),
            },
            type: "qpl_call",
          }),
          v());
      }
      function E(e, t) {
        L("SUCCESS", e, t);
      }
      function k(e, t) {
        L("ABORTED", e, t);
      }
      function I(e, t, n) {
        L("FAIL", d(s(e), t), n);
      }
      function T(r, o, a) {
        e.logging.log(e, {
          qplCall: {
            annotations: o,
            event: t,
            instanceKey: n,
            method: "markerPoint",
            point: r,
            timestamp: _(a),
          },
          type: "qpl_call",
        });
      }
      function D(t, n, r) {
        var a;
        if (!(u || b())) {
          S.lastIndex = 0;
          var i = (a = S.exec(t)) != null ? a : [],
            l = i[1];
          if (l != null)
            throw o("nextgendasherr").nextgendasherr(
              e,
              "VideoPlayerNextgendashQPLUseSubspanAPI",
              'QPL point "' + t + '" suffix "' + l + '" reserved for subspans.',
            );
          var s = _(r);
          (y(s), T(R("point", t), n, s));
        }
      }
      function x(e, t, n) {
        if (u || b()) return r("emptyFunction");
        var o = _(n);
        y(o);
        var a = R("subspan", e + "_start");
        T(a, t, o);
        var i = !1,
          s = function (n, r) {
            (m.delete(s),
              !(!l || u || i || b()) &&
                (T(a.replace(/_start$/, "_end"), d(t, n), _(r)), (i = !0)));
          };
        return (m.add(s), s);
      }
      var $ = {
        endWithAbort: k,
        endWithError: I,
        endWithSuccess: E,
        point: D,
        start: h,
        subspan: x,
      };
      return (f.set(a, $), $);
    }
    function y(e, t) {
      return e.host.clockPerfOriginMs + t.perfMs;
    }
    function C(e) {
      return e.host.clockPerfOriginMs + e.host.clock().perfMs;
    }
    ((l.qplAnnotationsForError = s),
      (l.qplAnnotationsMerge = d),
      (l.qplCacheKey = p),
      (l.qplStartPlayingApi = _),
      (l.qplTimestampFromClockstamp = y));
  },
  98,
);
