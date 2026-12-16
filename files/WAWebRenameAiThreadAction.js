__d(
  "WAWebRenameAiThreadAction",
  [
    "WALogger",
    "WAWebAiThreadTypeUtils",
    "WAWebBulkCreateOrUpdateThreadsMetadata",
    "WAWebThreadJourneyLogger",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    async function c(t, n, r) {
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[renameAiThreadAction]: Start",
            ])),
        ),
        t.title !== n)
      ) {
        (o("WAWebThreadJourneyLogger").ThreadJourneyLogger.logThreadRename(
          t.id,
          t.creationTimestamp,
        ),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[renameAiThreadAction]: Call renameAiThreadTitle job",
              ])),
          ));
        var a = {
          threadId: t.id,
          chatId: r,
          lastMessageTimestamp: t.lastMessageTimestamp,
          creationTimestamp: t.creationTimestamp,
          aiThreadInfo: o("WAWebAiThreadTypeUtils").getAiThreadInfoFromType(
            n,
            t.aiThreadType,
          ),
        };
        (await o(
          "WAWebBulkCreateOrUpdateThreadsMetadata",
        ).bulkCreateOrUpdateThreadsMetadata([a]),
          t.set({ title: n }));
      }
      o("WALogger").LOG(
        u ||
          (u = babelHelpers.taggedTemplateLiteralLoose([
            "[renameAiThreadAction]: End",
          ])),
      );
    }
    l.renameAiThreadAction = c;
  },
  98,
);
