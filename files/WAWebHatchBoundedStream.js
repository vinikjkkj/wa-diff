__d(
  "WAWebHatchBoundedStream",
  [],
  function (t, n, r, o, a, i) {
    async function e(e, t) {
      var n = t.maxBytes,
        r = t.sizeLimitError,
        o = [],
        a = 0;
      try {
        await i();
      } catch (t) {
        throw (await e.cancel(), t);
      }
      return { chunks: o, size: a };
      async function i() {
        var t = await e.read(),
          l = t.done,
          s = t.value;
        if (!(l === !0 || s == null)) {
          if (((a += s.byteLength), a > n)) throw r();
          return (o.push(s), i());
        }
      }
    }
    i.readBoundedHatchStream = e;
  },
  66,
);
