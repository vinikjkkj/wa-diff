__d(
  "WhatsAppBizxPlatformPhoneProfileContainer_useEvaluateBusinessCreationCaptchaQuery.graphql",
  [
    "WhatsAppBizxPlatformPhoneProfileContainer_useEvaluateBusinessCreationCaptchaQuery_facebookRelayOperation",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "businessID" },
        t = { defaultValue: null, kind: "LocalArgument", name: "surface" },
        r = [
          {
            alias: null,
            args: [
              {
                kind: "Variable",
                name: "business_id",
                variableName: "businessID",
              },
              { kind: "Variable", name: "surface", variableName: "surface" },
            ],
            kind: "ScalarField",
            name: "xfb_evaluate_business_creation_captcha",
            storageKey: null,
          },
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "WhatsAppBizxPlatformPhoneProfileContainer_useEvaluateBusinessCreationCaptchaQuery",
          selections: r,
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "WhatsAppBizxPlatformPhoneProfileContainer_useEvaluateBusinessCreationCaptchaQuery",
          selections: r,
        },
        params: {
          id: n(
            "WhatsAppBizxPlatformPhoneProfileContainer_useEvaluateBusinessCreationCaptchaQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WhatsAppBizxPlatformPhoneProfileContainer_useEvaluateBusinessCreationCaptchaQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
