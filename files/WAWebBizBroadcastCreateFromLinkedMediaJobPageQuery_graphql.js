__d(
  "WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery.graphql",
  ["WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery_facebookRelayOperation"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      var e = { defaultValue: null, kind: "LocalArgument", name: "cursor" },
        t = { defaultValue: null, kind: "LocalArgument", name: "fb_page_id" },
        r = { defaultValue: null, kind: "LocalArgument", name: "ig_handle" },
        o = { defaultValue: null, kind: "LocalArgument", name: "source" },
        a = {
          defaultValue: null,
          kind: "LocalArgument",
          name: "thumbnail_size",
        },
        i = [
          {
            fields: [
              { kind: "Variable", name: "cursor", variableName: "cursor" },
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
                value: "PAGINATED_RECENCY",
              },
              { kind: "Variable", name: "source", variableName: "source" },
              { kind: "Literal", name: "whole_posts_only", value: !0 },
            ],
            kind: "ObjectValue",
            name: "req",
          },
        ],
        l = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "cursor",
          storageKey: null,
        },
        s = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "more_results_available",
          storageKey: null,
        },
        u = {
          alias: null,
          args: null,
          kind: "ScalarField",
          name: "id",
          storageKey: null,
        },
        c = [
          u,
          {
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "created_time",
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
        d = {
          kind: "InlineFragment",
          selections: c,
          type: "XWACTWAPhoto",
          abstractKey: null,
        },
        m = {
          alias: null,
          args: null,
          concreteType: "XWACTWAIGPhoto",
          kind: "LinkedField",
          name: "ig_media",
          plural: !0,
          selections: c,
          storageKey: null,
        },
        p = [u];
      return {
        fragment: {
          argumentDefinitions: [e, t, r, o, a],
          kind: "Fragment",
          metadata: null,
          name: "WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery",
          selections: [
            {
              alias: null,
              args: i,
              concreteType: "TCTWALinkedMediaResponse",
              kind: "LinkedField",
              name: "ctwa_linked_media",
              plural: !1,
              selections: [
                l,
                s,
                {
                  alias: null,
                  args: null,
                  concreteType: null,
                  kind: "LinkedField",
                  name: "media",
                  plural: !0,
                  selections: [d],
                  storageKey: null,
                },
                m,
              ],
              storageKey: null,
            },
          ],
          type: "Query",
          abstractKey: null,
        },
        kind: "Request",
        operation: {
          argumentDefinitions: [o, t, r, e, a],
          kind: "Operation",
          name: "WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery",
          selections: [
            {
              alias: null,
              args: i,
              concreteType: "TCTWALinkedMediaResponse",
              kind: "LinkedField",
              name: "ctwa_linked_media",
              plural: !1,
              selections: [
                l,
                s,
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
                    d,
                    {
                      kind: "InlineFragment",
                      selections: p,
                      type: "Node",
                      abstractKey: "__isNode",
                    },
                    {
                      kind: "InlineFragment",
                      selections: p,
                      type: "CollectionSlideshowMedia",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: p,
                      type: "DynamicFeedAdAttachmentMedia",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: p,
                      type: "GenericAttachmentMedia",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: p,
                      type: "MontageImage",
                      abstractKey: null,
                    },
                    {
                      kind: "InlineFragment",
                      selections: p,
                      type: "MontageVideo",
                      abstractKey: null,
                    },
                  ],
                  storageKey: null,
                },
                m,
              ],
              storageKey: null,
            },
          ],
        },
        params: {
          id: n(
            "WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery_facebookRelayOperation",
          ),
          metadata: {},
          name: "WAWebBizBroadcastCreateFromLinkedMediaJobPageQuery",
          operationKind: "query",
          text: null,
        },
      };
    })();
    a.exports = e;
  },
  null,
);
