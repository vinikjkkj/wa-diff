__d(
  "WAWebCustomerManagerCustomerProfileCustomFieldsQuery",
  [
    "WAWebCustomerManagerCustomerProfileCustomFieldsQuery.graphql",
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
              "WAWebCustomerManagerCustomerProfileCustomFieldsQuery.graphql",
            ));
    async function u() {
      return (await c()).definitions;
    }
    async function c() {
      var e = await o(
        "WAWebCustomerManagerProfileRequest",
      ).runCustomerProfileRequest(
        "custom fields list",
        function (e) {
          return o("WAWebRelayClient").fetchQuery(s, {}, e);
        },
        { rateLimitSurface: "read" },
      );
      if (e == null)
        throw r("err")("[CustomerManager] custom fields list: no data");
      var t = [],
        n = new Set(),
        a = new Map();
      for (var i of e.xfb_wa_customer_profile_custom_fields) {
        var l = i.id,
          u = i.name;
        l != null && (n.add(l), u != null && a.set(l, u));
        var c = o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).decodeCustomFieldDefinition({
          currency: i.currency,
          currency_decimal_places: i.currency_decimal_places,
          default_boolean_value: i.default_boolean_value,
          default_date_value: i.default_date_value,
          default_enum_option_key: i.default_enum_option_key,
          default_money_amount: i.default_money_amount,
          default_numeric_value: i.default_numeric_value,
          default_text_value: i.default_text_value,
          enum_option_keys: i.enum_option_keys,
          enum_values: i.enum_values,
          field_type: i.field_type,
          id: i.id,
          is_required: i.is_required,
          name: i.name,
        });
        c != null && t.push(c);
      }
      return { definitions: t, listedFieldIds: n, listedFieldNames: a };
    }
    ((l.fetchCustomerProfileCustomFields = u),
      (l.fetchCustomerProfileCustomFieldList = c));
  },
  98,
);
