__d(
  "WAWebClientPayloadForLoginWorker",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      return {
        prepareClientPayloadForLogin: function (n) {
          return e.sendAndReceive(
            "mainthread_clientPayload",
            "prepareClientPayloadForLogin",
            n,
          );
        },
      };
    }
    i.createClientPayloadForLoginWorker = e;
  },
  66,
);
