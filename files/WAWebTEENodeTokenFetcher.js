__d(
  "WAWebTEENodeTokenFetcher",
  [
    "WABase64",
    "WALogger",
    "WAWebCanonicalUtils",
    "WAWebOHAIClient",
    "WAWebTeeRequestConfig",
    "WAWebTheiaACSClient",
    "WAWebTrustedNodeProto",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    async function c(t, n) {
      var a = n === void 0 ? {} : n,
        i = a.sendLogs,
        l = i === void 0 ? !0 : i,
        c = o("WAWebTeeRequestConfig").getTeeRequestConfig(t);
      try {
        if (!o("WAWebCanonicalUtils").isCanonicalPresent())
          throw r("err")(
            "canonical not present (login/pair required for RT1 ACS)",
          );
        var m = await d(c.acsProjectName),
          p = new URL(
            "https://" +
              c.teeHost +
              "/" +
              o("WAWebTeeRequestConfig").NODE_TOKEN_PATH,
          ),
          _ = await o("WAWebOHAIClient").fetchOHAIGet({
            headers: m,
            sendLogs: l,
            url: p,
          }),
          f = _.hop,
          g = _.response,
          h = f === "relay" ? "OHAI relay" : "TRS";
        if (!g.ok) {
          var y = "";
          try {
            y = await g.text();
          } catch (e) {
            y = "<unreadable>";
          }
          throw r("err")(
            "get-host-info rejected by the " +
              h +
              " with status " +
              g.status +
              ": " +
              y,
          );
        }
        var C = new Uint8Array(await g.arrayBuffer()),
          b = o("WAWebTrustedNodeProto").parseTrustedNode(C),
          v = o("WALogger")
            .LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[TEE][RT1] fetched node token (",
                  " bytes)",
                ])),
              b.nodeToken.length,
            )
            .tags("tee");
        return (
          l && v.sendLogs("tee-rt1-success"),
          {
            chipId: b.chipId,
            fetchedAtMs: Date.now(),
            nodeToken: b.nodeToken,
            serializedTrustedNode: b.serializedTrustedNode,
          }
        );
      } catch (e) {
        throw (
          l
            ? o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[TEE][RT1] fetchNodeToken failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("tee-rt1-error")
                .tags("tee")
            : o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[TEE][RT1] fetchNodeToken failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .tags("tee"),
          e
        );
      }
    }
    async function d(e) {
      var t = await o("WAWebTheiaACSClient").redeemWithTheiaAPTClient(e),
        n =
          o("WABase64").encodeB64UrlSafe(t.credential, !0) +
          "+" +
          o("WABase64").encodeB64UrlSafe(t.tag, !0),
        r = new Headers();
      return (
        r.append("x-acs-token", n),
        r.append("x-acs-configid", t.serverConfigId),
        r.append("x-acs-project-name", e),
        r.append("x-acs-hash-algorithm", "sha256"),
        r
      );
    }
    l.fetchNodeToken = c;
  },
  98,
);
