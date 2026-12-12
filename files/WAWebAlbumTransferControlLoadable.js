__d(
  "WAWebAlbumTransferControlLoadable",
  [
    "fbt",
    "JSResourceForInteraction",
    "Promise",
    "WALogger",
    "WAWebAck",
    "WAWebMediaTypes",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WDSText.react",
    "compactMap",
    "getErrorSafe",
    "react",
    "useWAWebABPropConfigValue",
    "useWAWebEventTargetValue",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react")),
      m = c,
      p = m.useEffect,
      _ = m.useState,
      f = r("JSResourceForInteraction")(
        "WAWebAlbumTransferControl.react",
      ).__setRef("WAWebAlbumTransferControlLoadable");
    function g(e) {
      var t = e.albumMsgKeys,
        n = e.children,
        r = C();
      return d.jsxs(d.Fragment, {
        children: [
          n({
            hideTransferControls: r != null,
            transferControl: r != null ? h(r, t) : null,
          }),
          r != null && d.jsx(y, { albumMsgKeys: t }),
        ],
      });
    }
    g.displayName = g.name + " [from " + i.id + "]";
    function h(e, t) {
      return d.jsx(e, { albumMsgKeys: t });
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e) {
      var t = e.albumMsgKeys,
        n = r("compactMap")(t, function (e) {
          return o("WAWebMsgCollection").MsgCollection.get(e);
        }),
        a = r("useWAWebEventTargetValue")(n, "change:mediaData", function () {
          return n.map(function (e) {
            return e.mediaData;
          });
        }),
        i = r("useWAWebEventTargetValue")(
          [].concat(n, a),
          ["change:ack", "change:mediaStage"],
          function () {
            return n.some(function (e) {
              return (
                e.id.fromMe &&
                o("WAWebMsgGetters").getAck(e) === o("WAWebAck").ACK.FAILED &&
                e.mediaData.mediaStage ===
                  o("WAWebMediaTypes").MediaDataStage.PREPARING
              );
            });
          },
        );
      return i
        ? d.jsx("div", {
            role: "status",
            children: d.jsx(r("WDSText.react"), {
              colorName: "contentDefault",
              type: "Body3",
              children: s._(/*BTDS*/ ""),
            }),
          })
        : null;
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C() {
      var t = b(),
        a = _(function () {
          return f.getModuleIfRequired();
        }),
        i = a[0],
        l = a[1];
      return (
        p(
          function () {
            if (t) {
              var a = f.getModuleIfRequired(),
                i = a == null ? f.load() : (u || (u = n("Promise"))).resolve(a),
                s = !0;
              return (
                i.then(
                  function (e) {
                    s &&
                      l(function () {
                        return e;
                      });
                  },
                  function (t) {
                    o("WALogger")
                      .ERROR(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "[albums] failed to load the album transfer control",
                          ])),
                      )
                      .catching(r("getErrorSafe")(t))
                      .sendLogs("album-transfer-control-load-failed");
                  },
                ),
                function () {
                  s = !1;
                }
              );
            }
          },
          [t],
        ),
        t ? i : null
      );
    }
    function b() {
      return (
        o("useWAWebABPropConfigValue").useABPropConfigValue(
          "web_album_group_cancel_retry_enabled",
        ) === !0
      );
    }
    l.default = g;
  },
  226,
);
