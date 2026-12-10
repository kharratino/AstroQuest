// ES modules require HTTP in most browsers. Use the same code bundled for file://.
if (location.protocol === 'file:') {
    const script = document.createElement('script');
    script.src = 'js/offline.js';
    document.head.append(script);
} else {
    import('./main.js').catch(error => console.error('AstroQuest :', error));
}
