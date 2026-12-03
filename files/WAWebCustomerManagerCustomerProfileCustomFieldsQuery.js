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
        n = new Set();
      for (var a of e.xfb_wa_customer_profile_custom_fields) {
        a.id != null && n.add(a.id);
        var i = o(
          "WAWebCustomerManagerCustomerProfileDecoders",
        ).decodeCustomFieldDefinition({
          currency: a.currency,
          currency_decimal_places: a.currency_decimal_places,
          enum_option_keys: a.enum_option_keys,
          enum_values: a.enum_values,
          field_type: a.field_type,
          id: a.id,
          name: a.name,
        });
        i != null && t.push(i);
      }
      return { definitions: t, listedFieldIds: n };
    }
    ((l.fetchCustomerProfileCustomFields = u),
      (l.fetchCustomerProfileCustomFieldList = c));
  },
  98,
);
