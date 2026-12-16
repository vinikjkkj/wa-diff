__d(
  "WAWebLeadStageNames",
  ["fbt", "WAWebCustomerManagerLabelKey", "WAWebLeadStage"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e === 0
        ? s._(/*BTDS*/ "")
        : e === 2
          ? s._(/*BTDS*/ "")
          : e === 3
            ? s._(/*BTDS*/ "")
            : e === 5
              ? s._(/*BTDS*/ "")
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c(e, t) {
      return t == null
        ? e
        : s._(/*BTDS*/ "", [
            s._param("picker name", e),
            s._param("current value", t),
          ]);
    }
    function d(e, t) {
      return t ? s._(/*BTDS*/ "", [s._param("option name", e)]) : e;
    }
    function m(t, n) {
      return s._(/*BTDS*/ "", [
        s._param("lead list name", t),
        s._param("lead stage name", e(n)),
      ]);
    }
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _(t) {
      return e(t);
    }
    function f(t) {
      var n = o("WAWebCustomerManagerLabelKey").toLabelKey(t);
      if (n === "") return null;
      for (var r of o("WAWebLeadStage").ALL_LEAD_STAGES)
        if (
          o("WAWebCustomerManagerLabelKey").toLabelKey(
            o("WAWebLeadStage").getLeadStageCanonicalName(r),
          ) === n
        )
          return r;
      for (var a of o("WAWebLeadStage").ALL_LEAD_STAGES)
        if (o("WAWebCustomerManagerLabelKey").toLabelKey(e(a).toString()) === n)
          return a;
      return g.includes(n) ||
        h().some(function (e) {
          return (
            o("WAWebCustomerManagerLabelKey").toLabelKey(e.toString()) === n
          );
        })
        ? o("WAWebLeadStage").LeadStage.NEW_LEAD
        : null;
    }
    var g = ["none", "lead", "intake", "lost"];
    function h() {
      return [
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
        s._(/*BTDS*/ ""),
      ];
    }
    ((l.getLeadStageName = e),
      (l.getNoLeadStageName = u),
      (l.getLeadStagePickerAriaLabel = c),
      (l.getLeadStageOptionAriaLabel = d),
      (l.getLeadSublistRowLabel = m),
      (l.getLeadListDisplayName = p),
      (l.getPipelineColumnHeaderLabel = _),
      (l.getLeadStageFromName = f));
  },
  226,
);
