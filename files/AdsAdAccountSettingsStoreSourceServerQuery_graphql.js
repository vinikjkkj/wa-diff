__d(
  "AdsAdAccountSettingsStoreSourceServerQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "ad_account_id" },
        ],
        t = [
          {
            kind: "Variable",
            name: "ad_account_id",
            variableName: "ad_account_id",
          },
        ],
        n = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "status",
          storageKey: null,
        },
        r = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "timestamp",
          storageKey: null,
        },
        o = {
          alias: null,
          args: null,
          concreteType: "AdsAdAccountSettingsFeatureStickyEntry",
          kind: "LinkedField",
          name: "feature_sticky_entries",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "feature_name",
              storageKey: null,
            },
            n,
            r,
          ],
          storageKey: null,
        },
        a = {
          alias: null,
          args: null,
          concreteType: "AdsAdAccountSettingsVideoOptimizationStickyEntry",
          kind: "LinkedField",
          name: "video_optimization_sticky_entries",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "optimization",
              storageKey: null,
            },
            n,
            r,
          ],
          storageKey: null,
        },
        i = {
          alias: null,
          args: null,
          concreteType: "AdsAdAccountSettingsL1AESourceStickyEntry",
          kind: "LinkedField",
          name: "l1ae_source_sticky_entries",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "container",
              storageKey: null,
            },
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "source",
              storageKey: null,
            },
            n,
            r,
          ],
          storageKey: null,
        },
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "is_video_gen_survey_exhausted",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          concreteType: "AdsAdAccountSettingsMultiMediaStickyEntry",
          kind: "LinkedField",
          name: "multi_media_sticky_entries",
          plural: !0,
          selections: [
            {
              alias: null,
              args: null,
              kind: "ScalarField",
              name: "feature",
              storageKey: null,
            },
            n,
            r,
          ],
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "is_genai_adoption_survey_exhausted",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "AdsAdAccountSettingsStoreSourceServerQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdsAdAccountSettings",
              kind: "LinkedField",
              name: "ads_ad_account_settings_from_ad_account",
              plural: !1,
              selections: [o, a, i, l, s, u],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsAdAccountSettingsStoreSourceServerQuery",
          selections: [
            {
              alias: null,
              args: t,
              concreteType: "AdsAdAccountSettings",
              kind: "LinkedField",
              name: "ads_ad_account_settings_from_ad_account",
              plural: !1,
              selections: [
                o,
                a,
                i,
                l,
                s,
                u,
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "id",
                  storageKey: null,
                },
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "28816475441338387",
          metadata: {},
          name: "AdsAdAccountSettingsStoreSourceServerQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
