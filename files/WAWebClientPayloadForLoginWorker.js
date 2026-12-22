__d(
  "WAWebClientPayloadForLoginWorker",
  ["WAWebCommsFirstLoginPayload"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return {
        prepareClientPayloadForLogin: async function (n) {
          var t;
          return (t = await o(
            "WAWebCommsFirstLoginPayload",
          ).takeFirstLoginPayload()) != null
            ? t
            : e.sendAndReceive(
                "mainthread_clientPayload",
                "prepareClientPayloadForLogin",
                n,
              );
        },
      };
    }
    l.createClientPayloadForLoginWorker = e;
  },
  98,
);
