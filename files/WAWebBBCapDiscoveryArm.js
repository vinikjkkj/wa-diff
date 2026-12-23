__d(
  "WAWebBBCapDiscoveryArm",
  ["WAWebABProps"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "bb_cap_discovery_treatment_web",
          { suppressExposure: !0 },
        ) !== 0
      );
    }
    function s() {
      return (function (e) {
        return e === 1
          ? "control"
          : e === 2
            ? "card"
            : e === 3
              ? "dialog"
              : null;
      })(
        o("WAWebABProps").getABPropConfigValue(
          "bb_cap_discovery_treatment_web",
        ),
      );
    }
    ((l.isBBCapDiscoveryEnabled = e), (l.exposeBBCapDiscoveryArm = s));
  },
  98,
);
