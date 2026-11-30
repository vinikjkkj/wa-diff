__d(
  "adsVideoPaddingQueriesPreviewMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "adAccountID" },
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "enabledFeatures",
          },
          { defaultValue: null, kind: "LocalArgument", name: "surface" },
          {
            defaultValue: null,
            kind: "LocalArgument",
            name: "targetAspectRatios",
          },
          { defaultValue: null, kind: "LocalArgument", name: "videoIDs" },
        ],
        t = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "aspect_ratio",
          storageKey: null,
        },
        n = {
          alias: null,
          args: [
            {
              fields: [
                {
                  kind: "Variable",
                  name: "ad_account_id",
                  variableName: "adAccountID",
                },
                {
                  kind: "Variable",
                  name: "enabled_features",
                  variableName: "enabledFeatures",
                },
                { kind: "Variable", name: "surface", variableName: "surface" },
                {
                  kind: "Variable",
                  name: "target_aspect_ratios",
                  variableName: "targetAspectRatios",
                },
                {
                  kind: "Variable",
                  name: "video_ids",
                  variableName: "videoIDs",
                },
              ],
              kind: "ObjectValue",
              name: "data",
            },
          ],
          concreteType: "AdsVideoCompositionPreviewResult",
          kind: "LinkedField",
          name: "xfb_ads_video_composition_preview",
          plural: !1,
          selections: [
            {
              alias: null,
              args: null,
              concreteType: "AdsVideoVariantsByAspectRatio",
              kind: "LinkedField",
              name: "results",
              plural: !0,
              selections: [
                t,
                {
                  alias: null,
                  args: null,
                  concreteType: "AdsVideoVariant",
                  kind: "LinkedField",
                  name: "variants",
                  plural: !0,
                  selections: [
                    t,
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "generation_model",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "original_video_id",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "playable_url",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "refusal_reason",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "should_default_on",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "status",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "thumbnail_url",
                      storageKey: null,
                    },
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
        };
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: null,
          name: "adsVideoPaddingQueriesPreviewMutation",
          selections: [{ kind: "CatchField", field: n, to: "RESULT" }],
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "adsVideoPaddingQueriesPreviewMutation",
          selections: [n],
        },
        params: {
          id: "28705288689080081",
          metadata: {},
          name: "adsVideoPaddingQueriesPreviewMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
