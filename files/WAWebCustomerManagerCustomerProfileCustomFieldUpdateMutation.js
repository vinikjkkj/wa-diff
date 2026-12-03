__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldUpdateMutation",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldUpdateMutation.graphql",
    "WAWebCustomerManagerCustomerProfileDecoders",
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
              "WAWebCustomerManagerCustomerProfileCustomFieldUpdateMutation.graphql",
            ));
    async function u(e, t) {
      var n,
        a = t.trim();
      if (a === "")
        throw r("err")(
          "[CustomerManager] custom field rename: name is required",
        );
      var i = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "custom field rename",
          function (t) {
            return o("WAWebRelayClient").commitMutation(
              s,
              { input: { name: a, wa_customer_profile_custom_field_id: e } },
              t,
            );
          },
          { rateLimitSurface: "write" },
        ),
        l = o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).decodeCustomFieldDefinition(
          i == null ||
            (n = i.xfb_wa_update_customer_profile_custom_field) == null
            ? void 0
            : n.wa_customer_profile_custom_field,
        );
      if (l == null)
        throw r("err")(
          "[CustomerManager] custom field rename: incomplete field in response",
        );
      return l;
    }
    l.updateCustomerProfileCustomFieldName = u;
  },
  98,
);
