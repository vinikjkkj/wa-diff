__d(
  "WAHandleEncryptNotification",
  ["Promise", "WALogger", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = r("requireDeferred")("WAGenerateAndUploadPreKeys").__setRef(
        "WAHandleEncryptNotification",
      );
    function m(t) {
      var r = t.notification.encryptType;
      switch (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "handleEncryptNotification type=",
              "",
            ])),
          r,
        ),
        r)
      ) {
        case "count":
          d.load()
            .then(function (e) {
              var t = e.generateAndUploadPreKeys;
              return t({ reason: "handle encrypt notification" });
            })
            .catch(function (e) {
              o("WALogger").ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "handleEncryptNotification failed with ",
                    "",
                  ])),
                e,
              );
            });
          break;
        case "identity":
          o("WALogger").ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "handlePrekeyContactIDChangedNotification is not implemented",
              ])),
          );
          break;
      }
      return (c || (c = n("Promise"))).resolve();
    }
    l.handleEncryptNotification = m;
  },
  98,
);
