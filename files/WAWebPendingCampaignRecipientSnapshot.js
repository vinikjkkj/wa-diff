__d(
  "WAWebPendingCampaignRecipientSnapshot",
  [
    "WAJids",
    "WAWebSchemaPendingBusinessBroadcastMessage",
    "WAWebWidFactory",
    "err",
    "tryParseJSONMixed",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "recipient-snapshot:";
    async function s(t, n) {
      var a = t.mediaMetadata,
        i = t.pendingBroadcastMessageId;
      if (n != null) {
        var l = c(
          n.map(function (e) {
            return e.toString();
          }),
        );
        if (l == null)
          throw r("err")("Invalid pending campaign recipient snapshot");
        var s = a == null ? {} : r("tryParseJSONMixed")(a);
        if (s == null || typeof s != "object" || Array.isArray(s))
          throw r("err")("Invalid pending campaign media metadata");
        ((a = JSON.stringify(
          babelHelpers.extends({}, s, { recipientSnapshotV1: l }),
        )),
          (i = "" + e + i));
      }
      return (
        await o("WAWebSchemaPendingBusinessBroadcastMessage")
          .getPendingBusinessBroadcastMessageTable()
          .create(
            babelHelpers.extends({}, t, {
              mediaMetadata: a,
              pendingBroadcastMessageId: i,
            }),
          ),
        i
      );
    }
    async function u(t) {
      var n;
      if (t == null) return { type: "unavailable" };
      var a = await o("WAWebSchemaPendingBusinessBroadcastMessage")
        .getPendingBusinessBroadcastMessageTable()
        .get(t);
      if (a == null) return { type: "unavailable" };
      if (!t.startsWith(e)) return { type: "legacy" };
      var i = r("tryParseJSONMixed")(a.mediaMetadata);
      if (i == null || typeof i != "object" || !("recipientSnapshotV1" in i))
        return { type: "unavailable" };
      var l =
        (n = c(i.recipientSnapshotV1)) == null
          ? void 0
          : n.map(function (e) {
              return o("WAWebWidFactory").createUserLidOrThrow(e);
            });
      return l == null
        ? { type: "unavailable" }
        : { recipients: l, type: "snapshot" };
    }
    function c(e) {
      if (!Array.isArray(e) || e.length === 0) return null;
      var t = new Set();
      for (var n of e) {
        var r = typeof n == "string" ? o("WAJids").validateLidUserJid(n) : null;
        if (r == null || t.has(r)) return null;
        t.add(r);
      }
      return Array.from(t);
    }
    ((l.persistPendingCampaignMessage = s),
      (l.readPendingCampaignRecipients = u));
  },
  98,
);
