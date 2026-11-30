__d(
  "XAdsSAFRTargetSpecValidationAsyncController",
  ["XController"],
  function (t, n, r, o, a, i) {
    a.exports = n("XController").create(
      "/ads/special_ad_category/validate_target_spec/",
      {
        ad_account_id: { type: "Int", required: !0 },
        campaigns_data: { type: "TypeAssert" },
        regulated_categories: { type: "EnumKeyset", enumType: null },
        regulated_category_countries: { type: "EnumKeyset", enumType: null },
      },
    );
  },
  null,
);
