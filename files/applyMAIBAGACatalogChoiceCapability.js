__d(
  "applyMAIBAGACatalogChoiceCapability",
  ["CurrentAdAccount", "FBLogger", "MAIBASurfaceGraphQL", "justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["maiba_ga_catalog_choice_v1"];
    function s() {
      try {
        return r("justknobx")._("4246") === !1;
      } catch (e) {
        return (
          e instanceof Error &&
            r("FBLogger")("catalog_interfaces")
              .catching(e)
              .warn("MAIBA catalog choice capability gate unavailable"),
          !1
        );
      }
    }
    function u(t, n, o) {
      var a,
        i = t.inlined_context;
      if (i == null) return t;
      var l = (a = i.metadata) != null ? a : {},
        u = l.maiba_ga_catalog_choice_v1,
        c = babelHelpers.objectWithoutPropertiesLoose(l, e),
        d =
          n === r("MAIBASurfaceGraphQL").ADS_MANAGER &&
          o != null &&
          o !== "" &&
          o !== r("CurrentAdAccount").LOGGED_OUT &&
          o === i.ad_account_id &&
          o === r("CurrentAdAccount").getID() &&
          s();
      return !d && u === void 0
        ? t
        : babelHelpers.extends({}, t, {
            inlined_context: babelHelpers.extends({}, i, {
              metadata: d
                ? babelHelpers.extends({}, c, {
                    maiba_ga_catalog_choice_v1: !0,
                  })
                : c,
            }),
          });
    }
    l.default = u;
  },
  98,
);
