__d(
  "WAWebGetClientPayloadForLogin",
  ["WAWebClientPayloadForLoginWorkerCompatible", "WAWebPageLoadLogging"],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t,
        n = e || { passive: !1, pull: !0 },
        r = await o(
          "WAWebClientPayloadForLoginWorkerCompatible",
        ).prepareClientPayloadForLogin({ pull: (t = n.pull) != null ? t : !1 }),
        a = r.passive,
        i = r.payload;
      return (
        (n.passive = a),
        o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          passive_login_flag: a,
        }),
        i
      );
    }
    l.getClientPayloadForLogin = e;
  },
  98,
);
