__d(
  "AdsReelsTrendingAdsUtilsPublisherTopicsQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = [
          { defaultValue: null, kind: "LocalArgument", name: "ad_account_id" },
        ],
        t = [
          {
            alias: null,
            args: null,
            concreteType: "XFBRTAProgramMembershipAPI",
            kind: "LinkedField",
            name: "xfb_rta_program_membership",
            plural: !1,
            selections: [
              {
                alias: null,
                args: [
                  {
                    kind: "Variable",
                    name: "ad_account_id",
                    variableName: "ad_account_id",
                  },
                ],
                concreteType: "XFBRTAPublisherTopicResponse",
                kind: "LinkedField",
                name: "publisher_topics",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "XFBRTAPublisherTopic",
                    kind: "LinkedField",
                    name: "topics",
                    plural: !0,
                    selections: [
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "topic_key",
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
        ];
      return {
        fragment: {
          argumentDefinitions: e,
          kind: "Fragment",
          metadata: { catchTo: "RESULT" },
          name: "AdsReelsTrendingAdsUtilsPublisherTopicsQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsReelsTrendingAdsUtilsPublisherTopicsQuery",
          selections: t,
        },
        params: {
          id: "25607094672252210",
          metadata: {},
          name: "AdsReelsTrendingAdsUtilsPublisherTopicsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
