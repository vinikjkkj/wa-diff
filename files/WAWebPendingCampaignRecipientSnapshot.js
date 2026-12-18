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
        var l = m(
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
      if (t == null) return null;
      var n = t.startsWith(e),
        r = await o("WAWebSchemaPendingBusinessBroadcastMessage")
          .getPendingBusinessBroadcastMessageTable()
          .get(t);
      return r == null
        ? n
          ? { type: "unavailable" }
          : null
        : r.pendingBroadcastMessageId !== t
          ? { type: "unavailable" }
          : d(r, n);
    }
    async function c(e) {
      var t = await u(e);
      return t == null || t.type === "unavailable"
        ? { type: "unavailable" }
        : t.type === "legacy"
          ? { type: "legacy" }
          : { recipients: t.recipients, type: "snapshot" };
    }
    function d(e, t) {
      var n,
        a =
          e.mediaMetadata == null
            ? {}
            : r("tryParseJSONMixed")(e.mediaMetadata);
      if (a == null || typeof a != "object" || Array.isArray(a))
        return { type: "unavailable" };
      var i = Object.keys(a),
        l = i.filter(function (e) {
          return e.startsWith("recipientSnapshot");
        });
      if (!t)
        return l.length === 0 &&
          !i.some(function (e) {
            return e.startsWith("coreListOrigin");
          })
          ? { row: e, type: "legacy" }
          : { type: "unavailable" };
      if (
        l.length !== 1 ||
        l[0] !== "recipientSnapshotV1" ||
        !("recipientSnapshotV1" in a) ||
        JSON.stringify(a) !== e.mediaMetadata
      )
        return { type: "unavailable" };
      var s =
        (n = m(a.recipientSnapshotV1)) == null
          ? void 0
          : n.map(function (e) {
              return o("WAWebWidFactory").createUserLidOrThrow(e);
            });
      return s == null
        ? { type: "unavailable" }
        : { recipients: s, row: e, type: "snapshot" };
    }
    function m(e) {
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
      (l.readPendingDispatchMessage = u),
      (l.readPendingCampaignRecipients = c));
  },
  98,
);
