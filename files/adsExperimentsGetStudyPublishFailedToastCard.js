__d(
  "adsExperimentsGetStudyPublishFailedToastCard",
  ["fbt", "DateConsts", "adsExperimentsCastToGraphAPIError"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 10 * o("DateConsts").MS_PER_SEC;
    function u(t) {
      var n = t.error,
        o = t.id,
        a = t.onDismiss,
        i = n != null ? r("adsExperimentsCastToGraphAPIError")(n) : null,
        l = i == null ? void 0 : i.error_user_msg;
      return {
        bodyText: l != null && l !== "" ? l : s._(/*BTDS*/ ""),
        canDismiss: !0,
        cardType: "error",
        "data-testid": "adex-fail-to-create-study-toast-card",
        dismissButtonTestID: "adex-fail-to-create-study-toast-dismiss-button",
        dismissTimer: e,
        header: s._(/*BTDS*/ ""),
        id: o,
        onDismiss: a,
      };
    }
    l.default = u;
  },
  226,
);
