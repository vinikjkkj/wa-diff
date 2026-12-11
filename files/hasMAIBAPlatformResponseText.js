__d(
  "hasMAIBAPlatformResponseText",
  [
    "MAIBAGeoPreambleLayout",
    "RelayHooks",
    "getMAIBANotificationSnippetFromResponse",
    "hasMAIBAPlatformResponseText_response.graphql",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("hasMAIBAPlatformResponseText_response.graphql"));
    function u(e, t) {
      return e.some(function (e) {
        var n, a;
        return (
          ((t == null ? void 0 : t.excludeServerPreamble) !== !0 ||
            !o("MAIBAGeoPreambleLayout").isMAIBAGeoPreambleOnlyResponse(
              e.response_json,
              e.texts_with_entities,
            )) &&
          ((n =
            (a = r("getMAIBANotificationSnippetFromResponse")(
              e.response_json,
              e.texts_with_entities,
            )) == null
              ? void 0
              : a.trim().length) != null
            ? n
            : 0) > 0
        );
      });
    }
    function c(e) {
      return o("RelayHooks").readInlineData(s, e).response_json;
    }
    function d(e, t) {
      return u(
        e.map(function (e) {
          var t = o("RelayHooks").readInlineData(s, e);
          return {
            response_json: t.response_json,
            texts_with_entities: t.texts_with_entities.map(function (e) {
              var t;
              return {
                inlineBlocks: ((t = e.entities) != null ? t : []).map(
                  function (e) {
                    var t;
                    return {
                      blockType:
                        (t = e.inline_block) == null ? void 0 : t.block_type,
                      length: e.length,
                      offset: e.offset,
                    };
                  },
                ),
                text: e.text,
              };
            }),
          };
        }),
        t,
      );
    }
    ((l.hasMAIBAPlatformResponseTextInSources = u),
      (l.getMAIBAPlatformResponseJson = c),
      (l.hasMAIBAPlatformResponseText = d));
  },
  98,
);
