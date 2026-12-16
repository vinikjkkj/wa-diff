__d(
  "WAWebBlobToArrayBuffer",
  ["Promise", "WAWebMediaLoadErrors", "err"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "NotReadableError";
    function u(t) {
      var a;
      return new (e || (e = n("Promise")))(function (e, n) {
        ((a = new FileReader()),
          (a.onload = function () {
            a.result instanceof ArrayBuffer
              ? e(a.result)
              : n(
                  r("err")(
                    "blobToArrayBuffer error: result is not an ArrayBuffer",
                  ),
                );
          }),
          (a.onerror = function () {
            var e;
            n(
              ((e = a.error) == null ? void 0 : e.name) === s
                ? new (o("WAWebMediaLoadErrors").FileNotReadableError)(
                    "blobToArrayBuffer error: " + c(a.error),
                  )
                : r("err")("blobToArrayBuffer error: " + c(a.error)),
            );
          }),
          (a.onabort = function () {
            n(r("err")("blobToArrayBuffer abort: " + c(a.error)));
          }),
          a.readAsArrayBuffer(t));
      });
    }
    function c(e) {
      var t;
      return (t = e == null ? void 0 : e.message) != null ? t : "";
    }
    l.blobToArrayBuffer = u;
  },
  98,
);
