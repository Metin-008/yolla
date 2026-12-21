// Proqramda bir əsas xəritə var: ana səhifənin xəritəsinin mərkəzi burada saxlanır,
// maşın siyahısı ekranının xəritəsi də eyni yerdən və eyni görünüşlə açılır.
export type Center = { latitude: number; longitude: number };

let center: Center = { latitude: 39.2089, longitude: 45.4122 };

export const setMapCenter = (c: Center) => {
  center = { latitude: c.latitude, longitude: c.longitude };
};
export const getMapCenter = () => center;
