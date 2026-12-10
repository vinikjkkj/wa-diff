__d(
  "WebWorkerV4Resource",
  [
    "Promise",
    "WebWorkerV4DedicatedDynamicData",
    "err",
    "forEachObject",
    "getAsyncParamsFromCurrentPageURI",
    "getWorkerInitScriptSPINParams",
    "nullthrows",
    "supportsModuleWorker",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, a, i, l, s, u) {
      var c = i != null ? i : t.name,
        d = r("supportsModuleWorker")(!1) && l !== !0,
        m = d ? "module" : "classic",
        p = r("getWorkerInitScriptSPINParams")();
      r("forEachObject")(
        r("getAsyncParamsFromCurrentPageURI")(),
        function (e, t) {
          p.set(t, e);
        },
      );
      var _ = r("nullthrows")(
          a.initScriptRouteBuilder
            .buildUri({ worker_type: d ? "MODULE" : "CLASSIC" })
            .addQueryParams(p),
        ).toString(),
        f = new Worker(_, { name: c, type: m }),
        g = new (e || (e = n("Promise")))(function (e, n) {
          var i = function (o) {
            var t = o.data;
            if (
              typeof t == "object" &&
              ((t == null ? void 0 : t.type) === "ww-init-error" ||
                (t == null ? void 0 : t.type) === "ww-init-complete")
            ) {
              var a, l;
              if (
                (s == null || s.addPoint("worker_hrp_init_end"),
                f.removeEventListener("message", i),
                (t == null ? void 0 : t.type) === "ww-init-complete")
              ) {
                e();
                return;
              }
              var u =
                  (a = t == null ? void 0 : t.error) != null ? a : "unknown",
                c = (l = t == null ? void 0 : t.reason) != null ? l : "unknown";
              (s == null || s.addPoint("worker_hrp_init_error"),
                n(
                  r("err")(
                    "ww-hrp-init error: " +
                      String(u) +
                      ", reason: " +
                      String(c),
                  ),
                ));
            }
          };
          (f.addEventListener("message", i),
            s == null || s.addPoint("worker_read_hrp_start"),
            o("WebWorkerV4DedicatedDynamicData")
              .readDynamicDataForWorkerV4(t, a.hasteResponseRouteBuilder, s)
              .then(function (e) {
                var t = e.data;
                (s == null || s.addPoint("worker_read_hrp_end"),
                  s == null || s.addPoint("worker_hrp_init_start"));
                var n = {
                  type: "ww-hrp-init",
                  hrp: t.hrp,
                  js_env: t.js_env,
                  is_dev: !1,
                  tiered: !0,
                  defer_tiers: u === !0,
                };
                f.postMessage(n);
              })
              .catch(n));
        });
      return { worker: f, initReady: g };
    }
    l.createDedicatedV4WebWorker = s;
  },
  98,
);
