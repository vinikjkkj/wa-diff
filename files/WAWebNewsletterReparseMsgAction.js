__d(
  "WAWebNewsletterReparseMsgAction",
  [
    "WAWebBackendApi",
    "WAWebHandleMsgTypes",
    "WAWebNewsletterDBRevokedQuotes",
    "WAWebNewsletterFutureProofUtils",
    "WAWebNewsletterUpdateMsgsRecordsJob",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.futureproofBuffer,
        n = e.futureproofSubtype,
        r = e.futureproofType;
      if (t != null || r == null) return e;
      var a = o("WAWebNewsletterFutureProofUtils").isMsgSupported(e),
        i = a.supported;
      if (!i) return e;
      var l = babelHelpers.extends({}, e, {
          type: r,
          kind: r,
          subtype: n,
          futureproofType: void 0,
          futureproofSubtype: void 0,
        }),
        s = await o(
          "WAWebNewsletterDBRevokedQuotes",
        ).replaceRevokedNewsletterQuotes([l]),
        u = s[0];
      return (
        await o("WAWebNewsletterUpdateMsgsRecordsJob").addNewsletterMsgsRecords(
          [u],
        ),
        await o("WAWebBackendApi").frontendSendAndReceive("updateMessageUI", {
          msg: u,
          chatId: e.id.remote,
          messageOverwriteOption: o("WAWebHandleMsgTypes")
            .MessageOverwriteOption.RETRY,
        }),
        u
      );
    }
    l.reparseNewsletterMsg = e;
  },
  98,
);
