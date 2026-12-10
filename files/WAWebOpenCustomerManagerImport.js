__d(
  "WAWebOpenCustomerManagerImport",
  [
    "WAWebCustomerManagerGating",
    "WAWebCustomerManagerImportReviewDrawer.react",
    "WAWebCustomerManagerImportUploadModal.react",
    "WAWebModalManager",
    "WAWebOpenCustomerManagerDrawer",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t) {
      var n = o(
        "WAWebCustomerManagerGating",
      ).customerManagerCustomFieldsEnabled()
        ? e
        : void 0;
      o("WAWebModalManager").ModalManager.open(
        s.jsx(r("WAWebCustomerManagerImportUploadModal.react"), {
          customFieldDefinitions: n,
          onCancel: o("WAWebModalManager").closeModalManager,
          onUploadSuccess: function (a, i, l) {
            (o("WAWebModalManager").ModalManager.close(),
              o("WAWebOpenCustomerManagerDrawer").replaceCustomerManagerRoot(
                s.jsx(r("WAWebCustomerManagerImportReviewDrawer.react"), {
                  customFieldDefinitions: o(
                    "WAWebCustomerManagerGating",
                  ).customerManagerImportExportEnabled()
                    ? n
                    : void 0,
                  initialContacts: a,
                  initialErrorList: i,
                  initialWarnings: l,
                  onClose: function () {
                    return o(
                      "WAWebOpenCustomerManagerDrawer",
                    ).replaceCustomerManagerRoot(t());
                  },
                }),
              ));
          },
        }),
      );
    }
    l.openCustomerManagerImport = u;
  },
  98,
);
