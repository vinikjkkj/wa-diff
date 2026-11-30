__d(
  "AdsUEditorPreflightCompetitiveIndustryBenchmarkingPopover_contents.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = {
        alias: null,
        args: null,
        kind: "ScalarField",
        name: "text",
        storageKey: null,
      };
      return {
        argumentDefinitions: [],
        kind: "Fragment",
        metadata: null,
        name: "AdsUEditorPreflightCompetitiveIndustryBenchmarkingPopover_contents",
        selections: [
          {
            alias: null,
            args: null,
            concreteType: "XFBURCIndividualContent",
            kind: "LinkedField",
            name: "recommendation_contents",
            plural: !0,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "recommendation_id",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                concreteType: "XFBURCTooltip",
                kind: "LinkedField",
                name: "tooltip",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "XFBURCTextWithEntities",
                    kind: "LinkedField",
                    name: "title",
                    plural: !1,
                    selections: [e],
                    storageKey: null,
                  },
                  {
                    alias: null,
                    args: null,
                    concreteType: "XFBURCTextWithEntities",
                    kind: "LinkedField",
                    name: "calculation_description",
                    plural: !0,
                    selections: [
                      e,
                      {
                        args: null,
                        kind: "FragmentSpread",
                        name: "URCTextWithRangesContainer_textWithEntities",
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
        type: "XFBURCAPIGetContentResponseObject",
        abstractKey: null,
      };
    })();
    a.exports = e;
  },
  null,
);
