__d(
  "WAWebHatchJarvisForwardSendPolicy",
  [
    "WAWebBotBaseGating",
    "WAWebBotUtils",
    "WAWebHatchJarvisForwardMedia",
    "WAWebHatchJarvisForwardPolicy",
    "WAWebHatchJarvisMedia",
    "WAWebHatchJarvisPayload",
    "WAWebHatchJarvisRender",
    "WAWebMsgGetters",
    "WAWebMsgType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = { forForwarding: !0, readOnly: !0 };
    function s(e) {
      var t = u(e);
      return t.ok &&
        !o("WAWebBotBaseGating").isRichResponseJarvisForwardSendingEnabled()
        ? { ok: !1, reason: { kind: "policy", cause: "sending_disabled" } }
        : t;
    }
    function u(e) {
      var t = d(e);
      return typeof t == "string"
        ? { ok: !1, reason: { kind: "policy", cause: t } }
        : babelHelpers.extends({}, t, { ok: !0 });
    }
    async function c(e) {
      var t = m(e);
      if (!(t == null || !_(e))) {
        var n = p(t);
        typeof n != "string" &&
          (await o(
            "WAWebHatchJarvisForwardMedia",
          ).resolveHatchJarvisForwardMedia(
            n.refs,
            e.unifiedResponseMutationMediaList,
            n.thumbnails,
          ));
      }
    }
    function d(e) {
      var t = m(e);
      if (t == null) return "not_jarvis_reply";
      var n = _(e);
      if (n && !f(e)) return "not_hatch_copy";
      if (!n && !g(e)) return "not_first_hop";
      var r = p(t);
      if (typeof r == "string") return r;
      if (n) {
        var o = e.unifiedResponseMutationMediaList,
          a = h(r.refs, o);
        return typeof a == "string"
          ? a
          : { media: a, thumbnails: y(r.thumbnails, o) };
      }
      var i = v(r.refs, r.payload);
      return i != null
        ? { media: i, thumbnails: C(r.thumbnails, r.payload) }
        : "unbound_media";
    }
    function m(e) {
      var t = e.unifiedResponse;
      return e.type === o("WAWebMsgType").MSG_TYPE.RICH_RESPONSE &&
        t != null &&
        o("WAWebHatchJarvisPayload").hasHatchJarvisPayload(t)
        ? t
        : null;
    }
    function p(t) {
      var n = o("WAWebHatchJarvisPayload").getHatchJarvisPayload(t);
      if (n == null) return "unsupported_envelope";
      if (!n.displayTextReady) return "display_text_not_ready";
      var r = o("WAWebHatchJarvisRender").buildHatchJarvisRender(
          n,
          t.response_id,
          e,
        ),
        a = o("WAWebHatchJarvisForwardPolicy").getHatchJarvisForwardMediaRefs(
          n,
          r,
        );
      return a != null
        ? {
            payload: n,
            refs: a,
            thumbnails: o(
              "WAWebHatchJarvisForwardPolicy",
            ).getHatchJarvisForwardThumbnailRefs(n, r, a),
          }
        : "unsupported_content";
    }
    function _(e) {
      return e.isForwarded === !0 || e.forwardedAiBotMessageInfo != null;
    }
    function f(e) {
      var t,
        n = (t = e.forwardedAiBotMessageInfo) == null ? void 0 : t.botId;
      return n == null || o("WAWebBotUtils").isHatchBot(n);
    }
    function g(e) {
      var t = o("WAWebMsgGetters").getSender(e);
      return t != null && o("WAWebBotUtils").isHatchBot(t);
    }
    function h(e, t) {
      var n = o(
        "WAWebHatchJarvisForwardMedia",
      ).resolveHatchJarvisForwardMediaSync(e, t);
      if (n === "pending") return "media_ids_pending";
      var r = [];
      for (var a of e) {
        var i = n == null ? void 0 : n.get(a.url);
        if (i == null) return "unbound_media";
        r.push({ descriptor: i, ref: a });
      }
      return r;
    }
    function y(e, t) {
      var n = o(
        "WAWebHatchJarvisForwardMedia",
      ).resolveHatchJarvisOptionalMediaSync(e, t);
      return e.flatMap(function (e) {
        var t = n.get(e.url);
        return t != null ? [{ descriptor: t, ref: e }] : [];
      });
    }
    function C(e, t) {
      var n = t.fileMetadata;
      return e.flatMap(function (e) {
        var t,
          r = b(e, n);
        return r != null &&
          o("WAWebHatchJarvisForwardMedia").decodeHash(
            (t = e.envelopeFilehash) != null ? t : "",
          ) != null
          ? [{ descriptor: r.descriptor, ref: e }]
          : [];
      });
    }
    function b(e, t) {
      if (e.thumbnailMetadataKey == null)
        return o("WAWebHatchJarvisMedia").getHatchJarvisImageSource(e.url, t);
      var n = t.get(e.thumbnailMetadataKey);
      return n == null ||
        n.url !== e.url ||
        n.envelopeFilehash !== e.envelopeFilehash
        ? null
        : o("WAWebHatchJarvisMedia").getHatchJarvisMediaSource(n);
    }
    function v(e, t) {
      var n = t.fileMetadata,
        r = Array.from(n.values()),
        a = [],
        i = function (t) {
          var e,
            n = r.find(function (e) {
              var n = e.url;
              return n === t.url;
            }),
            i = o("WAWebHatchJarvisMedia").getHatchJarvisMediaSource(n);
          if (
            o("WAWebHatchJarvisForwardMedia").decodeHash(
              (e = n == null ? void 0 : n.envelopeFilehash) != null ? e : "",
            ) == null ||
            i == null
          )
            return { v: null };
          a.push({ descriptor: i.descriptor, ref: t });
        },
        l;
      for (var s of e) if (((l = i(s)), l)) return l.v;
      return a;
    }
    ((l.inspectHatchJarvisForward = s),
      (l.inspectHatchJarvisForwardability = u),
      (l.genHatchJarvisForwardMediaIds = c));
  },
  98,
);
