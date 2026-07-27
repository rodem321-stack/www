import { LocationInfo } from '../types';

/**
 * 기상청 LCC DFS 좌표변환 (위경도 <-> 격자 NX, NY)
 * Lambert Conformal Conic Projection
 */
export function dfs_xy_conv(code: 'toXY' | 'toLL', v1: number, v2: number) {
  const RE = 6371.00877; // 지구 반경(km)
  const GRID = 5.0; // 격자 간격(km)
  const SLAT1 = 30.0; // 표준위도1(degree)
  const SLAT2 = 60.0; // 표준위도2(degree)
  const OLON = 126.0; // 기준점 경도(degree)
  const OLAT = 38.0; // 기준점 위도(degree)
  const XO = 43; // 기준점 X좌표(GRID)
  const YO = 136; // 기준점 Y좌표(GRID)

  const DEGRAD = Math.PI / 180.0;
  const RADDEG = 180.0 / Math.PI;

  const re = RE / GRID;
  const slat1 = SLAT1 * DEGRAD;
  const slat2 = SLAT2 * DEGRAD;
  const olon = OLON * DEGRAD;
  const olat = OLAT * DEGRAD;

  let sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
  let sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sf = (Math.pow(sf, sn) * Math.cos(slat1)) / sn;
  let ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
  ro = (re * sf) / Math.pow(ro, sn);

  if (code === 'toXY') {
    const lat = v1;
    const lon = v2;
    let ra = Math.tan(Math.PI * 0.25 + lat * DEGRAD * 0.5);
    ra = (re * sf) / Math.pow(ra, sn);
    let theta = lon * DEGRAD - olon;
    if (theta > Math.PI) theta -= 2.0 * Math.PI;
    if (theta < -Math.PI) theta += 2.0 * Math.PI;
    theta *= sn;
    const nx = Math.floor(ra * Math.sin(theta) + XO + 0.5);
    const ny = Math.floor(ro - ra * Math.cos(theta) + YO + 0.5);
    return { nx, ny };
  } else {
    const nx = v1;
    const ny = v2;
    const xn = nx - XO;
    const yn = ro - ny + YO;
    let ra = Math.sqrt(xn * xn + yn * yn);
    if (sn < 0) ra = -ra;
    let alat = Math.pow((re * sf) / ra, 1.0 / sn);
    alat = 2.0 * Math.atan(alat) - Math.PI * 0.5;
    let theta = 0.0;
    if (Math.abs(xn) <= 0.0) {
      theta = 0.0;
    } else {
      if (Math.abs(yn) <= 0.0) {
        theta = Math.PI * 0.5;
        if (xn < 0.0) theta = -theta;
      } else theta = Math.atan2(xn, yn);
    }
    const alon = theta / sn + olon;
    return { lat: alat * RADDEG, lon: alon * RADDEG };
  }
}

