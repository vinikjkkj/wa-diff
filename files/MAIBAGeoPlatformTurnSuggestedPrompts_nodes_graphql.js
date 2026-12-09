__d(
  "MAIBAGeoPlatformTurnSuggestedPrompts_nodes.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
      argumentDefinitions: [],
      kind: "Fragment",
      metadata: { plural: !0 },
      name: "MAIBAGeoPlatformTurnSuggestedPrompts_nodes",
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
          name: "role",
          storageKey: null,
        },
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "user_type",
          storageKey: null,
        },
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "offline_threading_id",
          storageKey: null,
        },
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "bot_invocation_message_otid",
          storageKey: null,
        },
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "bot_request_id",
          storageKey: null,
        },
        {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "bot_response_id",
          storageKey: null,
        },
        {
          alias: null,
          args: null,
          concreteType: "MAIBAResponseData",
          kind: "LinkedField",
          name: "responses",
          plural: !0,
          selections: [
            {
              kind: "InlineDataFragmentSpread",
              name: "hasMAIBAPlatformResponseText_response",
              selections: [
                {
                  alias: null,
                  args: null,
                  kind: "ScalarField",
                  name: "response_json",
                  storageKey: null,
                },
                {
                  alias: null,
                  args: null,
                  concreteType: "MAIBATextWithEntities",
                  kind: "LinkedField",
                  name: "texts_with_entities",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "text",
                      storageKey: null,
                    },
                    {
                      alias: null,
                      args: null,
                      concreteType: "MAIBATextEntity",
                      kind: "LinkedField",
                      name: "entities",
                      plural: !0,
                      selections: [
                        {
                          alias: null,
                          args: null,
                          kind: "ScalarField",
                          name: "offset",
                          storageKey: null,
                        },
                        {
                          alias: null,
                          args: null,
                          kind: "ScalarField",
                          name: "length",
                          storageKey: null,
                        },
                        {
                          alias: "inline_block",
                          args: null,
                          concreteType: null,
                          kind: "LinkedField",
                          name: "data",
                          plural: !1,
                          selections: [
                            {
                              alias: null,
                              args: null,
                              kind: "ScalarField",
                              name: "__typename",
                              storageKey: null,
                            },
                            {
                              kind: "InlineFragment",
                              selections: [
                                {
                                  alias: null,
                                  args: null,
                                  kind: "ScalarField",
                                  name: "block_type",
                                  storageKey: null,
                                },
                              ],
                              type: "MAIBATextEntityDataInlineBlock",
                              abstractKey: null,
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
      ],
      type: "MAIBAConversationNode",
      abstractKey: null,
    };
    a.exports = e;
  },
  null,
);
