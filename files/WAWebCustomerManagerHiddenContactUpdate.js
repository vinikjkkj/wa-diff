__d(
  "WAWebCustomerManagerHiddenContactUpdate",
  [
    "fbt",
    "WALogger",
    "WATimeUtils",
    "WAWebContactManagerHiddenError",
    "WAWebCustomerManagerSMBUserJourneyLogger",
    "WAWebCustomerManagerVisibilityQpl",
    "WAWebSetContactManagerHiddenAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react"));
    function d(t, n, a) {
      var i = n ? "hide_contact" : "unhide_contact",
        l = o("WATimeUtils").monotonicTime(),
        u = o(
          "WAWebCustomerManagerVisibilityQpl",
        ).startCustomerManagerVisibilitySave(t.metadataJid, n);
      o("WAWebSetContactManagerHiddenAction")
        .setContactManagerHidden(t.metadataJid, n)
        .then(function () {
          (u == null || u.confirm(),
            o(
              "WAWebCustomerManagerSMBUserJourneyLogger",
            ).CustomerManagerUserJourneyLogger.hideContactResult(i, {
              action_status: "success",
              duration_ms: o("WATimeUtils").monotonicTimeSince(l),
              error_name: null,
              failure_reason: null,
            }),
            a());
        })
        .catch(function (t) {
          (u == null || u.fail(t),
            o(
              "WAWebCustomerManagerSMBUserJourneyLogger",
            ).CustomerManagerUserJourneyLogger.hideContactResult(i, {
              action_status: "failure",
              duration_ms: o("WATimeUtils").monotonicTimeSince(l),
              error_name: r("getErrorSafe")(t).name,
              failure_reason:
                t instanceof
                o("WAWebContactManagerHiddenError").ContactManagerHiddenError
                  ? t.reason
                  : null,
            }),
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[ContactManager] Failed to update hidden contact",
                  ])),
              )
              .catching(r("getErrorSafe")(t))
              .sendLogs("contact-manager-hidden-contact-update-failed"),
            o("WAWebToastManager").ToastManager.open(
              c.jsx(o("WAWebToast.react").Toast, {
                id: o("WAWebToast.react").genId(),
                msg: s._(/*BTDS*/ ""),
              }),
            ));
        });
    }
    l.updateContactHidden = d;
  },
  226,
);
