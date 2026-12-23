__d(
  "WAWebBizAdManagementRootContent_static.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "draft_page_id",
        },
        t = {
          kind: "Variable",
          name: "page_id",
          variableName: "draft_page_id",
        },
        n = [t, { kind: "Literal", name: "product", value: "BOOSTED_MESSAGE" }],
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "message",
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "picture",
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "image_hash",
          storageKey: null,
        };
      return {
        argumentDefinitions: [
          {
            defaultValue: !1,
            kind: "LocalArgument",
            name: "check_other_account_ads",
          },
          {
            defaultValue: !1,
            kind: "LocalArgument",
            name: "check_wa_status_placement",
          },
          e,
          { defaultValue: null, kind: "LocalArgument", name: "options" },
          { defaultValue: null, kind: "LocalArgument", name: "page_id_1" },
          { defaultValue: null, kind: "LocalArgument", name: "page_id_2" },
        ],
        kind: "Fragment",
        metadata: null,
        name: "WAWebBizAdManagementRootContent_static",
        selections: [
          {
            alias: null,
            args: [{ kind: "Variable", name: "id", variableName: "page_id_1" }],
            concreteType: "Page",
            kind: "LinkedField",
            name: "page",
            plural: !1,
            selections: [
              {
                kind: "InlineDataFragmentSpread",
                name: "extractWAWebBizBoostedComponentData_page",
                selections: [
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "name",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_verified",
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: "Image",
                    kind: "LinkedField",
                    name: "profile_picture",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "uri",
                        storageKey: null,
                      },
                    ],
                    storageKey: null,
                  },
                ],
                args: null,
                argumentDefinitions: [],
              },
            ],
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "CTWAAPI",
            kind: "LinkedField",
            name: "ctwa",
            plural: !1,
            selections: [
              {
                condition: "check_other_account_ads",
                kind: "Condition",
                passingValue: !0,
                selections: [
                  {
                    alias: null,
                    args: [
                      {
                        kind: "Variable",
                        name: "options",
                        variableName: "options",
                      },
                      {
                        kind: "Variable",
                        name: "page_id_1",
                        variableName: "page_id_1",
                      },
                      {
                        kind: "Variable",
                        name: "page_id_2",
                        variableName: "page_id_2",
                      },
                    ],
                    kind: "ScalarField",
                    name: "has_waa_identity_ads_from_other_ad_accounts",
                    storageKey: null,
                  },
                ],
              },
              {
                condition: "check_wa_status_placement",
                kind: "Condition",
                passingValue: !0,
                selections: [
                  {
                    alias: null,
                    args: [t],
                    kind: "ScalarField",
                    name: "is_wa_status_placement_enabled",
                    storageKey: null,
                  },
                ],
              },
              {
                alias: null,
                args: n,
                concreteType: "AdsLWIDraftWrapper",
                kind: "LinkedField",
                name: "latest_wa_web_draft",
                plural: !1,
                selections: [
                  {
                    kind: "InlineDataFragmentSpread",
                    name: "useWAWebBizAdManagementDraftItem_draft",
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
                        name: "flow_id",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        concreteType: null,
                        kind: "LinkedField",
                        name: "spec",
                        plural: !1,
                        selections: [
                          {
                            alias: null,
                            args: [
                              { kind: "Literal", name: "is_forced", value: !0 },
                            ],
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
                            ],
                            storageKey: "ad_account(is_forced:true)",
                          },
                          {
                            alias: null,
                            args: null,
                            concreteType: "AdsLWIAdGroupSpec",
                            kind: "LinkedField",
                            name: "adgroup_spec",
                            plural: !0,
                            selections: [
                              {
                                alias: null,
                                args: null,
                                concreteType: "AdsCreativeSpecification",
                                kind: "LinkedField",
                                name: "creative",
                                plural: !1,
                                selections: [
                                  {
                                    alias: null,
                                    args: null,
                                    concreteType: "AdObjectStorySpecification",
                                    kind: "LinkedField",
                                    name: "object_story_spec",
                                    plural: !1,
                                    selections: [
                                      {
                                        alias: null,
                                        args: null,
                                        concreteType:
                                          "AdObjectStoryLinkDataSpecification",
                                        kind: "LinkedField",
                                        name: "link_data",
                                        plural: !1,
                                        selections: [
                                          r,
                                          o,
                                          a,
                                          {
                                            alias: null,
                                            args: null,
                                            concreteType:
                                              "AdObjectStoryChildLinkDataSpecification",
                                            kind: "LinkedField",
                                            name: "child_attachments",
                                            plural: !0,
                                            selections: [o],
                                            storageKey: null,
                                          },
                                        ],
                                        storageKey: null,
                                      },
                                      {
                                        alias: null,
                                        args: null,
                                        concreteType:
                                          "AdObjectStoryVideoDataSpecification",
                                        kind: "LinkedField",
                                        name: "video_data",
                                        plural: !1,
                                        selections: [
                                          r,
                                          {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "image_url",
                                            storageKey: null,
                                          },
                                          a,
                                          {
                                            alias: null,
                                            args: null,
                                            kind: "ScalarField",
                                            name: "video_id",
                                            storageKey: null,
                                          },
                                        ],
                                        storageKey: null,
                                      },
                                    ],
                                    storageKey: null,
                                  },
                                ],
                                storageKey: null,
                              },
                            ],
                            storageKey: null,
                          },
                        ],
                        storageKey: null,
                      },
                    ],
                    args: null,
                    argumentDefinitions: [],
                  },
                ],
                storageKey: null,
              },
              {
                kind: "InlineDataFragmentSpread",
                name: "useWAWebBizAdManagementDraftItem_ctwa",
                selections: [
                  {
                    alias: null,
                    args: n,
                    concreteType: "CTWADraftThumbnail",
                    kind: "LinkedField",
                    name: "latest_wa_web_draft_thumbnail",
                    plural: !1,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "url",
                        storageKey: null,
                      },
                    ],
                    storageKey: null,
                  },
                ],
                args: [
                  {
                    kind: "Variable",
                    name: "draft_page_id",
                    variableName: "draft_page_id",
                  },
                ],
                argumentDefinitions: [e],
              },
            ],
            storageKey: null,
          },
        ],
        type: "Query",
        abstractKey: null,
      };
    })();
    a.exports = e;
  },
  null,
);
