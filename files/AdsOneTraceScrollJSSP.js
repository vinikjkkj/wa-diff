__d(
  "AdsOneTraceScrollJSSP",
  [
    "Env",
    "OneTraceQPLLogger",
    "QPLEvent",
    "Random",
    "WebLoom",
    "clearTimeout",
    "gkx",
    "justknobx",
    "one-trace",
    "performanceAbsoluteNow",
    "qpl",
    "setTimeoutAcrossTransitions",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = (u || (u = o("QPLEvent"))).getMarkerId(r("qpl")._(933036033, "3352")),
      d = 6e4,
      m = new Map();
    function p(t) {
      if (
        t.traceType !== "SCROLL" ||
        (e || (e = r("Env"))).jssp_header_sent !== !0 ||
        !r("gkx")("12693")
      )
        return null;
      if (r("justknobx")._("6373")) return 1;
      var n = r("justknobx")._("6374");
      return n < 1 || !r("Random").coinflip(n) ? null : n;
    }
    function _(t, n) {
      var o,
        a,
        i = p(t);
      if (i != null) {
        var l = c + "_" + t.instanceKey,
          u = {
            type: "QPL",
            qpl_marker_id: String(c),
            qpl_instance_key: t.instanceKey,
            sample_rate: i,
            trace_policy: (o = t.tracePolicy) != null ? o : "am.scroll",
          },
          _ = r("WebLoom").startTrace(
            l,
            u,
            (s || (s = r("performanceAbsoluteNow")))(),
            n,
            { secondaryOneTraceLinkage: !0 },
          );
        _ &&
          (m.set(
            l,
            r("setTimeoutAcrossTransitions")(function () {
              (m.delete(l),
                r("WebLoom").endTrace(
                  l,
                  (s || (s = r("performanceAbsoluteNow")))(),
                  { qpl_action: 113, hidden: 0 },
                ));
            }, d),
          ),
          r("one-trace").addAnnotations(t.annotations, {
            string: {
              loom_trigger_id: l,
              loomRefId: _.traceReferenceId,
              brsid: "" + ((a = (e || (e = r("Env"))).brsid) != null ? a : ""),
            },
            string_array: { loomProviders: Array.from(_.loomProviders) },
          }));
      }
    }
    function f(e) {
      var t,
        n = (t = e.annotations.string) == null ? void 0 : t.loom_trigger_id;
      if (!(e.traceType !== "SCROLL" || n == null)) {
        var a = m.get(n);
        a != null &&
          (r("clearTimeout")(a),
          m.delete(n),
          r("WebLoom").endTrace(n, (s || (s = r("performanceAbsoluteNow")))(), {
            qpl_action: o("OneTraceQPLLogger").qplActionMap[e.status],
            hidden: 0,
          }));
      }
    }
    ((l.start = _), (l.end = f));
  },
  98,
);
