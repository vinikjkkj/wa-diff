__d(
  "VersionControlTestResults_study.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        t = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "name",
          storageKey: null,
        },
        n = {
          kind: "CatchField",
          field: {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "targeting",
            storageKey: null,
          },
          to: "NULL",
        };
      return {
        argumentDefinitions: [],
        kind: "Fragment",
        metadata: { throwOnFieldError: !0 },
        name: "VersionControlTestResults_study",
        selections: [
          e,
          t,
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "test_status",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "start_time",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "end_time",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "AdAccount",
            kind: "LinkedField",
            name: "ad_account",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "legacy_account_id",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                concreteType: "TimezoneInfo",
                kind: "LinkedField",
                name: "timezone_info",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "timezone_id",
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
            ],
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "XFBAdABTestConfig",
            kind: "LinkedField",
            name: "ab_test_config",
            plural: !1,
            selections: [
              {
                kind: "CatchField",
                field: {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "version_control_apply_clears_limited_spend",
                  storageKey: null,
                },
                to: "NULL",
              },
              {
                kind: "CatchField",
                field: {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "version_control_apply_refusal_message",
                  storageKey: null,
                },
                to: "NULL",
              },
              {
                alias: null,
                args: null,
                concreteType: "VersionControlVariantConfig",
                kind: "LinkedField",
                name: "version_control_config",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "delivery_percent_split",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "change_applied",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: "VersionControlAudienceConfig",
                    kind: "LinkedField",
                    name: "audience",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "advantage_audience_enabled",
                        storageKey: null,
                      },
                      n,
                    ],
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: "VersionControlPlacementsConfig",
                    kind: "LinkedField",
                    name: "placements",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "advantage_placements_enabled",
                        storageKey: null,
                      },
                      n,
                    ],
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
            ],
            storageKey: null,
          },
          {
            alias: null,
            args: [{ kind: "Literal", name: "first", value: 2 }],
            concreteType: "AdStudyCellsConnection",
            kind: "LinkedField",
            name: "cells",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "AdStudyCell",
                kind: "LinkedField",
                name: "nodes",
                plural: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "role",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: [{ kind: "Literal", name: "first", value: 1 }],
                    concreteType: "AdStudyCellAdEntitiesConnection",
                    kind: "LinkedField",
                    name: "ad_entities",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        concreteType: null,
                        kind: "LinkedField",
                        name: "nodes",
                        plural: !0,
                        selections: [
                          {
                            kind: "InlineFragment",
                            selections: [
                              e,
                              t,
                              {
                                alias: null,
                                args: null,
                                concreteType: "AdAudience",
                                kind: "LinkedField",
                                name: "saved_audience",
                                plural: !1,
                                selections: [t],
                                storageKey: null,
                              },
                              {
                                kind: "CatchField",
                                field: {
                                  alias: null,
                                  args: [
                                    {
                                      kind: "Literal",
                                      name: "campaign_fields",
                                      value: ["TARGETING"],
                                    },
                                  ],
                                  concreteType: "AdObjectApiSpec",
                                  kind: "LinkedField",
                                  name: "api_spec",
                                  plural: !1,
                                  selections: [
                                    {
                                      alias: null,
                                      args: null,
                                      kind: "ScalarField",
                                      name: "spec",
                                      storageKey: null,
                                    },
                                  ],
                                  storageKey:
                                    'api_spec(campaign_fields:["TARGETING"])',
                                },
                                to: "NULL",
                              },
                              {
                                fragment: {
                                  kind: "InlineFragment",
                                  selections: [
                                    {
                                      args: null,
                                      kind: "FragmentSpread",
                                      name: "VersionControlApplyResultsModal_campaign",
                                    },
                                  ],
                                  type: "AdCampaign",
                                  abstractKey: null,
                                },
                                kind: "AliasedInlineFragmentSpread",
                                name: "applyResultsCampaign",
                              },
                              {
                                fragment: {
                                  kind: "InlineFragment",
                                  selections: [
                                    {
                                      args: null,
                                      kind: "FragmentSpread",
                                      name: "VersionControlApplyPreviewModal_campaign",
                                    },
                                  ],
                                  type: "AdCampaign",
                                  abstractKey: null,
                                },
                                kind: "AliasedInlineFragmentSpread",
                                name: "applyPreviewCampaign",
                              },
                            ],
                            type: "AdCampaign",
                            abstractKey: null,
                          },
                        ],
                        storageKey: null,
                      },
                    ],
                    storageKey: "ad_entities(first:1)",
                  },
                ],
                storageKey: null,
              },
            ],
            storageKey: "cells(first:2)",
          },
          {
            alias: null,
            args: null,
            concreteType: null,
            kind: "LinkedField",
            name: "split_test_result_value_for_kpi_unified",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                concreteType: "XFBSplitTestConfidenceEntry",
                kind: "LinkedField",
                name: "confidence_entry",
                plural: !0,
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_winner_cell",
                    storageKey: null,
                  },
                ],
                storageKey: null,
              },
            ],
            storageKey: null,
          },
          {
            args: null,
            kind: "FragmentSpread",
            name: "useVersionControlChartData_study",
          },
        ],
        type: "AdStudy",
        abstractKey: null,
      };
    })();
    a.exports = e;
  },
  null,
);
