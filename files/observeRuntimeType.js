__d(
  "observeRuntimeType",
  ["JSResource", "gkx", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("JSResource")("runtimeTypeRecorder").__setRef(
        "observeRuntimeType",
      ),
      s = null,
      u = null;
    function c() {
      return (s != null || (s = e.getModuleIfRequired()), s);
    }
    function d(t) {
      var n = c();
      if (n != null) {
        t(n);
        return;
      }
      (u != null ||
        (u = e.load().then(
          function (e) {
            return ((s = e), e);
          },
          function (e) {
            throw ((u = null), e);
          },
        )),
        u.then(t).catch(function () {}));
    }
    var m = {
      "AdsCreativeFeaturesDefaultOnUtils.adgroup": 1e3,
      "AdsCreativeFlexMediaUtils.adgroup[0]": 1e4,
      "adsReportBuilderReportSettingsSelector.reportSettings.scheduleEmailConfig": 1e3,
    };
    function p(e, t) {
      try {
        var n = _(t, e);
        n > 0 &&
          d(function (r) {
            var o = r.recordRuntimeTypes;
            return o(t, n, [["", e]]);
          });
      } catch (e) {}
      return e;
    }
    function _(e, t) {
      var n, o;
      if (!r("gkx")("26833")) return 0;
      var a = c();
      if (a != null && a.runtimeTypeRecorderIsFull(e)) return 0;
      var i =
          r("justknobx")._("7287") *
          (t != null && typeof t == "object" && (n = m[e]) != null ? n : 1),
        l = (o = a == null ? void 0 : a.siteSampleRate(e, i)) != null ? o : i;
      return !Number.isFinite(l) || l <= 0 || Math.random() * l >= 1 ? 0 : l;
    }
    l.default = p;
  },
  98,
);
