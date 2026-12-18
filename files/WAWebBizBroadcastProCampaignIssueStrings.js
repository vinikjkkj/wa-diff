__d(
  "WAWebBizBroadcastProCampaignIssueStrings",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = {
      CUSTOMER_LIST_REMOVED: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      INTERNAL_ERROR: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      LIMITED_AUDIENCE_SIZE: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      NO_PAYMENT_SETUP: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      PAYMENT_EXPIRED: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      PHONE_NUMBER_DISPLAY_NAME_UNAPPROVED: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      PHONE_NUMBER_MESSAGING_LIMIT_REACHED: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      TEMPLATE_DISABLED: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      TEMPLATE_PAUSED: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
      TEMPLATE_REJECTED: {
        body: function () {
          return s._(/*BTDS*/ "");
        },
        title: function () {
          return s._(/*BTDS*/ "");
        },
      },
    };
    function u(t) {
      return e[t].title();
    }
    function c(t) {
      return e[t].body();
    }
    function d(e) {
      return e ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function m(e, t) {
      return s._(/*BTDS*/ "", [s._param("position", e), s._param("total", t)]);
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _() {
      return s._(/*BTDS*/ "");
    }
    function f(e, t) {
      return t === "errors"
        ? s._(/*BTDS*/ "", [s._plural(e, "number")])
        : t === "warnings"
          ? s._(/*BTDS*/ "", [s._plural(e, "number")])
          : t === "issues"
            ? s._(/*BTDS*/ "", [s._plural(e, "number")])
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    t,
                );
              })();
    }
    function g() {
      return s._(/*BTDS*/ "");
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    function y() {
      return s._(/*BTDS*/ "");
    }
    function C() {
      return s._(/*BTDS*/ "");
    }
    ((l.getProCampaignIssueTitle = u),
      (l.getProCampaignIssueBody = c),
      (l.getProCampaignIssueSeverityLabel = d),
      (l.getProCampaignIssuePositionLabel = m),
      (l.getPreviousProCampaignIssueLabel = p),
      (l.getNextProCampaignIssueLabel = _),
      (l.getProCampaignIssueCountLabel = f),
      (l.getAddPaymentMethodLabel = g),
      (l.getUpdatePaymentMethodLabel = h),
      (l.getViewMessageLimitsLabel = y),
      (l.getProCampaignIssuesUnavailableLabel = C));
  },
  226,
);
