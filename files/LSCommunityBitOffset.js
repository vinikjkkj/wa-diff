__d(
  "LSCommunityBitOffset",
  ["I64", "LSBitFlag"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      return t >= 128
        ? o("LSBitFlag").has(
            (e || (e = o("I64"))).lsl_(e.one, t - 128),
            n.capabilities3,
          )
        : t >= 64
          ? o("LSBitFlag").has(
              (e || (e = o("I64"))).lsl_(e.one, t - 64),
              n.capabilities2,
            )
          : o("LSBitFlag").has(
              (e || (e = o("I64"))).lsl_(e.one, t),
              n.capabilities,
            );
    }
    l.has = s;
  },
  98,
);
