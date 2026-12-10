// Load the shared GitHub Pages analytics beacon on the catalogue only.
if (location.hostname === 'nikhil-sarin.github.io' &&
    location.pathname.startsWith('/slsn-flexible-sed-catalogue/')) {
    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.dataset.cfBeacon = JSON.stringify({token: 'b494500d0a96454dab68ced7292c9e8a'});
    document.head.append(beacon);
}
