__d(
  "WACryptoSha256HexSync",
  ["WACryptoSha256BuilderV2", "WAHex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new TextEncoder();
    function s(t) {
      return o("WAHex").toLowerCaseHex(
        new (o("WACryptoSha256BuilderV2").Sha256BuilderV2)()
          .update(e.encode(t))
          .finish(),
      );
    }
    l.sha256HexSync = s;
  },
  98,
);
