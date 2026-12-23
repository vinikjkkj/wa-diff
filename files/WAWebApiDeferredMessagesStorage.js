__d(
  "WAWebApiDeferredMessagesStorage",
  ["WAWebSchemaDeferredMessagesStorage", "WAWebWorkerStorageUtils"],
  function (t, n, r, o, a, i, l) {
    async function e() {
      return (
        (await o("WAWebSchemaDeferredMessagesStorage").getTable().count()) > 0
      );
    }
    function s() {
      return o("WAWebSchemaDeferredMessagesStorage")
        .getTable()
        .all()
        .then(function (e) {
          return e.map(function (e) {
            return {
              id: e.id,
              type: e.type,
              plaintext: e.plaintext,
              info: e.info,
              paymentInfo: e.paymentInfo,
              bizInfo: e.bizInfo,
            };
          });
        });
    }
    function u(e) {
      var t = e.map(function (e) {
        return {
          id: e.id,
          type: e.type,
          plaintext: e.plaintext,
          info: e.info,
          paymentInfo: e.paymentInfo,
          bizInfo: e.bizInfo,
        };
      });
      return o("WAWebWorkerStorageUtils")
        .getStorage()
        .lock(
          ["deferred_messages"],
          async function (e) {
            var n = e[0];
            await n.bulkCreateOrReplace(t);
          },
          "updateDeferredMessages",
        );
    }
    function c(e) {
      return o("WAWebSchemaDeferredMessagesStorage").getTable().remove(e);
    }
    ((l.hasDeferredMessages = e),
      (l.getDeferredMessages = s),
      (l.updateDeferredMessages = u),
      (l.deleteDeferredMessage = c));
  },
  98,
);
