__d(
  "observeRuntimeType",
  ["gkx", "justknobx", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("runtimeTypeRecorder").__setRef(
        "observeRuntimeType",
      ),
      s = function () {
        return e.getModuleIfRequired();
      },
      u = null;
    function c() {
      return (u != null || (u = s()), u);
    }
    var d = {
      "AdsCreativeFeaturesDefaultOnUtils.adgroup": 1e3,
      "AdsCreativeFlexMediaUtils.adgroup[0]": 1e4,
      "adsReportBuilderReportSettingsSelector.reportSettings.scheduleEmailConfig": 1e3,
    };
    function m(t, n) {
      try {
        var r = p(n, t);
        r > 0 &&
          e.onReadyImmediately(function (e) {
            var o = e.recordRuntimeTypes;
            return o(n, r, [["", t]]);
          });
      } catch (e) {}
      return t;
    }
    function p(e, t) {
      var n, o;
      if (!r("gkx")("26833")) return 0;
      var a = c();
      if (a != null && a.runtimeTypeRecorderIsFull(e)) return 0;
      var i =
          r("justknobx")._("7287") *
          (t != null && typeof t == "object" && (n = d[e]) != null ? n : 1),
        l = (o = a == null ? void 0 : a.siteSampleRate(e, i)) != null ? o : i;
      return !Number.isFinite(l) || l <= 0 || Math.random() * l >= 1 ? 0 : l;
    }
    l.default = m;
  },
  98,
);
