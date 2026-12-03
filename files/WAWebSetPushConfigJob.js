__d(
  "WAWebSetPushConfigJob",
  [
    "WABase64",
    "WALogger",
    "WAPromiseTimeout",
    "WASmaxPushConfigSetRPC",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = 3e4;
    async function c(t, n, a) {
      var i = n.lc,
        l = n.lg,
        c = o("WASmaxPushConfigSetRPC").sendSetRPC(
          {
            setSetConfigOrSetClearMixinGroupArgs: {
              setSetConfig: {
                configMixinsArgs: {
                  webClient: {
                    configEndpoint: t.endpoint,
                    configAuth: o("WABase64").encodeB64(
                      r("nullthrows")(t.getKey("auth")),
                    ),
                    configP256dh: o("WABase64").encodeB64(
                      r("nullthrows")(t.getKey("p256dh")),
                    ),
                    configLg: l,
                    configLc: i,
                    configPushPreferences: a,
                  },
                },
              },
            },
          },
          a != null ? { withoutRetry: !0 } : void 0,
        ),
        d = await (a == null
          ? c
          : o("WAPromiseTimeout").promiseTimeout(
              c,
              u,
              "setPushConfig: no reply",
            )),
        m = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.name === "SetResponseSuccess"
          )
            return null;
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.name === "SetResponseBadRequest" &&
            "value" in e
          ) {
            var t = e.value;
            return t.errorIQErrorBadRequestMixin;
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.name === "SetResponseInternalServerError" &&
            "value" in e
          ) {
            var n = e.value;
            return n.errorIQErrorInternalServerErrorMixin;
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.name === "SetResponseConflict" &&
            "value" in e
          ) {
            var r = e.value;
            return r.errorIQErrorConflictMixin;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(d);
      if (m == null) {
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "setPushConfig: success",
              ])),
          )
          .tags("push-notification");
        return;
      }
      var p = m.code,
        _ = m.text;
      return (
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "setPushConfig: server response with ",
                ", ",
                "",
              ])),
            p,
            _,
          )
          .tags("push-notification"),
        { errorCode: p, errorText: _ }
      );
    }
    l.setPushConfig = c;
  },
  98,
);
