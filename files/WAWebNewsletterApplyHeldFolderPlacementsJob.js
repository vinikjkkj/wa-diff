__d(
  "WAWebNewsletterApplyHeldFolderPlacementsJob",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebSchemaChat",
    "WAWebSyncdOrphan",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      if (t.length !== 0) {
        var n = t.map(function (e) {
          return e.toString();
        });
        try {
          await o("WAWebSyncdOrphan").checkOrphanChats(n);
          var a = await o("WAWebSchemaChat").getChatTable().bulkGet(n, !1),
            i = t.flatMap(function (e, t) {
              var n;
              return ((n = a[t]) == null ? void 0 : n.newsletterShowInAll) ===
                !0
                ? [{ id: e, newsletterShowInAll: !0 }]
                : [];
            });
          i.length > 0 &&
            o("WAWebBackendApi").frontendFireAndForget("chatCollectionUpdate", {
              updates: i,
            });
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[applyHeldChannelPlacements] failed to apply held placements",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
      }
    }
    l.applyHeldChannelPlacements = s;
  },
  98,
);
