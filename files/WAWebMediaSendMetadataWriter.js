__d(
  "WAWebMediaSendMetadataWriter",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseTimeout",
    "WAWebCryptoCalculateFilehash",
    "WAWebMediaData",
    "WAWebMediaOpaqueData",
    "WAWebMediaProvenanceOperationLogger",
    "WAWebMediaProvenanceWriteGate",
    "WAWebMediaProvenanceWriteOperation",
    "WAWebMediaTypes",
    "WAWebMediaWorkerProxy",
    "WAWebNoop",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = { kind: "nothing_to_write" },
      f = { kind: "no_blob" },
      g = { kind: "deadline" },
      h = { kind: "empty_hash" },
      y = 1e4,
      C = 3e3,
      b = 12e3;
    function v(t, n) {
      var r = o("WALogger").ERROR(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "[media-sgi] provenance marker not written: ",
            "",
          ])),
        t,
      );
      (n != null ? r.catching(n) : r).sendLogs(
        "media-sgi-provenance-marker-broken",
      );
    }
    function S(e) {
      e: {
        if (e === "invalid-media") {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-sgi] provenance marker not written: media format not supported by the metadata writer",
                ])),
            )
            .sendLogs("media-sgi-provenance-marker-unsupported");
          break e;
        }
        if (e === "worker-error") {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-sgi] provenance marker not written: media worker failed or timed out while writing metadata",
                ])),
            )
            .sendLogs("media-sgi-provenance-marker-failed");
          break e;
        }
        if (e === "internal-error") {
          v("internal error while writing metadata");
          break e;
        }
        if (e === "unsupported-field-set") {
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[media-sgi] provenance marker not written: the loaded kscli.wasm needs a digital source type",
              ])),
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    var R = {
        broken: v,
        failure: S,
        deadline: function (t) {
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "[media-sgi] provenance marker not written: ",
                  " deadline exceeded",
                ])),
              t,
            )
            .sendLogs("media-sgi-provenance-marker-failed");
        },
        embedded: function (t) {
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "[media-sgi] embedded provenance marker type=",
                "",
              ])),
            t,
          );
        },
      },
      L = {
        broken: (p = r("WAWebNoop")),
        failure: p,
        deadline: p,
        embedded: p,
      };
    function E(e) {
      return e ? R : L;
    }
    function k(e) {
      return e === o("WAWebMediaTypes").OUTWARD_TYPES.VIDEO ? b : C;
    }
    function I(e) {
      return e.mediaBlob instanceof r("WAWebMediaOpaqueData")
        ? e.mediaBlob.formData()
        : e.mediaBlob;
    }
    function T(e, t, n) {
      return new (r("WAWebMediaData"))(
        babelHelpers.extends({}, e.serialize(), {
          filehash: n,
          mediaBlob: t,
          size: t.size,
        }),
      );
    }
    async function D(e, t, n, r) {
      var a = I(e);
      if (a == null) return f;
      var i = e.mimetype,
        l = await o("WAWebMediaWorkerProxy").writeMediaMetadataInWorker({
          fields: t,
          hints: i != null && i !== "" ? [i] : [],
          input: await a.arrayBuffer(),
          logProvenanceDetails: r,
          timeoutMs: k(e.type),
        });
      if (n.current) return g;
      if (!l.success)
        return (E(r).failure(l.error), { kind: "refused", error: l.error });
      var s = new Blob([l.value], { type: a.type }),
        u = await o("WAWebCryptoCalculateFilehash").calculateFilehashFromBlob(
          s,
        );
      return n.current
        ? g
        : u == null || u === ""
          ? (E(r).broken("filehash of the marked media was empty"), h)
          : (E(r).embedded(e.type), { kind: "written", media: T(e, s, u) });
    }
    async function x(e) {
      var t = e.isChannel,
        n = e.media,
        a = e.resolveSystemProvenance;
      if (!o("WAWebMediaProvenanceWriteGate").isMarkableMediaType(n.type))
        return n;
      try {
        var i = await o(
          "WAWebMediaProvenanceOperationLogger",
        ).withMediaProvenanceOperationLog(
          o("WAWebMediaProvenanceWriteOperation").startMediaProvenanceWrite({
            isChannel: t,
            media: n,
          }),
          function (e) {
            return $({
              begin: e,
              isChannel: t,
              media: n,
              resolveSystemProvenance: a,
            });
          },
          P,
        );
        return i.kind === "written" ? i.media : n;
      } catch (e) {
        return (E(t).broken("unexpected exception", r("getErrorSafe")(e)), n);
      }
    }
    async function $(e) {
      var t = e.begin,
        n = e.isChannel,
        r = e.media,
        a = e.resolveSystemProvenance,
        i = { current: !1 },
        l = async function () {
          var e = await a();
          return i.current ? null : e;
        },
        s = "verdict";
      try {
        var u = await o("WAPromiseTimeout").promiseTimeout(
          o("WAWebMediaProvenanceWriteGate").fieldsToEmbed({
            isChannel: n,
            isGif: r.isGif === !0,
            mediaType: r.type,
            resolveSystemProvenance: l,
          }),
          y,
        );
        return (
          t(),
          u == null
            ? _
            : ((s = "write"),
              await o("WAPromiseTimeout").promiseTimeout(
                D(r, u, i, n),
                k(r.type),
              ))
        );
      } catch (e) {
        if (!(e instanceof o("WACustomError").TimeoutError)) throw e;
        return ((i.current = !0), E(n).deadline(s), g);
      }
    }
    function P(e) {
      return e.kind === "refused"
        ? o("WAWebMediaProvenanceOperationLogger").failure(N(e.error))
        : e.kind === "nothing_to_write" || e.kind === "written"
          ? o("WAWebMediaProvenanceOperationLogger").SUCCESS
          : e.kind === "no_blob"
            ? o("WAWebMediaProvenanceOperationLogger").failure("invalid_input")
            : e.kind === "deadline"
              ? o("WAWebMediaProvenanceOperationLogger").failure("timeout")
              : e.kind === "empty_hash"
                ? o("WAWebMediaProvenanceOperationLogger").failure(
                    "malformed_media",
                  )
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e.kind,
                    );
                  })();
    }
    function N(e) {
      return e === "invalid-media"
        ? "unsupported_media"
        : e === "internal-error"
          ? "platform_error"
          : e === "unsupported-field-set"
            ? "invalid_input"
            : e === "worker-error"
              ? "platform_error"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
    }
    ((l.VERDICT_DEADLINE_MS = y),
      (l.IMAGE_WRITE_DEADLINE_MS = C),
      (l.VIDEO_WRITE_DEADLINE_MS = b),
      (l.writeMediaMetadataForSend = x));
  },
  98,
);
