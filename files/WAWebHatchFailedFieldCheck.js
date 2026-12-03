__d(
  "WAWebHatchFailedFieldCheck",
  [
    "WAWebHatchApprovalManager",
    "WAWebHatchFrontendGating",
    "WAWebHatchJsonReaders",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["credentialSelection", "shopifyCheckout"],
      s = new Set(["deny", "deny_always"]),
      u = null,
      c = !1,
      d = [];
    function m() {
      var e = r("WAWebHatchApprovalManager").getPendingApprovals(),
        t = e.some(_) && f();
      return ((e !== u || t !== c) && ((u = e), (c = t), (d = p(e))), d);
    }
    function p(t) {
      return t.some(_)
        ? t.flatMap(function (t) {
            var n, r;
            if (!_(t) || !f()) return [t];
            var a = t.decisionOptions.filter(function (e) {
              return s.has(e.kind);
            });
            if (a.length === 0) return [];
            var i = t.credentialSelection,
              l = t.shopifyCheckout,
              u = babelHelpers.objectWithoutPropertiesLoose(t, e);
            return [
              babelHelpers.extends({}, u, {
                decisionOptions: a,
                failedFieldCheck: !0,
                permissionQuestion:
                  (n =
                    (r = o("WAWebHatchJsonReaders").trimToNull(t.cardTitle)) !=
                    null
                      ? r
                      : o("WAWebHatchJsonReaders").trimToNull(
                          t.summaryTitle,
                        )) != null
                    ? n
                    : t.permissionQuestion,
              }),
            ];
          })
        : t;
    }
    function _(e) {
      var t = e.shopifyCheckout;
      return (
        (t == null ? void 0 : t.hasUnknownBookingCardKeys) === !0 ||
        (t == null ? void 0 : t.bookingNotDecoded) === !0
      );
    }
    function f() {
      return (
        o("WAWebHatchFrontendGating").isHatchBookingCardsEnabled() &&
        o("WAWebHatchFrontendGating").isHatchCardFieldCheckEnabled()
      );
    }
    ((l.getHatchApprovalsAsShown = m), (l.hatchApprovalsAsShown = p));
  },
  98,
);
