__d(
  "WAWebVoipVideoI420ToNv12",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Uint8Array(0);
    function l(t, n, r) {
      var o = n * r,
        a = o / 4,
        i = a * 2;
      if (n % 2 !== 0 || r % 2 !== 0 || t.byteLength < o + i) return !1;
      e.length < i && (e = new Uint8Array(i));
      var l = new Uint8Array(t, o, i);
      e.set(l);
      for (var s = 0; s < a; s++)
        ((l[2 * s] = e[s]), (l[2 * s + 1] = e[a + s]));
      return !0;
    }
    i.convertI420ToNv12InPlace = l;
  },
  66,
);
