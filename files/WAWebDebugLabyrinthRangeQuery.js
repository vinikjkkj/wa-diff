__d(
  "WAWebDebugLabyrinthRangeQuery",
  [
    "WABase64",
    "WAWebDebugLabyrinthRangeQuery.graphql",
    "WAWebDecodeLabyrinthEncryptedMessagePayload",
    "WAWebLabyrinthOpaqueTypes",
    "WAWebRelayClient",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e !== void 0 ? e : (e = n("WAWebDebugLabyrinthRangeQuery.graphql"));
    function u(e) {
      var t,
        n,
        r,
        a = e == null ? void 0 : e.get_WAMessagingViewerThreadByORF;
      if (a == null || a.id == null) return null;
      var i = a.id,
        l = [];
      for (var s of (u = (c = a.messages) == null ? void 0 : c.edges) != null
        ? u
        : []) {
        var u, c;
        if (!(s == null || s.cursor == null)) {
          var d = s.node;
          if (!(d == null || d.id == null)) {
            var m = d.id;
            l.push({
              encryptedPayload: o(
                "WAWebDecodeLabyrinthEncryptedMessagePayload",
              ).decodeLabyrinthEncryptedMessagePayload(d.encrypted_payload),
              encryptionVersion:
                d.encryption_version == null
                  ? d.encryption_version
                  : o("WAWebLabyrinthOpaqueTypes").makeEncryptionVersion(
                      d.encryption_version,
                    ),
              epochAnonId: null,
              messageId: o("WAWebLabyrinthOpaqueTypes").makeMessageId(m),
            });
          }
        }
      }
      var p = (t = a.messages) == null ? void 0 : t.page_info;
      return [
        {
          threadId: o("WAWebLabyrinthOpaqueTypes").makeServerThreadId(i),
          messages: l,
          pageInfo: {
            hasNextPage:
              (n = p == null ? void 0 : p.has_next_page) != null ? n : !1,
            hasPreviousPage:
              (r = p == null ? void 0 : p.has_previous_page) != null ? r : !1,
          },
        },
      ];
    }
    async function c(e) {
      var t = await o("WAWebRelayClient").fetchQuery(
        s,
        {
          device_id: e.ebDeviceId,
          message_count: e.messageCount,
          partial_thread_id: o("WABase64").encodeB64(e.partialThreadId),
        },
        { environmentType: "whatsapp_web" },
      );
      return u(t);
    }
    l.fetchLabyrinthRangeQuery = c;
  },
  98,
);
