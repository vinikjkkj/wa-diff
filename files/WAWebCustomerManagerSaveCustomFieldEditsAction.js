__d(
  "WAWebCustomerManagerSaveCustomFieldEditsAction",
  [
    "Promise",
    "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionAddMutation",
    "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRemoveMutation",
    "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRenameMutation",
    "WAWebCustomerManagerCustomerProfileCustomFieldSetRequiredMutation",
    "WAWebCustomerManagerCustomerProfileCustomFieldUpdateMutation",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t, r, o) {
      return r.reduce(
        function (e, n) {
          return e
            .then(function () {
              return u(t, n);
            })
            .then(function (e) {
              return o(e, n);
            });
        },
        (e || (e = n("Promise"))).resolve(),
      );
    }
    function u(e, t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.type === "renameField" &&
          "name" in t
        ) {
          var n = t.name;
          return o(
            "WAWebCustomerManagerCustomerProfileCustomFieldUpdateMutation",
          ).updateCustomerProfileCustomFieldName(e, n);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.type === "removeOption" &&
          "key" in t
        ) {
          var r = t.key;
          return o(
            "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRemoveMutation",
          ).removeCustomerProfileCustomFieldEnumOption(e, r);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.type === "renameOption" &&
          "key" in t &&
          "label" in t
        ) {
          var a = t.key,
            i = t.label;
          return o(
            "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionRenameMutation",
          ).renameCustomerProfileCustomFieldEnumOption(e, a, i);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.type === "addOption" &&
          "label" in t
        ) {
          var l = t.label;
          return o(
            "WAWebCustomerManagerCustomerProfileCustomFieldEnumOptionAddMutation",
          ).addCustomerProfileCustomFieldEnumOption(e, l);
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.type === "setRequired" &&
          "value" in t
        ) {
          var s = t.value;
          return o(
            "WAWebCustomerManagerCustomerProfileCustomFieldSetRequiredMutation",
          ).setCustomerProfileCustomFieldRequired(e, s);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    l.saveCustomFieldEdits = s;
  },
  98,
);
