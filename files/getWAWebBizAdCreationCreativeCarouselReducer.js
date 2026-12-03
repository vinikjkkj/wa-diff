__d(
  "getWAWebBizAdCreationCreativeCarouselReducer",
  ["FBImmer", "LWICometAssetFeedSpecUtils", "WAWebMmsMediaTypes", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = o("FBImmer").produce(e, function (e) {
        var n = e.adgroupSpecs[e.selectedAdgroupID],
          r = n.assetFeedSpecPlus,
          a = n.creative;
        if (
          !((a == null ? void 0 : a.object_story_spec) == null || r == null)
        ) {
          var i = [];
          switch (t.type) {
            case "creative_carousel_reducer.set_carousel_cards":
              ((r.carousel_cards = []),
                (r.images = []),
                (r.videos = []),
                (r.ad_formats = ["CAROUSEL"]),
                t.carouselCardsData.forEach(function (e) {
                  i.push(s(e));
                }),
                (r.carousel_cards = i),
                i.length === 1 &&
                  o(
                    "LWICometAssetFeedSpecUtils",
                  ).convertCarouselCardsToSingleMediaFormat(r, a));
              break;
            case "creative_carousel_reducer.update_body_text":
              r.bodies = [{ text: t.bodyText }];
              break;
            case "creative_carousel_reducer.clear_carousel_cards":
              ((r.carousel_cards = []),
                (r.images = []),
                (r.videos = []),
                (r.ad_formats = ["CAROUSEL"]));
              break;
            case "creative_carousel_reducer.remove_carousel_card": {
              var l = r.carousel_cards;
              l != null && l.length > 1
                ? ((r.carousel_cards = l
                    .slice(0, t.cardIndex)
                    .concat(l.slice(t.cardIndex + 1))),
                  r.carousel_cards.length === 1 &&
                    o(
                      "LWICometAssetFeedSpecUtils",
                    ).convertCarouselCardsToSingleMediaFormat(r, a))
                : ((r.carousel_cards = []), (r.images = []), (r.videos = []));
              break;
            }
            case "creative_carousel_reducer.reorder_carousel_card": {
              var u = r.carousel_cards;
              if (u != null && u.length > 1) {
                var c = [].concat(u),
                  d = c.splice(t.fromIndex, 1),
                  m = d[0];
                (c.splice(t.toIndex, 0, m), (r.carousel_cards = c));
              }
              break;
            }
          }
        }
      });
      return [n];
    }
    function s(e) {
      if (e.type === o("WAWebMmsMediaTypes").MEDIA_TYPES.NATIVE_AD_IMAGE)
        return { images: [{ hash: e.hash, url: e.url }] };
      if (e.type === o("WAWebMmsMediaTypes").MEDIA_TYPES.NATIVE_AD_VIDEO)
        return {
          videos: [
            {
              thumbnail_hash: e.thumbnailHash,
              thumbnail_url: e.url,
              video_id: e.videoId,
            },
          ],
        };
      throw r("err")(
        "Invalid ad media type: " +
          e.type +
          ". Expected 'ads-image' or 'ads-video'",
      );
    }
    l.default = e;
  },
  98,
);
