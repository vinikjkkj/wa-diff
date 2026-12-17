__d(
  "WAWebMessageBubbleShowroomBorderlessVariants",
  [
    "Promise",
    "WATimeUtils",
    "WAWebAck",
    "WAWebApiContact",
    "WAWebBotUtils",
    "WAWebMediaData",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaOpaqueData",
    "WAWebMediaTypes",
    "WAWebMemberLabelCollection",
    "WAWebMemberLabelsFrontendUtils",
    "WAWebMsgKey",
    "WAWebNoop",
    "WAWebPinInChatCollection",
    "WAWebPinInChatModel",
    "WAWebPinMsgConstants",
    "WAWebQuotedMsgModelUtils",
    "WAWebReactionsCollection",
    "WAWebWidFactory",
    "WAWebWidToJid",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s =
        "iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEklEQVQIW2P4z8DwHwMDAwMAFAAD/YWvLgAAAABJRU5ErkJggg==",
      u =
        "iVBORw0KGgoAAAANSUhEUgAAAKAAAABkCAIAAACO1KzYAAABFklEQVR42u3bMQ2AQBBE0bOBGHzQnQgKHFBT012BIgzhgsleXvIVzMuW25bjivTePdL6nJH2bURqgAEDBgwYMGDAgAEDBgwYMGDAgAEDBgwYMGDAgAEDBgwYMGDAgAEDBgwYMGDAgAEDBlwd2ND/lDokwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAy4PbOi5PzkAAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMuDywoef+5AAMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDBgwIABAwYMGDDg6sAfJDbdOJC7bs4AAAAASUVORK5CYII=";
    function c(t) {
      var o = y;
      return r("WAWebMediaOpaqueData")
        .createFromBase64Image(u, "image/png")
        .then(function (a) {
          return (e || (e = n("Promise")))
            .all(
              t.map(function (t) {
                return o === y ? d(t, a) : (e || (e = n("Promise"))).resolve();
              }),
            )
            .then(r("WAWebNoop"));
        });
    }
    function d(t, r) {
      var o = t.mediaData,
        a = t.mediaObject;
      if (o == null) return (e || (e = n("Promise"))).resolve();
      var i = _[t.type];
      return i != null
        ? a == null
          ? (e || (e = n("Promise"))).resolve()
          : f(t, a, r, i)
        : t.type !== "image" && t.type !== "video"
          ? (e || (e = n("Promise"))).resolve()
          : m(t, o, a, r);
    }
    function m(t, r, a, i) {
      var l = t.type === "video",
        s = l ? "56" : void 0;
      t.set({ duration: s });
      var u = function () {
        l && r.set({ duration: s, fullPreviewData: i, preview: i });
      };
      return a == null || l
        ? (u(), (e || (e = n("Promise"))).resolve())
        : r.mediaStage !== o("WAWebMediaTypes").MediaDataStage.RESOLVED
          ? (r.set({ preview: i }), u(), (e || (e = n("Promise"))).resolve())
          : (p(t, r, a, i), a.resolveWhenConsolidated());
    }
    function p(e, t, n, r) {
      var a,
        i,
        l = "SHOWROOM_MEDIA_" + e.id.id;
      e.set({ filehash: l });
      var s = (a = t.fullHeight) != null ? a : 200,
        u = (i = t.fullWidth) != null ? i : 320;
      (n.consolidate({
        aspectRatio: u / s,
        downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
        filehash: l,
        fullHeight: s,
        fullPreviewData: r,
        fullWidth: u,
        mediaBlob: r,
        mimetype: "image/png",
        preview: r,
        type: "image",
      }),
        o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
          l,
          r.forceToBlob(),
        ),
        h.push(function () {
          o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.delete(l);
        }));
    }
    var _ = {
      audio: {
        duration: "187",
        mimetype: "audio/mpeg",
        size: 3145728,
        type: "audio",
      },
      document: {
        mimetype: "application/pdf",
        pageCount: 4,
        size: 245760,
        type: "document",
      },
      ptt: {
        duration: "23",
        mimetype: "audio/ogg; codecs=opus",
        size: 38912,
        type: "ptt",
      },
    };
    function f(e, t, n, r) {
      var a,
        i = r.duration,
        l = r.size,
        s = r.type,
        u = (a = e.mimetype) != null ? a : r.mimetype,
        c = u === r.mimetype ? r.pageCount : void 0,
        d = "SHOWROOM_MEDIA_" + e.id.id;
      return (
        e.set({ duration: i, filehash: d, mimetype: u, pageCount: c, size: l }),
        t.consolidate({
          downloadStage: o("WAWebMediaTypes").DownloadStage.RESOLVED,
          duration: i,
          filehash: d,
          mediaBlob: n,
          mimetype: u,
          size: l,
          type: s,
        }),
        o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.put(
          d,
          n.forceToBlob(),
        ),
        h.push(function () {
          o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.delete(d);
        }),
        t.resolveWhenConsolidated()
      );
    }
    var g = 0,
      h = [],
      y = 0;
    function C() {
      ((y += 1),
        h.splice(0).forEach(function (e) {
          e();
        }));
    }
    function b(e, t, n) {
      var a = [t.savedSender, t.unsavedSender, t.me];
      o("WAWebReactionsCollection").ReactionsCollection.gadd({ id: e.id });
      var i = o("WATimeUtils").unixTime();
      (n.forEach(function (t, n) {
        g += 1;
        var l = {
          msgKey: new (r("WAWebMsgKey"))({
            fromMe: !1,
            remote: e.id.remote,
            id: "showroom-reaction-" + g,
          }).toString(),
          orphan: 0,
          parentMsgKey: e.id.toString(),
          read: !0,
          reactionText: t,
          senderUserJid: o("WAWebWidToJid").widToUserJid(a[n % a.length]),
          timestamp: i,
        };
        (o("WAWebReactionsCollection").ReactionsCollection.addOrUpdateReaction(
          l,
        ),
          h.push(function () {
            o("WAWebReactionsCollection").ReactionsCollection.removeReaction(l);
          }));
      }),
        e.set({ hasReaction: !0 }),
        h.push(function () {
          (o("WAWebReactionsCollection").ReactionsCollection.remove(e.id),
            e.set({ hasReaction: !1 }));
        }));
    }
    function v(e, t, n) {
      o("WAWebApiContact").warmUpLidPnMapping(
        t,
        o("WAWebWidFactory").asUserWidOrThrow(e),
        Date.now(),
      );
      var a = o("WAWebMemberLabelsFrontendUtils").memberLabelKeyFrom({
        from: "chat_and_member",
        chatId: n.chat,
        member: e,
      });
      a != null &&
        (r("WAWebMemberLabelCollection").add({
          id: a,
          label: "Design lead",
          lastEditTimestamp: o("WATimeUtils").unixTime(),
        }),
        h.push(function () {
          r("WAWebMemberLabelCollection").remove(a);
        }));
    }
    function S(e, t) {
      var n = o("WAWebPinInChatCollection").getPinInChatId(e.id),
        a = o("WATimeUtils").unixTime();
      (h.push(function () {
        o("WAWebPinInChatCollection").PinInChatCollection.remove(n);
      }),
        o("WAWebPinInChatCollection").PinInChatCollection.add(
          new (o("WAWebPinInChatModel").PinInChat)({
            id: n,
            chatId: o("WAWebWidFactory").asChatWid(e.id.remote),
            msgKey: new (r("WAWebMsgKey"))({
              fromMe: !0,
              remote: e.id.remote,
              id: "showroom-pin-" + e.id.id,
            }),
            parentMsgKey: e.id,
            pinType: o("WAWebPinMsgConstants").PIN_STATE.PIN,
            senderTimestampMs: a * 1e3,
            t: a,
            sender: t.me,
            ack: o("WAWebAck").ACK.READ,
          }),
        ));
    }
    var R =
      "A longer message to see how the bubble wraps across several lines in the conversation panel, with enough words that it fills the width before the time and ticks, and then a few more words so the meta wraps onto its own line.";
    function L(e, t) {
      return function (n) {
        var r,
          a =
            (r = o("WAWebQuotedMsgModelUtils").getQuotedMsgObj(n)) == null
              ? void 0
              : r.unsafe();
        (a == null || a.set(babelHelpers.extends({}, t, { type: e })),
          a != null && E(a, e));
      };
    }
    function E(e, t) {
      var n = k[t];
      if (n != null) {
        var a = new (r("WAWebMediaData"))({
          filename: e.filename,
          mediaStage: o("WAWebMediaTypes").MediaDataStage.RESOLVED,
          type: n,
        });
        ((e.mediaData = a),
          t !== "document" &&
            r("WAWebMediaOpaqueData")
              .createFromBase64Image(u, "image/png")
              .then(function (e) {
                a.set({ preview: e });
              })
              .catch(r("WAWebNoop")));
      }
    }
    var k = {
      document: r("WAWebMediaData").TYPE.DOCUMENT,
      image: r("WAWebMediaData").TYPE.IMAGE,
      video: r("WAWebMediaData").TYPE.VIDEO,
    };
    function I(e, t) {
      e.set({
        forwardedAiBotMessageInfo: {
          botId: o("WAWebWidFactory").asBotWidOrThrow(t),
          botName: "Meta AI",
          validationStatus: "passed",
        },
      });
    }
    var T = [
      {
        id: "bl-1",
        description: "One line",
        section: "Text",
        label: "One line",
        typeId: "text",
        update: function (t) {
          return t.set({ body: "One line of text" });
        },
      },
      {
        id: "bl-b1",
        description: "Text in a 1:1 chat with a verified business",
        section: "Text",
        label: "Business 1:1 chat",
        typeId: "text",
        chatOverride: "business",
      },
      {
        id: "bl-b2",
        description: "Template message in a 1:1 chat with a business (legacy)",
        section: "Text",
        label: "Business template",
        typeId: "text",
        chatOverride: "business",
        update: function (t) {
          return t.set({ isFromTemplate: !0 });
        },
      },
      {
        id: "bl-2",
        description: "Multi-line",
        section: "Text",
        label: "Multi-line",
        typeId: "text",
        update: function (t) {
          return t.set({ body: "First line\nSecond line\nThird line" });
        },
      },
      {
        id: "bl-3",
        description: "Long",
        section: "Text",
        label: "Long",
        typeId: "text",
        update: function (t) {
          return t.set({ body: R });
        },
      },
      {
        id: "bl-4",
        description: "Single emoji (deny-list, no bubble)",
        section: "Text",
        label: "Single emoji (deny-list, no bubble)",
        typeId: "single-emoji",
      },
      {
        id: "bl-5",
        description: "Two emoji",
        section: "Text",
        label: "Two emoji",
        typeId: "text",
        update: function (t) {
          return t.set({ body: String.fromCodePoint(128512, 128077) });
        },
      },
      {
        id: "bl-6",
        description: "Saved contact",
        section: "Group sender",
        label: "Saved contact",
        typeId: "text",
        direction: "incoming",
      },
      {
        id: "bl-7",
        description: "Unsaved contact (number and push name)",
        section: "Group sender",
        label: "Unsaved contact (number and push name)",
        typeId: "text",
        direction: "incoming",
        sender: "unsaved",
        update: function (t) {
          return t.set({ notifyName: "Unsaved test user" });
        },
      },
      {
        id: "bl-8",
        description: "Forwarded once",
        section: "Forwarded",
        label: "Forwarded once",
        typeId: "forwarded",
      },
      {
        id: "bl-9",
        description: 'Legacy: carries "Search the web"',
        section: "Forwarded",
        label: "Forwarded many times",
        typeId: "forwarded",
        update: function (t) {
          return t.set({ forwardingScore: 127 });
        },
      },
      {
        id: "bl-9b",
        description: "Forwarded from a channel: its name is the link",
        section: "Forwarded",
        label: "Forwarded from a channel",
        typeId: "forwarded",
        update: function (t, n) {
          return t.set({
            forwardedNewsletterMessageInfo: {
              newsletterId: n.newsletter,
              newsletterName: "Test channel",
              serverMessageId: 1,
            },
          });
        },
      },
      {
        id: "bl-9c",
        description: "Forwarded from Meta AI, which shows no attribution",
        section: "Forwarded",
        label: "Forwarded from Meta AI",
        typeId: "forwarded",
        update: function (t) {
          return I(t, o("WAWebBotUtils").META_BOT_FBID_WID);
        },
      },
      {
        id: "bl-9d",
        description: "Legacy: forwarded from the private processing Meta AI",
        section: "Forwarded",
        label: "Forwarded from private Meta AI",
        typeId: "forwarded",
        update: function (t) {
          return I(t, o("WAWebBotUtils").META_BOT_TEE_FBID_WID);
        },
      },
      {
        id: "bl-10",
        description: "Quoting text",
        section: "Replies",
        label: "Quoting text",
        typeId: "reply",
      },
      {
        id: "bl-11",
        description: "Quoting a link",
        section: "Replies",
        label: "Quoting a link",
        typeId: "reply",
        update: L("chat", {
          body: "https://www.whatsapp.com",
          subtype: "url",
          matchedText: "https://www.whatsapp.com",
          title: "WhatsApp",
        }),
      },
      {
        id: "bl-12",
        description: "Quoting a photo",
        section: "Replies",
        label: "Quoting a photo",
        typeId: "reply",
        update: L("image", { caption: "Our garden" }),
      },
      {
        id: "bl-13",
        description: "Quoting a video",
        section: "Replies",
        label: "Quoting a video",
        typeId: "reply",
        update: L("video", { duration: "42" }),
      },
      {
        id: "bl-14",
        description: "Quoting a voice message",
        section: "Replies",
        label: "Quoting a voice message",
        typeId: "reply",
        update: L("ptt", { duration: "12" }),
      },
      {
        id: "bl-15",
        description: "Quoting a document",
        section: "Replies",
        label: "Quoting a document",
        typeId: "reply",
        update: L("document", { filename: "notes.pdf" }),
      },
      {
        id: "bl-16",
        description: "Quoting a sticker",
        section: "Replies",
        label: "Quoting a sticker",
        typeId: "reply",
        update: L("sticker"),
      },
      {
        id: "bl-17",
        description: "Quoting a location",
        section: "Replies",
        label: "Quoting a location",
        typeId: "reply",
        update: L("location", { lat: 51.5, lng: -0.12 }),
      },
      {
        id: "bl-18",
        description: "Quoting a contact",
        section: "Replies",
        label: "Quoting a contact",
        typeId: "reply",
        update: L("vcard", {
          body: "BEGIN:VCARD\nVERSION:3.0\nFN:Test contact\nEND:VCARD",
        }),
      },
      {
        id: "bl-19",
        description: "Quoting a poll",
        section: "Replies",
        label: "Quoting a poll",
        typeId: "reply",
        update: L("poll_creation", { pollName: "Lunch?" }),
      },
      {
        id: "bl-20",
        description: "Quoting a group status",
        section: "Replies",
        label: "Quoting a group status",
        typeId: "reply",
        update: L("chat", {
          body: "Status update",
          isGroupStatus: !0,
          notifyName: "Status author",
        }),
      },
      {
        id: "bl-21",
        description: "Quoting view once",
        section: "Replies",
        label: "Quoting view once",
        typeId: "reply",
        update: L("image", { isViewOnce: !0 }),
      },
      {
        id: "bl-22",
        description: "Compact",
        section: "Link previews",
        label: "Compact",
        typeId: "link-preview",
        update: function (t) {
          return t.set({ thumbnail: s });
        },
      },
      {
        id: "bl-23",
        description: "No thumbnail",
        section: "Link previews",
        label: "No thumbnail",
        typeId: "link-preview",
        update: function (t) {
          return t.set({
            thumbnail: void 0,
            thumbnailHQ: void 0,
            thumbnailDirectPath: void 0,
          });
        },
      },
      {
        id: "bl-24",
        description: "Large (HQ thumbnail)",
        section: "Link previews",
        label: "Large (HQ thumbnail)",
        typeId: "link-preview",
        update: function (t) {
          return t.set({
            thumbnail: s,
            thumbnailHQ: s,
            thumbnailWidth: 400,
            thumbnailHeight: 200,
          });
        },
      },
      {
        id: "bl-25",
        description: "Call-to-action link",
        section: "Link previews",
        label: "Call-to-action link",
        typeId: "link-preview",
        update: function (t) {
          return t.set({
            body: "Join: https://chat.whatsapp.com/AbCdEfGhIjK",
            matchedText: "https://chat.whatsapp.com/AbCdEfGhIjK",
          });
        },
      },
      {
        id: "bl-26",
        description: "Photo",
        section: "Photo and video",
        label: "Photo",
        typeId: "photo",
      },
      {
        id: "bl-27",
        description: "Photo, portrait",
        section: "Photo and video",
        label: "Photo, portrait",
        typeId: "photo",
        update: function (t) {
          var e;
          return (e = t.mediaData) == null
            ? void 0
            : e.set({ fullWidth: 600, fullHeight: 900 });
        },
      },
      {
        id: "bl-28",
        description: "Photo with caption",
        section: "Photo and video",
        label: "Photo with caption",
        typeId: "media-caption",
      },
      {
        id: "bl-29",
        description: "Photo, HD",
        section: "Photo and video",
        label: "Photo, HD",
        typeId: "photo",
        update: function (t) {
          var e;
          return (e = t.mediaData) == null
            ? void 0
            : e.set({ fullWidth: 2560, fullHeight: 1600 });
        },
      },
      {
        id: "bl-30",
        description: "Photo still to download",
        section: "Photo and video",
        label: "Photo still to download",
        typeId: "photo",
        direction: "incoming",
        update: function (t) {
          var e;
          return (e = t.mediaData) == null
            ? void 0
            : e.set({
                mediaStage: o("WAWebMediaTypes").MediaDataStage.NEED_POKE,
                size: 24e5,
              });
        },
      },
      {
        id: "bl-31",
        description: "Photo uploading",
        section: "Photo and video",
        label: "Photo uploading",
        typeId: "photo",
        direction: "outgoing",
        update: function (t) {
          var e;
          return (e = t.mediaData) == null
            ? void 0
            : e.set({
                mediaStage: o("WAWebMediaTypes").MediaDataStage.UPLOADING,
                size: 24e5,
              });
        },
      },
      {
        id: "bl-32",
        description: "Photo upload failed",
        section: "Photo and video",
        label: "Photo upload failed",
        typeId: "photo",
        direction: "outgoing",
        update: function (t) {
          var e;
          return (e = t.mediaData) == null
            ? void 0
            : e.set({
                mediaStage: o("WAWebMediaTypes").MediaDataStage.NEED_UPLOAD,
                size: 24e5,
              });
        },
      },
      {
        id: "bl-33",
        description: "Video",
        section: "Photo and video",
        label: "Video",
        typeId: "video",
      },
      {
        id: "bl-34",
        description: "Content slot: WhatsApp Web GIF player",
        section: "Photo and video",
        label: "GIF",
        typeId: "video",
        update: function (t) {
          return t.set({ isGif: !0 });
        },
      },
      {
        id: "bl-35",
        description: "Content slot",
        section: "Photo and video",
        label: "View once",
        typeId: "view-once",
      },
      {
        id: "bl-36",
        description: "Voice message",
        section: "Audio",
        label: "Voice message",
        typeId: "voice-note",
      },
      {
        id: "bl-37",
        description: "Audio",
        section: "Audio",
        label: "Audio",
        typeId: "audio",
      },
      {
        id: "bl-38",
        description: "PDF",
        section: "Documents",
        label: "PDF",
        typeId: "document",
      },
      {
        id: "bl-39",
        description: "Generic file",
        section: "Documents",
        label: "Generic file",
        typeId: "document",
        update: function (t) {
          return t.set({
            body: "archive.zip",
            filename: "archive.zip",
            mimetype: "application/zip",
          });
        },
      },
      {
        id: "bl-40",
        description: "Contact",
        section: "Cards",
        label: "Contact",
        typeId: "contact",
      },
      {
        id: "bl-41",
        description: "Location",
        section: "Cards",
        label: "Location",
        typeId: "location",
      },
      {
        id: "bl-42",
        description: "Live location",
        section: "Cards",
        label: "Live location",
        typeId: "location",
        update: function (t) {
          return t.set({ type: "location", isLive: !0 });
        },
      },
      {
        id: "bl-43",
        description: "Poll",
        section: "Cards",
        label: "Poll",
        typeId: "poll",
      },
      {
        id: "bl-44",
        description: "Event",
        section: "Cards",
        label: "Event",
        typeId: "event",
        update: function (t) {
          return t.set({
            eventName: "Lunch",
            eventStartTime: o("WATimeUtils").unixTime() + 86400,
          });
        },
      },
      {
        id: "bl-45",
        description: "Event, ended",
        section: "Cards",
        label: "Event, ended",
        typeId: "event",
        update: function (t) {
          return t.set({
            eventName: "Lunch",
            eventStartTime: o("WATimeUtils").unixTime() - 86400,
          });
        },
      },
      {
        id: "bl-46",
        description: "Group invite",
        section: "Cards",
        label: "Group invite",
        typeId: "text",
        update: function (t, n) {
          return t.set({
            type: "groups_v4_invite",
            body: "",
            inviteGrp: n.chat,
            inviteGrpName: "Test invite group",
            inviteCode: "TESTCODE",
            inviteCodeExp: o("WATimeUtils").unixTime() + 86400,
          });
        },
      },
      {
        id: "bl-47",
        description: "Channel invite",
        section: "Cards",
        label: "Channel invite",
        typeId: "text",
        update: function (t, n) {
          return t.set({
            type: "newsletter_admin_invite",
            body: "",
            newsletterAdminInviteInfo: {
              newsletterId: n.newsletter,
              newsletterName: "Test channel",
              inviteExpiration: o("WATimeUtils").unixTime() + 86400,
              inviteMessage: "Join my channel",
            },
          });
        },
      },
      {
        id: "bl-48",
        description: "Deleted",
        section: "States",
        label: "Deleted",
        typeId: "text",
        update: function (t) {
          return t.set({ type: "revoked", subtype: "sender", body: "" });
        },
      },
      {
        id: "bl-49",
        description: "Waiting for this message",
        section: "States",
        label: "Waiting for this message",
        typeId: "text",
        direction: "incoming",
        update: function (t) {
          return t.set({ type: "ciphertext", body: "" });
        },
      },
      {
        id: "bl-50",
        description: "Unsupported",
        section: "States",
        label: "Unsupported",
        typeId: "text",
        direction: "incoming",
        update: function (t) {
          return t.set({ type: "unknown", body: "" });
        },
      },
      {
        id: "bl-51",
        description: "Edited",
        section: "States",
        label: "Edited",
        typeId: "text",
        update: function (t) {
          return t.set({
            latestEditMsgKey: t.id,
            latestEditSenderTimestampMs: Date.now(),
          });
        },
      },
      {
        id: "bl-52",
        description: "Starred",
        section: "States",
        label: "Starred",
        typeId: "text",
        update: function (t) {
          return t.set({ star: !0 });
        },
      },
      {
        id: "bl-53",
        description: "Kept",
        section: "States",
        label: "Kept",
        typeId: "text",
        update: function (t) {
          return t.set({ isKept: !0 });
        },
      },
      {
        id: "bl-54",
        description: "Failed to send",
        section: "States",
        label: "Failed to send",
        typeId: "text",
        direction: "outgoing",
        update: function (t) {
          return t.set({ ack: o("WAWebAck").ACK.FAILED });
        },
      },
      {
        id: "bl-58",
        description: "Legacy: no bubble",
        section: "Legacy only",
        label: "Sticker",
        typeId: "sticker",
      },
      {
        id: "bl-r1",
        description: "Reactions",
        section: "Reactions",
        label: "One emoji, on text",
        typeId: "text",
        update: function (t, n) {
          return b(t, n, [String.fromCodePoint(128077)]);
        },
      },
      {
        id: "bl-r2",
        description: "Reactions",
        section: "Reactions",
        label: "Several emoji, on text",
        typeId: "text",
        update: function (t, n) {
          return b(t, n, [
            String.fromCodePoint(128077),
            String.fromCodePoint(10084, 65039),
            String.fromCodePoint(128514),
          ]);
        },
      },
      {
        id: "bl-r3",
        description: "Reactions",
        section: "Reactions",
        label: "One emoji, on a photo",
        typeId: "photo",
        update: function (t, n) {
          return b(t, n, [String.fromCodePoint(128077)]);
        },
      },
      {
        id: "bl-r4",
        description: "Reactions",
        section: "Reactions",
        label: "Several emoji, on a photo",
        typeId: "photo",
        update: function (t, n) {
          return b(t, n, [
            String.fromCodePoint(128077),
            String.fromCodePoint(10084, 65039),
            String.fromCodePoint(128514),
          ]);
        },
      },
      {
        id: "bl-m1",
        description: "Meta indicators",
        section: "States",
        label: "Pinned",
        typeId: "text",
        update: function (t, n) {
          return S(t, n);
        },
      },
      {
        id: "bl-m2",
        description: "Meta indicators",
        section: "States",
        label: "Pinned, starred, kept and edited",
        typeId: "text",
        update: function (t, n) {
          (S(t, n),
            t.set({
              isKept: !0,
              latestEditMsgKey: t.id,
              latestEditSenderTimestampMs: o("WATimeUtils").unixTime() * 1e3,
              star: !0,
            }));
        },
      },
      {
        id: "bl-c1",
        description: "Channel (legacy)",
        section: "Channels and broadcasts",
        label: "Channel message",
        typeId: "text",
        direction: "incoming",
        chatOverride: "newsletter",
      },
      {
        id: "bl-c2",
        description: "Broadcast list (legacy)",
        section: "Channels and broadcasts",
        label: "Broadcast list message",
        typeId: "text",
        direction: "outgoing",
        chatOverride: "broadcast",
      },
      {
        id: "bl-a1",
        description: "Album",
        section: "Albums",
        label: "Album of four photos",
        typeId: "photo",
        albumCount: 4,
        update: function (t) {
          return t.set({ caption: void 0 });
        },
      },
      {
        id: "bl-a2",
        description: "Album",
        section: "Albums",
        label: "Album of six photos",
        typeId: "photo",
        albumCount: 6,
        update: function (t) {
          return t.set({ caption: void 0 });
        },
      },
      {
        id: "bl-l1",
        description: "Group only",
        section: "Group sender",
        label: "Member label, saved contact",
        typeId: "text",
        direction: "incoming",
        sender: "labelledSaved",
        update: function (t, n) {
          return v(
            n.labelledSavedSender,
            o("WAWebWidFactory").createUserLidOrThrow("700000006666@lid"),
            n,
          );
        },
      },
      {
        id: "bl-l2",
        description: "Group only",
        section: "Group sender",
        label: "Member label, unsaved contact",
        typeId: "text",
        direction: "incoming",
        sender: "labelledUnsaved",
        update: function (t, n) {
          (t.set({ notifyName: "Unsaved labelled user" }),
            v(
              n.labelledUnsavedSender,
              o("WAWebWidFactory").createUserLidOrThrow("700000008888@lid"),
              n,
            ));
        },
      },
    ];
    ((l.resolveShowroomMedia = c),
      (l.removeShowroomVariantState = C),
      (l.BORDERLESS_VARIANTS = T));
  },
  98,
);
