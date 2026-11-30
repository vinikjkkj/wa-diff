__d(
  "adsCreativeSourcingPcaAiRelevancySpecNodeAccessorsFactory",
  ["AdsAdObjectsAccessorUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return babelHelpers.extends(
        {},
        (n = o("AdsAdObjectsAccessorUtils")).baseFieldAccessorFactory(e, t),
        {
          ai_relevancy_ent_id: n.basicFieldAccessorFactory(
            e,
            t,
            "ai_relevancy_ent_id",
          ),
          extension_specs: n.basicFieldAccessorFactory(e, t, "extension_specs"),
          se_ai_relevancy_ent_id: n.basicFieldAccessorFactory(
            e,
            t,
            "se_ai_relevancy_ent_id",
          ),
        },
      );
    }
    l.default = e;
  },
  98,
);
