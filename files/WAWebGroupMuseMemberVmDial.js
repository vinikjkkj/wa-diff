__d(
  "WAWebGroupMuseMemberVmDial",
  ["WAWebHatchNoiseChannel", "WAWebHatchNoiseVmTransport"],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var o,
        a = ((o = n == null ? void 0 : n.createChannel) != null ? o : s)(),
        i;
      try {
        i = await a.connect({
          abraToken: e.authToken(),
          notaryToken: null,
          vmId: e.vmId(),
        });
      } catch (e) {
        return (a.close(), { cause: "threw", kind: "failed" });
      }
      if (i.status === "failed") {
        var l;
        return (
          a.close(),
          {
            cause: i.cause,
            closeCode: (l = i.close) == null ? void 0 : l.code,
            kind: "failed",
          }
        );
      }
      var u = r("WAWebHatchNoiseVmTransport").create(
        i.transport,
        null,
        n == null ? void 0 : n.acceptLanguage,
        function (e) {
          return t(e);
        },
      );
      return {
        close: function () {
          return a.close();
        },
        isOpen: function () {
          return !u.hasFailed();
        },
        kind: "ready",
        transport: u,
      };
    }
    function s() {
      return new (o("WAWebHatchNoiseChannel").WAWebHatchNoiseChannel)({
        attestationVerifier: function () {
          return Promise.resolve(!0);
        },
      });
    }
    l.dialGroupMuseMemberVm = e;
  },
  98,
);
