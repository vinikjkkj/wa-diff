__d(
  "WAWebMuseDefaultAssistantVariantSource",
  ["WAWebPrimaryFeaturesModel"],
  function (t, n, r, o, a, i, l) {
    var e = [
      "ai_meta_ai_muse_default_assistant_variant_2",
      "ai_meta_ai_muse_default_assistant_variant_3",
      "ai_meta_ai_muse_default_assistant_variant_4",
    ];
    function s() {
      return o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
        "ai_meta_ai_muse_default_assistant_variant_5",
      )
        ? 5
        : e.some(function (e) {
              return o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
                e,
              );
            })
          ? 2
          : o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(
                "ai_meta_ai_muse_default_assistant_variant_1",
              )
            ? 1
            : 0;
    }
    l.readMuseDefaultAssistantVariantSource = s;
  },
  98,
);
