__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation.graphql",
    "WAWebCustomerManagerProfileRequest",
    "WAWebRelayClient",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        e !== void 0
          ? e
          : (e = n(
              "WAWebCustomerManagerCustomerProfileCustomFieldDeleteMutation.graphql",
            ));
    async function u(e) {
      var t,
        n = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "custom field delete",
          function (t) {
            return o("WAWebRelayClient").commitMutation(
              s,
              { input: { wa_customer_profile_custom_field_id: e } },
              t,
            );
          },
          { rateLimitSurface: "write" },
        );
      if (
        (n == null ||
        (t = n.xfb_wa_delete_customer_profile_custom_field) == null
          ? void 0
          : t.deleted_id) !== e
      )
        throw r("err")(
          "[CustomerManager] custom field delete: no confirmed delete",
        );
    }
    l.deleteCustomerProfileCustomField = u;
  },
  98,
);
