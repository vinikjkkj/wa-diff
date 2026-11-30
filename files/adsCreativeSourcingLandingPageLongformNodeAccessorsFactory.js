__d(
  "adsCreativeSourcingLandingPageLongformNodeAccessorsFactory",
  ["AdsAdObjectsAccessorUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return babelHelpers.extends(
        {},
        (n = o("AdsAdObjectsAccessorUtils")).baseFieldAccessorFactory(e, t),
        {
          cta_text: n.basicFieldAccessorFactory(e, t, "cta_text"),
          hero_headline: n.basicFieldAccessorFactory(e, t, "hero_headline"),
          hero_subheadline: n.basicFieldAccessorFactory(
            e,
            t,
            "hero_subheadline",
          ),
          is_cta_checked: n.basicFieldAccessorFactory(e, t, "is_cta_checked"),
          is_hero_checked: n.basicFieldAccessorFactory(e, t, "is_hero_checked"),
          sections: n.basicListFieldAccessorFactory(e, t, "sections"),
        },
      );
    }
    l.default = e;
  },
  98,
);
