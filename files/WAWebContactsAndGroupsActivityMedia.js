__d(
  "WAWebContactsAndGroupsActivityMedia",
  [
    "WAWebContactsAndGroupsDBStoredMessages",
    "WAWebMsgCollection",
    "WAWebPonyfillsIdleCallback",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 50,
      s = new Set();
    function u(e) {
      return s.has(e);
    }
    async function c(e, t) {
      t === void 0 &&
        (t = function () {
          return !0;
        });
      var n = e.filter(function (e) {
          return (
            o("WAWebMsgCollection").MsgCollection.get(e.id) == null &&
            !s.has(e.id.toString())
          );
        }),
        r = n.map(function (e) {
          return e.id.toString();
        });
      r.forEach(function (e) {
        return s.add(e);
      });
      try {
        await m(n, t);
      } finally {
        r.forEach(function (e) {
          return s.delete(e);
        });
      }
    }
    async function d(e, t) {
      if (e.length === 0) return new Set();
      var n = await o(
        "WAWebContactsAndGroupsDBStoredMessages",
      ).getStoredMsgRows(e);
      return (
        await c(n, t),
        new Set(
          n.map(function (e) {
            return e.id.toString();
          }),
        )
      );
    }
    async function m(t, n) {
      t.length === 0 ||
        !n() ||
        (await o("WAWebMsgCollection").MsgCollection.processMultipleMessages(
          void 0,
          t.slice(0, e),
          { add: "search" },
          "msgCollectionGetAllMedia",
        ),
        t.length > e &&
          (await new Promise(function (e) {
            return o("WAWebPonyfillsIdleCallback").requestIdleCallback(e);
          }),
          await m(t.slice(e), n)));
    }
    ((l.isActivityMediaLoading = u),
      (l.loadActivityMedia = c),
      (l.loadActivityMediaByKey = d));
  },
  98,
);
