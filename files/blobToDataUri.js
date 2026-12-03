__d(
  "blobToDataUri",
  ["err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e) {
      var t = new FileReader(),
        n = new Promise(function (e, n) {
          ((t.onloadend = e), (t.onerror = n));
        });
      (t.readAsDataURL(e), await n);
      var o = t.result;
      if (typeof o != "string")
        throw r("err")(
          'Unexpected result type "%s" when reading Blob as DataURL.',
          o instanceof ArrayBuffer ? "ArrayBuffer" : typeof o,
        );
      return o;
    }
    l.default = e;
  },
  98,
);
