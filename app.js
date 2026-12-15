const map = L.map('map').setView([-6.9535, 107.633], 17);
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: 'Esri' }).addTo(map);
const pin = (pos, color, text) => L.circleMarker(pos, { color, className: color, radius: 11, fillOpacity: 0.9 }).addTo(map).bindPopup(text);
pin([-6.9527, 107.6339], 'green', 'Sungai bersih (contoh)');
pin([-6.9542, 107.633], 'red', 'Lokasi tercemar (contoh)');
const me = pin([0, 0], 'blue', 'Lokasi Anda');
navigator.geolocation.watchPosition(p => me.setLatLng([p.coords.latitude, p.coords.longitude]));
onhashchange = () => map.invalidateSize();
