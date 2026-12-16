__d(
  "MetaOneDialog.entrypoint",
  ["JSResourceForInteraction", "MetaOneDialogQuery$Parameters"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      getPreloadProps: function (t) {
        var e = t.assetID,
          r = t.businessID,
          o = t.entrypoint,
          a = t.includeTopUpPacks,
          i = a === void 0 ? !1 : a,
          l = t.productType,
          s = t.waWebDestination,
          u = t.waWebSessionID;
        return {
          queries: {
            metaOneDialogQueryReference: {
              options: { fetchPolicy: "network-only" },
              parameters: n("MetaOneDialogQuery$Parameters"),
              variables: {
                asset_id: e != null ? e : null,
                business_id: r,
                entrypoint: o,
                include_top_up_packs: i,
                product_type: l,
                wa_web_destination: s != null ? s : null,
                wa_web_session_id: u != null ? u : null,
              },
            },
          },
        };
      },
      root: r("JSResourceForInteraction")("MetaOneDialog.react").__setRef(
        "MetaOneDialog.entrypoint",
      ),
    };
    l.default = e;
  },
  98,
);
