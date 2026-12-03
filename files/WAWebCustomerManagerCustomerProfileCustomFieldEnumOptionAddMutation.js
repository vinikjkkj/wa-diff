__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionAddMutation",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionAddMutation.graphql",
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
              "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionAddMutation.graphql",
            ));
    async function u(e, t) {
      var n,
        a = t.trim();
      if (a === "")
        throw r("err")(
          "[CustomerManager] custom field option add: label is required",
        );
      var i = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "custom field option add",
          function (t) {
            return o("WAWebRelayClient").commitMutation(
              s,
              { input: { label: a, wa_customer_profile_custom_field_id: e } },
              t,
            );
          },
          { rateLimitSurface: "write" },
        ),
        l = o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).decodeCustomFieldDefinition(
          i == null ||
            (n = i.xfb_wa_add_customer_profile_custom_field_enum_option) == null
            ? void 0
            : n.wa_customer_profile_custom_field,
        );
      if (l == null)
        throw r("err")(
          "[CustomerManager] custom field option add: incomplete field in response",
        );
      return l;
    }
    l.addCustomerProfileCustomFieldEnumOption = u;
  },
  98,
);
