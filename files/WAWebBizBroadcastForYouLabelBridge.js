__d(
  "WAWebBizBroadcastForYouLabelBridge",
  [
    "WAWebSchemaLabel",
    "WAWebSchemaLabelAssociation",
    "WAWebSyncdGetChat",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    async function s() {
      var e = await Promise.all([
          o("WAWebSchemaLabel").getLabelTable().all(),
          o("WAWebSchemaLabelAssociation").getLabelAssociationTable().all(),
        ]),
        t = e[0],
        n = e[1],
        r = new Set(
          t.filter(u).map(function (e) {
            return e.id;
          }),
        );
      return c(
        n.filter(function (e) {
          return (
            e.type ===
              o("WAWebSchemaLabelAssociation").LabelAssociationType.Jid &&
            r.has(e.labelId) &&
            o("WAWebWidFactory").createWid(e.associationId).isRegularUser()
          );
        }),
        0,
      );
    }
    function u(t) {
      var n;
      return (
        t.type === o("WAWebSchemaLabel").ListType.CUSTOM ||
        (t.type == null && ((n = t.predefinedId) != null ? n : e) === e)
      );
    }
    async function c(e, t) {
      if (t >= e.length) return null;
      var n = e[t],
        r = await o("WAWebSyncdGetChat").resolveChatForMutationIndex(
          o("WAWebWidFactory").createWid(n.associationId),
        );
      return r.success ? n.labelId : c(e, t + 1);
    }
    l.findLabelWithIndividualChat = s;
  },
  98,
);
