__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation.graphql",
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
              "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation.graphql",
            ));
    async function u(e) {
      var t,
        n = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "custom fields delete",
          function (t) {
            return o("WAWebRelayClient").commitMutation(
              s,
              { input: { custom_field_ids: e } },
              t,
            );
          },
          { rateLimitSurface: "write" },
        ),
        a = new Set(
          n == null ||
            (t = n.xfb_wa_delete_customer_profile_custom_fields) == null
            ? void 0
            : t.deleted_custom_field_ids,
        );
      if (
        !e.every(function (e) {
          return a.has(e);
        })
      )
        throw r("err")(
          "[CustomerManager] custom fields delete: no confirmed delete",
        );
    }
    l.deleteCustomerProfileCustomFields = u;
  },
  98,
);
