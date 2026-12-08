__d(
  "WAWebPersistHatchBrowserTaskEnding",
  [
    "JSResource",
    "WALogger",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchPayloadDecoder",
    "WAWebLazyLoadedRetriable",
    "WAWebModelStorageUtils",
    "WAWebNoop",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = _(),
      c = null,
      d = Promise.resolve();
    function m(t) {
      var n = (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "event" &&
          "event" in e
        ) {
          var t = e.event;
          return t;
        }
        return null;
      })(t);
      if (
        !(
          n == null ||
          n.operation === "REMOVE" ||
          !o("WAWebHatchPayloadDecoder").isHatchBrowserTaskPresentationEvent(
            n,
          ) ||
          !r("justknobx")._("9079")
        )
      ) {
        var a = n.payload,
          i = o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
          l = o("WAWebModelStorageUtils").getStorage(),
          s = p();
        d = d
          .then(function () {
            return s;
          })
          .then(async function (t) {
            try {
              await t.persistPushedBrowserTaskPayload(a, i, l);
            } catch (t) {
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "hatch-browser-task/pushed-ending-persistence-failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t))
                .sendLogs(
                  "hatch-browser-task-pushed-ending-persistence-failed",
                );
            }
          }, r("WAWebNoop"));
      }
    }
    function p() {
      if (c != null) return c;
      var e = u();
      return (
        (c = e),
        e.then(
          function () {
            c = null;
          },
          function () {
            ((c = null), (u = _()));
          },
        ),
        e
      );
    }
    function _() {
      return r("WAWebLazyLoadedRetriable")(
        function () {
          return r("JSResource")("WAWebHatchBrowserTaskMessagePersistence")
            .__setRef("WAWebPersistHatchBrowserTaskEnding")
            .load();
        },
        "HatchBrowserTaskMessagePersistence",
        {
          onFinalFailure: function (t) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-task/ending-persistence-load-failed",
                  ])),
              )
              .catching(t)
              .sendLogs("hatch-browser-task-ending-persistence-load-failed");
          },
        },
      );
    }
    l.persistHatchBrowserTaskEndingLater = m;
  },
  98,
);
