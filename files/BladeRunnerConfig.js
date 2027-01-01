__d(
  "BladeRunnerConfig",
  ["RTISubscriptionManagerConfig", "WebDriverConfig", "cr:3024", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e = "www_sandbox",
      s = "www_tier",
      u = (function () {
        function t() {}
        var o = t.prototype;
        return (
          (o.patchRequestHeaders = function (o) {
            var t,
              a = {},
              i = r("RTISubscriptionManagerConfig").bladerunner_www_sandbox,
              l = r("RTISubscriptionManagerConfig").is_intern;
            if (
              (i != null && (a[e] = i),
              l === !0 && (a[s] = "intern"),
              r("WebDriverConfig").isTestRunning && r("gkx")("20919"))
            ) {
              var u = n("cr:3024") == null ? void 0 : n("cr:3024").get();
              u != null && ((a.is_test = "true"), (a.original_request_id = u));
            }
            r("gkx")("20929") && (a["Accept-Ack"] = "RSAck");
            for (var c in o) a[c] = o[c];
            var d = (t = globalThis.location) == null ? void 0 : t.href;
            return (d != null && (a.http_referer = d), a);
          }),
          t
        );
      })(),
      c = new u(),
      d = c;
    l.default = d;
  },
  98,
);
