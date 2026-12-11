__d(
  "WAWebPowerAdminHubOpenNewChannelFlow",
  [
    "Promise",
    "WAWebDrawerManagerGlobalContext",
    "WAWebModalManager",
    "WAWebOpenNewsletterCreationFlow",
    "WAWebPowerAdminHubChannelCreatedToast",
    "WAWebPowerAdminHubNewChannelDialog.react",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react"));
    function c(t, a, i) {
      var l = !1;
      o("WAWebOpenNewsletterCreationFlow").openNewsletterCreationFlow({
        tosAcceptCallback: function (n) {
          var e;
          if (!(l || !t() || o("WDSDialogBridge").isWDSDialogOpen())) {
            l = !0;
            var s =
                (e = o(
                  "WAWebDrawerManagerGlobalContext",
                ).getGlobalDrawerManager("left")) == null
                  ? void 0
                  : e.getCurrentDrawerId(),
              c = null;
            ((c = o("WDSDialogBridge").openWDSDialogWithLifetime(
              u.jsx(r("WAWebPowerAdminHubNewChannelDialog.react"), {
                adminFunnelLogger: n,
                canCreate: t,
                onClose: function () {
                  var e;
                  (e = c) == null || e.close();
                },
                onCreated: function (t) {
                  var e;
                  ((e = c) == null || e.close(),
                    o(
                      "WAWebPowerAdminHubChannelCreatedToast",
                    ).showPowerAdminHubChannelCreatedToast(t, s));
                },
              }),
              function () {
                c = null;
              },
              a(),
              { dismissOnWindowResize: !1 },
            )),
              i(c));
          }
        },
      });
      var s = function () {
          (c(),
            (e || (e = n("Promise"))).resolve().then(function () {
              l || d(a);
            }));
        },
        c = function () {
          (o("WAWebModalManager").ModalManager.off("close_modal", s),
            o("WAWebModalManager").ModalManager.off("open_modal", c));
        };
      (o("WAWebModalManager").ModalManager.on("close_modal", s),
        o("WAWebModalManager").ModalManager.on("open_modal", c));
    }
    function d(e) {
      var t = e();
      (t == null ? void 0 : t.isConnected) === !0 &&
        !o("WDSDialogBridge").isWDSDialogOpen() &&
        t.focus({ preventScroll: !0 });
    }
    l.openPowerAdminHubNewChannelFlow = c;
  },
  98,
);
