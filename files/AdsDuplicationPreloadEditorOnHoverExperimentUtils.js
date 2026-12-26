__d(
  "AdsDuplicationPreloadEditorOnHoverExperimentUtils",
  ["AdsInterfacesLogger", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      r("AdsInterfacesLogger").log({
        data:
          ((t = {}),
          (t.message = "logged"),
          (t.event_source = "HOVER_BUTTON"),
          (t.is_enabled = e),
          t),
        eventName: "ads_duplication_preload_editor_hover_exposure_point",
      });
    }
    function s() {
      var e,
        t = (e = r("qex")._("452")) != null ? e : !1,
        n = r("gkx")("28357");
      return t || n;
    }
    function u() {
      var e,
        t = (e = r("qex")._("605")) != null ? e : !1,
        n = r("gkx")("28360");
      return t || n;
    }
    function c() {
      var t = s();
      return (e(t), t);
    }
    function d() {
      return m(!0);
    }
    function m(e) {
      return e === !0 ? r("gkx")("4104") : r("gkx")("4348");
    }
    ((l.isDuplicationPreloadExperimentEnabled = s),
      (l.isEligibleForPreloadEditorOnHoverSilent = u),
      (l.isEligibleForPreloadEditorOnHover = c),
      (l.isEligibleForPreloadEditorOnSelectSilent = d),
      (l.isEligibleForPreloadEditorOnSelect = m));
  },
  98,
);
