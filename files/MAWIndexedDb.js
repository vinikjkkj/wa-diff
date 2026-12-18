__d(
  "MAWIndexedDb",
  [
    "FBLogger",
    "MAWBridge",
    "MAWCacheServiceMiddleware",
    "MAWDataSyncMiddleware",
    "MAWDbFactory",
    "MAWDbMutationMiddleware",
    "MAWDbProtocolMsgIdMiddleware",
    "MAWDbSchema",
    "MAWDexie",
    "MAWTransactor",
    "MWFBLogger",
    "cr:3527",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u() {
      var e = o("MAWDbFactory").makeIDBFactory("idb", "worker");
      return babelHelpers.extends({}, e, {
        makeDB: function (a, i, l) {
          var t = [o("MAWDbMutationMiddleware").getMAWDbMutationMiddleware];
          return (
            t.push(
              o("MAWDbProtocolMsgIdMiddleware").MAWDbProtocolMsgIdMiddleware,
            ),
            t.push(r("MAWCacheServiceMiddleware")),
            i.enableDataSyncMiddleware &&
              t.push(o("MAWDataSyncMiddleware").getDataSyncMiddleware),
            n("cr:3527") != null && t.push(n("cr:3527")),
            e.makeDB(
              a,
              { autoOpen: !0, middleware: t, onDbPopulate: i.onDbPopulate },
              l,
            )
          );
        },
      });
    }
    var c = u(),
      d = c.willSetupDB,
      m = function (t, n, r) {
        return c.makeDB(t, n, r);
      },
      p = c.closeDB,
      _ = c.getDB,
      f = function (t) {
        return c.reset_singleton_INTERNAL_ONLY();
      },
      g = new WeakMap(),
      h = o("MWFBLogger").MWLogger().tags(["db", "afterTransaction"]);
    function y(e) {
      var t = r("MAWDexie").currentTransaction;
      if (t == null)
        throw h.mustfixThrow(
          "afterTransaction called outside of dexie transaction",
          "maw_db",
        );
      var n = g.get(t);
      if (n != null) n.push(e);
      else {
        var a = [e];
        (g.set(t, a),
          t.on("complete", function () {
            (g.delete(t),
              o("MAWBridge")
                .getBridge()
                .fireAndForget("event", "uiUpdate", { events: a }));
          }));
      }
    }
    var C = new Set([
      "NewMsg",
      "NewMsgs",
      "MsgUpdated",
      "NewMedia",
      "NewMediaRange",
      "MediaExpired",
      "DeleteMessagesOfThread",
      "UpsertReaction",
      "DeleteReaction",
      "DeleteMessages",
      "NewXMA",
      "EditMsgHistoryAdded",
      "OneToOneMessageRequestLoaded",
      "MsgsStartCountdown",
      "XMAShareTombstoned",
      "NewReceiverFetchInfo",
      "NewXMAs",
      "NewPoll",
      "RavenActionUpdate",
      "ParticipantsUpdated",
      "EphemeralSettingsUpdatedForUI",
      "ReceivedReceipt",
    ]);
    function b(t) {
      if (C.has(t.tag)) {
        r("FBLogger")("wmi").INFO(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[MpsMessageRendering] Ignoring afterTxn event: ",
              "",
            ])),
          t.tag,
        );
        return;
      }
      var n = ["UpdateThreadActivity", "VerifyThreadExists", "ThreadUpdated"];
      if (
        (n.includes(t.tag) ||
          r("FBLogger")("wmi").MUSTFIX(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[MpsMessageRendering] ",
                " should NOT be emitted in MAW: afterTransaction",
              ])),
            t.tag,
          ),
        t.tag === "ThreadUpdated")
      )
        try {
          var o = t.value.snippetContactIDs;
          o != null &&
            o.some(function (e) {
              return e === "Facebook User";
            }) &&
            (h.mustfix(
              'Something is still setting a contact id as "Facebook User"',
            ),
            (t.value = babelHelpers.extends({}, t.value, {
              snippetContactIDs: o.map(function (e) {
                return e === "Facebook User" ? "0" : e;
              }),
            })));
        } catch (e) {}
      y(t);
    }
    ((l.TABLES_TO_ENCRYPT = o("MAWDbSchema").TABLES_TO_ENCRYPT),
      (l.makeMsgrTransactor = o("MAWTransactor").makeMsgrTransactor),
      (l.willSetupDB = d),
      (l.makeDB = m),
      (l.closeDB = p),
      (l.getDB = _),
      (l.setDB_INTERNAL_USE_ONLY = f),
      (l.afterTransaction = b));
  },
  98,
);
