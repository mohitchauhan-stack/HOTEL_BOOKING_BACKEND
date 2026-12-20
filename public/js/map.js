mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: list.geometry.coordinates,
  zoom: 9,
});

const marker1 = new mapboxgl.Marker({ color: "red" })
  .setLngLat(list.geometry.coordinates) // listing.geometry.coordinates
  .setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
      `<h4>${list.location}</h4><p>Exact location provided after booking</p>`,
    ),
  )
  .addTo(map);
