__d(
  "WAWebGetClientPayloadForLogin",
  ["WAWebClientPayloadForLoginWorkerCompatible", "WAWebPageLoadLogging"],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n,
        r = e || { passive: !1, pull: !0 };
      t.payloadRequested();
      var a = await o(
          "WAWebClientPayloadForLoginWorkerCompatible",
        ).prepareClientPayloadForLogin({ pull: (n = r.pull) != null ? n : !1 }),
        i = a.passive,
        l = a.payload,
        s = a.timing;
      return (
        t.payloadArrived(s),
        (r.passive = i),
        o("WAWebPageLoadLogging").addPageLoadQplAnnotationNow({
          passive_login_flag: i,
        }),
        l
      );
    }
    l.getClientPayloadForLogin = e;
  },
  98,
);
