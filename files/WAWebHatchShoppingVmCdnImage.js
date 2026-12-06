__d(
  "WAWebHatchShoppingVmCdnImage",
  [
    "PromiseQueue",
    "WAWebHatchBoundedStream",
    "WAWebHatchMetaCdnImageUrl",
    "err",
    "useWAWebAsync",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Set([
        "image/avif",
        "image/gif",
        "image/jpeg",
        "image/png",
        "image/webp",
      ]),
      s = 10 * 1024 * 1024,
      u = 1e4,
      c = new (o("PromiseQueue").PromiseQueue)();
    function d(e) {
      return o("WAWebHatchMetaCdnImageUrl").hatchMetaCdnImageUrl({
        source: "shoppingProductPhoto",
        url: e,
      });
    }
    function m(e) {
      var t = d(e),
        n = r("useWAWebAsync")(
          function (e) {
            return c.enqueue(function () {
              return t == null || e.aborted ? null : p(t, e);
            });
          },
          [t],
          t != null,
        );
      return {
        url: t == null ? null : n.value,
        loading: t != null && n.loading,
      };
    }
    async function p(e, t) {
      var n = new AbortController(),
        r = function () {
          return n.abort();
        };
      t.addEventListener("abort", r, { once: !0 });
      var o = window.setTimeout(r, u);
      try {
        var a = await _(e, n.signal);
        if (a == null || n.signal.aborted) return null;
        var i = URL.createObjectURL(a);
        return (
          t.addEventListener(
            "abort",
            function () {
              return URL.revokeObjectURL(i);
            },
            { once: !0 },
          ),
          i
        );
      } finally {
        (t.removeEventListener("abort", r), window.clearTimeout(o));
      }
    }
    async function _(t, n) {
      var r,
        o = await window.fetch(t, {
          credentials: "omit",
          redirect: "error",
          referrerPolicy: "no-referrer",
          signal: n,
        }),
        a =
          (r = o.headers.get("Content-Type")) == null
            ? void 0
            : r.split(";")[0],
        i = o.body;
      return i == null
        ? null
        : !o.ok || a == null || !e.has(a)
          ? (await i.cancel(), null)
          : f(i, a);
    }
    async function f(e, t) {
      var n = e.getReader();
      try {
        var a = await o("WAWebHatchBoundedStream").readBoundedHatchStream(n, {
            maxBytes: s,
            sizeLimitError: function () {
              return r("err")("Shopping CDN image exceeds the size limit");
            },
          }),
          i = a.chunks,
          l = a.size;
        return l === 0 ? null : new Blob([].concat(i), { type: t });
      } finally {
        n.releaseLock();
      }
    }
    ((l.shoppingVmCdnImageUrl = d), (l.useShoppingVmCdnImage = m));
  },
  98,
);
