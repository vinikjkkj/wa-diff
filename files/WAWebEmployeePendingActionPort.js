__d(
  "WAWebEmployeePendingActionPort",
  [
    "WAWebEmployeeCommandExtensionTransport",
    "WAWebEmployeePendingActionStore",
    "WAWebSelfReminderGating",
  ],
  function (t, n, r, o, a, i, l) {
    var e = "wa_employee_pending_actions",
      s = [1e3, 2e3, 5e3, 1e4, 3e4],
      u = 1e4;
    function c(t) {
      var n = !1,
        r = 0,
        a = null,
        i,
        l = function () {
          if (!n) {
            var e = s[Math.min(r, s.length - 1)];
            (r++,
              window.clearTimeout(i),
              (i = window.setTimeout(function () {
                return void c();
              }, e)));
          }
        },
        c = async function () {
          if (
            (o(
              "WAWebEmployeeCommandExtensionTransport",
            ).isPendingActionExtensionReady() ||
              (await o(
                "WAWebEmployeeCommandExtensionTransport",
              ).refreshEmployeeCommandExtension()),
            a == null)
          ) {
            var i =
              !n && o("WAWebSelfReminderGating").isSelfReminderEnabled()
                ? o(
                    "WAWebEmployeeCommandExtensionTransport",
                  ).connectToPendingActionExtension(e)
                : null;
            if (i == null) {
              l();
              return;
            }
            var s = Date.now();
            ((a = i),
              i.onMessage.addListener(function (e) {
                var n = o(
                  "WAWebEmployeePendingActionStore",
                ).readDeliveredAction(e);
                n != null &&
                  t(n, function (e) {
                    d(i, {
                      type: e ? "claimed" : "claim_refused",
                      v: 1,
                      nonce: n.nonce,
                    });
                  });
              }),
              i.onDisconnect.addListener(function () {
                ((a = null), Date.now() - s >= u && (r = 0), l());
              }),
              d(i, { type: "hello", v: 1 }) || ((a = null), l()));
          }
        },
        m = function () {
          document.visibilityState === "visible" &&
            a != null &&
            d(a, { type: "active", v: 1 });
        };
      return (
        c(),
        window.addEventListener("focus", m),
        document.addEventListener("visibilitychange", m),
        function () {
          var e;
          ((n = !0),
            window.clearTimeout(i),
            window.removeEventListener("focus", m),
            document.removeEventListener("visibilitychange", m),
            (e = a) == null || e.disconnect(),
            (a = null));
        }
      );
    }
    function d(e, t) {
      try {
        return (e.postMessage(t), !0);
      } catch (e) {
        return !1;
      }
    }
    l.connectPendingActionPort = c;
  },
  98,
);
