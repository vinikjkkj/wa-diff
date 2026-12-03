__d(
  "MAWDebugInfoDb",
  [
    "FBLogger",
    "MAWCurrentUser",
    "MAWIndexedDbMetadata",
    "MAWWormOdsLogger",
    "MessengerWebInitData",
    "WAHex",
    "Worm",
    "WormEarAsync",
    "WormIDbDriverEarAsync",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { initRestore: { indexes: {}, primaryKey: "key" } },
      s = null;
    async function u(t, n) {
      if (s != null) return s;
      var a = "maw_debug_info",
        i = new (o("WormEarAsync").WormEarAsync)(e, a, t),
        l = new (o("WormIDbDriverEarAsync").WormIDbDriverEarAsync)(
          o("MAWIndexedDbMetadata").MAWDebugInfoDBName(
            o("MAWCurrentUser").getID(),
          ),
          a,
          e,
          i,
          o("MAWWormOdsLogger").wormOdsWorkerLogger,
          {
            onBlockingError: function (t) {
              r("FBLogger")("MAWDebugInfoDb").warn("Blocking error: %s", t);
            },
            onTransactionError: function (t) {
              r("FBLogger")("MAWDebugInfoDb").warn(
                "Transaction error: %s",
                t.message,
              );
            },
          },
        ),
        u = new (o("Worm").WormDatabase)(l, n);
      return ((s = u), await u.init(), u);
    }
    function c() {
      return u(
        o("WAHex").parseHex(r("MessengerWebInitData").accountKeyV2),
        r("qpl")._(1056840657, "2716"),
      );
    }
    l.getMAWDebugInfoDb = c;
  },
  98,
);
