__d(
  "WAWebDualUploadsPreferredMsg",
  [
    "WAWebMediaAv1Support",
    "WAWebMediaCryptoEligibilityUtils",
    "WAWebMediaGatingUtils",
    "WAWebMediaLocalAvailability",
    "WAWebMediaTypes",
    "WAWebMessageAssociation.flow",
    "WAWebMessageAssociationUIUtils",
    "WAWebMsgGetters",
    "WAWebMsgType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new Map([
        [
          o("WAWebMsgType").MSG_TYPE.IMAGE,
          [
            {
              associationType: (e = o("WAWebMessageAssociation.flow"))
                .MessageAssociationType.HD_IMAGE_DUAL_UPLOAD,
              isEnabled: (s = o("WAWebMediaGatingUtils"))
                .isHdImageDualUploadConsumptionEnabled,
            },
            {
              associationType:
                e.MessageAssociationType.ORIGINAL_IMAGE_DUAL_UPLOAD,
              isEnabled: s.isOriginalImageDualUploadConsumptionEnabled,
            },
          ],
        ],
        [
          o("WAWebMsgType").MSG_TYPE.VIDEO,
          [
            {
              associationType: e.MessageAssociationType.AV1_VIDEO_DUAL_UPLOAD,
              excludesStatus: !0,
              isEnabled: s.isAv1VideoDualUploadConsumptionEnabled,
              supportSource: o("WAWebMediaAv1Support").av1SupportSource,
            },
            {
              associationType: e.MessageAssociationType.HEVC_VIDEO_DUAL_UPLOAD,
              excludesStatus: !0,
              isEnabled: s.isHevcVideoDualUploadConsumptionEnabled,
            },
            {
              associationType:
                e.MessageAssociationType.ORIGINAL_VIDEO_DUAL_UPLOAD,
              excludesStatus: !0,
              isEnabled: s.isOriginalVideoDualUploadConsumptionEnabled,
            },
          ],
        ],
      ]);
    function c(e) {
      var t = new Set(),
        n = [];
      for (var r of e) {
        var o = d(r);
        t.has(o) || (t.add(o), n.push(o));
      }
      return n;
    }
    function d(e) {
      var t = m(e),
        n = t == null ? void 0 : t.mediaData;
      if (t == null || n == null || n.filehash == null) return e;
      if (
        e.type === o("WAWebMsgType").MSG_TYPE.VIDEO &&
        !o("WAWebMediaGatingUtils").isSaveRemoteHdVideoLegEnabled()
      ) {
        if (
          t.associationType ===
          o("WAWebMessageAssociation.flow").MessageAssociationType
            .AV1_VIDEO_DUAL_UPLOAD
        )
          return e;
      } else if (e.type === o("WAWebMsgType").MSG_TYPE.VIDEO) {
        var r = t.mediaObject;
        return r == null ||
          r.lastDownloadFailureResult != null ||
          r.entries.getDownloadEntry(
            o("WAWebMediaCryptoEligibilityUtils").isMediaCryptoExpectedForMsg(
              t,
            ),
          ) == null ||
          n.mediaStage === o("WAWebMediaTypes").MediaDataStage.ERROR_MISSING ||
          n.mediaStage === o("WAWebMediaTypes").MediaDataStage.ERROR_UNSUPPORTED
          ? e
          : t;
      }
      return n.mediaStage === o("WAWebMediaTypes").MediaDataStage.RESOLVED &&
        o("WAWebMediaLocalAvailability").isMsgMediaAvailableLocally(t)
        ? t
        : e;
    }
    function m(e) {
      return p(
        o("WAWebMessageAssociationUIUtils").getHiddenAssociatedMessages(e.id),
        e.type,
      );
    }
    function p(e, t) {
      var n = function (n) {
          var t = e.find(function (e) {
            return f(e, n);
          });
          if (t != null && n.isEnabled()) return { v: t };
        },
        r;
      for (var o of (a = u.get(t)) != null ? a : []) {
        var a;
        if (((r = n(o)), r)) return r.v;
      }
      return null;
    }
    function _(e, t) {
      var n = function (n) {
          var t = e.find(function (e) {
            return f(e, n);
          });
          if (t != null)
            return {
              v: {
                hdChild: t,
                isEnabled: n.isEnabled,
                supportSource: n.supportSource,
              },
            };
        },
        r;
      for (var o of (a = u.get(t)) != null ? a : []) {
        var a;
        if (((r = n(o)), r)) return r.v;
      }
      return null;
    }
    function f(e, t) {
      return (
        e.associationType === t.associationType &&
        !(t.excludesStatus === !0 && o("WAWebMsgGetters").getIsStatus(e))
      );
    }
    ((l.getPreferredMediaMsgs = c),
      (l.getPreferredMediaMsg = d),
      (l.getHdChildMsg = m),
      (l.findHdChildMsg = p),
      (l.findPairedHdChild = _));
  },
  98,
);
