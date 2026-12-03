__d(
  "MAWSeedSacSnippets",
  ["MpsTypes", "MpsWorkerCacheServices", "WAJids", "WAWaitForUserUnblocked"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t = e.seeds;
      if (t.length !== 0) {
        var n = [],
          r = [];
        for (var a of t) {
          var i = a.chatJid,
            l = a.snippetMessageOtid,
            s = o("WAJids").unsafeCoerceToChatJid(i);
          if (l == null) {
            r.push(s);
            continue;
          }
          n.push([
            s,
            {
              changeType: "new",
              context: {
                actorFbid: null,
                targetMessageId: o("MpsTypes").toMessageId(l),
                timestampMs: 0,
                type: "message_send",
              },
              origin: "authoritative",
            },
          ]);
        }
        await o("WAWaitForUserUnblocked").waitForUserUnblocked();
        var u = o("MpsWorkerCacheServices").getMpsWorkerCacheServices();
        await Promise.all([
          u.applySnippetActivityContexts(n, { isSeed: !0 }),
          u.recomputeSnippetsFromLatestActivity(r, { isSeed: !0 }),
        ]);
      }
    }
    l.seedSacSnippets = e;
  },
  98,
);
