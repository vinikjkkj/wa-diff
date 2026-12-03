__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRemoveMutation",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRemoveMutation.graphql",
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
              "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRemoveMutation.graphql",
            ));
    async function u(e, t) {
      var n,
        a = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "custom field option remove",
          function (n) {
            return o("WAWebRelayClient").commitMutation(
              s,
              {
                input: {
                  enum_option_key: t,
                  wa_customer_profile_custom_field_id: e,
                },
              },
              n,
            );
          },
          { rateLimitSurface: "write" },
        ),
        i = o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).decodeCustomFieldDefinition(
          a == null ||
            (n = a.xfb_wa_remove_customer_profile_custom_field_enum_option) ==
              null
            ? void 0
            : n.wa_customer_profile_custom_field,
        );
      if (i == null)
        throw r("err")(
          "[CustomerManager] custom field option remove: incomplete field in response",
        );
      return i;
    }
    l.removeCustomerProfileCustomFieldEnumOption = u;
  },
  98,
);
