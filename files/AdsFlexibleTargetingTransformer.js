__d(
  "AdsFlexibleTargetingTransformer",
  [
    "AdsCommonTargetingApiTransformer",
    "AdsEmptyValue",
    "AdsFlexibleTargetingConstants",
    "AdsUniformValue",
    "adsObserveRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = { flexible_spec: e != null ? e : [] },
        n = o("AdsCommonTargetingApiTransformer").fromApi(
          t,
          r("AdsFlexibleTargetingConstants").FLEXIBLE_API_BEHAVIORS,
          !0,
        );
      return (
        o("adsObserveRuntimeType").adsObserveRuntimeType(
          "any_type:flexible_spec_from_api",
          "FlexibleTargetingSpec",
          n.flexibleSpec,
        ),
        n.flexibleSpec
      );
    }
    function s(t) {
      return t == null || t instanceof r("AdsEmptyValue")
        ? { flexibleTargeting: new (r("AdsUniformValue"))(e()) }
        : {
            flexibleTargeting: t.map(function (t) {
              return e(t);
            }),
          };
    }
    function u(e) {
      var t = o("AdsCommonTargetingApiTransformer").targetingSpecToApi({
        flexibleSpec: e,
      });
      return t.flexible_spec;
    }
    ((l.transformFlexibleTargetingFromLaminar = s),
      (l.transformFlexibleTargetingSpecToLaminar = u));
  },
  98,
);
