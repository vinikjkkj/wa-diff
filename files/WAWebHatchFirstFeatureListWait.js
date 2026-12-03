__d(
  "WAWebHatchFirstFeatureListWait",
  [
    "Promise",
    "WALogger",
    "WAWebCmd",
    "WAWebPrimaryFeaturesModel",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = null,
      d = new Set(),
      m = !1,
      p = "waiting",
      _ = null;
    function f(e) {
      var t = e.waitMs;
      ((c = t),
        m ||
          ((m = !0),
          o("WAWebPrimaryFeaturesModel").PrimaryFeatures.on(
            "change:features",
            y,
          ),
          o("WAWebPrimaryFeaturesModel").PrimaryFeatures.on(
            "change:hasFreshSync",
            b,
          ),
          o("WAWebCmd").Cmd.on("main_stream_mode_ready_from_bridge", b),
          o("WAWebCmd").Cmd.on("offline_delivery_end_from_bridge", b)),
        b());
    }
    function g() {
      return C() ? p : "inactive";
    }
    function h(e) {
      return (
        d.add(e),
        function () {
          d.delete(e);
        }
      );
    }
    function y() {
      (u || (u = n("Promise")))
        .resolve()
        .then(b)
        .catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch: first feature-list update failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-first-feature-list-update-failed");
        });
    }
    function C() {
      return c != null && r("justknobx")._("8762");
    }
    function b() {
      if (!(!C() || p === "received")) {
        if (
          o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasReceivedFeatures()
        ) {
          v("received");
          return;
        }
        p === "waiting" &&
          o("WAWebCmd").Cmd.isOfflineDeliveryEnd &&
          _ == null &&
          (_ = self.setTimeout(
            function () {
              return v("timed_out");
            },
            c != null ? c : 0,
          ));
      }
    }
    function v(e) {
      ((p = e), S());
      for (var t of Array.from(d))
        try {
          t();
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch: initial feature-list listener failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-initial-feature-list-listener-failed");
        }
    }
    function S() {
      _ != null && (self.clearTimeout(_), (_ = null));
    }
    ((l.initHatchFirstFeatureListWait = f),
      (l.getHatchFirstFeatureListPhase = g),
      (l.subscribeToHatchFirstFeatureList = h));
  },
  98,
);
