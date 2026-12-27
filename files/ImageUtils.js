__d(
  "ImageUtils",
  ["UserAgent_DEPRECATED"],
  function (t, n, r, o, a, i, l) {
    var e =
        "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QAiRXhpZgAASUkqAAgAAAABABIBAwABAAAABgASAAAAAAD/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAABAAIDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD+/iiiigD/2Q==",
      s = null,
      u = {
        checkIfBrowserExifAutoRotationEnabled: function (n) {
          if (s != null) {
            n(s);
            return;
          }
          var t = new Image();
          ((t.onload = function () {
            ((s = t.width !== 2), n(s));
          }),
            (t.onerror = function () {
              ((s = !1), n(s));
            }),
            (t.src = e));
        },
        hasLoaded: function (t) {
          if (t.naturalWidth !== void 0) return t.complete && t.width !== 0;
          if (t.height == 20 && t.width == 20 && t.complete) return !1;
          if (
            t.complete === void 0 &&
            o("UserAgent_DEPRECATED").webkit() < 500
          ) {
            var e = new Image();
            return ((e.src = t.src), e.complete);
          }
          return t.complete;
        },
      };
    i.exports = u;
  },
  34,
);
