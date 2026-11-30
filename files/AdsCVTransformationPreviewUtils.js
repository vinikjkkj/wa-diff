__d(
  "AdsCVTransformationPreviewUtils",
  [
    "AdsACOAssetManagerUpdateStatusAction",
    "AdsACOAssetManagerUtils",
    "promiseDone",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 7;
    function s(t, n, a, l, u) {
      (l === void 0 && (l = e),
        u === void 0 && (u = !1),
        r("setTimeout")(
          function () {
            var e =
              "polling_count" in t
                ? babelHelpers.extends({}, t, { polling_count: n })
                : t;
            r("promiseDone")(
              o("AdsACOAssetManagerUtils").loadACOAssetStatus(e, u),
              function (e) {
                n === l
                  ? r("AdsACOAssetManagerUpdateStatusAction").dispatch(
                      { key: t, data: { status: "error", asset_url: null } },
                      {
                        line: "45",
                        module: "AdsCVTransformationPreviewUtils.js",
                        moduleID: i.id,
                      },
                    )
                  : e.status === "processing"
                    ? s(t, n + 1, a, l, u)
                    : r("AdsACOAssetManagerUpdateStatusAction").dispatch(
                        { key: t, data: e },
                        {
                          line: "58",
                          module: "AdsCVTransformationPreviewUtils.js",
                          moduleID: i.id,
                        },
                      );
              },
              function (e) {
                r("AdsACOAssetManagerUpdateStatusAction").dispatch(
                  { key: t, data: { status: "error", asset_url: null } },
                  {
                    line: "65",
                    module: "AdsCVTransformationPreviewUtils.js",
                    moduleID: i.id,
                  },
                );
              },
            );
          },
          n === 1 ? 0 : a,
        ));
    }
    l.pollPreviewStatus = s;
  },
  98,
);
