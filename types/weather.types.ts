// types/weather.types.ts

export interface BMKGCuaca {
  datetime: string;
  t: number;
  hu: number;
  ws: number;
  wd: string;
  weather_desc: string;
  vs: number;
  image: string;
  local_datetime: string;
}

export interface BMKGLokasi {
  provinsi: string;
  kotkab: string;
  kecamatan: string;
  desa: string;
  lat: number;
  lon: number;
}

export interface BMKGResponse {
  lokasi: BMKGLokasi;
  data: Array<{
    cuaca: Array<Array<BMKGCuaca>>;
  }>;
}

export interface LocationData {
  nama: string;
  kota: string;
  provinsi: string;
  adm4: string;
}