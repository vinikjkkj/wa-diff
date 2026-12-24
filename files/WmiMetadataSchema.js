__d(
  "WmiMetadataSchema",
  [
    "MAWWormOdsLogger",
    "MpsErrors",
    "Promise",
    "WAHex",
    "WmiErrorReport",
    "WmiReportIfFails",
    "Worm",
    "WormEarAsync",
    "WormIDbDriverEarAsync",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        autoIncrement: !0,
        indexes: { deviceJid: { fields: ["deviceJid"], unique: !1 } },
        nonEncryptedFields: [
          "action",
          "isArchived",
          "isConfirmed",
          "isNotified",
          "ts",
        ],
        primaryKey: "deviceChangeAlertsId",
        secure: !0,
      },
      u = { autoIncrement: !1, indexes: {}, primaryKey: "key", secure: !0 },
      c = { autoIncrement: !1, indexes: {}, primaryKey: "jid", secure: !0 },
      d = { autoIncrement: !1, indexes: {}, primaryKey: "userJid", secure: !0 },
      m = {
        autoIncrement: !1,
        indexes: {},
        primaryKey: "taskName",
        secure: !0,
      },
      p = {
        appSettings: u,
        deviceChangeAlerts: s,
        ephemeralSyncResponseBackoff: d,
        recurringTasks: m,
        threads: c,
      };
    function _(t) {
      var r = t.blockingErrorThreshold,
        a = t.dbName,
        i = t.onBlockingError,
        l = t.qplEvent,
        s = t.strEncKey,
        u = o("WAHex").parseHex(s),
        c = "messenger_web_metadata",
        d = new (o("WormEarAsync").WormEarAsync)(p, c, u),
        m = null,
        _ = new (o("Worm").WormDatabase)(
          new (o("WormIDbDriverEarAsync").WormIDbDriverEarAsync)(
            a,
            c,
            p,
            d,
            o("MAWWormOdsLogger").wormOdsWorkerLogger,
            {
              blockingErrorThreshold: r,
              onBlockingError: i,
              onTransactionError: function (r) {
                if (r instanceof o("WormEarAsync").DecryptionError)
                  if (
                    (o("WmiErrorReport").reportWmiError(
                      o("MpsErrors").MpsErrors.error(
                        "entity_decryption_failed",
                        "EAR decryption error in store: %s. Dropping corrupted entity %s (%s)",
                        r.store,
                        r.maybeHashedPk,
                        r.message,
                      ),
                    ),
                    r.store === "deviceChangeAlerts")
                  ) {
                    var t = r.maybeHashedPk;
                    o("WmiReportIfFails").wmiReportIfFails(
                      function () {
                        var r, o;
                        return (r =
                          (o = m) == null
                            ? void 0
                            : o.runInTransaction(
                                ["deviceChangeAlerts"],
                                "readwrite",
                                function (e) {
                                  return t != null
                                    ? e.stores.deviceChangeAlerts.delete(t)
                                    : e.stores.deviceChangeAlerts.clear();
                                },
                                "delete-corrupted-entity",
                              )) != null
                          ? r
                          : (e || (e = n("Promise"))).resolve();
                      },
                      function (e, t) {
                        return o("MpsErrors").MpsErrors.classify(e, t, "infra");
                      },
                      "delete_corrupted_metadata_entity",
                      { loggerTags: ["wmi_metadata_write"] },
                    );
                  } else if (r.store === "appSettings") {
                    var a = r.maybeHashedPk;
                    o("WmiReportIfFails").wmiReportIfFails(
                      function () {
                        var t, r;
                        return (t =
                          (r = m) == null
                            ? void 0
                            : r.runInTransaction(
                                ["appSettings"],
                                "readwrite",
                                function (e) {
                                  return a != null
                                    ? e.stores.appSettings.delete(a)
                                    : e.stores.appSettings.clear();
                                },
                                "delete-corrupted-entity",
                              )) != null
                          ? t
                          : (e || (e = n("Promise"))).resolve();
                      },
                      function (e, t) {
                        return o("MpsErrors").MpsErrors.classify(e, t, "infra");
                      },
                      "delete_corrupted_metadata_entity",
                      { loggerTags: ["wmi_metadata_write"] },
                    );
                  } else if (r.store === "threads") {
                    var i = r.maybeHashedPk;
                    o("WmiReportIfFails").wmiReportIfFails(
                      function () {
                        var t, r;
                        return (t =
                          (r = m) == null
                            ? void 0
                            : r.runInTransaction(
                                ["threads"],
                                "readwrite",
                                function (e) {
                                  return i != null
                                    ? e.stores.threads.delete(i)
                                    : e.stores.threads.clear();
                                },
                                "delete-corrupted-entity",
                              )) != null
                          ? t
                          : (e || (e = n("Promise"))).resolve();
                      },
                      function (e, t) {
                        return o("MpsErrors").MpsErrors.classify(e, t, "infra");
                      },
                      "delete_corrupted_metadata_entity",
                      { loggerTags: ["wmi_metadata_write"] },
                    );
                  } else if (r.store === "ephemeralSyncResponseBackoff") {
                    var l = r.maybeHashedPk;
                    o("WmiReportIfFails").wmiReportIfFails(
                      function () {
                        var t, r;
                        return (t =
                          (r = m) == null
                            ? void 0
                            : r.runInTransaction(
                                ["ephemeralSyncResponseBackoff"],
                                "readwrite",
                                function (e) {
                                  return l != null
                                    ? e.stores.ephemeralSyncResponseBackoff.delete(
                                        l,
                                      )
                                    : e.stores.ephemeralSyncResponseBackoff.clear();
                                },
                                "delete-corrupted-entity",
                              )) != null
                          ? t
                          : (e || (e = n("Promise"))).resolve();
                      },
                      function (e, t) {
                        return o("MpsErrors").MpsErrors.classify(e, t, "infra");
                      },
                      "delete_corrupted_metadata_entity",
                      { loggerTags: ["wmi_metadata_write"] },
                    );
                  } else
                    r.store === "recurringTasks" &&
                      o("WmiReportIfFails").wmiReportIfFails(
                        function () {
                          var t, r;
                          return (t =
                            (r = m) == null
                              ? void 0
                              : r.runInTransaction(
                                  ["recurringTasks"],
                                  "readwrite",
                                  function (e) {
                                    return e.stores.recurringTasks.clear();
                                  },
                                  "delete-corrupted-entity",
                                )) != null
                            ? t
                            : (e || (e = n("Promise"))).resolve();
                        },
                        function (e, t) {
                          return o("MpsErrors").MpsErrors.classify(
                            e,
                            t,
                            "infra",
                          );
                        },
                        "delete_corrupted_metadata_entity",
                        { loggerTags: ["wmi_metadata_write"] },
                      );
              },
            },
          ),
          l,
        );
      return ((m = _), _);
    }
    l.makeSchema = _;
  },
  98,
);
