__d(
  "MAIBALWIAdvantageAudienceFieldCopy",
  ["fbt", "MAIBALWIFormProposalResult"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      return s._(/*BTDS*/ "");
    }
    function u(e, t) {
      var n = e.action,
        r = e.receipt;
      if (r.status === "refused")
        return o("MAIBALWIFormProposalResult").describeLWIAudienceResult(e, t);
      if (r.status === "committed_unsettled")
        return o("MAIBALWIFormProposalResult").describeLWIAudienceUnsettled(
          r.reason === "COMMIT_FAILED",
        );
      if (r.status === "adjusted") {
        var a,
          i =
            r.field === "audience_advantage_plus" && r.to === "on"
              ? (a = r.adjusted) == null ||
                (a = a.find(function (e) {
                  return e.field === "audience_age";
                })) == null
                ? void 0
                : a.to
              : null;
        return i == null
          ? o("MAIBALWIFormProposalResult").describeLWIAudienceUnsettled(!0)
          : s._(/*BTDS*/ "", [s._param("age range", i)]);
      } else if (n === "undo") return s._(/*BTDS*/ "");
      return s._(/*BTDS*/ "");
    }
    function c(e) {
      return e === "on"
        ? s._(/*BTDS*/ "").toString()
        : s._(/*BTDS*/ "").toString();
    }
    var d = {
      describeProposal: e,
      describeRefusal: o("MAIBALWIFormProposalResult")
        .describeLWIAudienceRefusal,
      describeResult: u,
      describeValue: c,
    };
    ((l.describeLWIAdvantageAudienceProposal = e),
      (l.describeLWIAdvantageAudienceResult = u),
      (l.describeLWIAdvantageAudienceValue = c),
      (l.advantageAudienceFieldCopy = d));
  },
  226,
);
