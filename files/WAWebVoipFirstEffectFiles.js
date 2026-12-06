__d(
  "WAWebVoipFirstEffectFiles",
  [
    "WALogger",
    "WAWebVoipVideoEffectsAssetsConfig",
    "WAWebVoipVideoEffectsWorkerResource",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 5e3,
      u = new Map();
    function c() {
      var e = r("WAWebVoipVideoEffectsAssetsConfig").model_url,
        t = r("WAWebVoipVideoEffectsAssetsConfig").wasm_binary_url,
        n = r("WAWebVoipVideoEffectsAssetsConfig").wasm_loader_url;
      (d("worker bundle", m()),
        d("model", e),
        d("runtime loader", n),
        d("runtime wasm", t));
    }
    function d(t, n) {
      if (!(n === "" || u.has(n))) {
        var a = p(n);
        (u.set(n, a),
          a.catch(function (a) {
            (u.delete(n),
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [effects] could not fetch the effects' ",
                    " ahead: ",
                    "",
                  ])),
                t,
                r("getErrorSafe")(a).message,
              ));
          }));
      }
    }
    function m() {
      var e =
        r("WAWebVoipVideoEffectsWorkerResource") == null
          ? void 0
          : r("WAWebVoipVideoEffectsWorkerResource").url;
      return typeof e == "string" && e !== ""
        ? new URL(e, self.location.href).href
        : "";
    }
    async function p(e) {
      var t = new AbortController(),
        n = self.setTimeout(function () {
          return t.abort();
        }, s),
        o = function () {
          (self.clearTimeout(n),
            (n = self.setTimeout(function () {
              return t.abort();
            }, s)));
        };
      try {
        var a,
          i = await self.fetch(e, {
            credentials: "same-origin",
            signal: t.signal,
          });
        if (!i.ok) throw r("err")("HTTP " + i.status);
        var l = (a = i.body) == null ? void 0 : a.getReader();
        if (l == null) {
          await i.arrayBuffer();
          return;
        }
        var u = async function () {
          var e = await l.read(),
            t = e.done;
          t || (o(), await u());
        };
        (o(), await u());
      } catch (e) {
        throw t.signal.aborted
          ? r("err")("nothing received for " + s + " ms")
          : e;
      } finally {
        self.clearTimeout(n);
      }
    }
    l.prefetchFirstEffectFiles = c;
  },
  98,
);
