__d(
  "AdsWebLoomGlobalLogger",
  [
    "AdsDataAtomInstrumentation",
    "AdsPerfInteractionAddSpansUtil",
    "AdsPreloaderUtils",
    "GraphAPICore",
    "InteractionTracingMetrics",
    "NetworkResourceTimingMatcher",
    "cr:27433",
    "cr:27434",
    "cr:27435",
    "cr:27436",
    "cr:35572",
    "emptyFunction",
    "findInMap",
    "gkx",
    "hero-tracing",
    "ifRequired",
    "performanceNow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    n("cr:27436");
    var s = 8,
      u = null;
    function c() {
      if (u == null)
        try {
          u = r("gkx")("15168") === !0;
        } catch (e) {
          u = !1;
        }
      return u;
    }
    function d(e) {
      (r("GraphAPICore").addListener("error", function (t) {
        var n,
          r = o("AdsPerfInteractionAddSpansUtil").getCallName(t.method, t.name),
          a = "Error: " + ((n = t.source) != null ? n : "") + " " + r;
        e(a, t, t.error);
      }),
        r("GraphAPICore").addListener("success", function (t) {
          var n,
            r = o("AdsPerfInteractionAddSpansUtil").getCallName(
              t.method,
              t.name,
            ),
            a = ((n = t.source) != null ? n : "") + " " + r;
          e(a, t, null);
        }));
    }
    function m(e) {
      var t = function (n, r, o) {
        return _(e, n, r, o);
      };
      d(t);
      var n = function (n, o, a, i) {
        e.getInteractionIDsForGlobalLogging().forEach(function (e) {
          r("InteractionTracingMetrics").addSubspan(
            e,
            "" + n,
            "FluxAction",
            o,
            a,
            i,
          );
        });
      };
      p(n);
    }
    function p(t) {
      var a = {},
        i = c(),
        l = {},
        u = null,
        d = [],
        m = 0,
        p = null;
      (i &&
        (n("cr:27435") == null ||
          n("cr:27435").setWakeObserver(function (e) {
            u != null && (m++, d.length < s && !d.includes(e) && d.push(e));
          }),
        o("hero-tracing").HeroLogger.subscribeToPlaceholders({
          onEnd: function (t) {
            var e,
              n = t.endTime,
              o = t.interactionID,
              a = t.name,
              i = t.spanType,
              l = p,
              s = u;
            if (!(i !== "PlaceholderWait" || (l == null && s == null))) {
              var c =
                  (e = r("InteractionTracingMetrics").get(o)) == null
                    ? void 0
                    : e.subSpans[a],
                d = c != null ? c[c.length - 1] : null;
              d == null ||
                d.end !== n ||
                (l != null &&
                  ((d.data.lastDispatchSeq = l.seq),
                  l.causeTriggerFlowletId != null &&
                    (d.data.lastDispatchCauseTriggerFlowletId =
                      l.causeTriggerFlowletId),
                  (d.data.msSinceLastDispatch = Math.round(n - l.endTime))),
                s != null && (d.data.resolveDispatchSeq = s));
            }
          },
          onStart: r("emptyFunction"),
        })),
        o("AdsDataAtomInstrumentation").addInstrumentation({
          actionStart: function (o, s) {
            var t = String(s);
            if (((a[t] = (e || (e = r("performanceNow")))()), i)) {
              var c = r("ifRequired")("hyperionAutoLogging", function (e) {
                return e.ALSurfaceChannel.isSet()
                  ? n("cr:27433") == null
                    ? void 0
                    : n("cr:27433").top()
                  : null;
              });
              if (
                c != null &&
                c !== (n("cr:27433") == null ? void 0 : n("cr:27433").root)
              ) {
                var p;
                l[t] = [
                  c.id,
                  (p = c.data.triggerFlowlet) == null ? void 0 : p.id,
                ];
              }
              u == null && ((u = s), (d = []), (m = 0));
            }
          },
          actionEnd: function (o, s) {
            var n = String(s),
              c = (e || (e = r("performanceNow")))(),
              _ = a[n],
              f = { dispatchSeqNumber: s };
            if (i) {
              var g = l[n];
              (g != null &&
                (delete l[n],
                (f.causeFlowletId = g[0]),
                g[1] != null && (f.causeTriggerFlowletId = g[1])),
                s === u &&
                  ((u = null),
                  (p = {
                    causeTriggerFlowletId: g == null ? void 0 : g[1],
                    endTime: c,
                    seq: s,
                  }),
                  m > 0 &&
                    ((f.wokenSubscribers = d), (f.wokenSubscriberCount = m))));
            }
            _ != null && t(o, _, c, f);
          },
        }));
    }
    function _(e, t, n, a) {
      var i = void 0;
      e.getInteractionIDsForGlobalLogging().forEach(function (e) {
        var l = i != null ? i : f(n, a);
        i = l;
        var s = g(e, n),
          u = babelHelpers.extends({}, l, s);
        r("InteractionTracingMetrics").addSubspan(
          e,
          o("AdsPerfInteractionAddSpansUtil").replaceIDsInSpanName(t),
          "GraphAPI",
          n.start_time,
          n.start_time + n.request_time,
          u,
        );
      });
    }
    function f(e, t) {
      var a,
        i,
        l,
        s,
        u,
        d = e.api_fbtrace_id,
        m = e.method,
        p = e.name,
        _ = e.params,
        f = e.path,
        g = e.preloaded,
        h = e.priority,
        y = e.request_time,
        C = e.source,
        b = g === !0 || (_ == null ? void 0 : _.__entryPointPreloaded) === "1",
        v = babelHelpers.extends(
          {
            is_preloaded: b,
            call_name: o("AdsPerfInteractionAddSpansUtil").getCallName(m, p),
            request_source: C != null ? C : "",
            priority: h != null ? h : "",
            method: m,
            path: f,
            request_name:
              (a = _ == null ? void 0 : _._reqName) != null ? a : "",
            api_fbtrace_id: d != null ? d : "",
            has_error: t != null,
          },
          t != null
            ? {
                error_msg:
                  (i = t == null ? void 0 : t.message) != null ? i : "",
                error_code: (l = t == null ? void 0 : t.code) != null ? l : 0,
                error_subcode:
                  (s = t == null ? void 0 : t.error_subcode) != null ? s : 0,
              }
            : null,
          { full_duration: y / 1e3 },
        );
      if (
        ((v.www_request_id = (u = e.www_request_id) != null ? u : ""),
        c() && n("cr:27434") != null)
      ) {
        var S = _ == null ? void 0 : _[n("cr:27434").CALL_FLOWLET_ID_PARAM];
        typeof S == "number" && (v.callFlowletId = S);
        var R = _ == null ? void 0 : _[n("cr:27434").TRIGGER_FLOWLET_ID_PARAM];
        if (typeof R == "number") {
          var L;
          v.triggerFlowletId = R;
          var E =
            n("cr:35572") == null ||
            (L = n("cr:35572").getFlowlet(R)) == null ||
            (L = L.parent) == null
              ? void 0
              : L.id;
          E != null && (v.triggerParentFlowletId = E);
        }
      }
      var k = _ == null ? void 0 : _.xref;
      if (typeof k == "string" && r("gkx")("21718")) {
        var I = o("NetworkResourceTimingMatcher").getResourceTimingByXref(k);
        I != null &&
          ((v.resource_timing_fetch_start = I.fetchStart),
          (v.resource_timing_response_end = I.responseEnd),
          (v.resource_timing_transfer_size = I.transferSize),
          (v.resource_timing_duration = I.duration));
      }
      return v;
    }
    function g(e, t) {
      return r("ifRequired")(
        "AdsManagerEntryPointRunner",
        function (n) {
          var a =
            r("findInMap")(n.activeEntrypoints, function (t, n) {
              return t.interactionID === e;
            }) != null;
          if (!a) return {};
          var i = t.method,
            l = t.params,
            s = t.path,
            u = t.preloaded,
            c =
              u === !0 ||
              (l == null ? void 0 : l.__entryPointPreloaded) === "1";
          return c
            ? { query_key: o("AdsPreloaderUtils").getQueryKeyImpl(l, i, s) }
            : { eventType: "AP_RECALL_MISS" };
        },
        function () {
          return {};
        },
      );
    }
    ((l.addGraphAPIListeners = d),
      (l.init = m),
      (l.addFluxActionInstrumentation = p),
      (l.getGraphAPISubspanData = f));
  },
  98,
);
