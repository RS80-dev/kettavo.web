function switchLang(lang) {
    document.querySelectorAll('.lang').forEach(function (el) { el.classList.remove('active'); });
    document.querySelectorAll('.lang-switch a').forEach(function (el) { el.classList.remove('active'); });
    document.getElementById('lang-' + lang).classList.add('active');
    document.getElementById('btn-' + lang).classList.add('active');
    document.documentElement.lang = lang;
}
// Anker zuerst (#de, #en, so verlinkt die App), sonst die auf der Startseite
// gewählte Sprache, sonst die Browsersprache.
(function () {
    var anker = location.hash.replace('#', '');
    var gemerkt = null;
    try { gemerkt = localStorage.getItem('lang'); } catch (e) {}
    var browser = (navigator.language || '').toLowerCase();
    if (anker === 'en') switchLang('en');
    else if (anker === 'de') switchLang('de');
    else if (gemerkt === 'en' || (!gemerkt && !browser.startsWith('de'))) switchLang('en');
})();
