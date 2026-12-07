__d(
  "WAWebBizBroadcastForYouLocalCohorts",
  [
    "WALogger",
    "WAWebBizBroadcastCTAButtonUtils",
    "WAWebBizBroadcastForYouLabelBridge",
    "WAWebBizBroadcastOwnStatusMedia",
    "WAWebBizBroadcastsHomeStrings",
    "WAWebBusinessProfileCollection",
    "WAWebMsgGetters",
    "WAWebProfilePicThumbCollection",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u() {
      var e = await Promise.all([m(), p()]),
        t = e[0],
        n = e[1];
      if (t.status === "found" && n.status === "found")
        return d(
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
        return d(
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
          return d({ assetId: t, imageUrl: n, source: "profile_photo" }, r);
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
    async function c() {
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
    function d(e, t) {
      return { candidate: e, higherUnavailable: t, status: "found" };
    }
    async function m() {
      try {
        var t = await o(
          "WAWebBizBroadcastForYouLabelBridge",
        ).findLabelWithIndividualChat();
        return t != null ? { labelId: t, status: "found" } : { status: "none" };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "BB For You label lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("bb-for-you-label-lookup-failed"),
          { status: "unavailable" }
        );
      }
    }
    async function p() {
      try {
        var e = await o(
            "WAWebProfilePicThumbCollection",
          ).ProfilePicThumbCollection.find(
            o("WAWebUserUtils").getMeUserOrThrow(),
          ),
          t = e.eurl,
          n = e.stale,
          a = e.tag;
        return n === !0 || a == null
          ? { status: "unavailable" }
          : a === ""
            ? { status: "none" }
            : t != null
              ? { id: a, status: "found", url: t }
              : { status: "unavailable" };
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "BB For You profile photo lookup failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("bb-for-you-profile-photo-lookup-failed"),
          { status: "unavailable" }
        );
      }
    }
    ((l.evaluateForYouLocalCohorts = u), (l.getForYouWebsiteButton = c));
  },
  98,
);
