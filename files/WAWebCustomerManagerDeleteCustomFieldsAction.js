__d(
  "WAWebCustomerManagerDeleteCustomFieldsAction",
  [
    "WALogger",
    "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      try {
        await o(
          "WAWebCustomerManagerCustomerProfileCustomFieldsDeleteMutation",
        ).deleteCustomerProfileCustomFields(t);
      } catch (n) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[CustomerManager] delete custom fields failed",
                ])),
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs("customer_manager_delete_custom_fields_failed"),
          t
        );
      }
      for (var a of t)
        try {
          n(a);
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[CustomerManager] could not notify UI of a deleted custom field",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("customer_manager_notify_custom_field_deleted_failed");
        }
      return [];
    }
    l.deleteCustomFields = u;
  },
  98,
);
