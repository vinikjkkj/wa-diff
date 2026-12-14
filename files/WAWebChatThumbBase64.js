__d(
  "WAWebChatThumbBase64",
  [
    "Promise",
    "WAWebPonyfillsFetch",
    "WAWebProfilePicThumbCollection",
    "WAWebProfilePicThumbGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      var a = o("WAWebProfilePicThumbCollection").ProfilePicThumbCollection.get(
        t,
      );
      return new (e || (e = n("Promise")))(function (e) {
        var t = o("WAWebProfilePicThumbGetters").getMaybeImg(a);
        if (t == null || t === "") {
          e(void 0);
          return;
        }
        r("WAWebPonyfillsFetch")(t)
          .then(function (t) {
            if (!t.ok) {
              e(void 0);
              return;
            }
            return t.blob();
          })
          .then(function (t) {
            if (t) {
              var n = new FileReader();
              ((n.onloadend = function () {
                var t = n.result;
                if (t == null) {
                  e(void 0);
                  return;
                }
                var r = t.toString().split(",")[1];
                e(r);
              }),
                n.readAsDataURL(t));
            }
          })
          .catch(function () {
            return e(void 0);
          });
      });
    }
    l.getChatThumbBase64 = s;
  },
  98,
);
