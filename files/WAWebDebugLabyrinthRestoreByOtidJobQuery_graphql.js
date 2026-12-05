__d(
  "WAWebDebugLabyrinthRestoreByOtidJobQuery.graphql",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "device_id" },
        t = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "locally_available_epoch_ids",
        },
        n = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "offline_threading_ids",
        },
        r = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "partial_thread_id",
        },
        o = [
          { kind: "Variable", name: "device_id", variableName: "device_id" },
          {
            kind: "Variable",
            name: "partial_thread_id",
            variableName: "partial_thread_id",
          },
        ],
        a = [
          {
            kind: "Variable",
            name: "offline_threading_ids",
            variableName: "offline_threading_ids",
          },
        ],
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "encrypted_payload",
          storageKey: null,
        },
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "encryption_version",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "epoch_anon_id",
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        c = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "offline_threading_id",
          storageKey: null,
        },
        d = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "timestamp_ms",
          storageKey: null,
        },
        m = [
          { kind: "Variable", name: "eb_device_id", variableName: "device_id" },
          {
            kind: "Variable",
            name: "eb_locally_available_epoch_ids",
            variableName: "locally_available_epoch_ids",
          },
        ],
        p = [
          s,
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "epoch_id",
            storageKey: null,
          },
        ],
        _ = [
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "backward_edge",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "XFBEpochForwardEdge",
            kind: "LinkedField",
            name: "forward_edge",
            plural: !1,
            selections: [
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "auth_public_key",
                storageKey: null,
              },
              {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "encrypted_entropy",
                storageKey: null,
              },
            ],
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "XFBEpochIds",
            kind: "LinkedField",
            name: "from_epoch",
            plural: !1,
            selections: p,
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            concreteType: "XFBEpochIds",
            kind: "LinkedField",
            name: "to_epoch",
            plural: !1,
            selections: p,
            storageKey: null,
          },
        ],
        f = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "__typename",
          storageKey: null,
        };
      return {
        fragment: {
          argumentDefinitions: [e, t, n, r],
          kind: "Fragment",
          metadata: null,
          name: "WAWebDebugLabyrinthRestoreByOtidJobQuery",
          selections: [
            {
              alias: null,
              args: o,
              concreteType: null,
              kind: "LinkedField",
              name: "get_WAMessagingViewerThreadByORF",
              plural: !1,
              selections: [
                {
                  kind: "InlineFragment",
                  selections: [
                    {
                      alias: null,
                      args: a,
                      concreteType: "WALabyrinthMessagesByOfflineThreadingIDs",
                      kind: "LinkedField",
                      name: "messages_by_offline_threading_ids",
                      plural: !1,
                      selections: [
                        {
                          alias: null,
                          args: null,
                          concreteType: null,
                          kind: "LinkedField",
                          name: "messages",
                          plural: !0,
                          selections: [
                            {
                              kind: "InlineDataFragmentSpread",
                              name: "WAWebDebugLabyrinthRestoreResponse_message",
                              selections: [i, l, s, u, c, d],
                              args: null,
                              argumentDefinitions: [],
                            },
                          ],
                          storageKey: null,
                        },
                        {
                          alias: null,
                          args: m,
                          concreteType: "XFBEncryptedBackupsEpochEdge",
                          kind: "LinkedField",
                          name: "epoch_derivation_set",
                          plural: !0,
                          selections: [
                            {
                              kind: "InlineDataFragmentSpread",
                              name: "WAWebDebugLabyrinthRestoreResponse_epochEdge",
                              selections: _,
                              args: null,
                              argumentDefinitions: [],
                            },
                          ],
                          storageKey: null,
                        },
                      ],
                      storageKey: null,
                    },
                  ],
                  type: "WALabyrinthViewerThread",
                  abstractKey: "__isWALabyrinthViewerThread",
                },
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [e, n, r, t],
          kind: "Operation",
          name: "WAWebDebugLabyrinthRestoreByOtidJobQuery",
          selections: [
            {
              alias: null,
              args: o,
              concreteType: null,
              kind: "LinkedField",
              name: "get_WAMessagingViewerThreadByORF",
              plural: !1,
              selections: [
                f,
                {
                  kind: "InlineFragment",
                  selections: [
                    {
                      alias: null,
                      args: a,
                      concreteType: "WALabyrinthMessagesByOfflineThreadingIDs",
                      kind: "LinkedField",
                      name: "messages_by_offline_threading_ids",
                      plural: !1,
                      selections: [
                        {
                          alias: null,
                          args: null,
                          concreteType: null,
                          kind: "LinkedField",
                          name: "messages",
                          plural: !0,
                          selections: [
                            f,
                            {
                              kind: "TypeDiscriminator",
                              abstractKey: "__isWAMessagingMessage",
                            },
                            i,
                            l,
                            s,
                            u,
                            c,
                            d,
                          ],
                          storageKey: null,
                        },
                        {
                          alias: null,
                          args: m,
                          concreteType: "XFBEncryptedBackupsEpochEdge",
                          kind: "LinkedField",
                          name: "epoch_derivation_set",
                          plural: !0,
                          selections: _,
                          storageKey: null,
                        },
                      ],
                      storageKey: null,
                    },
                  ],
                  type: "WALabyrinthViewerThread",
                  abstractKey: "__isWALabyrinthViewerThread",
                },
                u,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: "29182664138027813",
          metadata: {},
          name: "WAWebDebugLabyrinthRestoreByOtidJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
