// turn section headings into links to themselves, so "copy link" on a heading gives its url
document.querySelectorAll('main h2[id], main h3[id], main h4[id]').forEach(function (h) {
    if (h.querySelector('a')) return; // links cannot be nested
    var a = document.createElement('a');
    a.href = '#' + h.id;
    a.className = 'heading-link';
    while (h.firstChild) a.appendChild(h.firstChild);
    h.appendChild(a);
});
