__d(
  "WAWebIsOnLeadListInStorage",
  [
    "WAWebDBLabelAssociationDatabaseApi",
    "WAWebLeadListConstants",
    "WAWebLeadStageMembership",
    "WAWebSchemaLabel",
    "WAWebSchemaLabelAssociation",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = String(e),
        n = o("WAWebLeadStageMembership").alternateSpelling(t),
        r = n != null ? [t, n] : [t],
        a = await Promise.all([
          o("WAWebSchemaLabel").getLabelTable().all(),
          o("WAWebDBLabelAssociationDatabaseApi").queryLocalLabelAssociations(
            r.map(function (e) {
              return {
                associationId: e,
                type: o("WAWebSchemaLabelAssociation").LabelAssociationType.Jid,
              };
            }),
          ),
        ]),
        i = a[0],
        l = a[1],
        s = new Set(
          i
            .filter(function (e) {
              return o("WAWebLeadListConstants").isLeadListPredefinedId(
                e.predefinedId,
              );
            })
            .map(function (e) {
              return e.id;
            }),
        );
      return l.some(function (e) {
        return s.has(e.labelId);
      });
    }
    l.isOnLeadListInStorage = e;
  },
  98,
);
