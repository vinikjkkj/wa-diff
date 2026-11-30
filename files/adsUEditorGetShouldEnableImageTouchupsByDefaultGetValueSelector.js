__d(
  "adsUEditorGetShouldEnableImageTouchupsByDefaultGetValueSelector",
  [
    "AdsCreativeEnrollmentDefaultOnUtils",
    "AdsGovernedCreativeFeaturesMutators",
    "adsCreateSelector",
    "adsCreateThunkSelector",
    "adsUEditorCreativeFeaturesEligibilitySelector",
    "adsUEditorGetShouldEnableAutoflowByDefaultSelector",
    "adsUEditorGetShouldEnableImageTouchupsByDefaultSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateThunkSelector")(
        r("adsCreateSelector")(
          [
            r("adsUEditorGetShouldEnableImageTouchupsByDefaultSelector"),
            r("adsUEditorCreativeFeaturesEligibilitySelector"),
          ],
          function (t, n) {
            var e,
              r = t(),
              a =
                (e = r.getValue()) != null
                  ? e
                  : o("adsUEditorGetShouldEnableAutoflowByDefaultSelector")
                      .AUTOFLOW_OPT_OUT_DEFAULT_STATUS;
            if (
              !o(
                "AdsGovernedCreativeFeaturesMutators",
              ).isCreativeEnrollmentGovernanceEnabled()
            )
              return a;
            var i = n.getValue();
            return o(
              "AdsCreativeEnrollmentDefaultOnUtils",
            ).applyCreativeEnrollmentDefaultOnEligibility(
              a,
              i == null
                ? null
                : o(
                    "AdsCreativeEnrollmentDefaultOnUtils",
                  ).getCreativeEnrollmentDefaultOnEligibility(
                    i,
                    "image_touchups",
                  ),
            );
          },
          { name: i.id },
        ),
      ),
      s = e;
    l.default = s;
  },
  98,
);
