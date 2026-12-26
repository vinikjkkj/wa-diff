__d(
  "StartConversationsCallPromptPage",
  ["StartConversationsCallPromptPage_page.graphql", "react", "relay-runtime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = s || (s = o("react")),
      c = u.createContext(null);
    function d(e, t, n, r) {
      return e == null ||
        t !== e.accountID ||
        n.length !== 1 ||
        n[0] !== e.adgroupID ||
        r !== e.selectedPageID
        ? null
        : m(e.pageRef, e.selectedPageID);
    }
    function m(t, r) {
      var a = o("relay-runtime").readInlineData(
        e !== void 0
          ? e
          : (e = n("StartConversationsCallPromptPage_page.graphql")),
        t,
      );
      return (a == null ? void 0 : a.id) !== r ||
        typeof a.is_eligible_for_biz_rtc != "boolean" ||
        typeof a.is_eligible_for_biz_rtc_with_more_than_5_admins != "boolean" ||
        typeof a.pass_call_prompt_high_admin_qe != "boolean" ||
        typeof a.is_business_calling_eligible_including_holdout != "boolean" ||
        typeof a.is_eligible_for_calling_enablement_holdout != "boolean"
        ? null
        : {
            id: r,
            is_eligible_for_biz_rtc: a.is_eligible_for_biz_rtc,
            is_eligible_for_biz_rtc_with_more_than_5_admins:
              a.is_eligible_for_biz_rtc_with_more_than_5_admins,
            pass_call_prompt_high_admin_qe: a.pass_call_prompt_high_admin_qe,
            is_business_calling_eligible_including_holdout:
              a.is_business_calling_eligible_including_holdout,
            is_eligible_for_calling_enablement_holdout:
              a.is_eligible_for_calling_enablement_holdout,
          };
    }
    ((l.StartConversationsCallPromptPageContext = c),
      (l.readScopedStartConversationsCallPromptPage = d),
      (l.readStartConversationsCallPromptPage = m));
  },
  98,
);
