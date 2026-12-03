__d(
  "MAWDeleteMediaChunks_FOR_TESTING_ONLY",
  ["MAWDexieTable", "MAWHMACPlaintextHash", "MAWIndexedDb"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = async function (t) {
      var e = (
          await o("MAWIndexedDb").getDB("deleteMediaChunks_FOR_TESTING_ONLY")
        ).stores,
        n = t.map(o("MAWHMACPlaintextHash").genHMACPlaintextHash);
      await o("MAWDexieTable").undexify(
        e.chunk.where("hashedPlaintextHash").anyOf(n).delete(),
      );
    };
    l.deleteMediaChunks_FOR_TESTING_ONLY = e;
  },
  98,
);
