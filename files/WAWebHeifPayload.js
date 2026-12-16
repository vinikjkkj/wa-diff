__d(
  "WAWebHeifPayload",
  ["WAWebHeifParserTypes", "WAWebHeifReader"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = s(e, t.extents),
        r = t.extents[0];
      if (t.extents.length === 1)
        return e.subarray(r.offset, r.offset + r.length);
      var o = new Uint8Array(n),
        a = 0;
      for (var i of t.extents)
        (o.set(e.subarray(i.offset, i.offset + i.length), a), (a += i.length));
      return o;
    }
    function s(e, t) {
      (o("WAWebHeifReader").requireHeif(
        e.byteLength <= o("WAWebHeifParserTypes").MAX_FILE_BYTES,
        "file too large",
      ),
        o("WAWebHeifReader").requireHeif(
          t.length > 0 && t.length <= o("WAWebHeifParserTypes").MAX_EXTENTS,
          "extent count",
        ));
      var n = 0;
      for (var r of t) {
        var a;
        ((a = o("WAWebHeifReader")).requireHeif(r.length > 0, "empty extent"),
          a.requireHeifRange(r.offset, r.length, 0, e.byteLength),
          (n = a.safeHeifSum(n, r.length)),
          a.requireHeif(
            n <= o("WAWebHeifParserTypes").MAX_FILE_BYTES,
            "item data too large",
          ));
      }
      return n;
    }
    var u = (function () {
      function e(e, t) {
        ((this.remaining = s(e, t)),
          (this.bytes = e),
          (this.extents = t),
          (this.index = 0),
          (this.within = 0));
      }
      var t = e.prototype;
      return (
        (t.number = function (t) {
          o("WAWebHeifReader").requireHeif(
            Number.isInteger(t) && t >= 0 && t <= 4,
            "payload integer width",
          );
          for (var e = 0, n = 0; n < t; n++) {
            o("WAWebHeifReader").requireHeif(
              this.remaining > 0,
              "truncated item payload",
            );
            var r = this.extents[this.index];
            ((e = e * 256 + this.bytes[r.offset + this.within]), this.skip(1));
          }
          return e;
        }),
        (t.skip = function (t) {
          (o("WAWebHeifReader").requireHeif(
            Number.isSafeInteger(t) && t >= 0 && t <= this.remaining,
            "truncated item payload",
          ),
            (this.remaining -= t));
          for (var e = t; e > 0; ) {
            var n = this.extents[this.index],
              r = Math.min(e, n.length - this.within);
            ((e -= r),
              (this.within += r),
              this.within === n.length && (this.index++, (this.within = 0)));
          }
        }),
        e
      );
    })();
    function c(e, t, n) {
      for (var r = new u(e, t.extents), a = 0; r.remaining > 0; ) {
        o("WAWebHeifReader").requireHeif(
          ++a <= o("WAWebHeifParserTypes").MAX_EXTENTS,
          "too many tile NAL units",
        );
        var i = r.number(n);
        (o("WAWebHeifReader").requireHeif(
          i >= 2 && i <= r.remaining,
          "NAL length",
        ),
          d(r.number(1), r.number(1)),
          r.skip(i - 2));
      }
    }
    function d(e, t) {
      o("WAWebHeifReader").requireHeif(e < 128 && t % 8 !== 0, "NAL header");
    }
    ((l.readHeifTileData = e),
      (l.validateHeifExtents = s),
      (l.HeifExtentReader = u),
      (l.validateHeifTilePayload = c),
      (l.validateHeifNalHeader = d));
  },
  98,
);
