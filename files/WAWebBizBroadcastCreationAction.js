__d(
  "WAWebBizBroadcastCreationAction",
  [
    "WAWebBizBroadcastCreationGate.react",
    "WAWebBizBroadcastCreationReadyAction.react",
    "WAWebBizBroadcastCreationState",
    "WAWebBizBroadcastsHomeStrings",
    "WAWebModal.react",
    "WAWebModalManager",
    "WAWebUim",
    "WAWebUimUie.react",
    "react",
    "useWAWebOnUnmount",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e, t, n) {
      return function () {
        return c(e, t, n);
      };
    }
    function c(e, t, n, a, i, l) {
      if ((a === void 0 && (a = !1), (l == null ? void 0 : l.aborted) === !0)) {
        i == null || i();
        return;
      }
      var u =
          a ||
          o("WAWebBizBroadcastCreationState").hasBizBroadcastProCreationContext(
            null,
          ),
        m = o("WAWebBizBroadcastCreationState").getBizBroadcastCreationState(u);
      if (
        m ===
        o("WAWebBizBroadcastCreationState").BizBroadcastCreationState.RECONNECT
      ) {
        t();
        return;
      }
      if (
        m ===
          o("WAWebBizBroadcastCreationState").BizBroadcastCreationState.CORE ||
        m === o("WAWebBizBroadcastCreationState").BizBroadcastCreationState.PRO
      ) {
        n(m);
        return;
      }
      var p = !1,
        _ = function () {
          p || ((p = !0), i == null || i());
        },
        f = function () {
          !p &&
            (l == null ? void 0 : l.aborted) !== !0 &&
            (_(), o("WAWebModalManager").closeModalManager());
        };
      o("WAWebModalManager").ModalManager.open(
        s.jsx(o("WAWebUimUie.react").UIE, {
          displayName: "BizBroadcastCreationActionGate",
          escapable: !0,
          requestDismiss: function (t) {
            t !== o("WAWebUim").DismissReason.LIFECYCLE && f();
          },
          children: s.jsxs(o("WAWebModal.react").Modal, {
            ariaLabel: o(
              "WAWebBizBroadcastsHomeStrings",
            ).getBusinessBroadcastsTitle(),
            autoHeight: !0,
            fitToViewport: !0,
            onOverlayClick: f,
            testid: "biz-broadcast-creation-action-modal",
            children: [
              i != null && s.jsx(d, { onUnmount: _ }),
              s.jsx(r("WAWebBizBroadcastCreationGate.react"), {
                entryPoint: e,
                onBack: f,
                requiresProConnection: u,
                render: function (u, d) {
                  return s.jsx(
                    r("WAWebBizBroadcastCreationReadyAction.react"),
                    {
                      onReady: function () {
                        var r = d.getSnapshot(),
                          a = r.state;
                        p ||
                          (l == null ? void 0 : l.aborted) === !0 ||
                          (a !==
                            o("WAWebBizBroadcastCreationState")
                              .BizBroadcastCreationState.CORE &&
                            a !==
                              o("WAWebBizBroadcastCreationState")
                                .BizBroadcastCreationState.PRO) ||
                          ((p = !0),
                          o("WAWebModalManager").closeModalManager(),
                          c(e, t, n, d.hasProContext(), i, l));
                      },
                    },
                  );
                },
              }),
            ],
          }),
        }),
        l == null ? void 0 : { signal: l },
      );
    }
    function d(e) {
      var t = e.onUnmount;
      return (r("useWAWebOnUnmount")(t), null);
    }
    ((l.getBizBroadcastCreationAction = u),
      (l.runBizBroadcastCreationAction = c));
  },
  98,
);
