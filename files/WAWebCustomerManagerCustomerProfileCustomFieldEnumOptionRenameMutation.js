__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRenameMutation",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRenameMutation.graphql",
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
              "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRenameMutation.graphql",
            ));
    async function u(e, t, n) {
      var a,
        i = n.trim();
      if (i === "")
        throw r("err")(
          "[CustomerManager] custom field option rename: label is required",
        );
      var l = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "custom field option rename",
          function (n) {
            return o("WAWebRelayClient").commitMutation(
              s,
              {
                input: {
                  enum_option_key: t,
                  new_label: i,
                  wa_customer_profile_custom_field_id: e,
                },
              },
              n,
            );
          },
          { rateLimitSurface: "write" },
        ),
        u = o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).decodeCustomFieldDefinition(
          l == null ||
            (a = l.xfb_wa_rename_customer_profile_custom_field_enum_option) ==
              null
            ? void 0
            : a.wa_customer_profile_custom_field,
        );
      if (u == null)
        throw r("err")(
          "[CustomerManager] custom field option rename: incomplete field in response",
        );
      return u;
    }
    l.renameCustomerProfileCustomFieldEnumOption = u;
  },
  98,
);
