__d(
  "WAWebNewsletterCleanupTasks",
  [
    "WAWebBackendApi",
    "WAWebCommonNewsletterEnums",
    "WAWebNewsletterStorageUtils",
    "WAWebSchemaNewsletterMetadata",
    "WAWebWidFactory",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("requireDeferred")("WAWebNewsletterDeleteChatJob").__setRef(
        "WAWebNewsletterCleanupTasks",
      ),
      s = o(
        "WAWebNewsletterStorageUtils",
      ).mapNewsletterMembershipTypeForStorage(
        o("WAWebCommonNewsletterEnums").NewsletterMembershipType.Guest,
      );
    async function u() {
      var t = await o("WAWebBackendApi").frontendSendAndReceive(
          "getActiveNewsletter",
        ),
        n = t == null ? void 0 : t.toJid(),
        r = await o("WAWebSchemaNewsletterMetadata")
          .getNewsletterMetadataTable()
          .all(),
        a = r
          .filter(function (e) {
            return (
              e.membershipType === s &&
              e.id !== n &&
              !o("WAWebNewsletterStorageUtils").maybeHasValidStatus(e)
            );
          })
          .map(function (e) {
            return e.id;
          });
      if (a.length !== 0) {
        var i = await e.load(),
          l = i.bulkDeleteNewsletterChats;
        await l(a.map(o("WAWebWidFactory").createWid));
      }
    }
    l.deletePreviewNewsletters = u;
  },
  98,
);
