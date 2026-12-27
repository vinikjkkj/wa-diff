__d(
  "KF",
  ["KF2DeferredLoader", "KFContext", "KeyframesDownloadTracker", "promiseDone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      for (var t = "", n = 4; n < 8; n++) t += String.fromCharCode(e[n]);
      return t;
    }
    function s(t) {
      var n = new Uint8Array(t),
        r = e(n);
      return r === "KYF3";
    }
    function u(e, t, n) {
      return new Promise(function (o, a) {
        var i =
          typeof e == "string"
            ? r("KeyframesDownloadTracker")(e)
            : Promise.resolve(e);
        (n != null && n.aborted) ||
          i
            .then(async function (e) {
              if (!(n != null && n.aborted))
                if (s(e))
                  try {
                    var i = new (r("KFContext"))(t);
                    if ((await i.boot(e), n != null && n.aborted)) return;
                    o(i);
                  } catch (e) {
                    a(e);
                  }
                else
                  r("promiseDone")(
                    r("KF2DeferredLoader")(),
                    async function (i) {
                      try {
                        var l = new (r("KFContext"))(t);
                        if ((await l.boot(e, i), n != null && n.aborted))
                          return;
                        o(l);
                      } catch (e) {
                        a(e);
                      }
                    },
                    a,
                  );
            })
            .catch(a);
      });
    }
    var c = {
        requestRendererFromBytes: function (t, n, r) {
          return u(t, n, r);
        },
        requestRenderer: function (t, n, r) {
          return u(t, n, r);
        },
        isKeyframes3File: s,
      },
      d = c;
    l.default = d;
  },
  98,
);
