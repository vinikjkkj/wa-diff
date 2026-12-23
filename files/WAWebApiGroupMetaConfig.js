__d(
  "WAWebApiGroupMetaConfig",
  ["WAWebSchemaGroupMetaConfig"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      return await o("WAWebSchemaGroupMetaConfig")
        .getGroupMetaConfigTable()
        .get(e);
    }
    async function s() {
      return await o("WAWebSchemaGroupMetaConfig")
        .getGroupMetaConfigTable()
        .all();
    }
    async function u(e) {
      await o("WAWebSchemaGroupMetaConfig")
        .getGroupMetaConfigTable()
        .createOrReplace(e);
    }
    async function c(e) {
      await o("WAWebSchemaGroupMetaConfig").getGroupMetaConfigTable().remove(e);
    }
    ((l.getGroupMetaConfigRow = e),
      (l.getAllGroupMetaConfigRows = s),
      (l.putGroupMetaConfigRow = u),
      (l.removeGroupMetaConfigRow = c));
  },
  98,
);
