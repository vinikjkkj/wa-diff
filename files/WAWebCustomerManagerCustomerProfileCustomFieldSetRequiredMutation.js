__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldSetRequiredMutation",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldSetRequiredMutation.graphql",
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
              "WAWebCustomerManagerCustomerProfileCustomFieldSetRequiredMutation.graphql",
            ));
    async function u(e, t) {
      var n,
        a = await o(
          "WAWebCustomerManagerProfileRequest",
        ).runCustomerProfileRequest(
          "custom field required",
          function (n) {
            return o("WAWebRelayClient").commitMutation(
              s,
              {
                input: {
                  default_boolean_value: t == null ? void 0 : t.boolean_value,
                  default_date_value: t == null ? void 0 : t.date_value,
                  default_enum_option_key:
                    t == null ? void 0 : t.enum_option_key,
                  default_money_amount: t == null ? void 0 : t.money_amount,
                  default_numeric_value: t == null ? void 0 : t.numeric_value,
                  default_text_value: t == null ? void 0 : t.text_value,
                  is_required: t != null,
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
            (n = a.xfb_wa_set_customer_profile_custom_field_required) == null
            ? void 0
            : n.wa_customer_profile_custom_field,
        );
      if (i == null)
        throw r("err")(
          "[CustomerManager] custom field required: incomplete field in response",
        );
      return i;
    }
    l.setCustomerProfileCustomFieldRequired = u;
  },
  98,
);
