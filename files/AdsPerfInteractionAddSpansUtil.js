__d(
  "AdsPerfInteractionAddSpansUtil",
  [
    "AdsMgmtPreloaderLoggerUtils",
    "AdsMgmtStartupLogger",
    "ExecutionEnvironment",
    "InteractionTracingMetrics",
    "concatArrays",
    "performance",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e) {
      return e.replace(/\d{2,}/g, "{ID}");
    }
    function c(e, t) {
      var n = e.eventType,
        r = e.start;
      return {
        eventType: n != null ? n : "unknown",
        entryPointStartBeforeInteractionStart: t - r,
      };
    }
    function d(e, t) {
      return e + ":" + t;
    }
    function m(e, t, n, o, a) {
      var i,
        l = n.defaultAnnotations,
        s = n.spanEnd,
        c = n.spanStart,
        d = l.eventType,
        m = e.consumers,
        _ = e.request,
        f = e.resultStatus,
        g = _.method,
        h = _.name,
        y = _.params,
        C = _.path,
        b = _.source,
        v = b != null ? b + " " : "",
        S = u(h),
        R = "[Preloader] [" + d + "] " + v + S,
        L =
          y instanceof FormData
            ? []
            : (i = y == null ? void 0 : y.fields) != null
              ? i
              : [],
        E = {
          path: C,
          fields: L,
          method: g,
          resultStatus: f != null ? f : "unknown",
          consumers: m != null ? m : [],
        };
      (r("InteractionTracingMetrics").addSubspan(
        t,
        R,
        "AdsEntryPoints",
        c,
        s,
        babelHelpers.extends({}, l, E),
      ),
        p(a, { eventType: d, queryKey: o }));
    }
    function p(e, t) {
      var n = t.eventType,
        r = t.queryKey;
      e.forEach(function (e) {
        var t = e.data;
        t.is_preloaded === !0 && t.query_key === r && (t.eventType = "AP_" + n);
      });
    }
    function _(e, t, n) {
      var o = n.defaultAnnotations,
        a = n.spanEnd,
        i = n.spanStart,
        l = e.moduleId,
        s = "[Bootload] [" + o.eventType + "] " + l;
      r("InteractionTracingMetrics").addSubspan(
        t,
        s,
        "AdsEntryPoints",
        i,
        a,
        babelHelpers.extends({}, o),
      );
    }
    function f(e, t) {
      var n = r("InteractionTracingMetrics").get(e);
      if (n) {
        var o = n.start,
          a = n.subSpans,
          i = r("concatArrays")(
            Object.values(a).filter(function (e) {
              return e.every(function (e) {
                var t = e.type;
                return t === "GraphAPI";
              });
            }),
          );
        Object.keys(t).forEach(function (n) {
          var r = t[n],
            a = r.end,
            l = r.start,
            s = a != null ? a : l;
          if (!(s < o)) {
            var u = {
              spanStart: Math.max(l, o),
              spanEnd: s,
              defaultAnnotations: c(r, o),
            };
            switch (r.type) {
              case "Preload": {
                m(r, e, u, n, i);
                break;
              }
              case "Bootload":
                _(r, e, u);
            }
          }
        });
      }
    }
    function g(e) {
      var t = o("AdsMgmtStartupLogger").getLoomServerData(e);
      t != null &&
        Object.keys(t).forEach(function (n) {
          var a = t[n],
            i = a.end,
            l = a.start,
            s = a.subspanType;
          (l != null &&
            r("InteractionTracingMetrics").addSubspan(
              e,
              i != null ? n : n + "_START",
              s,
              l != null ? l : 0,
              i != null ? i : l,
              { source: "server data" },
            ),
            o("AdsMgmtStartupLogger").addAnnotationsToTrace(e));
        });
    }
    function h(e) {
      var t = function () {
        var t = n.int,
          o = n.marker,
          a = n.point,
          i = n.string,
          l = n.stringArray,
          s = {};
        (Object.keys(i).forEach(function (e) {
          s[e] = i[e];
        }),
          Object.keys(t).forEach(function (e) {
            s[e] = t[e];
          }),
          Object.keys(a).forEach(function (e) {
            s[e] = a[e];
          }),
          l &&
            Object.keys(l).forEach(function (e) {
              s[e] = l[e];
            }),
          r("InteractionTracingMetrics").addSubspan(
            e,
            "[" + i.eventType + "] " + i.preloader + " " + i.requestSource,
            "AdsPreloaderEvent",
            o.start,
            o.start,
            s,
          ));
      };
      for (var n of o("AdsMgmtPreloaderLoggerUtils").getPreloaderDataToLog(
        "interaction_tracing",
      ))
        t();
    }
    function y(t) {
      var n = 0,
        o = 0;
      ((e || (e = r("performance"))) != null &&
        typeof (e || (e = r("performance"))).getEntriesByType == "function" &&
        (e || (e = r("performance")))
          .getEntriesByType("resource")
          .forEach(function (e) {
            ((n += e.transferSize), (o += e.encodedBodySize));
          }),
        r("InteractionTracingMetrics").addAnnotationInt(
          t,
          "total_transfer_size_bytes",
          n,
        ),
        r("InteractionTracingMetrics").addAnnotationInt(
          t,
          "total_encoded_body_size_bytes",
          o,
        ));
    }
    var C = '{"require":[["Bootloader","handlePayload"';
    function b(e) {
      var t = 0;
      if ((s || (s = r("ExecutionEnvironment"))).canUseDOM) {
        var n = document.querySelectorAll("script[data-content-len][data-sjs]");
        n.forEach(function (e) {
          var n,
            r = (n = e.textContent) != null ? n : "";
          if (r.startsWith(C)) {
            var o = e.getAttribute("data-content-len");
            if (o != null) {
              var a = parseInt(o, 10);
              isNaN(a) || (t += a);
            }
          }
        });
      }
      r("InteractionTracingMetrics").addAnnotationInt(
        e,
        "bootloader_payload_html_bytes",
        t,
      );
    }
    ((l.replaceIDsInSpanName = u),
      (l.getCallName = d),
      (l.addEntryPointDataToTrace = f),
      (l.addServerDataToTrace = g),
      (l.addPreloaderEventsToTrace = h),
      (l.addTotalSizesDownloadedDuringLoad = y),
      (l.addBootloaderPayloadHTMLBytesToTrace = b));
  },
  98,
);
