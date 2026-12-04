__d(
  "WAWebBizBroadcastCreateFromLinkedMediaJobQuery.graphql",
  ["WAWebBizBroadcastCreateFromLinkedMediaJobQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "fb_page_id" },
        t = { defaultValue: null, kind: "LocalArgument", name: "ig_handle" },
        r = { defaultValue: null, kind: "LocalArgument", name: "source" },
        o = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "thumbnail_size",
        },
        a = [
          {
            fields: [
              {
                kind: "Variable",
                name: "fb_page_id",
                variableName: "fb_page_id",
              },
              {
                kind: "Variable",
                name: "ig_handle",
                variableName: "ig_handle",
              },
              { kind: "Literal", name: "limit", value: 20 },
              {
                kind: "Literal",
                name: "retrieval_mode",
                value: "RECENT_POOL_ENGAGEMENT",
              },
              { kind: "Variable", name: "source", variableName: "source" },
              { kind: "Literal", name: "whole_posts_only", value: !0 },
            ],
            kind: "ObjectValue",
            name: "req",
          },
        ],
        i = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        l = [
          i,
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "like_count",
            storageKey: null,
          },
          {
            alias: "original",
            args: null,
            kind: "ScalarField",
            name: "wa_url",
            storageKey: null,
          },
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "post_id",
            storageKey: null,
          },
          {
            alias: "thumbnail",
            args: [
              {
                kind: "Variable",
                name: "height",
                variableName: "thumbnail_size",
              },
              {
                kind: "Variable",
                name: "width",
                variableName: "thumbnail_size",
              },
            ],
            kind: "ScalarField",
            name: "wa_url",
            storageKey: null,
          },
        ],
        s = {
          kind: "InlineFragment",
          selections: l,
          type: "XWACTWAPhoto",
          abstractKey: null,
        },
        u = {
          alias: null,
          args: null,
          concreteType: "XWACTWAIGPhoto",
          kind: "LinkedField",
          name: "ig_media",
          plural: !0,
          selections: l,
          storageKey: null,
        },
        c = [i];
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o],
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizBroadcastCreateFromLinkedMediaJobQuery",
          selections: [
            {
              alias: null,
              args: a,
              concreteType: "TCTWALinkedMediaResponse",
              kind: "LinkedField",
              name: "ctwa_linked_media",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "media",
                  plural: !0,
                  selections: [s],
                  storageKey: null,
                },
                u,
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [r, e, t, o],
          kind: "Operation",
          name: "WAWebBizBroadcastCreateFromLinkedMediaJobQuery",
          selections: [
            {
              alias: null,
              args: a,
              concreteType: "TCTWALinkedMediaResponse",
              kind: "LinkedField",
              name: "ctwa_linked_media",
              plural: !1,
              selections: [
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "media",
                  plural: !0,
                  selections: [
                    {
                      alias: null,
                      args: null,
                      kind: "ScalarField",
                      name: "__typename",
                      storageKey: null,
                    },
                    s,
                    {
                      kind: "InlineFragment",
                      selections: c,
                      type: "Node",
                      abstractKey: "__isNode",
                    },
                    {
                      kind: "InlineFragment",
                      selections: c,
                      type: "CollectionSlideshowMedia",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: c,
                      type: "DynamicFeedAdAttachmentMedia",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: c,
                      type: "GenericAttachmentMedia",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: c,
                      type: "MontageImage",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: c,
                      type: "MontageVideo",
                      abstractKey: null,
                    },
                  ],
                  storageKey: null,
                },
                u,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "WAWebBizBroadcastCreateFromLinkedMediaJobQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastCreateFromLinkedMediaJobQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
