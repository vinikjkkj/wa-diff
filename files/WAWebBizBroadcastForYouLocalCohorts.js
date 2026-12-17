__d(
  "WAWebBizBroadcastForYouLocalCohorts",
  [
    "WAWebBizBroadcastCTAButtonUtils",
    "WAWebBizBroadcastForYouFailureLog",
    "WAWebBizBroadcastForYouLabelBridge",
    "WAWebBizBroadcastOwnStatusMedia",
    "WAWebBizBroadcastsHomeStrings",
    "WAWebBusinessProfileCollection",
    "WAWebMsgGetters",
    "WAWebProfilePicThumbCollection",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      var e = await Promise.all([c(), d()]),
        t = e[0],
        n = e[1];
      if (t.status === "found" && n.status === "found")
        return u(
          {
            assetId: n.id,
            imageUrl: n.url,
            labelId: t.labelId,
            source: "label",
          },
          !1,
        );
      var r = t.status !== "none" && n.status !== "none",
        a = o("WAWebBizBroadcastOwnStatusMedia").getOwnStatusPreviewImages(
          1,
        )[0];
      if (a != null) {
        var i;
        return u(
          {
            assetId:
              (i = o("WAWebMsgGetters").getFilehash(a)) != null
                ? i
                : a.id.toString(),
            caption: a.caption,
            msg: a,
            source: "status",
          },
          r,
        );
      }
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "found" &&
          "id" in e &&
          "url" in e
        ) {
          var t = e.id,
            n = e.url;
          return u({ assetId: t, imageUrl: n, source: "profile_photo" }, r);
        }
        if (r) return { status: "unavailable" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "none"
        )
          return { status: "none" };
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.status === "unavailable"
        )
          return { status: "unavailable" };
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(n);
    }
    async function s() {
      var e,
        t = await o(
          "WAWebBusinessProfileCollection",
        ).BusinessProfileCollection.find(
          o("WAWebUserUtils").getMeUserOrThrow(),
        ),
        n =
          (e = t.website) == null
            ? void 0
            : e
                .map(function (e) {
                  return o("WAWebBizBroadcastCTAButtonUtils").normalizeUrl(
                    e.url,
                  );
                })
                .find(o("WAWebBizBroadcastCTAButtonUtils").isValidUrlFormat);
      return n != null
        ? {
            displayText: String(
              o("WAWebBizBroadcastsHomeStrings").getForYouVisitWebsiteLabel(),
            ),
            url: n,
          }
        : null;
    }
    function u(e, t) {
      return { candidate: e, higherUnavailable: t, status: "found" };
    }
    async function c() {
      try {
        var e = await o(
          "WAWebBizBroadcastForYouLabelBridge",
        ).findLabelWithIndividualChat();
        return e != null ? { labelId: e, status: "found" } : { status: "none" };
      } catch (e) {
        return (
          o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
            "bb-for-you-label-lookup-failed",
            "BB For You label lookup failed",
            e,
          ),
          { status: "unavailable" }
        );
      }
    }
    async function d() {
      try {
        var e = await o(
            "WAWebProfilePicThumbCollection",
          ).ProfilePicThumbCollection.find(
            o("WAWebUserUtils").getMeUserOrThrow(),
          ),
          t = e.eurl,
          n = e.stale,
          r = e.tag;
        return n === !0 || r == null
          ? { status: "unavailable" }
          : r === ""
            ? { status: "none" }
            : t != null
              ? { id: r, status: "found", url: t }
              : { status: "unavailable" };
      } catch (e) {
        return (
          o("WAWebBizBroadcastForYouFailureLog").logForYouFailure(
            "bb-for-you-profile-photo-lookup-failed",
            "BB For You profile photo lookup failed",
            e,
          ),
          { status: "unavailable" }
        );
      }
    }
    ((l.evaluateForYouLocalCohorts = e), (l.getForYouWebsiteButton = s));
  },
  98,
);
