import type { HasilPeriksaAlamat } from './backend';

const KARAKTER_BECH32 = /^[qpzry9x8gf2tvdw0s3jn54khce6mua7l]+$/;
const PANJANG_MIN_WAJAR = 14;
const PANJANG_MAX_WAJAR = 90;

/** Pemeriksaan cepat di sisi antarmuka (bentuk saja, bukan checksum; checksum diperiksa `mesin-mobile` lewat
 * `periksa_alamat`). Terkunci ke testnet saja: hanya `tzvrg1...` yang diterima; `rzvrg1...` (regtest) dan
 * `zvrg1...` (mainnet) ditolak sebagai jaringan lain. Disalin dari zevrigo-node-desktop-testnet. */
export function periksaAlamatAwal(masukan: string): HasilPeriksaAlamat {
  const alamat = masukan.trim();
  if (alamat.length === 0) {
    return { sah: false, alasan: 'kosong' };
  }

  const hurufKecil = alamat.toLowerCase();
  if (hurufKecil.startsWith('rzvrg1') || hurufKecil.startsWith('zvrg1')) {
    return { sah: false, alasan: 'jaringan-lain' };
  }

  if (alamat !== hurufKecil || !alamat.startsWith('tzvrg1')) {
    return { sah: false, alasan: 'format' };
  }

  if (alamat.length < PANJANG_MIN_WAJAR || alamat.length > PANJANG_MAX_WAJAR) {
    return { sah: false, alasan: 'format' };
  }

  const bagianData = alamat.slice(6);
  if (!KARAKTER_BECH32.test(bagianData)) {
    return { sah: false, alasan: 'format' };
  }

  return { sah: true, alasan: null };
}
