/*!
loadCSS: load a CSS file asynchronously.
[c]2015 @scottjehl, Filament Group, Inc.
Licensed MIT
*/
(function(w){ "use strict"; var loadCSS = function( href, before, media ){ var doc = w.document; var ss = doc.createElement( "link" ); var ref; if( before ){ ref = before; } else { var refs = ( doc.body || doc.getElementsByTagName( "head" )[ 0 ] ).childNodes; ref = refs[ refs.length - 1]; } var sheets = doc.styleSheets; ss.rel = "stylesheet"; ss.href = href; ss.media = "only x"; ref.parentNode.insertBefore( ss, ( before ? ref : ref.nextSibling ) ); var onloadcssdefined = function( cb ){ var resolvedHref = ss.href; var i = sheets.length; while( i-- ){ if( sheets[ i ].href === resolvedHref ){ return cb(); } } setTimeout(function() { onloadcssdefined( cb ); }); }; ss.onloadcssdefined = onloadcssdefined; onloadcssdefined(function() { ss.media = media || "all"; }); return ss; }; if( typeof module !== "undefined" ){ module.exports = loadCSS; } else { w.loadCSS = loadCSS; } }( typeof global !== "undefined" ? global : this ));
// stylesheets/style.css is preloaded from <head> in index.html; loading it
// here waited on the deferred CDN libraries above us in the script order.
var observer = new FontFaceObserver("komika_displayregular", {});
observer.check('Hii', 10000).then(function() {
  var body = document.getElementsByTagName("body")[0];
  body.className = body.className + " fonts-loaded";
});
(function() {
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var controller = new ScrollMagic.Controller();

  var SLUGS = [null, 'hi', 'resume', 'developer', 'designer', 'data', '2026', 'screenrecord-in', 'tenminute-date', 'auction-chai', 'invoice-generator', 'self-hosted-app', 'xrecommend', 'convert-audio-video', 'ai-photo-editor', 'unhurried-meditation', 'reps-counter', 'square-feet-calculator', '1000-true-fans', 'toolkit-2025', 'jaunt', 'ipinfo', 'consultant', 'consulting-clients', 'qreoh', 'solidry', 'linkedin', 'slideshare', 'tcs', 'freelancer', 'education', 'about', 'hire-me', 'contact'];
  var arrProxy = { v: 1.75 };
  var arrEl = document.querySelector('.slide-21 .arr-count');
  var animation = new TimelineMax()
    .addLabel('s1', 0)
    .to(".slide-1 .thought", 4, { opacity: 0, display: 'none' }, '=32')
    .to(".slide-1 .callout:nth-of-type(2)", 8, { opacity: 1, left: '40%' })
    .to(".slide-1 .callout:nth-of-type(3)", 8, { opacity: 1, left: '50%' })
    .to(".slide-1 .callout:nth-of-type(4)", 8, { opacity: 1, left: '50%' })
    .to(".slide-1 .callout:nth-of-type(5)", 8, { opacity: 1, left: '50%' })
    .to(".slide-1 .callout:nth-of-type(6)", 8, { opacity: 1, left: '50%' })

    .to(".slide-1", 8, { opacity: 0, display: 'none' }, '=8')
    .addLabel('s2')
    .to(".slide-2", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-2 img:nth-of-type(2)", 8, { height: '100%' })
    .to(".slide-2 img:nth-of-type(3)", 8, { opacity: 1 })
    .to(".slide-2 img:nth-of-type(4)", 8, { opacity: 1 })
    .to(".slide-2 .callout", 8, { opacity: 1, left: '55%', top: '35%' })
    .to(".slide-2 img:nth-of-type(3)", 8, { opacity: 0, bottom: '21rem', top: 'auto' }, '=8')
    .to(".slide-2 img:nth-of-type(5)", 8, { opacity: 1 })
    .to(".slide-2 img:nth-of-type(5)", 12, { opacity: 1, height: '100%', top: 0 })

    .to(".slide-2", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s3')
    .to(".slide-3", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-3 img:nth-of-type(2)", 8, { opacity: 1, top: 0, 'z-index': 1 })
    .to(".slide-3 .callout:nth-of-type(1)", 12, { opacity: 1, left: '6%' })
    .to(".slide-3 img:nth-of-type(3)", 8, { opacity: 1 }, '-=8')
    .to(".slide-3 img:nth-of-type(4)", 8, { opacity: 1, top: 0 }, '-=4')
    .to(".slide-3 .callout:nth-of-type(2)", 12, { opacity: 1, left: '4%' })
    .to(".slide-3 img:nth-of-type(5)", 8, { width: '24%' })
    .to(".slide-3 img:nth-of-type(6)", 8, { width: '24%' })
    .to(".slide-3 img:nth-of-type(7)", 8, { width: '12%' })
    .to(".slide-3 img:nth-of-type(8)", 8, { width: '16%' })
    .to(".slide-3 .callout:nth-of-type(3)", 12, { opacity: 1, left: '2%' })
    .to(".slide-3 img:nth-of-type(3), .slide-3 img:nth-of-type(5), .slide-3 img:nth-of-type(6), .slide-3 img:nth-of-type(7), .slide-3 img:nth-of-type(8)", 12, { opacity: 0, display: 'none' }, '=32')
    .to(".slide-3 img:nth-of-type(9)", 12, { opacity: 1 }, '-=4')
    .to(".slide-3 img:nth-of-type(10)", 20, { opacity: 1, top: '18%' }, '-=8')
    .to(".slide-3 img:nth-of-type(11)", 8, { opacity: 1, top: 0 }, '-=12')

    .to(".slide-3", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s4')
    .to(".slide-4", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-4 img:nth-of-type(2)", 8, { opacity: 1, top: '10%' })
    .to(".slide-4 img:nth-of-type(3)", 8, { opacity: 1, bottom: '15%' }, '-=8')
    .to(".slide-4 .callout:nth-of-type(1)", 4, { opacity: 1, left: '6%' }, '-=2')
    .to(".slide-4 img:nth-of-type(4)", 8, { bottom: 0 })
    .to(".slide-4 img:nth-of-type(4)", 8, { bottom: '-100%' }, '=16')
    .to(".slide-4 .callout:nth-of-type(2)", 8, { opacity: 1, left: '4%' }, '-=2')
    .to(".slide-4 img:nth-of-type(5)", 8, { bottom: '0' }, '-=2')
    .to(".slide-4 img:nth-of-type(5)", 8, { bottom: '-100%' }, '=16')
    .to(".slide-4 .callout:nth-of-type(3)", 4, { opacity: 1, left: '4%' }, '-=2')
    .to(".slide-4 img:nth-of-type(6)", 8, { bottom: '0' }, '-=2')
    .to(".slide-4 img:nth-of-type(6)", 8, { bottom: '-100%' }, '=16')
    .to(".slide-4 img:nth-of-type(7)", 8, { opacity: 1, left: '10%' }, '-=2')
    .to(".slide-4 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' }, '-=2')
    .to(".slide-4 img:nth-of-type(7)", 8, { rotation: -90 })

    .to(".slide-4", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s5')
    .to(".slide-5", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-5 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .to(".slide-5 img:nth-of-type(2)", 8, { opacity: 1, height: '100%', left: '50%', width: '100%', top: '0' })
    .to(".slide-5 img:nth-of-type(3)", 8, { opacity: 1, height: '100%', left: '50%', width: '100%', top: '0' })
    .to(".slide-5 .callout:nth-of-type(2)", 8, { opacity: 1, left: '6%' }, '-=4')
    .to(".slide-5 img:nth-of-type(4)", 8, { left: '50%', opacity: 1 })
    .to(".slide-5 img:nth-of-type(5)", 8, { left: '50%', opacity: 1 })
    .to(".slide-5 .callout:nth-of-type(3)", 8, { opacity: 1, left: '6%' }, '=12')
    .to(".slide-5 img:nth-of-type(6)", 8, { top: 0, opacity: 1 })
    .to(".slide-5 img:nth-of-type(7)", 8, { top: 0, opacity: 1 }, '-=8')
    .to(".slide-5 .callout:nth-of-type(4)", 8, { opacity: 1, left: '6%' }, '=12')

    .to(".slide-5", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('ch-projects')
    .addLabel('s6')
    .to(".slide-6", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-6 .intro-motif", 10, { opacity: 0, scale: 0.7, rotation: -5, transformOrigin: '50% 60%' }, { opacity: 1, scale: 1, rotation: 0, ease: 'back.out(1.6)' }, '-=6')
    .to(".slide-6 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .to(".slide-6 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-6 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-6 .intro-motif", 12, { y: -36, rotation: 2 })
    .fromTo('.slide-6 .intro-arc-path', 8, { opacity: 0 }, { opacity: 0.8 }, '-=10')
    .fromTo('.slide-6 .intro-star', 5, { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, stagger: 1.5 }, '-=6')
    .fromTo('.slide-6 .mchip', 4, { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, stagger: 2.2 }, '-=4')
    .to(".slide-6 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })

    .to(".slide-6", 8, { opacity: 0, display: 'none' }, '=32')

    .addLabel('s7')
    .to(".slide-7", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-7 .proj-browser", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-7 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .to(".slide-7 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-7 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .to(".slide-7 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-7 .proj-shot", 16, { y: -36, ease: 'none' }, '-=6')
    .to(".slide-7 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-7 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })
    .to(".slide-7 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-7 .proj-browser", 10, { rotation: -1, y: -10 })

    .to(".slide-7", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s8')
    .to(".slide-8", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-8 .proj-browser", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-8 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .fromTo(".slide-8 .callout:nth-of-type(1)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-8 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .fromTo(".slide-8 .callout:nth-of-type(2)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .to(".slide-8 .proj-shot", 16, { y: -36, ease: 'none' }, '-=6')
    .fromTo(".slide-8 .callout:nth-of-type(3)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-8 .callout:nth-of-type(4)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .to(".slide-8 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-8 .proj-browser", 10, { rotation: -1, y: -10 })

    .to(".slide-8", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s9')
    .to(".slide-9", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-9 .proj-browser", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-9 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .to(".slide-9 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-9 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .to(".slide-9 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-9 .proj-shot", 16, { y: -36, ease: 'none' }, '-=6')
    .to(".slide-9 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-9 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })
    .to(".slide-9 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-9 .proj-browser", 10, { rotation: -1, y: -10 })

    .to(".slide-9", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s10')
    .to(".slide-10", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-10 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-10 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .to(".slide-10 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-10 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .to(".slide-10 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-10 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-10 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })
    .to(".slide-10 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-10 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-10", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s11')
    .to(".slide-11", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-11 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-11 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .fromTo(".slide-11 .callout:nth-of-type(1)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-11 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .fromTo(".slide-11 .callout:nth-of-type(2)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .to(".slide-11 .proj-shot", 16, { y: -36, ease: 'none' }, '-=6')
    .fromTo(".slide-11 .callout:nth-of-type(3)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-11 .callout:nth-of-type(4)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .to(".slide-11 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-11 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-11", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s12')
    .to(".slide-12", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-12 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-12 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .to(".slide-12 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-12 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .to(".slide-12 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-12 .proj-shot", 16, { y: -36, ease: 'none' }, '-=6')
    .to(".slide-12 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-12 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })
    .to(".slide-12 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-12 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-12", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s13')
    .to(".slide-13", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-13 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-13 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .fromTo(".slide-13 .callout:nth-of-type(1)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-13 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .fromTo(".slide-13 .callout:nth-of-type(2)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-13 .callout:nth-of-type(3)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-13 .callout:nth-of-type(4)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .to(".slide-13 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-13 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-13", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s14')
    .to(".slide-14", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-14 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-14 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .to(".slide-14 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-14 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .to(".slide-14 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-14 .proj-shot", 16, { y: -36, ease: 'none' }, '-=6')
    .to(".slide-14 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-14 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })
    .to(".slide-14 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-14 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-14", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s15')
    .to(".slide-15", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-15 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-15 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .fromTo(".slide-15 .callout:nth-of-type(1)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-15 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .fromTo(".slide-15 .callout:nth-of-type(2)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-15 .callout:nth-of-type(3)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-15 .callout:nth-of-type(4)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .to(".slide-15 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-15 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-15", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s16')
    .to(".slide-16", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-16 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-16 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .to(".slide-16 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-16 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .to(".slide-16 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-16 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-16 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })
    .to(".slide-16 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-16 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-16", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s17')
    .to(".slide-17", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-17 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-17 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .fromTo(".slide-17 .callout:nth-of-type(1)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-17 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .fromTo(".slide-17 .callout:nth-of-type(2)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-17 .callout:nth-of-type(3)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .fromTo(".slide-17 .callout:nth-of-type(4)", 8, { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1 })
    .to(".slide-17 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-17 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-17", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s18')
    .to(".slide-18", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-18 .proj-frame", 10, { opacity: 0, y: 90, rotation: 2 }, { opacity: 1, y: 0, rotation: 0 })
    .fromTo(".slide-18 .proj-month", 6, { opacity: 0, x: -30 }, { opacity: 1, x: 0 }, '-=6')
    .to(".slide-18 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-18 .proj-motif", 10, { opacity: 0, scale: 0.6, rotation: -8, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, rotation: 3, ease: 'back.out(1.7)' })
    .to(".slide-18 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-18 .proj-shot", 16, { y: -36, ease: 'none' }, '-=6')
    .to(".slide-18 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-18 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })
    .to(".slide-18 .callout:nth-of-type(5)", 8, { opacity: 1, left: '4%' })
    .to(".slide-18 .proj-motif", 10, { rotation: -3, y: -16 })
    .to(".slide-18 .proj-frame", 10, { rotation: -1, y: -10 })

    .to(".slide-18", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s19')
    .to(".slide-19", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-19 .toolkit-orbit", 10, { opacity: 1 })
    .fromTo(".slide-19 .tk-badge", 6, { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, stagger: 0.5, ease: 'back.out(1.7)' }, '-=6')
    .fromTo(".slide-19 .tk-core", 8, { scale: 0.5, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, ease: 'back.out(2)' }, '-=14')
    .to(".slide-19 #tk-spin", 20, { rotation: 24, svgOrigin: '400 400' })
    .to(".slide-19 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' }, '-=16')
    .to(".slide-19 .callout:nth-of-type(2)", 8, { opacity: 1, left: '4%' })
    .to(".slide-19 .callout:nth-of-type(3)", 8, { opacity: 1, left: '3%' })

    .to(".slide-19", 8, { opacity: 0, display: 'none' }, '=32')

    .addLabel('ch-career')
    .addLabel('s20')
    .to(".slide-20", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-20 .jaunt-phone", 10, { opacity: 0, y: 90, rotation: 4 }, { opacity: 1, y: 0, rotation: 0 })
    .to(".slide-20 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' }, '-=6')
    .to(".slide-20 .jp-card-1", 10, { xPercent: -150, rotation: -14, opacity: 0 })
    .to(".slide-20 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-20 .jp-card-2", 10, { xPercent: -150, rotation: 12, opacity: 0 })
    .fromTo(".slide-20 img:nth-of-type(2)", 10, { opacity: 0, x: -90 }, { opacity: 1, x: 0 })
    .to(".slide-20 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' }, '-=4')
    .to(".slide-20 .jp-card-3", 10, { xPercent: -150, rotation: -10, opacity: 0 }, '-=4')
    .fromTo(".slide-20 img:nth-of-type(3)", 10, { opacity: 0, scale: 0.7, transformOrigin: '50% 100%' }, { opacity: 1, scale: 1 })
    .to(".slide-20 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })

    .to(".slide-20", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s21')
    .to(".slide-21", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-21 img:nth-of-type(2)", 10, { opacity: 0, y: 60 }, { opacity: 1, y: 0 })
    .to(".slide-21 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' }, '-=6')
    .fromTo(".slide-21 .arr-chart", 10, { opacity: 0, y: 70 }, { opacity: 1, y: 0 })
    .fromTo(".slide-21 .arr-bar", 8, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, stagger: 3 })
    .to(arrProxy, 20, { v: 5, ease: 'none', onUpdate: function() { if (arrEl) { arrEl.textContent = '$' + arrProxy.v.toFixed(2) + 'M'; } } }, '-=10')
    .to(".slide-21 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-21 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })
    .to(".slide-21 .callout:nth-of-type(4)", 8, { opacity: 1, left: '4%' })

    .to(".slide-21", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s22')
    .to(".slide-22", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-22 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .to(".slide-22 img:nth-of-type(2)", 8, { opacity: 1 }, '-=8')
    .to(".slide-22 .callout:nth-of-type(2)", 8, { opacity: 1, left: '4%' })
    .to(".slide-22 img:nth-of-type(3)", 8, { opacity: 1 })
    .to(".slide-22 img:nth-of-type(4)", 8, { opacity: 1 })
    .to(".slide-22 img:nth-of-type(5)", 8, { opacity: 1 })
    .to(".slide-22 img:nth-of-type(6)", 8, { opacity: 1 })
    .to(".slide-22 .callout:nth-of-type(3)", 8, { opacity: 1, left: '6%' })
    .to(".slide-22 img:nth-of-type(7)", 8, { opacity: 1 })

    .to(".slide-22", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s23')
    .to(".slide-23", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-23 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .fromTo(".slide-23 .clients-big", 8, { opacity: 0, scale: 0.6, rotation: -2 }, { opacity: 0.3, scale: 1, rotation: -8, ease: 'back.out(1.5)' })
    .fromTo(".slide-23 .client-chip:nth-child(1), .slide-23 .client-chip:nth-child(2), .slide-23 .client-chip:nth-child(3), .slide-23 .client-chip:nth-child(4)", 7, { opacity: 0, scale: 0, rotation: -6 }, { opacity: 1, scale: 1, rotation: 0, stagger: 1.5, ease: 'back.out(1.8)' })
    .to(".slide-23 .callout:nth-of-type(2)", 8, { opacity: 1, left: '4%' })
    .fromTo(".slide-23 .client-chip:nth-child(5), .slide-23 .client-chip:nth-child(6), .slide-23 .client-chip:nth-child(7), .slide-23 .client-chip:nth-child(8)", 7, { opacity: 0, scale: 0, rotation: 6 }, { opacity: 1, scale: 1, rotation: 0, stagger: 1.5, ease: 'back.out(1.8)' })
    .to(".slide-23 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })

    .to(".slide-23", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s24')
    .to(".slide-24", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-24 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' })
    .to(".slide-24 img:nth-of-type(2)", 8, { opacity: 1, transform: 'perspective(400px)' })
    .to(".slide-24 .callout:nth-of-type(2)", 8, { opacity: 1, left: '4%' })
    .to(".slide-24 img:nth-of-type(3)", 8, { opacity: 1 }, '-=8')

    .to(".slide-24", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s25')
    .to(".slide-25", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-25 img:nth-of-type(2)", 8, { transform: 'translate3d(0, 0, 0)', opacity: 1 })
    .to(".slide-25 img:nth-of-type(3)", 8, { left: '45%' })
    .to(".slide-25 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' }, '-=4')
    .to(".slide-25 img:nth-of-type(4)", 24, { opacity: 1 })
    .to(".slide-25 img:nth-of-type(3)", 8, { left: '55%' }, '-=28')
    .to(".slide-25 img:nth-of-type(3)", 8, { left: '50%' }, '-=20')
    .to(".slide-25 img:nth-of-type(3)", 8, { left: '45%' }, '-=12')
    .to(".slide-25 .callout:nth-of-type(2)", 8, { opacity: 1, left: '4%' }, '-=16')
    .to(".slide-25 img:nth-of-type(3)", 8, { left: '55%' }, '-=4')
    .to(".slide-25 img:nth-of-type(3)", 8, { left: '50%' })

    .to(".slide-25", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s26')
    .to(".slide-26", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-26 img:nth-of-type(1)", 8, { top: '10rem', opacity: 1 })
    .to(".slide-26 .callout:nth-of-type(1)", 8, { opacity: 1, left: '12%' }, '-=4')
    .to(".slide-26 .callout:nth-of-type(2)", 8, { opacity: 1, left: '8%' })

    .to(".slide-26", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s27')
    .to(".slide-27", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-27 img:nth-of-type(2)", 8, { opacity: 1 })
    .to(".slide-27 img:nth-of-type(3)", 8, { opacity: 1 })
    .to(".slide-27 .callout:nth-of-type(1)", 8, { opacity: 1, left: '8%' })
    .to(".slide-27 img:nth-of-type(4)", 8, { opacity: 1, top: 0 }, '-=4')
    .to(".slide-27 .callout:nth-of-type(2)", 8, { opacity: 1, left: '6%' })
    .to(".slide-27 .callout:nth-of-type(3)", 8, { opacity: 1, left: '2%' })

    .to(".slide-27", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s28')
    .to(".slide-28", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-28 .callout:nth-of-type(1)", 8, { opacity: 1, left: '8%' })
    .to(".slide-28 img:nth-of-type(2)", 8, { opacity: 1, transform: 'perspective(400px)' })
    .to(".slide-28 .callout:nth-of-type(2)", 8, { opacity: 1, left: '6%' })

    .to(".slide-28", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s29')
    .to(".slide-29", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-29 .callout:nth-of-type(1)", 8, { opacity: 1, left: '8%' })
    .to(".slide-29 img:nth-of-type(2)", 8, { opacity: 1 })
    .to(".slide-29 .callout:nth-of-type(2)", 8, { opacity: 1, left: '6%' })
    .to(".slide-29 img:nth-of-type(3)", 8, { opacity: 1 })
    .to(".slide-29 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })

    .to(".slide-29", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('ch-education')
    .addLabel('s30')
    .to(".slide-30", 8, { opacity: 1, display: 'flex' }, '-=8')

    .fromTo(".slide-30 img:nth-of-type(2)", 16, { top: '-48%', opacity: 0, rotationY: 0 }, { top: '2%', opacity: 1, rotationY: 360, ease: 'none' })
    .to(".slide-30 .callout:nth-of-type(1)", 8, { opacity: 1, left: '6%' }, '-=6')
    .fromTo(".slide-30 img:nth-of-type(3)", 10, { opacity: 0, rotation: 7, transformOrigin: '50% 0%' }, { opacity: 1, rotation: -5 })
    .to(".slide-30 img:nth-of-type(3)", 6, { rotation: 0 })
    .to(".slide-30 .callout:nth-of-type(2)", 8, { opacity: 1, left: '5%' })
    .to(".slide-30 .callout:nth-of-type(3)", 8, { opacity: 1, left: '4%' })

    .to(".slide-30", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s31')
    .to(".slide-31", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-31 img:nth-of-type(2)", 8, { top: 0, opacity: 1 })
    .to(".slide-31 .callout:nth-of-type(1)", 8, { opacity: 1, left: '8%' })
    .to(".slide-31 .callout:nth-of-type(2)", 8, { opacity: 1, left: '6%' })

    .to(".slide-31", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('s32')
    .to(".slide-32", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-32 img:nth-of-type(2)", 16, { top: '0', opacity: 1 })
    .to(".slide-32 .callout:nth-of-type(1)", 8, { opacity: 1, left: '8%' })
    .to(".slide-32 .callout:nth-of-type(2)", 8, { opacity: 1, left: '6%' })
    .to(".slide-32 img:nth-of-type(2)", 16, { top: '-100%', opacity: 0 }, '=16')

    .to(".slide-32", 8, { opacity: 0, display: 'none' }, '=32')
    .addLabel('ch-contact')
    .addLabel('s33')
    .to(".slide-33", 8, { opacity: 1, display: 'flex' }, '-=8')

    .to(".slide-33 .card", 8, { transform: 'perspective(400px)', opacity: 1 })
    .to(".slide-33 .callout:nth-of-type(1)", 8, { opacity: 1, left: '8%' })
    .to(".slide-33 .callout:nth-of-type(2)", 8, { opacity: 1, left: '6%' })
    .to(".slide-33 .callout:nth-of-type(3)", 8, { opacity: 1, left: '6%' })
    .to(".slide-33 .callout:nth-of-type(4)", 8, { opacity: 1, left: '6%' })
    .to(".slide-33 .callout:nth-of-type(5)", 8, { opacity: 1, left: '6%' });

  function cleanupStatic() {
    document.querySelectorAll('.slide img, .slide .callout, .slide .proj-frame, .slide .proj-browser, .slide .proj-phone, .slide .proj-tablet, .slide .client-chip, .slide .jp-card, .slide .arr-chart, .slide .toolkit-orbit, .slide .card, .slide .thought, .slide .tk-badge, .slide .tk-core, .slide .arr-bar, .slide .mchip, .slide .intro-star, .slide .intro-arc-path, .slide .proj-month').forEach(function(el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      if (el.removeAttribute) el.removeAttribute('transform');
    });
    document.querySelectorAll('.slide img').forEach(function(el) {
      if (el.style.top && el.style.top.indexOf('-') === 0) el.style.top = '0px';
      if (el.style.left === '100%') el.style.left = '50%';
      if (el.style.width === '0px' || el.style.width === '0%') el.style.width = '14%';
    });
    document.querySelectorAll('.slide .callout').forEach(function(el) {
      if (el.closest('.callouts-r')) { el.style.left = 'auto'; el.style.right = '4%'; }
      else if (!el.classList.contains('inverted')) { el.style.left = '6%'; }
    });
  }

  var scene = null;
  if (!reducedMotion) {
    scene = new ScrollMagic.Scene({
      triggerElement: ".container-perspective",
      triggerHook: "onLeave",
      duration: "13200%"
    })
    .setPin(".container-perspective")
    .setTween(animation)
    .addTo(controller);
  } else {
    document.body.classList.add('reduced-motion');
    animation.pause();
    animation.clear();
    cleanupStatic();
    var slideObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(en) {
        if (en.isIntersecting) {
          var on = +en.target.className.match(/slide-(\d+)/)[1];
          lastActiveSlide = on;
          if (window.plausible && SLUGS[on]) window.plausible('Slide View', { props: { slide: SLUGS[on] } });
        }
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.slide').forEach(function(sl) { slideObserver.observe(sl); });
  }

  var cssProgressBar = !!(window.CSS && CSS.supports('animation-timeline: scroll()'));
  function setScrollProgress(p) {
    if (dialSelector) dialSelector.style.setProperty('--scroll-progress', String(Math.round(p * 10000) / 100));
  }
  var chapterLabel = document.getElementById('resumeChapterLabel');
  var chapterButtons = document.querySelectorAll('.resume-nav button[data-chapter]');
  var chapters = [
    { at: 0, name: 'Introduction', key: 'start', angle: 0 },
    { label: 'ch-projects', name: '2026 Projects', angle: 60 },
    { label: 'ch-career', name: 'Career History', angle: 120 },
    { label: 'ch-education', name: 'Education', angle: 180 },
    { label: 'ch-contact', name: 'Contact', angle: 240 }
  ];
  chapters.forEach(function(ch) {
    ch.frac = ch.label ? animation.getLabelTime(ch.label) / animation.duration() : 0;
  });
  function applyDialAngle(ch) {
    // Education has no dial item; drive the LED hue from state directly
    // so it stays correct when scrolling through that chapter.
    if (dialSelector) dialSelector.style.setProperty('--chapter-angle', (ch.angle || 0) + 'deg');
  }
  function setChapter(p) {
    var current = chapters[0];
    chapters.forEach(function(ch) { if (p >= ch.frac) current = ch; });
    if (chapterLabel && chapterLabel.textContent !== current.name) chapterLabel.textContent = current.name;
    applyDialAngle(current);
    chapterButtons.forEach(function(btn) {
      btn.classList.toggle('active', Boolean((current.key && btn.dataset.chapter === current.key) || (current.label && btn.dataset.chapter === current.label)));
    });
  }
  var allSlides = document.querySelectorAll('.slide');
  function syncSlideA11y(activeNum) {
    allSlides.forEach(function(sl) {
      var n = +sl.className.match(/slide-(\d+)/)[1];
      if (n === activeNum) {
        sl.removeAttribute('aria-hidden');
        if ('inert' in sl) sl.inert = false;
      } else {
        sl.setAttribute('aria-hidden', 'true');
        if ('inert' in sl) sl.inert = true;
      }
    });
  }
  function preloadAround(activeNum) {
    for (var k = Math.max(1, activeNum - 1); k <= Math.min(33, activeNum + 4); k++) {
      var slide = document.querySelector('.slide-' + k);
      if (slide) slide.querySelectorAll('img[loading="lazy"]').forEach(function(im) { im.loading = 'eager'; });
    }
  }
  var lastActiveSlide = 0;
  var slideFracs = [];
  for (var sn = 1; sn < SLUGS.length; sn++) {
    var lt0 = animation.getLabelTime('s' + sn);
    slideFracs[sn] = lt0 == null ? (sn === 1 ? 0 : 1) : lt0 / animation.duration();
  }
  function syncFromProgress(p) {
    var n = 1;
    for (var sn2 = 2; sn2 < slideFracs.length; sn2++) {
      if (p >= slideFracs[sn2]) n = sn2; else break;
    }
    if (n !== lastActiveSlide) {
      lastActiveSlide = n;
      syncSlideA11y(n);
      if (SLUGS[n]) history.replaceState(null, '', '#/' + SLUGS[n]);
      if (window.plausible && SLUGS[n]) window.plausible('Slide View', { props: { slide: SLUGS[n] } });
      preloadAround(n);
    }
  }
  if (scene) {
    scene.on('progress', function(e) {
      if (!cssProgressBar) setScrollProgress(e.progress);
      setChapter(e.progress);
      syncFromProgress(e.progress);
    });
    syncSlideA11y(1);
    preloadAround(1);
    setChapter(0);
  }
  function jumpToSlide(n, instant) {
    if (reducedMotion) {
      var target = document.querySelector('.slide-' + n);
      if (target) target.scrollIntoView({ behavior: 'auto' });
      return;
    }
    var t = animation.getLabelTime('s' + n);
    if (t == null) return;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var y = scene.scrollOffset() + ((t + 30) / animation.duration()) * maxScroll;
    window.scrollTo({ top: y, behavior: instant ? 'auto' : 'smooth' });
  }
  var chapterSlides = { start: 1, 'ch-projects': 6, 'ch-career': 20, 'ch-contact': 33 };
  var dialSelector = document.getElementById('dialSelector');
  var dialKnob = document.getElementById('dialKnob');
  var dialMenu = document.getElementById('dialMenu');
  function setDialOpen(open) {
    if (!dialSelector || !dialKnob) return;
    dialSelector.classList.toggle('active', open);
    dialKnob.setAttribute('aria-expanded', String(open));
    dialKnob.setAttribute('aria-label', open ? 'Close chapter menu' : 'Open chapter menu');
    if (dialMenu) {
      if (open) dialMenu.removeAttribute('inert'); else dialMenu.setAttribute('inert', '');
    }
  }
  if (dialKnob) {
    setDialOpen(false);
    dialKnob.addEventListener('click', function() { setDialOpen(!dialSelector.classList.contains('active')); });
    document.addEventListener('click', function(e) {
      if (dialSelector.classList.contains('active') && e.target.closest && !e.target.closest('.dial-nav')) setDialOpen(false);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && dialSelector.classList.contains('active')) { setDialOpen(false); dialKnob.focus(); }
    });
  }
  chapterButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      setDialOpen(false);
      var key = btn.dataset.chapter;
      if (reducedMotion) {
        chapters.forEach(function(ch) {
          var on = ch.key === key || ch.label === key;
          if (on && chapterLabel) chapterLabel.textContent = ch.name;
          if (on) applyDialAngle(ch);
          chapterButtons.forEach(function(b) { b.classList.toggle('active', b.dataset.chapter === key); });
        });
      }
      jumpToSlide(chapterSlides[key] || 1, false);
    });
  });
  var autoBtn = document.getElementById('autoScrollToggle');
  var autoScrollEnabled = true;
  if (autoBtn) {
    if (reducedMotion) {
      autoBtn.style.display = 'none';
    } else {
      try { autoScrollEnabled = localStorage.getItem('troysk-autoscroll') !== 'off'; } catch (e) {}
      var syncAutoBtn = function() {
        autoBtn.setAttribute('aria-pressed', String(autoScrollEnabled));
        autoBtn.setAttribute('aria-label', autoScrollEnabled ? 'Pause auto scroll' : 'Resume auto scroll');
        var lbl = autoBtn.querySelector('.auto-label');
        if (lbl) lbl.textContent = autoScrollEnabled ? 'Auto on' : 'Auto off';
        autoBtn.classList.toggle('is-off', !autoScrollEnabled);
      };
      syncAutoBtn();
      autoBtn.addEventListener('click', function() {
        autoScrollEnabled = !autoScrollEnabled;
        if (autoScrollEnabled) {
          // Play: start scrolling now instead of waiting out the idle delay.
          lastInteract = -AUTO_IDLE_MS;
          targetY = window.scrollY;
          settleFrames = 0;
        } else {
          lastInteract = performance.now();
        }
        try { localStorage.setItem('troysk-autoscroll', autoScrollEnabled ? 'on' : 'off'); } catch (e) {}
        syncAutoBtn();
      });
    }
  }
  if (!reducedMotion) {
    var AUTO_IDLE_MS = 5000;
    var AUTO_SPEED = 520; // px per second
    var lastInteract = performance.now();
    // Our own fractional scroll position. iOS Safari applies programmatic
    // scrolls asynchronously, so window.scrollY can still return the old
    // position in the frame right after a scrollBy — and it truncates
    // fractional deltas. Read-back state therefore can't be trusted
    // frame-to-frame: accumulate the target here (fractions included) and
    // only adopt the real position once it has had a couple of frames
    // (settleFrames) to catch up with the scroll we issued.
    var targetY = window.scrollY;
    var settleFrames = 0;
    ['wheel', 'touchstart', 'touchmove', 'touchend', 'keydown', 'pointerdown', 'pointerup', 'pointermove', 'mousedown'].forEach(function(ev) {
      window.addEventListener(ev, function() { lastInteract = performance.now(); targetY = window.scrollY; settleFrames = 0; }, { passive: true });
    });
    // iOS Safari shows/hides its toolbar — changing the viewport height —
    // in response to scrolling itself. Resync on resize so that doesn't
    // look like a user scroll or strand targetY past the bottom.
    // Cache maxY instead of reading scrollHeight every frame: that read
    // forces a sync layout against the GSAP writes happening each frame.
    // The document height only changes with the viewport (the pinned
    // scene is sized in %), so invalidate on resize.
    var cachedMaxY = -1;
    window.addEventListener('resize', function() { targetY = window.scrollY; settleFrames = 0; cachedMaxY = -1; });
    var lastFrame = performance.now();
    var dialScrolling = false;
    function autoScroll(now) {
      // Clamp dt: rAF is suspended while the tab is hidden and drops
      // frames under load (Low Power Mode on iOS especially); an
      // unclamped dt would teleport the page when frames resume.
      var dt = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
      lastFrame = now;
      var actualY = window.scrollY;
      if (cachedMaxY < 0) cachedMaxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      var maxY = cachedMaxY;
      if (settleFrames > 0) settleFrames--;
      // Any scroll position we didn't cause (scrollbar drag, jump keys,
      // chapter nav, touch momentum) counts as user interaction. The
      // input listeners above catch touch/wheel directly; this catches
      // motion between events, but only once iOS has had settleFrames
      // frames to apply our last scroll and only past the largest drift
      // one in-flight scroll can explain.
      if (Math.abs(actualY - targetY) > 48) {
        if (settleFrames === 0) {
          lastInteract = now;
          targetY = actualY;
        }
      } else if (settleFrames === 0) {
        // Our scroll landed: adopt the real position so rounding or
        // bottom-clamping differences don't accumulate.
        targetY = actualY;
      }
      var scrolling = autoScrollEnabled && !document.hidden && now - lastInteract > AUTO_IDLE_MS && actualY < maxY - 4;
      if (scrolling) {
        targetY = Math.min(targetY + AUTO_SPEED * dt, maxY);
        var destY = Math.round(targetY);
        if (destY !== Math.round(actualY)) {
          window.scrollTo(0, destY);
          settleFrames = 2;
        }
      }
      // Wire the dial indicator to the real scroll state: green only
      // while auto scroll is actually moving the page, red whenever
      // paused (toggled off, user interaction, hidden tab, at end).
      if (scrolling !== dialScrolling) {
        dialScrolling = scrolling;
        if (dialSelector) dialSelector.classList.toggle('is-scrolling', scrolling);
      }
      requestAnimationFrame(autoScroll);
    }
    requestAnimationFrame(autoScroll);
  }

  window.addEventListener('keydown', function(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && t.closest && t.closest('input, textarea, select, [contenteditable]')) return;
    if (e.key === ' ' && t && t.closest && t.closest('button, a')) return;
    var isNext = ['ArrowRight', 'ArrowDown', 'PageDown', ' '].indexOf(e.key) > -1;
    var isPrev = ['ArrowLeft', 'ArrowUp', 'PageUp'].indexOf(e.key) > -1;
    if (e.key === 'Home') { e.preventDefault(); jumpToSlide(1, false); return; }
    if (e.key === 'End') { e.preventDefault(); jumpToSlide(33, false); return; }
    if (!isNext && !isPrev) return;
    e.preventDefault();
    var current = lastActiveSlide || 1;
    jumpToSlide(Math.min(33, Math.max(1, current + (isNext ? 1 : -1))), false);
  });
  function jumpFromHash() {
    var slug = (window.location.hash || '').replace(/^#\/?/, '');
    var n = SLUGS.indexOf(slug);
    if (n > 0) jumpToSlide(n, true);
  }
  window.addEventListener('hashchange', jumpFromHash);
  if (window.location.hash) setTimeout(jumpFromHash, 80);
  window.addEventListener('load', function() { if (window.scrollY < 10) jumpFromHash(); });

  {
    var depthFired = {};
    function checkDepth() {
      if (!window.plausible) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      var p = window.scrollY / max;
      [0.25, 0.5, 0.75, 0.99].forEach(function(t) {
        var key = Math.round(t * 100);
        if (p >= t && !depthFired[key]) {
          depthFired[key] = true;
          window.plausible('Scroll Depth', { props: { depth: key + '%' } });
        }
      });
    }
    window.addEventListener('scroll', checkDepth, { passive: true });
    document.querySelectorAll('.callouts a').forEach(function(a) {
      a.addEventListener('click', function() {
        if (!window.plausible) return;
        var href = a.getAttribute('href') || '';
        if (href.indexOf('Resume.pdf') > -1) {
          window.plausible('PDF Download', { props: { file: 'Resume.pdf' } });
          return;
        }
        if (!/^https?:\/\//.test(href)) return;
        if (/sharer|intent\/tweet|shareArticle/.test(href)) return;
        try { window.plausible('Project Click', { props: { project: new URL(href).hostname } }); } catch (e) {}
      });
    });
  }

  var contacts = document.getElementsByClassName("contact");
  for (var i = 0; i < contacts.length; i++) {
    contacts[i].addEventListener("mouseover", function(event) {
      var parent = document.getElementsByClassName("contacts")[0];
      parent.style.backgroundColor = this.dataset.color;
    });
    contacts[i].addEventListener("mouseout", function(event) {
      var parent = document.getElementsByClassName("contacts")[0];
      parent.style.backgroundColor = "";
    });
  }
})();
loadCSS("//fonts.googleapis.com/css?family=Roboto:100");
loadCSS("//fonts.googleapis.com/css2?family=DotGothic16&display=swap");
loadCSS("//maxcdn.bootstrapcdn.com/font-awesome/4.4.0/css/font-awesome.min.css");