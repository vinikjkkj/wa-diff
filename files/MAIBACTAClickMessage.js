__d(
  "MAIBACTAClickMessage",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "[System: MAIBA_CTA]",
      l = new Set([
        "EDIT_AUDIENCE_AGENT_ACTION",
        "EDIT_BUDGET_AGENT_ACTION",
        "EDIT_PLACEMENT_AGENT_ACTION",
        "DUPLICATE_AGENT_ACTION",
        "AB_TEST_AGENT_ACTION",
      ]);
    function s(e) {
      return l.has(e);
    }
    function u(t, n, r, o) {
      return (
        e + " action=" + t + " type=" + n + " ids=" + r.join(",") + "\n" + o
      );
    }
    function c(t) {
      return (
        e +
        " action=POSTBACK source=cta_click\nThe user clicked a suggested CTA. The text below is the button's postback, not a message they typed.\n" +
        t
      );
    }
    ((i.isMAIBACTASkillRoutedAction = s),
      (i.getMAIBACTASkillRoutedMessage = u),
      (i.getMAIBACTARecommendationPostbackMessage = c));
  },
  66,
);
