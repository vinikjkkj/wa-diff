__d(
  "ClickToWhatsAppCBOPPPGating",
  [
    "CtxAdvertiserQeHbtExposureFalcoEvent",
    "CurrentAdAccount",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("justknobx")._("3612") ? r("gkx")("13131") : !1;
    }
    function s() {
      if (c()) return !0;
      var t = r("gkx")("25262");
      if (e()) return t;
      var n = r("gkx")("11835");
      if (n) {
        var o = r("qex")._("4882") === !0;
        return t || o;
      }
      if (t) return !0;
      if (!r("justknobx")._("3673")) return !1;
      var a = r("gkx")("26271") === !0;
      if (a || r("gkx")("10063") === !0) return !1;
      var i = r("gkx")("26269") === !0;
      return (
        r("CtxAdvertiserQeHbtExposureFalcoEvent").log(function () {
          var e;
          return {
            condition: i ? "test" : "control",
            feature_name: "ctx_post_publish_prompt_cbo",
            hbt_name: "ctx_2026h1_hbt_wave4_ad_account_id_budget_guidance",
            unit_id: (e = r("CurrentAdAccount").getID()) != null ? e : "",
            unit_type: "ad_account_id",
          };
        }),
        i
      );
    }
    function u() {
      if (c()) return !0;
      var e = r("gkx")("25587");
      return e;
    }
    function c() {
      return r("gkx")("14911");
    }
    ((l.shouldEnableCTXCBOPostPublishZORecommendation = s),
      (l.isInCTXCBOPostPublishExperiment = u));
  },
  98,
);
