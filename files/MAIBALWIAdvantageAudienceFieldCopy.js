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
      return r.status === "refused"
        ? o("MAIBALWIFormProposalResult").describeLWIAudienceResult(e, t)
        : r.status === "committed_unsettled"
          ? o("MAIBALWIFormProposalResult").describeLWIAudienceUnsettled(
              r.reason === "COMMIT_FAILED",
            )
          : r.status === "adjusted"
            ? o("MAIBALWIFormProposalResult").describeLWIAudienceUnsettled(!0)
            : n === "undo"
              ? s._(/*BTDS*/ "")
              : s._(/*BTDS*/ "");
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
