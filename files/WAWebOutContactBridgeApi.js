__d(
  "WAWebOutContactBridgeApi",
  ["WAWebDeactivatedVerifiedActiveStore", "WAWebOutContactCollection"],
  function (t, n, r, o, a, i, l) {
    var e = {
      bulkUpsertOutContacts: function (t) {
        var e = t.contacts;
        (o("WAWebOutContactCollection").OutContactCollection.add(
          e.map(function (e) {
            var t = e.firstName,
              n = e.fullName,
              r = e.id;
            return { id: r, fullName: n, firstName: t };
          }),
          { merge: !0, silent: !0 },
        ),
          o("WAWebOutContactCollection").OutContactCollection.trigger(
            "change",
          ));
      },
      bulkRemoveOutContacts: function (t) {
        var e = t.ids;
        (o("WAWebOutContactCollection").OutContactCollection.remove(e),
          e.forEach(
            o("WAWebDeactivatedVerifiedActiveStore")
              .clearDeactivatedContactVerifiedActiveForPn,
          ));
      },
    };
    l.OutContactBridgeApi = e;
  },
  98,
);
