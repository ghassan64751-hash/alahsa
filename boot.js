// Straight after an update a visitor can receive the previous page, whose script is already gone. Try again instead of hanging, and say so if it never arrives.
addEventListener('error', function(e) {
    var t = e.target
      , u = t && (t.src || t.href);
    if (!u || !/\/assets\//.test(u))
        return;
    var S, n;
    try {
        S = sessionStorage;
        n = +(S.getItem('boot') || 0);
    } catch (x) {
        S = null;
        n = +(/[?&]boot=(\d+)/.exec(location.search) || [0, 0])[1];
    }
    // storage refused: count in the address
    if (n > 7) {
        if (S)
            S.removeItem('boot');
        if (t.tagName !== 'SCRIPT')
            return;
        var s = function() {
            var p = document.getElementById('load-t')
              , b = document.getElementById('load-b');
            if (p)
                p.textContent = 'ما قدرنا نحمّل المشهد. حدّث الصفحة وجرّب مرة ثانية.';
            if (b)
                b.parentElement.hidden = true;
        };
        return document.getElementById('load-t') ? s() : addEventListener('DOMContentLoaded', s);
    }
    if (S)
        S.setItem('boot', n + 1);
    setTimeout(function() {
        if (S)
            return location.reload();
        var u = new URL(location.href);
        u.searchParams.set('boot', n + 1);
        location.replace(u);
    }, 1200 + n * 900);
}, true);

