__d(
  "WAWebCustomerManagerImportReducer",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t, n) {
      var r = e.findIndex(function (e) {
        return e.rowIndex > n;
      });
      return r === -1
        ? [].concat(e, [t])
        : [].concat(e.slice(0, r), [t], e.slice(r));
    }
    function l(t, n) {
      e: {
        var r = n;
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "DELETE_CONTACT" &&
          "payload" in r
        ) {
          var o = r.payload;
          return babelHelpers.extends({}, t, {
            validContactsData: t.validContactsData.filter(function (e) {
              return e.rowIndex !== o.contact.rowIndex;
            }),
          });
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "DELETE_ERROR_ITEM" &&
          "payload" in r
        ) {
          var a = r.payload;
          return babelHelpers.extends({}, t, {
            errorList: t.errorList.filter(function (e) {
              return e.rowIndex !== a.errorItem.rowIndex;
            }),
          });
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "DELETE_ALL_ERROR_ITEMS"
        )
          return babelHelpers.extends({}, t, { errorList: [] });
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "UNDO_DELETE_ALL_ERROR_ITEMS" &&
          "payload" in r
        ) {
          var i = r.payload;
          return babelHelpers.extends({}, t, {
            errorList: i.originalErrorList,
          });
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.type === "UNDO_DELETE_CONTACT" &&
          "payload" in r
        ) {
          var l = r.payload;
          return babelHelpers.extends({}, t, {
            validContactsData: e(
              t.validContactsData,
              l.originalContact,
              l.originalIndex,
            ),
          });
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    i.reducer = l;
  },
  66,
);