// Major predefined regions in Korea with accurate coordinates
export const PREDEFINED_LOCATIONS: Record<string, { name: string; region: string; lat: number; lng: number }> = {
  '서울': { name: '서울특별시', region: '서울', lat: 37.5665, lng: 126.978 },
  '서울시 강남구': { name: '강남구', region: '서울특별시 강남구', lat: 37.5172, lng: 127.0473 },
  '강남': { name: '강남구', region: '서울특별시 강남구', lat: 37.5172, lng: 127.0473 },
  '서울시 종로구': { name: '종로구', region: '서울특별시 종로구', lat: 37.573, lng: 126.9794 },
  '서울시 마포구': { name: '마포구', region: '서울특별시 마포구', lat: 37.5663, lng: 126.9016 },
  '서울시 송파구': { name: '송파구', region: '서울특별시 송파구', lat: 37.5145, lng: 127.1061 },
  '서울시 영등포구': { name: '영등포구', region: '서울특별시 영등포구', lat: 37.5264, lng: 126.8963 },
  '수원': { name: '수원시', region: '경기도 수원시', lat: 37.2636, lng: 127.0286 },
  '수원시': { name: '수원시', region: '경기도 수원시', lat: 37.2636, lng: 127.0286 },
  'suwon': { name: 'Suwon-si', region: 'Gyeonggi-do Suwon', lat: 37.2636, lng: 127.0286 },
  'suwon-si': { name: 'Suwon-si', region: 'Gyeonggi-do Suwon', lat: 37.2636, lng: 127.0286 },
  'seoul': { name: 'Seoul', region: 'Seoul Special City', lat: 37.5665, lng: 126.978 },
  'gangnam': { name: 'Gangnam-gu', region: 'Seoul Gangnam', lat: 37.5172, lng: 127.0473 },
  '성남': { name: '성남시', region: '경기도 성남시', lat: 37.42, lng: 127.1265 },
  '분당': { name: '성남시 분당구', region: '경기도 성남시 분당구', lat: 37.3827, lng: 127.1189 },
  '인천': { name: '인천광역시', region: '인천광역시', lat: 37.4563, lng: 126.7052 },
  '부산': { name: '부산광역시', region: '부산광역시', lat: 35.1796, lng: 129.0756 },
  '부산 해운대구': { name: '해운대구', region: '부산광역시 해운대구', lat: 35.1631, lng: 129.1636 },
  '해운대': { name: '해운대구', region: '부산광역시 해운대구', lat: 35.1631, lng: 129.1636 },
  '대구': { name: '대구광역시', region: '대구광역시', lat: 35.8714, lng: 128.6014 },
  '대전': { name: '대전광역시', region: '대전광역시', lat: 36.3504, lng: 127.3845 },
  '광주': { name: '광주광역시', region: '광주광역시', lat: 35.1595, lng: 126.8526 },
  '울산': { name: '울산광역시', region: '울산광역시', lat: 35.5384, lng: 129.3114 },
  '세종': { name: '세종특별자치시', region: '세종특별자치시', lat: 36.48, lng: 127.289 },
  '제주': { name: '제주특별자치도', region: '제주특별자치도', lat: 33.4996, lng: 126.5312 },
  '제주시': { name: '제주시', region: '제주특별자치도 제주시', lat: 33.4996, lng: 126.5312 },
  '서귀포': { name: '서귀포시', region: '제주특별자치도 서귀포시', lat: 33.2541, lng: 126.5601 },
  '강릉': { name: '강릉시', region: '강원특별자치도 강릉시', lat: 37.7519, lng: 128.876 },
  '춘천': { name: '춘천시', region: '강원특별자치도 춘천시', lat: 37.8813, lng: 127.7298 },
  '원주': { name: '원주시', region: '강원특별자치도 원주시', lat: 37.3422, lng: 127.9202 },
  '전주': { name: '전주시', region: '전북특별자치도 전주시', lat: 35.8242, lng: 127.148 },
  '창원': { name: '창원시', region: '경상남도 창원시', lat: 35.228, lng: 128.6811 },
  '포항': { name: '포항시', region: '경상북도 포항시', lat: 36.019, lng: 129.3435 },
  '여수': { name: '여수시', region: '전라남도 여수시', lat: 34.7604, lng: 127.6622 },
  '독도': { name: '독도', region: '경상북도 울릉군 울릉읍 독도리', lat: 37.2427, lng: 131.8688 },
};

/**
 * Get LocationInfo object including calculated NX, NY grid from query or lat/lng
 */
export function getLocationInfo(query: string, lat?: number, lng?: number): LocationInfo {
  // If exact lat & lng provided (from GPS geolocation)
  if (lat !== undefined && lng !== undefined) {
    const { nx, ny } = dfs_xy_conv('toXY', lat, lng);
    return {
      name: query || '현재 위치',
      region: query || 'GPS 좌표 위치',
      lat,
      lng,
      nx,
      ny,
    };
  }

  const cleanQuery = query.trim().toLowerCase();
  const directMatch = PREDEFINED_LOCATIONS[cleanQuery] || PREDEFINED_LOCATIONS[query.trim()];

  if (directMatch) {
    const { nx, ny } = dfs_xy_conv('toXY', directMatch.lat, directMatch.lng);
    return {
      ...directMatch,
      nx,
      ny,
    };
  }

  // Fuzzy search in predefined list
  const foundKey = Object.keys(PREDEFINED_LOCATIONS).find(
    (key) => key.includes(cleanQuery) || cleanQuery.includes(key)
  );

  if (foundKey) {
    const matched = PREDEFINED_LOCATIONS[foundKey];
    const { nx, ny } = dfs_xy_conv('toXY', matched.lat, matched.lng);
    return {
      name: query,
      region: matched.region,
      lat: matched.lat,
      lng: matched.lng,
      nx,
      ny,
    };
  }

  // Default fallback: Seoul City Center
  const defaultLat = 37.5665;
  const defaultLng = 126.978;
  const { nx, ny } = dfs_xy_conv('toXY', defaultLat, defaultLng);

  return {
    name: query || '서울특별시',
    region: query ? `${query} (기본 위치 적용)` : '서울특별시',
    lat: defaultLat,
    lng: defaultLng,
    nx,
    ny,
  };
}
