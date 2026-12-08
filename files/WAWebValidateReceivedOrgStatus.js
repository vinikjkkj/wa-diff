__d(
  "WAWebValidateReceivedOrgStatus",
  [
    "JSResourceForInteraction",
    "WAWebHandleMsgTypes",
    "WAWebLazyLoadedRetriable",
    "WAWebOrgStatusTarget",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("WAWebLazyLoadedRetriable")(async function () {
      return r("JSResourceForInteraction")("WAWebOrgStatusReceiveChecks")
        .__setRef("WAWebValidateReceivedOrgStatus")
        .load();
    }, "OrgStatusReceiveChecks");
    async function s(t, n) {
      if (
        !(
          t.type !== o("WAWebHandleMsgTypes").MESSAGE_TYPE.OTHER_STATUS ||
          n == null
        )
      ) {
        var r = {
          audienceMetadata: n.statusAudienceMetadata,
          statusOrgId: t.statusOrgId,
          statusSetting: t.statusSetting,
        };
        if (o("WAWebOrgStatusTarget").namesOrgTarget(r)) {
          var a = await e(),
            i = a.checkReceivedOrgStatus;
          await i({ author: t.author, msg: n, targets: r });
        }
      }
    }
    l.validateReceivedOrgStatus = s;
  },
  98,
);
