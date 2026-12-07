__d(
  "WAWebBizBroadcastForYouLabelBridge",
  ["WAWebSchemaLabelAssociation", "WAWebSyncdGetChat", "WAWebWidFactory"],
  function (t, n, r, o, a, i, l) {
    async function e() {
      var e = await o("WAWebSchemaLabelAssociation")
        .getLabelAssociationTable()
        .all();
      return s(
        e.filter(function (e) {
          return (
            e.type ===
              o("WAWebSchemaLabelAssociation").LabelAssociationType.Jid &&
            o("WAWebWidFactory").createWid(e.associationId).isRegularUser()
          );
        }),
        0,
      );
    }
    async function s(e, t) {
      if (t >= e.length) return null;
      var n = e[t],
        r = await o("WAWebSyncdGetChat").resolveChatForMutationIndex(
          o("WAWebWidFactory").createWid(n.associationId),
        );
      return r.success ? n.labelId : s(e, t + 1);
    }
    l.findLabelWithIndividualChat = e;
  },
  98,
);
