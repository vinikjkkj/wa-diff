__d(
  "MAWGetThreadConsistencyInfo",
  ["MpsSnippetsCacheService", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = async function (t) {
      if (t.action === "GET_SNIPPETS_INFO") {
        var e = await o("MpsSnippetsCacheService")
            .getMpsSnippetsCacheService()
            .computeCachePayloadFromScratch(
              t.chatJids.map(function (e) {
                return e.toString();
              }),
            ),
          n = new Map(e);
        return {
          snippetsInfo: t.chatJids.map(function (e) {
            var t = n.get(e.toString());
            return t == null
              ? void 0
              : {
                  snippet: t.value.snippet,
                  snippetNewestIncomingMsgsMetadata:
                    t.value.snippetNewestIncomingMsgs,
                };
          }),
        };
      }
      if (t.action === "MSG_ELIGIBLE_FOR_SNIPPET_RECALCULATION")
        return { isSnippetEligible: !0 };
      throw r("err")("Invalid params type");
    };
    l.getThreadConsistencyInfo = e;
  },
  98,
);
