__d(
  "WAWebOpenCustomerManagerImport",
  [
    "WAWebCmd",
    "WAWebCustomerManagerGating",
    "WAWebCustomerManagerImportReviewDrawer.react",
    "WAWebCustomerManagerImportUploadModal.react",
    "WAWebCustomerManagerSavedBenefitGate",
    "WAWebDrawerManager",
    "WAWebMetaOneGating",
    "WAWebModalManager",
    "WAWebNavBarTypes",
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
                    return c(t);
                  },
                }),
              ));
          },
        }),
      );
    }
    function c(e) {
      if (
        !o(
          "WAWebCustomerManagerSavedBenefitGate",
        ).isCustomerManagerSavedBenefitGatingOn() ||
        o("WAWebCustomerManagerSavedBenefitGate").customerManagerEntryEnabled(
          o("WAWebMetaOneGating").getMetaOneEligibility(),
          { suppressExposure: !0 },
        )
      ) {
        o("WAWebOpenCustomerManagerDrawer").replaceCustomerManagerRoot(e());
        return;
      }
      (o("WAWebDrawerManager").DrawerManager.closeDrawerFullscreen(),
        o("WAWebCmd").Cmd.setActiveNavBarItem(
          o("WAWebNavBarTypes").NavBarItems.Chats,
        ));
    }
    l.openCustomerManagerImport = u;
  },
  98,
);
