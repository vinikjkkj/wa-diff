__d(
  "AdsPageStoreSourceServerQuery_callPromptSnapshot.graphql",
  ["Page-base_page_spec-resolver"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: { throwOnFieldError: !0 },
      name: "AdsPageStoreSourceServerQuery_callPromptSnapshot",
      selections: [
        {
          alias: null,
          args: [],
          fragment: {
            args: [
              {
                kind: "Literal",
                name: "gk_nawfal_pages_page_store_overfetch_launch",
                value: !1,
              },
            ],
            kind: "FragmentSpread",
            name: "PageBasePageSpecResolver",
          },
          kind: "RelayResolver",
          name: "basepage_spec",
          resolverModule: n("Page-base_page_spec-resolver").basepage_spec,
          path: "basepage_spec",
        },
        {
          kind: "InlineDataFragmentSpread",
          name: "StartConversationsCallPromptPage_page",
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "id",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "is_eligible_for_biz_rtc",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "is_eligible_for_biz_rtc_with_more_than_5_admins",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "pass_call_prompt_high_admin_qe",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "is_business_calling_eligible_including_holdout",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "is_eligible_for_calling_enablement_holdout",
              storageKey: null,
            },
          ],
          args: null,
          argumentDefinitions: [],
        },
      ],
      type: "Page",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
