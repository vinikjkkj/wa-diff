__d(
  "d3-old/core/formatPrefix",
  ["d3-old/core/format", "d3-old/core/round"],
  function (t, n, r, o, a, i) {
    var e = [
        "y",
        "z",
        "a",
        "f",
        "p",
        "n",
        "\xB5",
        "m",
        "",
        "k",
        "M",
        "G",
        "T",
        "P",
        "E",
        "Z",
        "Y",
      ].map(s),
      l = function (r, o) {
        var t = 0;
        if (r) {
          var a = r < 0 ? r * -1 : r;
          (o &&
            (a = n("d3-old/core/round")(
              a,
              n("d3-old/core/format")._precision(a, o),
            )),
            (t = 1 + Math.floor(1e-12 + Math.log(a) / Math.LN10)),
            (t = Math.max(
              -24,
              Math.min(24, Math.floor((t <= 0 ? t + 1 : t - 1) / 3) * 3),
            )));
        }
        return e[8 + t / 3];
      };
    function s(e, t) {
      var n = Math.pow(10, Math.abs(8 - t) * 3);
      return {
        scale:
          t > 8
            ? function (e) {
                return e / n;
              }
            : function (e) {
                return e * n;
              },
        symbol: e,
      };
    }
    a.exports = l;
  },
  null,
);
