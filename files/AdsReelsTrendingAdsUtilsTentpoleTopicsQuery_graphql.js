__d(
  "AdsReelsTrendingAdsUtilsTentpoleTopicsQuery.graphql",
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
                concreteType: "XFBRTATentpoleTopicResponse",
                kind: "LinkedField",
                name: "tentpole_topics",
                plural: !1,
                selections: [
                  {
                    alias: null,
                    args: null,
                    concreteType: "XFBRTATentpoleTopic",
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
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "program_id",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "start_date",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "end_date",
                        storageKey: null,
                      },
                      {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "status",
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
          name: "AdsReelsTrendingAdsUtilsTentpoleTopicsQuery",
          selections: t,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: e,
          kind: "Operation",
          name: "AdsReelsTrendingAdsUtilsTentpoleTopicsQuery",
          selections: t,
        },
        params: {
          id: "27863657399976303",
          metadata: {},
          name: "AdsReelsTrendingAdsUtilsTentpoleTopicsQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
