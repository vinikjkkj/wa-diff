__d(
  "WAWebHatchJarvisFooter",
  [
    "WAWebHatchJarvisIdeaCardData",
    "WAWebHatchJarvisMuseFileLink",
    "WAWebHatchJarvisOpenInMuse",
    "WAWebHatchJarvisWidgets",
    "WAWebHatchShoppingMessageMeta",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = o("WAWebHatchShoppingMessageMeta").getShoppingMetaFileUrl(e, t),
        r = Array.from(e.items),
        a = r.filter(function (e) {
          var t = e[1];
          return t.type === "file";
        }).length,
        i = r.filter(function (t) {
          var r = t[0],
            o = t[1];
          return r === n || s(o, a, u(e.unifiedResponse.sections, r));
        });
      if (i.length !== 1) return null;
      var l = i[0],
        c = l[0],
        d = l[1];
      return { item: d, url: c };
    }
    function s(e, t, n) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          (e.type === "avatar_share" ||
            e.type === "buttons" ||
            e.type === "pairing_launcher" ||
            e.type === "pairing_share")
        )
          return !0;
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "idea_card" &&
          "card" in e &&
          "isReadOnly" in e
        ) {
          var r = e.card,
            a = e.isReadOnly;
          return o("WAWebHatchJarvisIdeaCardData").canRunHatchJarvisIdea(
            r,
            a,
            !1,
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "list" &&
          "list" in e
        ) {
          var i = e.list;
          return (
            o("WAWebHatchJarvisWidgets").hatchJarvisSoleFlight(i) != null ||
            i.moreRows.length > 0
          );
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "file" &&
          "embedUrl" in e &&
          "file" in e &&
          "fileExtension" in e
        ) {
          var l = e.embedUrl,
            s = e.file,
            u = e.fileExtension;
          return (
            t === 1 &&
            n &&
            o("WAWebHatchJarvisOpenInMuse").getHatchJarvisOpenInMuseUrl(
              s,
              u,
              o("WAWebHatchJarvisMuseFileLink").getHatchMuseFileUrl(l),
            ) != null
          );
        }
        return !1;
      })(e);
    }
    function u(e, t) {
      var n = e.findIndex(function (e) {
        return (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.__typename === "GenAISingleLayoutViewModel" &&
            ((typeof e.primitive == "object" && e.primitive !== null) ||
              typeof e.primitive == "function") &&
            e.primitive.__typename === "GenAIFilePrimitive" &&
            "url" in e.primitive
          ) {
            var n = e.primitive.url;
            return n === t;
          }
          return !1;
        })(e.view_model);
      });
      return (
        n !== -1 &&
        e.slice(n + 1).every(function (e) {
          return (
            ((typeof e.view_model == "object" && e.view_model !== null) ||
              typeof e.view_model == "function") &&
            e.view_model.__typename === "GenAISingleLayoutViewModel" &&
            ((typeof e.view_model.primitive == "object" &&
              e.view_model.primitive !== null) ||
              typeof e.view_model.primitive == "function") &&
            e.view_model.primitive.__typename === "GenAIMarkdownTextUXPrimitive"
          );
        })
      );
    }
    l.getHatchJarvisFooter = e;
  },
  98,
);
