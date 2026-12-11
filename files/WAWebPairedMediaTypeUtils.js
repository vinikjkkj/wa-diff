__d(
  "WAWebPairedMediaTypeUtils",
  ["WAWebMsgType"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = {
        SD_VIDEO_PARENT: (e = o("WAWebMsgType")).MSG_TYPE.VIDEO,
        HD_VIDEO_CHILD: e.MSG_TYPE.VIDEO,
        SD_IMAGE_PARENT: e.MSG_TYPE.IMAGE,
        HD_IMAGE_CHILD: e.MSG_TYPE.IMAGE,
        MOTION_PHOTO_PARENT: e.MSG_TYPE.IMAGE,
        MOTION_PHOTO_CHILD: e.MSG_TYPE.VIDEO,
        HEVC_VIDEO_PARENT: e.MSG_TYPE.VIDEO,
        HEVC_VIDEO_CHILD: e.MSG_TYPE.VIDEO,
        AV1_VIDEO_PARENT: e.MSG_TYPE.VIDEO,
        AV1_VIDEO_CHILD: e.MSG_TYPE.VIDEO,
        STREAMED_VIDEO_PARENT: e.MSG_TYPE.VIDEO,
        STREAMED_VIDEO_CHILD: e.MSG_TYPE.VIDEO,
        STREAMED_HEVC_VIDEO_CHILD: e.MSG_TYPE.VIDEO,
        ORIGINAL_VIDEO_CHILD: e.MSG_TYPE.VIDEO,
        ORIGINAL_IMAGE_CHILD: e.MSG_TYPE.IMAGE,
        AVIF_IMAGE_CHILD: e.MSG_TYPE.IMAGE,
      };
    function u(e) {
      var t = e.msgType,
        n = e.pairedMediaType;
      if (n != null) return t === s[n] ? n : void 0;
    }
    l.getPairedMediaTypeForMsgType = u;
  },
  98,
);
