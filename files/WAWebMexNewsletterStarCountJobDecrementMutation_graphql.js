__d(
  "WAWebMexNewsletterStarCountJobDecrementMutation.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "input" },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "newsletter_id",
        },
        n = [
          {
            alias: null,
            args: [
              { kind: "Variable", name: "input", variableName: "input" },
              {
                kind: "Variable",
                name: "newsletter_id",
                variableName: "newsletter_id",
              },
            ],
            concreteType: "XWA2NewsletterMutationResponse",
            kind: "LinkedField",
            name: "xwa2_newsletter_counter_decrement",
            plural: !1,
            selections: [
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
        ];
      return {
        fragment: {
          argumentDefinitions: [e, t],
          kind: "Fragment",
          metadata: null,
          name: "WAWebMexNewsletterStarCountJobDecrementMutation",
          selections: n,
          type: "Mutation",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [t, e],
          kind: "Operation",
          name: "WAWebMexNewsletterStarCountJobDecrementMutation",
          selections: n,
        },
        params: {
          id: "29205792952420958",
          metadata: {},
          name: "WAWebMexNewsletterStarCountJobDecrementMutation",
          operationKind: "mutation",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
