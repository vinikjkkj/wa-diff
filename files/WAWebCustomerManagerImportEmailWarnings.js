__d(
  "WAWebCustomerManagerImportEmailWarnings",
  [
    "$InternalEnum",
    "WAWebCustomerManagerImportTemplateUtils",
    "WAWebValidationUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored([
      "INVALID_EMAIL",
      "USERNAME_NOT_SAVED",
      "INVALID_CUSTOM_FIELD_VALUE",
    ]);
    function s(e) {
      return e !== "" && o("WAWebValidationUtils").validateEmail(e);
    }
    function u(t, n) {
      return n != null && n.email == null
        ? []
        : t
            .filter(function (e) {
              var t = o(
                "WAWebCustomerManagerImportTemplateUtils",
              ).readCustomerManagerImportColumn(e, "email");
              return t != null && !s(t);
            })
            .map(function (t) {
              return { rowIndex: t.rowIndex, warningType: e.INVALID_EMAIL };
            });
    }
    function c(t) {
      return t
        .filter(function (e) {
          return (
            /\d/.test(e.phone) &&
            o(
              "WAWebCustomerManagerImportTemplateUtils",
            ).readCustomerManagerImportColumn(e, "username") != null
          );
        })
        .map(function (t) {
          return { rowIndex: t.rowIndex, warningType: e.USERNAME_NOT_SAVED };
        });
    }
    ((l.CustomerManagerImportWarning = e),
      (l.isValidImportEmail = s),
      (l.detectInvalidEmails = u),
      (l.detectSkippedUsernames = c));
  },
  98,
);
