__d(
  "WAWebBizBroadcastProOverLimitNotice",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      var t = e.currentDailyLimit,
        n = e.hasUpsell,
        r = e.isSendingAllowed,
        o = e.selectedAudiences,
        a = e.verificationUpsellStatus,
        i = l(o);
      return r === !1 || t == null || t <= 0 || i == null || i <= t
        ? { isOverLimit: !1, notice: { kind: "hidden" } }
        : n
          ? {
              isOverLimit: !0,
              notice: {
                kind: "shown",
                limit: t,
                verificationUpsellStatus: s(a),
              },
            }
          : { isOverLimit: !0, notice: { kind: "hidden" } };
    }
    function l(e) {
      var t = e.size === 1 ? Array.from(e)[0] : null;
      return t != null && !t.isRecipientCountPending ? t.audienceSize : null;
    }
    function s(e) {
      return (function (e) {
        return e === "CONTINUE"
          ? "CONTINUE"
          : e === "IN_REVIEW"
            ? "IN_REVIEW"
            : e === "START"
              ? "START"
              : "NONE";
      })(String(e));
    }
    i.getOverLimitNoticeDecision = e;
  },
  66,
);
