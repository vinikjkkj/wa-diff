__d(
  "WACryptoPkcs7",
  ["WACryptoDependencies", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = new Uint8Array(1);
      (o("WACryptoDependencies").getCrypto().getRandomValues(t),
        s(e, (t[0] & 15) + 1));
    }
    function s(e, t) {
      for (var n = 0; n < t; n++) e.writeUint8(t);
    }
    function u(e) {
      if (e.length === 0) throw r("err")("unpadPkcs7 given empty bytes");
      var t = e[e.length - 1];
      if (t > e.length)
        throw r("err")(
          "unpadPkcs7 given " + e.length + " bytes, but pad is " + t,
        );
      return new Uint8Array(e.buffer, e.byteOffset, e.length - t);
    }
    ((l.writeRandomPadMax16 = e), (l.unpadPkcs7 = u));
  },
  98,
);
